import { chromium } from '/tmp/paperdesk-browser/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const invalid='Enter a quantity from 1 to 500.';
const cases=[
 ['T1','5','A5','Ready','3 sheets'],['T2','1','A6','Ready','1 sheet'],['T3','500','A5','Ready','250 sheets'],
 ['T4','0','A5','Ready',invalid],['T5','501','A6','Ready',invalid],['T6','2.5','A5','Ready',invalid],
 ['T7','9','A6','Ready','3 sheets'],['T8','12','A5','Offline','Printer offline. Try again later.'],
 ['T9','','A5','Ready',invalid],['T10','12','A3','Ready','Choose A5 or A6.'],['T11','12','A5','Unknown','Choose Ready or Offline.']
];
const builds=[['code','http://127.0.0.1:5173/'],['lowcode','http://127.0.0.1:1880/estimate']];
const records=[];
fs.mkdirSync('evidence',{recursive:true});
const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
let failures=0;
for(const [build,url] of builds){
 const start=Date.now(), page=await browser.newPage({viewport:{width:1200,height:850}});
 const dialogs=[]; page.on('dialog',async d=>{dialogs.push(d.message());await d.dismiss();});
 await page.goto(url);
 async function submit(q,s,p){
  await page.locator('#quantity').fill(q);
  await page.locator('#size').fill(s);
  await page.locator('#status').fill(p);
  if(build==='lowcode') await Promise.all([page.waitForNavigation({waitUntil:'domcontentloaded'}),page.getByRole('button',{name:'Estimate sheets'}).click()]);
  else await page.getByRole('button',{name:'Estimate sheets'}).click();
  return (await page.locator('#result').innerText()).trim();
 }
 for(const [id,q,s,p,expected] of cases){
  const first=await submit(q,s,p), second=id==='T7'?await submit(q,s,p):null;
  const verdict=first===expected&&(second===null||second===expected)?'PASS':'FAIL';
  const row={build,id,expected,observed:first,...(second!==null?{second}:{}),verdict};
  records.push(row);console.log(JSON.stringify(row));if(verdict==='FAIL')failures++;
 }
 for(const quantity of ['<img src=x onerror=alert(1)>','9'.repeat(10000),'1e2','-5','01']){
  const observed=await submit(quantity,'A5','Ready');
  const images=await page.locator('img[src="x"]').count();
  const verdict=observed===invalid&&images===0&&dialogs.length===0?'PASS':'FAIL';
  const row={build,security:quantity.length>100?'10000 digits':quantity,observed,images,dialogs:[...dialogs],verdict};records.push(row);console.log(JSON.stringify(row));if(verdict==='FAIL')failures++;
 }
 await submit('5','A5','Ready');await page.screenshot({path:'evidence/'+build+'-demo.png',fullPage:true});
 if(build==='code'){await page.setViewportSize({width:390,height:844});await page.screenshot({path:'evidence/code-narrow.png',fullPage:true});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),390);}
 else{await page.setViewportSize({width:1600,height:900});await page.goto('http://127.0.0.1:1880/red/',{waitUntil:'domcontentloaded'});await page.waitForTimeout(2000);const close=page.getByRole('button',{name:'Close',exact:true});if(await close.count())await close.first().click({timeout:2000}).catch(()=>{});await page.keyboard.press('Escape');await page.screenshot({path:'evidence/lowcode-editor.png',fullPage:true});}
 console.log(JSON.stringify({build,phase:'browser testing',elapsedSeconds:Math.round((Date.now()-start)/1000)}));await page.close();
}
await browser.close();fs.writeFileSync('evidence/browser-results.json',JSON.stringify(records,null,2)+'\n');
const root=await fetch(builds[0][1]);const internal=await fetch(builds[0][1]+'checks/');
const checks={internalStatus:internal.status,internalListing:(await internal.text()).includes('estimate.test.mjs'),csp:root.headers.get('content-security-policy'),nosniff:root.headers.get('x-content-type-options')};
console.log('SERVER_CHECK '+JSON.stringify(checks));fs.writeFileSync('evidence/server-check.json',JSON.stringify(checks,null,2)+'\n');
if(fs.existsSync('code/serve.py')){assert.equal(internal.status,404);assert.equal(checks.internalListing,false);}
if(fs.existsSync('code/security_headers.py')){assert.ok(checks.csp?.includes("default-src 'none'"));assert.equal(checks.nosniff,'nosniff');}
console.log('BROWSER_FAILURES='+failures);if(failures)process.exitCode=1;
