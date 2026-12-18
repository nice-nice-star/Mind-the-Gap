const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(process.cwd()+'/Mind the Gap.html').href
;(async()=>{
 const {script,newRun}=await import('../src/story.ts')
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--disable-dev-shm-usage']})
 try{
 const p=await browser.newPage({viewport:{width:1440,height:900}}),errors=[]
 p.on('pageerror',e=>{errors.push(e);console.error(e)})
 p.setDefaultTimeout(12000)
 const btn=name=>p.getByRole('button',{name,exact:true})
 const click=name=>btn(name).click()
 const shot=async name=>{await p.mouse.move(0,0);await p.waitForTimeout(250);await p.screenshot({path:'/tmp/office-'+name+'.jpg',quality:88})}
 const checkArt=async pseudo=>assert(await p.locator('.stillFrame').evaluate((el,pseudo)=>getComputedStyle(el,pseudo).backgroundImage.startsWith('url("data:image/'),pseudo))
 const start=async()=>{await click('New game');await p.locator('.routes button').first().click()}
 await p.goto(url);await start();await p.locator('.play .next').waitFor()
 assert.equal(await p.locator('.office').count(),0)
 const s=newRun(false)
 s.name='Francis Taylor'
 const picks={'D5.FORM':'Reverse','D7.MOTION':'B','D5.VISIT':'Signatures'}
 for(const day of ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']){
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
 s.at--
 await p.evaluate(s=>new Promise((resolve,reject)=>{
  const req=indexedDB.open('greyford-monday',1)
  req.onsuccess=()=>{const tx=req.result.transaction('game','readwrite');tx.objectStore('game').put(s,'slot0');tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error)}
 }),s)
 await p.reload();await click('Continue');await p.locator('.play .next').click();await click('Return to title')
 await start();await click('Confirm');await p.locator('.office h2').waitFor();await shot('intro')
 await click('Enable sound');await click('Continue');await shot('pair');await checkArt(null)
 await p.setViewportSize({width:390,height:844});await shot('mobile');await checkArt('::before')
 await click('Continue');await shot('vale-phone')
 await p.waitForTimeout(400);await p.reload();await click('Continue')
 assert.match(await p.locator('.captions').innerText(),/safest kind/)
 await p.setViewportSize({width:1440,height:900})
 await shot('vale');await click('Continue');await shot('bell')
 const transcript=await p.evaluate(async()=>{
  const words=[]
  for(let i=0;i<100;i++){
   if(document.querySelector('.dossier'))return words.join(' ')
   words.push(document.querySelector('.captions').innerText)
   document.querySelector('.continueOffice').click()
   await Promise.resolve()
  }
  throw Error('Missing dossier')
 })
 assert.match(transcript,/Against demolition/)
 assert.match(transcript,/public health/)
 assert.match(transcript,/Civil Service/)
 const file=await p.locator('.dossier').innerText()
 assert.match(file,/Francis Taylor/);assert.match(file,/TRIAL 02/)
 await shot('file');await click('Continue');await click('Monday · Welcome, Citizen')
 await p.locator('.play .next').waitFor()
 assert.match(await p.locator('.reading').innerText(),/card still warm/)
 await click('Menu');await click('Return to title')
 await click('New game');await p.locator('.routes button').last().click();await click('Enrol & begin');await click('Confirm');await click('Skip scene')
 await p.locator('.play .next').waitFor()
 assert.equal(await p.locator('.office').count(),0)
 assert.equal(errors.length,0);console.log('Cold open browser checks passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
