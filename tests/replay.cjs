// Run with Playwright after npm run build. Each route starts in a clean profile.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(process.cwd()+'/Mind the Gap.html').href

async function week(browser,vi){
 const page=await browser.newPage({viewport:vi?{width:1280,height:720}:{width:360,height:780}})
 page.setDefaultTimeout(15000)
 const errors=[]
 page.on('pageerror',e=>{errors.push(e);console.error(e)})
 const button=name=>page.getByRole('button',{name,exact:true})
 const click=name=>button(name).click()
 await page.goto(url)
 await click('New game')
 await page.locator('.routes button').nth(vi?0:1).click()
 if(!vi)await click('Enrol & begin')
 assert(await button('Skip read').isDisabled())
 // Play all seven days, including the disappearing Echo prompts.
 await page.evaluate(async()=>{
  for(let i=0;i<800;i++){
   const end=document.querySelector('.end')
   if(end&&document.querySelector('.black'))return
   const choice=document.querySelector('.options button:enabled')
   const next=document.querySelector('dialog[open] .primary')||choice||document.querySelector('.next,.end .primary')
   if(!next)throw Error(document.body.innerText)
   if(next.closest('dialog')&&/was deferred|was carried|will pass/.test(document.querySelector('dialog').innerText))throw Error('Outcome leaked')
   next.click()
   await Promise.resolve()
   if(i%25===0)await new Promise(resolve=>setTimeout(resolve,10))
  }
  throw Error('Week did not end')
 })
 await click('Return to title')
 await button('Replay chapter').waitFor()
 await page.reload()
 await click('Replay chapter')
 assert.equal(await page.locator('dialog .menu button').count(),7)
 await click('Thursday')
 await click('Confirm')
 assert.match(await page.locator('.reading').textContent(),/Thursday/i)
 await click('Skip read')
 await page.locator('.options').waitFor()
 assert(await button('Skip read').isDisabled())
 await click('History')
 await click('Return to choice')
 await page.locator('.decision').last().click()
 await click('Confirm')
 await page.locator('.options').waitFor()
 assert.match(await page.locator('.reading').textContent(),/Monday/i)
 await click('History')
 await click('Return to choice')
 assert.equal(await page.locator('.decision').count(),0)
 await click('Close')
 await page.locator('.options button').nth(1).click()
 if(vi){
  assert.match(await page.locator('.reading').textContent(),/extension lead/)
  assert(await button('Skip read').isDisabled())
 }
 await click('Menu')
 await click('Return to title')
 await click('Replay chapter')
 await click('Monday')
 await click('Confirm')
 await click('Skip read')
 await page.locator('.options').waitFor()
 assert.deepEqual(errors,[])
 await page.close()
}
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome'})
 try{
  for(const vi of [true,false])await week(browser,vi)
  console.log('Replay checks passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
