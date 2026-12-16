import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'

const origin=new URL(process.env.TEMPLE_ORIGIN||'http://127.0.0.1:18989')
const local=['localhost','127.0.0.1'].includes(origin.hostname)
const snapshot=origin.hostname.endsWith('github.io')
const dir='.wrangler/accept-temple/'+origin.hostname
await mkdir(dir,{recursive:true})
const browser=await chromium.launch({channel:'chrome',args:['--mute-audio']})
const errors=[]
try{
 const page=await browser.newPage({viewport:{width:1440,height:900}})
 page.setDefaultTimeout(local?18000:45000)
 page.on('pageerror',err=>errors.push(err.message))
 page.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,260))})
 const url=(s='')=>new URL(s,origin).href
 if(!local){
   // Only exercise read paths on a deployed site, even for anonymous visit totals.
   await page.route('**/*',async r=>{
     const req=r.request()
     if(['GET','HEAD'].includes(req.method()))return r.continue()
     if(req.url().endsWith('/api/engagement/visit')){
       return r.fulfill({response:await page.request.get(url('/api/engagement'))})
     }
     errors.push('Unexpected write: '+new URL(req.url()).pathname)
     return r.abort()
   })
 }
 const click=sel=>page.locator(sel).first().click()
 const present=sel=>page.locator(sel).first().waitFor({state:'visible'})
 const room=id=>present('dialog[open][data-room="'+id+'"] #room-body > :visible')
 const close=async()=>{await click('dialog [data-act="close"]');await page.locator('dialog').waitFor({state:'hidden'})}
 async function shot(name){
   await page.waitForTimeout(name==='bell'?1250:500)
   await page.screenshot({path:dir+'/'+name+'.jpg',quality:93})
 }
 let worldRequests=0
 page.on('request',r=>{if(new URL(r.url()).pathname.endsWith('/temple/world.mjs'))worldRequests++})
 async function classic(path){
   await page.goto(url(path),{waitUntil:'domcontentloaded'})
   assert.ok(await page.locator('html.classic .hero-visual').isVisible(),(path||'/')+' should show the dashboard')
   assert.equal(await page.locator('#monastery').count(),0)
   await present('#enter-temple')
 }
 await classic('')
 await shot('classic')
 // A past visit to a preview used to opt users in on every later visit.
 await page.evaluate(()=>localStorage.setItem('watcher-view','temple'))
 await classic('#subscribe')
 await classic('en/')
 await classic('?view=unknown')
 assert.equal(worldRequests,0,'normal visits should not download the 3D scene')
 await click('#enter-temple')
 await present('#monastery.live')
 await page.waitForFunction(()=>document.querySelector('.votive span')?.textContent)
 await shot('home')
 console.log('Start',origin.hostname,await page.locator('.inscription').innerText())
 const pin=page.locator('.pins [data-open=wish]')
 const x=(await pin.boundingBox()).x
 await page.mouse.move(860,650);await page.mouse.down()
 await page.mouse.move(1030,650,{steps:6});await page.mouse.up()
 await page.waitForTimeout(500)
 assert.ok(Math.abs(x-(await pin.boundingBox()).x)>10,'drag changes viewpoint')
 await click('[data-act=home]')
 await click('.temple-nav [data-open=wish]');await room('wish')
 await present('#strike.carved')
 if(local){
   const count=async()=> (await (await page.request.get(url('/api/engagement'))).json()).likes
   const before=await count()
   await click('#strike')
   await page.evaluate(()=>{for(let i=0;i<9;i++)document.querySelector('#strike').click()})
   await page.waitForFunction(async before=>(await (await fetch('/api/engagement')).json()).likes>=before+10,before)
   assert.equal(await count(),before+10)
   assert.equal(await page.locator('#whip-audio').evaluate(a=>a.currentTime),0)
   console.log('Local D1: 10 strikes = 10 wishes')
 }
 await shot('fish')
 await click('#fish [data-open=cat]');await room('cat')
 await present('dialog #cat-button img')
 await close()
 for(const key of ['signals','pedal','quota','subscribe']){
   await click('.temple-nav [data-open='+key+']');await room(key)
   if(key==='signals')await present('dialog #current-card')
   if(key==='pedal'){
     const title=await page.locator('.slip h3').textContent()
     await click('[data-act=draw]')
     assert.notEqual(title,await page.locator('.slip h3').textContent())
   }
   if(key==='quota')assert.match(await page.locator('#account a').first().getAttribute('href'),/quota/)
   if(key==='subscribe'){
     await shot('bell')
     for(const name of ['dingtalk','feishu','qq','rss']){
       await click('#join-'+name+' summary')
       await present('#join-'+name+' a')
     }
     assert.equal(await page.locator('#join-wechat [data-invite-live]:visible').count(),0)
   }
   await close()
 }
 await click('.pins [data-open=history]');await room('history')
 if(!local&&!snapshot)await present('#record-book a')
 await close()
 await click('[data-act=guide]');await room('menu')
 await click('#directory [data-open=sources]');await room('sources')
 await close()
 await click('.votive');await room('system');await present('#system-grid article')
 await close()
 await click('#to-classic')
 await present('html.classic .hero-visual')
 assert.equal(await page.locator('#monastery').count(),0)
 assert.equal(new URL(page.url()).searchParams.get('view'),'classic')
 await classic('')
 await click('#enter-temple')
 await present('#monastery.live')
 console.log('Classic default, stale preferences and both switches OK')
 await page.setViewportSize({width:390,height:844})
 await shot('mobile')
 await click('.pins [data-open=subscribe]');await room('subscribe')
 await click('#join-dingtalk summary')
 await present('#join-dingtalk a')
 assert.ok(await page.locator('#room-body').evaluate(n=>n.scrollWidth<=n.clientWidth+2))
 await close()
 await click('.temple-lang')
 await present('#monastery.live')
 await present('html[lang=en]')
 await click('.temple-nav [data-open=wish]');await room('wish')
 await close()
 await click('#to-classic');await present('html.classic .hero-visual')
 await click('#enter-temple');await present('#monastery.live')
 await classic('en/')
 await shot('classic-mobile-en')
 await classic('')
 await shot('classic-mobile')
 console.log('Mobile + English + returning from preview OK')
 await page.close()
 const fallback=await browser.newPage({viewport:{width:360,height:740}})
 fallback.setDefaultTimeout(10000)
 fallback.on('pageerror',e=>errors.push(e.message))
 await fallback.route('**/api/engagement**',r=>r.fulfill({json:{likes:0,visits:0,daily_visitors:0}}))
 await fallback.route('**/temple/world.mjs',r=>r.abort())
 await fallback.goto(url('?view=temple#join-feishu'))
 await fallback.locator('dialog #join-feishu a').first().waitFor()
 await fallback.keyboard.press('Escape')
 await fallback.locator('.pins [data-open=wish]').click()
 await fallback.locator('#strike').waitFor()
 assert.equal(await fallback.locator('.camera').isVisible(),false)
 console.log('No WebGL + direct links OK')
 assert.deepEqual(errors,[])
}finally{
 if(errors.length)console.error(errors)
 await browser.close()
}
