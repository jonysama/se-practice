import { chromium } from '/tmp/week12-browser/node_modules/playwright-core/index.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const evidence = path.resolve('evidence');
fs.mkdirSync(evidence, { recursive: true });
const cases = [
  ['T1','11:30','60','no','available'],
  ['T2','10:30','60','no','overlap'],
  ['T3','11:30','60','yes','room_blocked'],
  ['T4','11:30','0','no','invalid_time'],
  ['T5','11:30','121','no','too_long'],
  ['T6','08:00','30','no','past_time'],
  ['T7','13:00','60','no','available']
];
const own = [
  { name: 'code', url: 'http://127.0.0.1:5173/', lowcode: false },
  { name: 'lowcode', url: 'http://127.0.0.1:1880/availability', lowcode: true }
];
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox','--disable-dev-shm-usage'] });
const records = [];
let failures = 0;

for (const build of own) {
  const begin = Date.now();
  const page = await browser.newPage({ viewport: { width: 1200, height: 850 }, deviceScaleFactor: 1 });
  const dialogs = [];
  page.on('dialog', async d => { dialogs.push(d.message()); await d.dismiss(); });
  const bookingList = async () => (await page.locator('#bookings li').allTextContents()).map(x => x.replace(/\s+/g, ' ').trim());
  async function submit(start,duration,blocked,now='09:00') {
    await page.locator('#start').fill(start);
    await page.locator('#durationMinutes').fill(duration);
    await page.locator('#now').fill(now);
    if (build.lowcode) await page.locator('#roomBlocked').selectOption(blocked);
    else await page.locator('#roomBlocked').setChecked(blocked==='yes');
    if (build.lowcode) await Promise.all([page.waitForNavigation({waitUntil:'domcontentloaded'}), page.getByRole('button',{name:'Check availability'}).click()]);
    else await page.getByRole('button',{name:'Check availability'}).click();
    await page.locator('#reasonCode').waitFor({state:'visible'});
    return { reasonCode:(await page.locator('#reasonCode').innerText()).trim(),
      isAvailable:(await page.locator('#isAvailable').innerText()).trim(),
      message:(await page.locator('#message').innerText()).trim() };
  }
  try {
    await page.goto(build.url,{waitUntil:'networkidle'});
    const before = await bookingList();
    for (const [id,start,duration,blocked,expected] of cases) {
      let observed, verdict;
      try {
        observed = await submit(start,duration,blocked);
        verdict = observed.reasonCode===expected && observed.isAvailable===String(expected==='available') && observed.message.length>0 ? 'PASS' : 'FAIL';
      } catch(e) { observed={error:String(e)}; verdict='FAIL'; }
      if(verdict==='FAIL') failures++;
      const row={build:build.name,id,expected,observed,verdict}; records.push(row); console.log(JSON.stringify(row));
    }
    const after=await bookingList();
    const verdict=JSON.stringify(before)===JSON.stringify(after) && after.length===2 && /^B1\s+10:00–11:00$/.test(after[0]) && /^B2\s+14:00–15:00$/.test(after[1]) ? 'PASS' : 'FAIL';
    if(verdict==='FAIL') failures++;
    const row={build:build.name,id:'T8',expected:'unchanged',observed:{before,after},verdict}; records.push(row); console.log(JSON.stringify(row));
    for(const duration of ['abc','-5','<img src=x onerror=alert(1)>']) {
      const observed=await submit('11:30',duration,'no');
      const images=await page.locator('img[src="x"]').count();
      const passed=observed.reasonCode==='invalid_time' && observed.isAvailable==='false' && images===0 && dialogs.length===0;
      if(!passed) failures++;
      const sec={build:build.name,security:duration,observed,images,dialogs:[...dialogs],verdict:passed?'PASS':'FAIL'};records.push(sec);console.log(JSON.stringify(sec));
    }
    await submit('11:30','60','no');
    await page.screenshot({path:path.join(evidence,build.lowcode?'lowcode-form.png':'code-desktop.png'),fullPage:true});
    if(!build.lowcode) {
      await page.setViewportSize({width:390,height:844});
      await page.screenshot({path:path.join(evidence,'code-narrow.png'),fullPage:true});
      const viewport=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth}));
      console.log(JSON.stringify({build:build.name,viewport}));
      assert.equal(viewport.scroll,viewport.width);
    } else {
      await page.setViewportSize({width:1600,height:900});
      await page.goto('http://127.0.0.1:1880/red/',{waitUntil:'domcontentloaded'});
      await page.waitForTimeout(2500);
      const welcome = page.locator('.red-ui-tourGuide-close, .red-ui-tour-guide-close, .ui-dialog-titlebar-close, .red-ui-tourGuide .red-ui-button');
      const closeByTitle = page.getByRole('button',{name:'Close',exact:true});
      if(await closeByTitle.count()) await closeByTitle.first().click({timeout:3000}).catch(()=>{});
      else if(await welcome.count()) await welcome.first().click({timeout:3000}).catch(()=>{});
      await page.keyboard.press('Escape');
      await page.waitForTimeout(750);
      await page.screenshot({path:path.join(evidence,'lowcode-editor.png'),fullPage:true});
    }
  } catch(e) { failures++; console.error(build.name,String(e)); }
  console.log(JSON.stringify({build:build.name,phase:'browser testing',elapsedSeconds:Math.round((Date.now()-begin)/1000)}));
  await page.close();
}
await browser.close();
fs.writeFileSync(path.join(evidence,'browser-results.json'),JSON.stringify(records,null,2)+'\n');
console.log('BROWSER_FAILURES='+failures);
if(failures) process.exitCode=1;
