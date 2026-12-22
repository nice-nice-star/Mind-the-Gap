// Run after building with node --experimental-strip-types tests/hearing.cjs.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(process.cwd()+'/Mind the Gap.html').href
;(async()=>{
 const {script,newRun,presets}=await import('../src/story.ts')
 const s=newRun()
 s.points=presets.Reporter
 for(const day of ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']){
  s.choices.chapter=day
  for(let i=0;i<30;i++){
   const lines=script(s),b=lines.at(-1)
   s.at=lines.length-1
   if(!b.options||b.key==='D7.QUOTE')break
   const code=({thread4:'Pass','D4.VISIT':'Hall',proof4:'Reason','D7.WITNESS':'Oliver',opening7:'Reason'})[b.key]??b.options[0][0]
   if(b.key==='evening')s.post=Number(code)
   else s.choices[b.key]=code
  }
 }
 assert.equal(script(s)[s.at].key,'D7.QUOTE')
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
  const timer=p.locator('.timer7')
  const clock=()=>timer.innerText()
  assert.match(await clock(),/00:17/)
  assert.match(await p.locator('.options').innerText(),/Nerve 2/i)
  await p.keyboard.press('4')
  for(let i=0;i<5;i++)await p.locator('.next').click()
  const skip=p.getByRole('button',{name:'Skip silence'})
  await skip.waitFor()
  await p.waitForFunction(()=>document.querySelector('.timer7').textContent.includes('00:15'))
  await click('History')
  const paused=await clock()
  assert.match(await p.locator('dialog').innerText(),/two different promises/)
  await p.waitForTimeout(1300)
  assert.equal(await clock(),paused)
  await p.reload()
  await click('Continue')
  await skip.waitFor()
  assert.equal(await clock(),paused)
  await skip.click()
  assert.match(await clock(),/00:00/)
  s.choices['D7.QUOTE']='Nerve'
  s.at=script(s).findIndex(b=>b.hold)
  await seed(s)
  await skip.waitFor()
  const start=Date.now()
  await p.getByText(/red of its own accord/).waitFor({timeout:26000})
  assert(Date.now()-start>16000)
  assert.match(await clock(),/00:00/)
  assert.deepEqual(errors,[])
  console.log('Nerve · pause, autosave, skip and full silence passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
