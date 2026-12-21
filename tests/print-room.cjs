// Run after building with node --experimental-strip-types tests/print-room.cjs.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(process.cwd()+'/Mind the Gap.html').href
;(async()=>{
 const {script,newRun,presets}=await import('../src/story.ts')
 const s=newRun()
 s.points=presets['Local wit']
 for(const day of ['Monday','Tuesday','Wednesday','Thursday']){
  s.choices.chapter=day
  for(let i=0;i<30;i++){
   const lines=script(s),b=lines.at(-1)
   s.at=lines.length-1
   if(!b.options||b.key==='proof4')break
   const code=b.key==='thread4'?'Pass':b.options[0][0]
   if(b.key==='evening')s.post=Number(code)
   else s.choices[b.key]=code
  }
 }
 assert.equal(script(s)[s.at].key,'proof4')
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--disable-dev-shm-usage']})
 try{
  const p=await browser.newPage({viewport:{width:390,height:844}})
  const errors=[]
  p.on('pageerror',error=>errors.push(error))
  const click=name=>p.getByRole('button',{name,exact:true}).click()
  await p.goto(url)
  await p.getByRole('button',{name:'New game',exact:true}).waitFor()
  async function seed(save){
   await p.evaluate(data=>new Promise((resolve,reject)=>{
    const r=indexedDB.open('greyford-monday',1)
    r.onsuccess=()=>{
     const tx=r.result.transaction('game','readwrite')
     tx.objectStore('game').put(data,'slot0')
     tx.oncomplete=()=>resolve()
     tx.onerror=()=>reject(tx.error)
    }
   }),{...save,stamp:Date.now()})
   await p.reload()
   await click('Continue')
  }
  await seed(s)
  const choices=p.locator('.options button')
  assert.equal(await choices.count(),6)
  assert.match(await choices.nth(3).textContent(),/Absurdity 2/)
  assert(await p.locator('.reading').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
  await p.keyboard.press('4')
  await p.getByText('I’m sorry?',{exact:true}).waitFor()
  await p.waitForTimeout(400)
  await p.reload()
  await click('Continue')
  await p.getByText('I’m sorry?',{exact:true}).waitFor()
  for(let i=0;i<7;i++)await p.locator('.next').click()
  assert.match(await p.locator('.reading').innerText(),/Neither of you laughs/)
  await click('CIVIC')
  assert.doesNotMatch(await p.locator('dialog').innerText(),/demand management|need help on Wednesdays/)
  await click('Close')
  delete s.printRoom
  s.at=script(s).length-1
  assert.equal(script(s)[s.at].key,'D4.LEAD')
  await seed(s)
  assert.match(await p.locator('.reading').innerText(),/Oliver has one hour left/)
  assert.deepEqual(errors,[])
  console.log('Print room, autosave and legacy offer passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
