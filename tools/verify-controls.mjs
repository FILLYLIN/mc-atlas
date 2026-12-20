// Exercise the DOM event handlers in Node, without browser automation.
import assert from 'node:assert/strict'
import {setTimeout as wait} from 'node:timers/promises'
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('..',import.meta.url)))
global.window=global
for (const script of ['data/meta','data/members','data/mechanisms','data/trials','models','data/reading']) await import('../assets/'+script+'.js')
global.MC={esc:String,searchShortcut(){},debounce:fn=>fn}
const fields=[]
const form={querySelectorAll:()=>fields,checkValidity:()=>true,addEventListener(){}}
const el=()=>({children:[],append(child){this.children.push(child)},setAttribute(){},click(){this.onclick()},addEventListener(){}})
const ids={
  find:{form},phases:el(),phaseDetail:el(),picks:el(),world:el(),
  benchTabs:{getBoundingClientRect:()=>({top:100})},trials:el()
}
const results=el()
ids.bench={
  set innerHTML(markup){
    fields.length=0
    for(const [_,type,value] of markup.matchAll(/<input type="([^"]+)"[^>]*?value="([^"]+)"|<select>/g)){
      fields.push({type,previousElementSibling:{},value:value||'0'})
    }
  },
  querySelector:tag=>tag==='form'?form:results
}
const scenes=[el(),el()]
const view={style:{}}
const hero={dataset:{},querySelector:()=>view}
global.document={
  querySelector:s=>s==='.panorama'?hero:el(),
  querySelectorAll:s=>s==='.scenes button'?scenes:[],
  createElement:el,
  getElementById:key=>ids[key],
  addEventListener(){}
}
global.location={hash:'#armor'}
let onNavigate
global.addEventListener=(event,cb)=>{if(event==='hashchange')onNavigate=cb}
await import('../assets/catalog.js')
await import('../assets/home.js')
assert.equal(ids.phases.children.length,6)
for (const button of ids.phases.children){
  button.click()
  const html=ids.phaseDetail.innerHTML
  const [,fq,line]=html.match(/class=([\w.]+)&line=(\d+)/)
  const method=MC_MEMBERS[fq].find(m=>m[1]===+line)
  assert(method && html.includes('.'+method[0]+' · L'+line))
  assert(fs.existsSync(html.match(/href="(mechanisms\/[^"]+)"/)[1]))
  assert(MC_READING.includes(html.match(/href="(https:[^"]+)"/)[1]))
}
for(let i=0;i<7;i++){
  scenes[1].click()
  assert(fs.existsSync(view.style.backgroundImage.slice(4,-1)))
}
assert.equal(ids.world.textContent,'主世界')
await import('../assets/tests.js')
assert.match(results.innerHTML,/16\.58/)
fields[0].value='10'
form.oninput()
assert.match(results.innerHTML,/16\.00/)
// Native form reset fires the event before restoring form control values.
form.onreset()
fields[0].value='9'
await wait(5)
assert.match(results.innerHTML,/16\.58/)
assert.equal(fields[0].previousElementSibling.value,'9')
for(const [name,sample] of Object.entries({armor:'16.58',pulse:'第 12 刻关闭',piston:'正在移动',water:'第 7 格',portal:'100, 70, -1',blast:'破坏候选集'})){
  location.hash='#'+name
  onNavigate()
  assert(results.innerHTML.includes(sample),name)
}
for(const record of Object.keys(MC_TRIALS))assert(ids.trials.innerHTML.includes('id="record-'+record+'"'))
console.log('6 timeline links, 7 scenes, 6 models, reset and trial navigation OK')
