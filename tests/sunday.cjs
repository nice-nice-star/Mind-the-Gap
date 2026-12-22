const solve=require('./solve.cjs')
// Run with node --experimental-strip-types tests/sunday.cjs in an isolated Chrome profile.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(process.cwd()+'/Mind the Gap.html').href
;(async()=>{
 const {script,newRun}=await import('../src/story.ts')
 function fixture(vi){
  const s=newRun(vi),k=vi?'V':'D'
  const picks={[k+'2.SOURCE']:'Pledge',[k+'3.ACCESS']:'Refused',[k+'4.VISIT']:'Hall',[k+'5.SLOT']:'Refused',[k+'5.VISIT']:'Signatures',[k+'6.VISIT']:'Register',[k+'6.PRESS']:'Kept'}
  for(const day of ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']){
   s.choices.chapter=day
   for(let n=0;n<30;n++){
    const lines=script(s),b=lines.at(-1)
    s.at=lines.length-1
    if(!b.options){assert.equal(b.who,'End of '+day);break}
    const code=picks[b.key]??b.options[0][0]
    if(b.key==='evening')s.post=Number(code)
    else s.choices[b.key]=code
   }
  }
  return {...s,stamp:Date.now()}
 }
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--disable-dev-shm-usage']})
 try{
 const p=await browser.newPage({viewport:{width:1440,height:900}}),errors=[]
 p.on('pageerror',e=>{errors.push(e);console.error(e)})
 p.setDefaultTimeout(14000)
 const btn=name=>p.getByRole('button',{name,exact:true})
 const click=name=>btn(name).click()
 const shot=async name=>{await p.mouse.move(0,0);await p.waitForTimeout(500);await p.screenshot({path:'/tmp/mtg7-'+name+'.jpg',quality:87})}
 const until=selector=>p.evaluate(async selector=>{
  for(let i=0;i<60;i++){
   if(document.querySelector(selector))return
   const next=document.querySelector('.next')
   if(!next)throw Error(selector+' missing at '+document.querySelector('.reading')?.innerText)
   next.click();await Promise.resolve()
  }
  throw Error('stalled')
 },selector)
 const choose=async n=>{await until('.options');await p.locator('.options button').nth(n).click()}
 await p.goto(url);await btn('New game').waitFor()
 for(const vi of [true,false])for(const outcome of ['C','A','B']){
  await p.setViewportSize(vi?{width:1440,height:900}:{width:390,height:844})
  await p.evaluate(s=>new Promise((resolve,reject)=>{
   const req=indexedDB.open('greyford-monday',1)
   req.onsuccess=()=>{const tx=req.result.transaction('game','readwrite');tx.objectStore('game').put(s,'slot0');tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error)}
  }),fixture(vi))
  await p.reload();await click('Continue');await click('Sunday · Lessons Have Been Learned')
  if(vi)await shot('stop')
  if(!vi&&outcome==='C'){
   await until('.options')
   await p.locator('.options button').filter({hasText:'anonymous totals'}).click()
   assert.match(await p.locator('.reading').innerText(),/without the names/)
  }else await choose(0)
  if(!vi){await until('.row7');await shot('student');await click('Echo');await click('Give them a quiet minute.')}
  await choose(0);await until('.motion7')
  await click('Compare E2 and E3');await solve(p);await click('Close')
  if(vi)await shot('hearing')
  await choose(0);assert.doesNotMatch(await p.locator('dialog').innerText(),/was carried|was deferred|will pass/);await click('Cancel')
  await choose({A:0,B:1,C:2}[outcome]);await click('Confirm');await choose(1)
  await until('.paper7');await shot((vi?'violet-':'student-')+{A:'centre',B:'pub',C:'inquiry'}[outcome])
  await until('.report7');await shot(vi?'civic':'mobile')
  if(!vi){await p.waitForTimeout(500);await p.reload();await click('Continue');await p.locator('.report7').waitFor()}
  await until(vi?'.swallow7':'.student7');await shot(vi?'swallow':'card')
  await until('.end');await click('The Minutes')
  assert.match(await p.locator('dialog').innerText(),{A:/build Greyford Connect/,B:/retain the Crown/,C:/independent scrutiny/}[outcome])
  await click('Close');await click('Return to title')
  await p.waitForTimeout(400);await p.reload();await btn('The Minutes').waitFor()
  await p.locator('.title .after'+outcome).waitFor()
  if(vi)await shot('title'+outcome)
  assert.equal(await btn('CIVIC · Internal').count(),vi?0:1)
 }
 await p.setViewportSize({width:1440,height:900});await shot('menu')
 await click('CIVIC · Internal');await click('The Student')
 assert(await btn('Both accounts are valid.').isDisabled())
 assert.equal(errors.length,0);console.log('Sunday browser checks passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
