// Real local inference, test-only wallet transport, no credentials.
import { chromium } from 'playwright';
import { preview } from 'vite';
import { execFile } from 'node:child_process';
import assert from 'node:assert/strict';
import { tmpdir } from 'node:os';
import { mkdtemp, rm } from 'node:fs/promises';
import { promisify } from 'node:util';
const dir=await mkdtemp(tmpdir()+'/portfolio-');
const model=dir+'/infer';
let server, browser;
try {
 await promisify(execFile)('swiftc',['-parse-as-library','LocalModel.swift','-o',model]);
 const url=process.env.PUBLIC_PORTFOLIO || 'http://127.0.0.1:4320/';
 if(!process.env.PUBLIC_PORTFOLIO)server=await preview({preview:{host:'127.0.0.1',port:4320,strictPort:true}});
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 const cases=[
 ['How did Jason test false refusals?',/refus|retract|correct(ion|ing)/i],
 ['How does Eventory save orders when Wi-Fi drops?',/offline|local|device/i],
 ['How did ATLAS investigate missed matches?',/provider|external index|raw|search results/i],
 ['What percentage did retrieval latency improve by?',/not|no |unspecified|unavailable|cannot|unknown|doesn.t/i],
 ['What period does Praxiom’s user count cover?',/december|dec 26/i]
 ];
 for(const [q,pattern] of cases){try {
 const page=await browser.newPage();
 await page.route('**/*',r=>new URL(r.request().url()).origin===new URL(url).origin?r.continue():r.abort());
 await page.exposeFunction('infer',async messages=>{
 const context=messages.filter(m=>m.role==='system').map(m=>m.content).join('\n');
 assert.ok(context.includes('Praxiom')&&context.includes('ATLAS')&&context.includes('Eventory'));
 assert.ok(!context.includes('@gmail.com'));
 const question=messages.at(-1).content;
 assert.equal(question,q);
 return new Promise((resolve,reject)=>{
 const child=execFile(model,[],{timeout:60000},(err,stdout)=>err?reject(err):resolve(stdout.trim()));
 child.stdin.end(JSON.stringify({context,question}));
 });
 });
 await page.addInitScript(()=>{
 const link={connected:true,model:'apple-on-device',providerName:'Local test'};
 window.aiwallet={isAIWallet:true,onLink:()=>()=>{},async request(method,params,emit){
 if(method==='status'||method==='connect')return link;
 if(method!=='chat')throw Error(method);
 const content=await window.infer(params.messages);
 window.testAnswer=content;
 emit?.({kind:'start',...link});emit?.({kind:'text',delta:content});
 return {message:{role:'assistant',content},finishReason:'stop',model:link.model};
 }};
 });
 await page.goto(url);await page.locator('#ask').click();
 const dlg=page.getByRole('dialog');await dlg.waitFor();
 if(await dlg.getByText(q,{exact:true}).count()) await dlg.getByText(q,{exact:true}).click();
 else {const field=dlg.getByRole('textbox');await field.fill(q);await field.press('Enter')}
 try {await page.waitForFunction(()=>!!window.testAnswer,null,{timeout:65000})}
 catch(error){console.log((await dlg.innerText()).slice(-520));throw error}
 const answer=await page.evaluate(()=>window.testAnswer);
 const rendered=dlg.locator('.aic-answer').last();
 await rendered.waitFor({timeout:5000});
 const visible=await rendered.innerText();
 console.log(q,visible.slice(0,280));
 console.log("Model:",answer.slice(0,300));
 assert.match(visible,pattern);
 assert.ok(answer.includes(visible.trim().slice(0,20)));
 if(q.startsWith('What percentage'))assert.doesNotMatch(answer,/\d+\s*%/);
 await page.close();}catch(e){console.error(e.message);process.exitCode=1}
 }
}finally{await browser?.close();await server?.close();await rm(dir,{recursive:true,force:true})}
