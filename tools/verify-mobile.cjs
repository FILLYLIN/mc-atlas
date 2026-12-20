// Optional mobile regression check. Use Playwright Core and a locally installed Chromium browser.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const {pathToFileURL} = require('node:url')
const {gzipSync} = require('node:zlib')
const {createServer} = require('node:http')
const {chromium} = require('playwright-core')
const root = path.resolve(process.env.ATLAS_PREVIEW_ROOT || path.join(__dirname,'..'))
const reportOnly = process.argv.includes('--measure')
const mime = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp'}
const server = createServer((req,res)=>{
  const url = new URL(req.url,'http://localhost').pathname
  const ext = path.extname(url)
  const file=path.join(root,url)
  if(!mime[ext] || !/^\/(?:[\w-]+\.html|(?:assets|mechanisms)\/[\w./-]+)$/.test(url) || !fs.existsSync(file)){
    res.writeHead(404).end()
    return
  }
  const data=fs.readFileSync(file)
  const compressed=ext!=='.webp'
  res.setHeader('Content-Type',mime[ext])
  if(compressed)res.setHeader('Content-Encoding','gzip')
  res.end(compressed?gzipSync(data):data)
})

async function run(){
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  const base='http://127.0.0.1:'+server.address().port+'/'
  const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'})
  try{
    const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true})
    const errors=[]
    page.on('pageerror',err=>errors.push(err.message))
    page.on('response',r=>{if(!r.ok())errors.push(r.url()+' '+r.status())})
    await page.addInitScript(()=>{
      new PerformanceObserver(list=>window.lastPaint=list.getEntries().at(-1).startTime).observe({type:'largest-contentful-paint',buffered:true})
      window.tasks=[]
      window.shifts=0
      window.moved=[]
      new PerformanceObserver(list=>list.getEntries().forEach(e=>window.tasks.push([Math.round(e.startTime),Math.round(e.duration)]))).observe({type:'longtask',buffered:true})
      new PerformanceObserver(list=>list.getEntries().forEach(e=>{
        if(e.hadRecentInput)return
        window.shifts+=e.value
        window.moved.push(...e.sources.map(s=>s.node?.id||s.node?.className||s.node?.nodeName))
      })).observe({type:'layout-shift',buffered:true})
      document.addEventListener('click',e=>{window.tapTarget=e.target.nodeName},true)
    })
    const cdp=await page.context().newCDPSession(page)
    await cdp.send('Network.enable')
    await cdp.send('Network.setCacheDisabled',{cacheDisabled:true})
    await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:120,downloadThroughput:200000,uploadThroughput:100000})
    await cdp.send('Emulation.setCPUThrottlingRate',{rate:4})
    const files=process.argv.includes('--home')?['index.html']:['index.html','classes.html','mechanisms.html','objects.html']
    if(process.argv.includes('--repeat')) files.push(...files,...files)
    for(const file of process.argv.includes('--touch-only')?[]:files){
      await page.goto(base+file,{waitUntil:'load',timeout:60000})
      if(file==='index.html' || file==='mechanisms.html'){
        await page.waitForFunction(()=>document.querySelector('.topic img')?.naturalWidth>0)
      }
      await page.waitForLoadState('networkidle')
      await page.waitForFunction(()=>window.lastPaint>0)
      const metrics=await page.evaluate(()=>{
        const requests=performance.getEntriesByType('resource')
        const nav=performance.getEntriesByType('navigation')[0]
        return {
          gzipKB:Math.round([...requests,nav].reduce((n,r)=>n+r.encodedBodySize,0)/1000),
          fcp:Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime),
          lcp:Math.round(window.lastPaint),load:Math.round(nav.loadEventEnd),
          shifts:+window.shifts.toFixed(3),
          moved:window.moved,
          heavy:requests.filter(r=>r.encodedBodySize>100000).map(r=>r.name.split('/').pop())
        }
      })
      await page.locator('.menu').tap()
      const open=await page.locator('#nav').isVisible()
      console.log(file,JSON.stringify(metrics),'touch',await page.evaluate(()=>window.tapTarget),'open',open)
      if(process.argv.includes('--timing'))console.log(await page.evaluate(()=>performance.getEntriesByType('resource').map(r=>[r.name.split('/').pop(),Math.round(r.startTime),Math.round(r.responseEnd)])))
      if(process.argv.includes('--timing'))console.log(await page.evaluate(()=>window.tasks))
      if(!reportOnly){
        assert(open,file)
        assert(!await page.evaluate(()=>performance.getEntriesByType('resource').some(r=>/\/(members|roles|symbols)\.js/.test(r.name))))
        assert(metrics.gzipKB<350,'unexpected initial download: '+file)
      }
    }
    if(reportOnly)return
    await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1})
    await cdp.send('Emulation.setCPUThrottlingRate',{rate:1})
    page.setDefaultTimeout(6000)
    const menu=page.locator('.menu')
    const capture=async name=>{
      if(!process.argv.includes('--screenshots')) return
      const folder=path.join(require('node:os').tmpdir(),'mc-atlas-preview')
      fs.mkdirSync(folder,{recursive:true})
      await page.screenshot({path:path.join(folder,name+'.png'),scale:'css'})
    }
    const check=async open=>{
      assert.equal(await menu.getAttribute('aria-expanded'),String(open))
      assert.equal(await page.locator('#nav').isVisible(),open)
    }
    for(const [width,height] of [[320,568],[390,844],[844,390],[768,1024]]){
      await page.setViewportSize({width,height})
      await page.goto(base+'index.html')
      if(width===390)await capture('mobile-home')
      await menu.tap()
      await check(true)
      if(width===390 || width===844)await capture('mobile-menu-'+width)
      await menu.tap()
      await check(false)
      await menu.tap({position:{x:4,y:6}})
      await check(true)
      await page.keyboard.press('Escape')
      await check(false)
      await menu.tap()
      await page.locator('#nav a').last().tap()
      await page.waitForURL('**/method.html')
      await check(false)
      await page.goto(base+'mechanisms/piston.html')
      assert(await page.evaluate(()=>getComputedStyle(document.querySelector('.chapter-hero')).backgroundImage.includes('preview/piston.webp')))
      await menu.tap()
      await check(true)
      await page.locator('#nav a').first().tap()
      await page.waitForURL('**/index.html')
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
      console.log(width+'x'+height,'navigation passed')
    }
    await page.setViewportSize({width:390,height:844})
    await menu.tap()
    await page.touchscreen.tap(20,475)
    await page.waitForURL('**/index.html')
    await check(false)
    await page.locator('#find').tap()
    await page.waitForTimeout(300)
    assert(!await page.evaluate(()=>performance.getEntriesByType('resource').some(r=>/\/(lookup|symbols|members|roles|objects)\.js/.test(r.name))))
    await page.locator('#find').fill('活塞')
    await page.locator('#suggestions a[href*="objects.html"]').first().waitFor()
    assert(!await page.evaluate(()=>window.MC_SYMBOLS!==undefined))
    await page.locator('#find').fill('getDamageAfterAbsorb')
    await page.locator('#suggestions a').filter({hasText:'CombatRules.getDamageAfterAbsorb'}).first().tap()
    await page.waitForURL('**/classes.html?**')
    await page.locator('.member.hit').first().waitFor()
    assert.match(await page.locator('.member.hit').first().innerText(),/getDamageAfterAbsorb/)
    assert(!await page.evaluate(()=>window.MC_SYMBOLS!==undefined))
    await capture('mobile-detail')
    await page.locator('.drawer-close').tap()
    await page.locator('#q').fill('checkIfExtend')
    await page.locator('#classRows tr[data-fq$=".PistonBaseBlock"]').tap()
    await page.locator('.member.hit').first().waitFor()
    await page.locator('.drawer-close').tap()
    await page.locator('#q').fill('')
    await page.locator('#roleSelect').selectOption({label:await page.locator('#roleSelect optgroup option').first().innerText()})
    await page.locator('#classRows tr[data-fq]').first().waitFor()
    await page.waitForFunction(()=>document.querySelector('#classRows .badge')?.textContent===document.querySelector('#roleSelect').value)
    await page.goto(base+'objects.html')
    await page.locator('#objMore').tap()
    assert.equal(await page.locator('#objRows tr').count(),48)
    await page.locator('#objRows tr').first().tap()
    await page.locator('#drawer .detail').waitFor()
    await page.locator('.drawer-close').tap()
    await menu.tap()
    await check(true)
    await page.setViewportSize({width:1200,height:800})
    await page.waitForFunction(()=>document.querySelector('.menu').getAttribute('aria-expanded')==='false')
    assert(await page.locator('#nav').isVisible())
    await page.goto(base+'classes.html')
    await page.locator('.rail-item').nth(1).click()
    assert(await page.locator('#roleSelect').inputValue())
    await page.setViewportSize({width:390,height:844})
    await check(false)
    await page.goto(base+'mechanisms.html')
    await page.locator('#chapters .topic').last().scrollIntoViewIfNeeded()
    await page.waitForFunction(()=>document.querySelector('#chapters .topic:last-child img').naturalWidth>0)
    await page.locator('#groups button').nth(1).tap()
    await page.waitForFunction(()=>document.querySelector('#chapters .topic img').naturalWidth>0)
    // The menu must work before the catalog arrives. Closing a pending detail must be final.
    const hold=async pattern=>{
      let release
      const gate=new Promise(resolve=>{release=resolve})
      await page.route(pattern,async route=>{await gate; await route.continue()},{times:1})
      return release
    }
    const releaseTypes=await hold('**/data/lookup.js')
    await page.goto(base+'classes.html',{waitUntil:'commit'})
    await menu.tap()
    await check(true)
    await menu.tap()
    await check(false)
    releaseTypes()
    await page.waitForLoadState('load')
    const releaseDetails=await hold('**/data/detail/*.js')
    await page.locator('#classRows tr[data-fq]').first().tap()
    await page.locator('#drawerBody [role=status]').waitFor()
    await page.locator('.drawer-close').tap()
    releaseDetails()
    await page.waitForFunction(()=>window.MC_DETAILS[0])
    assert(!await page.locator('#drawer').isVisible())
    await page.goto(pathToFileURL(path.join(root,'classes.html')).href+'?q=checkifextend')
    await page.locator('#classRows tr[data-fq$=".PistonBaseBlock"]').tap()
    await page.locator('.member.hit').first().waitFor()
    assert.deepEqual(errors,[])
    console.log('touch search, detail, role selection, rotation, lazy loading and file:// passed')
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e); process.exitCode=1}).finally(()=>server.close())
