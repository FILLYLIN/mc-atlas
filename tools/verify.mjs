// Offline consistency checks against the published index and console captures.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import chapters from './chapters.mjs'

process.chdir(fileURLToPath(new URL('..', import.meta.url)))
global.window=global
for(const name of ['meta','mechanisms','roles','objects','members','trials']) await import('../assets/data/'+name+'.js')
await import('../assets/models.js')
const {pulse,piston,armor,water,blast,portal}=MC_MODELS
const log=key=>MC_TRIALS[key].flatMap(step=>step.log).join('\n')
for(const steps of Object.values(MC_TRIALS)){
  for(const {commands,log:lines} of steps){
    for(const cmd of commands.filter(s=>s.includes('run say PASS-'))){
      assert(lines.some(line=>line.endsWith(cmd.split('say ')[1])),cmd)
    }
  }
}
assert.deepEqual(pulse(3,1),{start:6,end:12,dark:16})
assert.equal(pulse(3,9).end,15)
const values=key=>Array.from(log(key).matchAll(/following (?:entity|block) data: ([\d.]+)/g),m=>Number(m[1]))
assert.deepEqual(values('armor'),[[0,0,false],[20,0,false],[20,8,false],[20,8,true]].map(args=>+armor(9,...args).health.toFixed(2)))
assert.deepEqual(values('piston'),[piston(12,1).stored,piston(12,2).stored])
assert.equal(piston(12,3).state,'stone')
assert.equal(piston(13,3).state,'blocked')
assert.deepEqual(values('furnace'),[41,41,41,39,0,42,37,0,43,35,0,44])
assert.equal(water(7,Infinity),1)
assert.equal(water(8,Infinity),0)
assert.equal(water(14,7),1)
assert.equal(blast(3,.5,1200,0).remaining<0,true)
assert.deepEqual(portal(800,70,-1,false),{x:100,y:70,z:-1,radius:16})
assert.match(log('tnt'),/Test passed\. Count: 1\b/)
assert.equal(MC_ROLES.length,MC_META.stats.classes)
let methods=0,fields=0
for(const r of MC_ROLES){
  const mem=MC_MEMBERS[r.f]||[]
  assert.equal(mem.length,r.n,r.f)
  for(const [name,line,k] of mem){
    assert(name && line>0,r.f)
    if(k==='m'||k==='c')methods++
    else fields++
  }
}
assert.equal(methods,MC_META.stats.methods)
assert.equal(fields,MC_META.stats.fields)
// Cross-check the static lookup, hints and detail shards against the original data.
global.MC={}
await import('../assets/search.js')
await import('../assets/data/lookup.js')
await import('../assets/data/symbols.js')
const types=MC.search.getTypes()
assert.equal(types.length,MC_ROLES.length)
for(const [kind,entries] of Object.entries(MC_OBJECTS)){
  for(const {ix,id} of entries) assert.deepEqual(MC_LOOKUP.registry[ix],[kind,id])
}
for(const r of types){
  const size=MC_LOOKUP.chunkSize
  const page=Math.floor(r.i/size)
  if(r.i%size===0)await import('../assets/data/detail/'+page+'.js')
  const original=MC_ROLES[r.i]
  const members=MC_MEMBERS[r.f]||[]
  const {f,pk,role,layer,n,k,p,l,ext,ifc,regs}=original
  assert.deepEqual([r.f,r.pk,r.role,r.layer,r.n,r.regs],[f,pk,role,layer,n,regs?.map(g=>g.ix)])
  assert.equal(r.methods,members.filter(m=>m[2]==='m'||m[2]==='c').length)
  const detail=MC_DETAILS[page][r.i%size]
  assert.deepEqual([detail.k,detail.p,detail.l,detail.ext,detail.ifc,detail.regs,detail.members],[k,p,l,ext,ifc,regs,members])
  assert.equal(MC_SYMBOLS[r.i],members.map(([name,line,kind])=>name+':'+kind+line).join(' '))
}
for(const [q,scope] of [['pistonbaseblock.checkifextend','methods'],['getdamageafterabsorb()',''],['tick','fields']]){
  const actual=[],expected=[]
  for(const r of types){
    for(const hit of MC.search.hits(r,q,scope,2)) actual.push([r.f,...hit])
    const entries=(MC_MEMBERS[r.f]||[]).filter(([name,,k])=>{
      const method=k==='m'||k==='c'
      if(scope && method!==(scope==='methods')) return false
      const key=q.includes('.') ? r.f+'.'+name : name
      return key.toLowerCase().includes(q.replace(/\(\)$/,''))
    })
    for(const m of entries.slice(0,2))expected.push([r.f,...m.slice(0,3)])
  }
  assert(expected.length>0)
  assert.deepEqual(actual,expected)
}
assert.equal(MC_CHAPTERS.length,chapters.length)
let links=0
const pages=['index','classes','objects','mechanisms','tests','method',...chapters.map(c=>'mechanisms/'+c.id)]
for(const name of pages){
  const html=fs.readFileSync(name+'.html','utf8')
  for(const [,raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(raw.startsWith('https:')||raw.startsWith('#'))continue
    const link=new URL(raw.replaceAll('&amp;','&'),'https://test.invalid/'+name+'.html')
    assert(fs.existsSync(path.normalize(link.pathname.slice(1))),raw)
    const owner=link.searchParams.get('class')
    if(owner){
      const line=Number(link.searchParams.get('line'))
      assert(MC_MEMBERS[owner].some(m=>m[1]===line),raw)
      links++
    }
  }
}
for(const c of MC_CHAPTERS){
  assert(fs.existsSync('assets/art/'+c.art+'.webp'))
  assert(fs.existsSync('assets/art/preview/'+c.art+'.webp'))
  if(c.trial && c.trial!=='legacy')assert(MC_TRIALS[c.trial])
}
console.log(`${pages.length} pages, ${links} member links, ${methods+fields} symbols, ${Object.keys(MC_TRIALS).length-1} trial groups OK`)
