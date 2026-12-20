// The lookup table, symbol hints and detail pages use the same type order.
import fs from 'node:fs'

export function buildSearch(roles, members, objects) {
  const out='assets/data/'
  const chunkSize=256
  const packages=[...new Set(roles.map(r=>r.pk))]
  const labels=[...new Map(roles.map(r=>[r.layer+' '+r.role,[r.layer,r.role]])).values()]
  const registry=[]
  for(const [kind,entries] of Object.entries(objects)){
    for(const {ix,id} of entries) registry[ix]=[kind,id]
  }

  const types=[],symbols=[]
  fs.mkdirSync(out+'detail',{recursive:true})
  for(let start=0;start<roles.length;start+=chunkSize){
    const chunk=[]
    for(const r of roles.slice(start,start+chunkSize)){
      const list=members[r.f]||[]
      const count=list.filter(m=>m[2]==='m'||m[2]==='c').length
      const label=labels.findIndex(([layer,role])=>r.layer===layer&&r.role===role)
      const type=[packages.indexOf(r.pk),r.f.slice(r.pk.length+1),label,r.n,count]
      if(r.regs) type.push(r.regs.map(g=>g.ix))
      types.push(type)
      // Whitespace separates Java identifiers. Keep line and kind for search hints.
      symbols.push(list.map(([name,line,kind])=>{
        if(!/^[a-zA-Z0-9_$]+$/.test(name))throw Error(name)
        return name+':'+kind+line
      }).join(' '))
      const {k,p,l,ext,ifc,regs}=r
      chunk.push({k,p,l,ext,ifc,regs,members:list})
    }
    const page=start/chunkSize
    fs.writeFileSync(out+'detail/'+page+'.js',`window.MC_DETAILS[${page}]=${JSON.stringify(chunk)};\n`)
  }
  fs.writeFileSync(out+'lookup.js','window.MC_LOOKUP='+JSON.stringify({packages,labels,registry,types,chunkSize})+';\n')
  fs.writeFileSync(out+'symbols.js','window.MC_SYMBOLS='+JSON.stringify(symbols)+';\n')
}
