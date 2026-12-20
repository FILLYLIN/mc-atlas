// Convert the existing symbol dump to searchable declarations, excluding method bodies.
import {readFileSync, writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
const {classes} = JSON.parse(readFileSync(resolve(process.argv[2] || '.', 'index/26.3/symbols.json'), 'utf8'))
const index = {}
for (const {f, mem} of classes) {
  if (!mem.length) continue
  index[f] = mem.map(m => [
    m.n, m.l, m.k[0],
    m.k === 'method' || m.k === 'constructor'
      ? [m.r, '(' + m.pa.replace(/\bfinal /g, '') + ')'].join('').trim()
      : m.t || ''
  ])
}
writeFileSync(new URL('../assets/data/members.js', import.meta.url), 'window.MC_MEMBERS = ' + JSON.stringify(index) + ';\n')
