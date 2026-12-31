import {test} from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {preview} from 'vite';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
test('local and connected portfolio',async()=>{
 const server=await preview({preview:{host:'127.0.0.1',port:4318,strictPort:true}});
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
 for(const width of [390,1260]){
 const page=await browser.newPage({viewport:{width,height:900}});
 const errors=[];page.on('pageerror',err=>errors.push(err.message));
 await page.route('**/*',route=>/^(file:|http:\/\/127\.0\.0\.1:4318)/.test(route.request().url())?route.continue():route.abort());
 for(const url of [pathToFileURL(resolve('Jason-Ikeokwu-Portfolio.html')).href,'http://127.0.0.1:4318/']){
 await page.goto(url);assert.equal(await page.locator('article').count(),3);
 assert.ok(await page.evaluate(()=>document.body.scrollWidth<=innerWidth));
 for(const group of await page.locator('aside').all()){
 const out=group.locator('output'),initial=await out.innerText();
 for(const btn of (await group.locator('button').all()).slice(1)){await btn.click();assert.notEqual(await out.innerText(),initial)}
 }
 if(url.startsWith('file:')){
 assert.equal(await page.locator('#ask').isVisible(),false);
 if(width===1260)await page.pdf({path:'Jason-Ikeokwu-Portfolio.pdf',printBackground:true,preferCSSPageSize:true});
 }else{
 await page.locator('#ask').click();await page.getByRole('dialog').waitFor({timeout:5000});await page.getByText('How did Jason test false refusals?',{exact:true}).first().waitFor({timeout:5000});
 }
 console.log(width,url.slice(0,5),errors);assert.deepEqual(errors,[]);
 }
 }
 } finally{await browser.close();await server.close()}
});
