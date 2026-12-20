import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import chapters from './chapters.mjs'
import {buildSearch} from './build-search.mjs'
process.chdir(fileURLToPath(new URL('..',import.meta.url)))
global.window = global
await import('../assets/data/members.js')
await import('../assets/data/objects.js')
await import('../assets/data/roles.js')
buildSearch(MC_ROLES,MC_MEMBERS,MC_OBJECTS)
const gtmc = JSON.parse(fs.readFileSync('tools/gtmc.json','utf8'))
const slugs=['block-update/update-concepts','block-update/continuous-updates',
  ...['leafandscaffolding','tick-timing','intra-tick-timing','scheduled-ticks','block-events','block-entities','pistons'].map(id=>'micro-timing/'+id),
  ...['entity-motion-basics','entity-move-collision','entity-external-forces','entity-living-motion','entity-specific-analysis'].map(id=>'entity-motion-intro/'+id),
  'instant-components/rails','instant-components/copper-bulb']
gtmc.forEach((a,i)=>a.url='https://www.techmc.wiki/zh/articles/'+slugs[i])
const reading={
  'block-update':[0,1], 'scheduled-tick':[5,3], 'micro-timing':[4,6,2], piston:[8,6,7],
  'block-entity':[7], 'entity-motion':[9,10,11,12], 'instant-components':[15], rail:[14], tnt:[8,13], explosion:[11]
}
const ids=Object.keys(MC_MEMBERS)
const overloads = {
  'TntBlock.prime':'LivingEntity source',
  'AbstractFurnaceBlockEntity.getTotalCookTime':'RecipeHolder'
}
for(const c of chapters){
  c.steps=c.steps.map(([title,name,text])=>{
    const [owner,method]=name.split('.')
    const matches=ids.filter(f=>f.endsWith('.'+owner) && MC_MEMBERS[f].some(x=>x[0]===method))
    if(matches.length!==1)throw Error(name)
    const fq=matches[0]
    const declarations=MC_MEMBERS[fq].filter(x=>x[0]===method && x[3].includes(overloads[name]||''))
    if(declarations.length!==1)throw Error('Ambiguous method: '+name)
    const line=declarations[0][1]
    return {title,name,text,fq,line}
  })
  if(c.object && !MC_OBJECTS[c.kind||'blocks'].some(o=>o.id==='minecraft:'+c.object))throw Error(c.object)
}
function write(file,s){fs.writeFileSync(file,s.trim().replace(/[ \t]+$/gm,'')+'\n')}
write('assets/data/mechanisms.js','window.MC_CHAPTERS = '+JSON.stringify(chapters.map(({id,title,summary,art,tag,group,trial,object,steps})=>({
  id,title,summary,art,tag,group,trial,object,methods:steps.map(s=>s.name),classes:[...new Set(steps.map(s=>s.fq))]
})),null,2)+';')
const topicLink = (c,b='')=>`<a href="${b}mechanisms/${c.id}.html">${c.tag}</a>`
for (const [i,c] of chapters.entries()){
  const related=(reading[c.id]||[]).map(j=>['GTMC · '+gtmc[j].title,gtmc[j].url]).concat(c.refs||[])
  const next=chapters[(i+1)%chapters.length]
  write('mechanisms/'+c.id+'.html',`<!doctype html>
<html lang="zh-CN" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${c.title} · MC Atlas</title>
<meta name="description" content="${c.summary}">
<link rel="icon" href="../assets/art/mark.svg">
<link rel="stylesheet" href="../assets/tables.css">
<link rel="stylesheet" href="../assets/theme.css">
<script defer src="../assets/shell.js"></script>
<script defer src="../assets/site.js"></script>
</head>
<body data-page="mechanisms" data-base="../">
<main class="wrap reading">
  <nav class="crumbs"><a href="../mechanisms.html">机制研究</a> / ${c.group} / ${c.tag}</nav>
  <div class="reader">
    <article>
      <header class="chapter-hero" style="--full:url(../assets/art/${c.art}.webp);--preview:url(../assets/art/preview/${c.art}.webp)">
        <div class="kicker">JAVA 26.3 &nbsp; / &nbsp; ${c.tag}</div><h1>${c.title}</h1>
      </header>
      <p class="intro">${c.summary}</p>
      <section class="observations"><h2>${c.evidence || (c.trial?'服务器读数'+(c.id==='tnt'?'与待验证条件':''):'推演样例')}</h2>
        <div class="table-wrap"><table><thead><tr>${c.columns.map(x=>`<th>${x}</th>`).join('')}</tr></thead>
        <tbody>${c.rows.map(row=>`<tr>${row.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
        <div class="links">${c.trial?`<a href="../tests.html#record-${c.trial}">${c.trial==='legacy'?'查看原始日志':'实验命令与读数'} →</a>`:''}
        ${c.lab?`<a href="../tests.html#${c.lab}">调整参数 →</a>`:''}
        ${c.object?`<a href="../objects.html?kind=${c.kind||'blocks'}&amp;id=minecraft:${c.object}">${c.object} ↗</a>`:''}</div>
      </section>
      <h2>源码追踪</h2>
      ${c.steps.map(({title,name,text,fq,line},j)=>`<section class="trace" id="s${j}"><h3>${title}</h3>
        <a class="symbol" href="../classes.html?class=${fq}&amp;line=${line}">${name} <span>L${line} ↗</span></a>
        <p>${text}</p></section>`).join('\n      ')}
      <section class="verify" id="verify"><h2>${c.trial==='tnt'?'验证边界':'对照与复现'}</h2><p>${c.check}</p></section>
      ${related.length?`<h2>延伸阅读</h2><div class="references">${related.map(([name,url])=>`<a href="${url}" target="_blank" rel="noopener">${name} ↗</a>`).join('')}</div>`:''}
      <a class="next" href="${next.id}.html">下一篇 &nbsp; ${next.title} →</a>
    </article>
    <aside class="outline"><strong>本篇目录</strong>
      ${c.steps.map(({title},j)=>`<a href="#s${j}">0${j+1}　${title}</a>`).join('')}
      <a href="#verify">对照与复现</a>
      <strong>同类研究</strong>
      ${chapters.filter(x=>x.group===c.group&&x!==c).map(x=>topicLink(x,'../')).join('')}
      <a href="../mechanisms.html">全部机制 →</a>
    </aside>
  </div>
</main>
</body>
</html>`)
}
const referenceList=gtmc.map(a=>`<a target="_blank" rel="noopener" href="${a.url}"><b>${a.title} ↗</b><span>${a.summary}</span></a>`).join('\n')
write('assets/data/reading.js', 'window.MC_READING = '+JSON.stringify(referenceList)+';')
