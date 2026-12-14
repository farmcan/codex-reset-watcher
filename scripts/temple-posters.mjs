// Capture the actual WebGL scene for loading and browsers without WebGL.
// No Worker, accounts, API calls, or production writes.
import { chromium } from 'playwright'
import { readFile, writeFile } from 'node:fs/promises'

const browser=await chromium.launch(process.env.CHROME ? {channel:'chrome'} : {})
try{
  const page=await browser.newPage()
  const devtools=await page.context().newCDPSession(page)
  await page.route('**/*',async route=>{
    const file=new URL(route.request().url()).pathname.slice(1)
    if(['world.mjs','brush.woff2'].includes(file)){
      return route.fulfill({contentType:file.endsWith('mjs')?'text/javascript':'font/woff2',body:await readFile('public/temple/'+file)})
    }
    if(file)return route.abort()
    return route.fulfill({contentType:'text/html',body:`<!doctype html>
      <style>@font-face{font-family:TempleBrush;src:url(brush.woff2)}
      canvas{position:fixed;inset:0;width:100%;height:100%}</style>
      <canvas id="sky"></canvas><canvas id="court"></canvas>
      <script type="module">
        import {startWorld,createFish} from './world.mjs'
        await document.fonts.load('120px TempleBrush','重置寺')
        if(location.search)createFish(court)
        else startWorld({canvas:court,sky,spots:document.body}).pause(true)
        document.documentElement.dataset.ready='yes'
      </script>`})
  })
  for(const [name,width,height] of [['courtyard',1600,1000],['courtyard-mobile',780,1688],['fish',860,570]]){
    await page.setViewportSize({width,height})
    const fish=name==='fish'
    await page.goto('http://localhost/'+(fish?'?fish':''))
    await page.waitForSelector('html[data-ready]')
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
    if(fish)await devtools.send('Emulation.setDefaultBackgroundColorOverride',{color:{r:0,g:0,b:0,a:0}})
    const {data}=await devtools.send('Page.captureScreenshot',{format:'webp',quality:fish?90:84})
    await writeFile('public/temple/'+name+'.webp',Buffer.from(data,'base64'))
  }
}finally{await browser.close()}
