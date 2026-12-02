import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {createServer} from '../app/server.js';
const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;const results=[];
await mkdir('evidence',{recursive:true});
try{browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
const tests=[
['Catalog renders',async p=>{assert.equal(await p.locator('article').count(),3)}],
['Search filters products',async p=>{await p.getByRole('searchbox').fill('MUG');await p.getByRole('heading',{name:'Ceramic Mug'}).waitFor();await p.waitForFunction(()=>document.querySelectorAll('article').length===1);assert.equal(await p.locator('article').count(),1)}],
['Empty cart shows validation',async p=>{await p.getByRole('button',{name:'Calculate total'}).click();await p.getByText('Cart must contain items',{exact:true}).waitFor()}],
['Discount quote displays rounded total',async p=>{await p.getByLabel('Quantity for House Coffee Beans').fill('1');await p.getByLabel('Coupon',{exact:true}).fill('SAVE10');await p.getByRole('button',{name:'Calculate total'}).click();await p.getByText('Total: $19.39',{exact:false}).waitFor()}],
['Free shipping at fifty dollars',async p=>{await p.getByLabel('Quantity for Brew Kit').fill('1');await p.getByRole('button',{name:'Calculate total'}).click();await p.getByText('Shipping: $0.00 | Total: $50.00',{exact:false}).waitFor()}],
['Mobile layout fits viewport',async p=>{await p.setViewportSize({width:390,height:844});assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)}]
];
for(const [name,fn] of tests){const p=await browser.newPage({viewport:{width:1280,height:900}});try{await p.goto(`http://127.0.0.1:${server.address().port}`);await p.getByRole('heading',{name:'House Coffee Beans'}).waitFor();await fn(p);results.push({name,status:'PASS'});if(name.startsWith('Discount'))await p.screenshot({path:'evidence/store-desktop.png',fullPage:true});if(name.startsWith('Mobile'))await p.screenshot({path:'evidence/store-mobile.png',fullPage:true});}catch(e){results.push({name,status:'FAIL',error:e.message});}finally{await p.close();}}
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r));}
await writeFile('evidence/browser-fixed.json',JSON.stringify({timestamp:new Date().toISOString(),browser:browser.version(),executable:process.env.CHROMIUM_PATH||'Playwright bundled Chromium',results},null,2)+'\n');console.log(results);if(results.some(r=>r.status==='FAIL'))process.exitCode=1;
