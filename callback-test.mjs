import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
try{
 const page=await browser.newPage();
 const url=process.env.PUBLIC_PORTFOLIO || 'http://127.0.0.1:4319/';
 await page.context().route('**/*',route=>{
  const target=new URL(route.request().url());
  if(target.origin===new URL(url).origin)return route.continue();
  if(target.hostname==='openrouter.ai' && target.pathname==='/auth'){
   const back=new URL(target.searchParams.get('callback_url'));
   assert.equal(back.origin,new URL(url).origin);
   back.searchParams.set('state',target.searchParams.get('state'));
   back.searchParams.set('error','access_denied');
   return route.fulfill({status:302,headers:{location:back.href}});
  }
  return route.abort();
 });
 await page.goto(url);
 await page.locator('#ask').click();
 const dialog=page.getByRole('dialog');
 await dialog.getByText('How did Jason test false refusals?',{exact:true}).click();
 const popup=page.waitForEvent('popup',{timeout:9000});
 await dialog.getByText('Continue with OpenRouter',{exact:true}).last().click();
 const tab=await popup;
 if(!tab.isClosed())await tab.waitForEvent('close',{timeout:12000});
 await dialog.getByText('Continue in the OpenRouter window').waitFor({state:'hidden',timeout:5000});
 console.log('Simulated provider cancellation returned automatically', (await dialog.innerText()).slice(0,200));
}finally{await browser.close()}

