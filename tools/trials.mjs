// Re-run with an existing, configured 26.3 test server. No changes to its save or settings.
import fs from 'node:fs'
import { resolve, join } from 'node:path'
import { tmpdir } from 'node:os'
import { spawn } from 'node:child_process'
import { setTimeout as sleep } from 'node:timers/promises'
import { createInterface } from 'node:readline'

const base = resolve(process.argv[2] || '.', 'work/26.3')
const jar = join(base, 'server.jar')
const eula = join(base, 'gametest/eula.txt')
if (!fs.existsSync(jar) || !/^eula=true\s*$/m.test(fs.readFileSync(eula,'utf8'))) throw Error('需要已配置的 26.3 测试服')
const cwd = fs.mkdtempSync(join(tmpdir(), 'atlas-26-'))
console.log('Isolated test world', cwd)
fs.copyFileSync(eula, join(cwd, 'eula.txt'))
fs.writeFileSync(join(cwd,'server.properties'), `level-type=minecraft:flat
online-mode=false
server-ip=127.0.0.1
server-port=0
white-list=true
spawn-protection=0
view-distance=3
simulation-distance=3
difficulty=normal
gamemode=creative
`)
const server = spawn('java',['-Xmx1800M','-jar',jar,'nogui'],{cwd,stdio:['pipe','pipe','inherit']})
const output = createInterface({input:server.stdout})
const lines = []
output.on('line', line => {
  console.log(line)
  lines.push(line)
})
const records = {}
let section
async function waitFor(pattern, start = 0, timeout = 15000) {
  const end = Date.now()+timeout
  while (!lines.slice(start).some(s=>pattern.test(s))) {
    if (server.exitCode !== null || Date.now() > end) throw Error('Waiting for ' + pattern)
    await sleep(50)
  }
}
let serial = 0
async function run(...commands) {
  const start = lines.length
  const marker = 'END-'+(++serial)+'-DONE'
  server.stdin.write([...commands, 'say '+marker].join('\n')+'\n')
  await waitFor(new RegExp(marker),start)
  const log = lines.slice(start).filter(s=>/Server thread\/INFO/.test(s) && !s.includes(marker))
  records[section].push({commands,log})
  for(const cmd of commands) {
    if(cmd.includes('run say PASS-') && !log.some(line=>line.endsWith(cmd.split('say ')[1]))) throw Error(cmd)
  }
}
function group(id) {
  section = id
  records[id] = []
}
function check(pos, block, tag) {
  return `execute if block ${pos} ${block} run say PASS-${tag}`
}
async function step(n) {
  await run('tick step '+n)
  await sleep(300+100*n)
  await run('time query gametime')
}
try {
  await waitFor(/Done \([\d.]+s\)!/,0,120000)
  group('setup')
  await run('forceload add 0 0 15 15','gamerule advance_time false','time set midnight')
  await sleep(1400)
  await run('tick freeze','time query gametime')
  group('lamp')
  const lamp = (lit,t)=>check('1 100 1','redstone_lamp[lit='+lit+']','lamp-'+t)
  await run('setblock 1 100 1 redstone_lamp',lamp(false,'off'),'setblock 1 101 1 redstone_block',lamp(true,'on'),'setblock 1 101 1 air',lamp(true,0))
  await step(3)
  await run(lamp(true,3))
  await step(1)
  await run(lamp(false,4))
  await run('setblock 1 101 1 redstone_block','setblock 1 101 1 air')
  await step(3)
  await run('setblock 1 101 1 redstone_block')
  await step(1)
  await run(lamp(true,'restore'))
  group('pulse')
  const diode = (on,t)=>check('3 100 3', 'repeater[powered='+on+']','diode-'+t)
  await run('setblock 3 99 3 stone','setblock 3 100 3 repeater[facing=west,delay=3]', 'setblock 2 100 3 redstone_block',diode(false,0))
  await step(1)
  await run('setblock 2 100 3 air',diode(false,1))
  for(const [n,t,power] of [[4,5,false],[1,6,true],[5,11,true],[1,12,false]]) {
    await step(n)
    await run(diode(power,t))
  }
  group('piston')
  for(const [z,n] of [[5,12],[7,13]]) {
    await run(`setblock 1 100 ${z} piston[facing=east]`,`fill 2 100 ${z} ${n+1} 100 ${z} stone`,`setblock 0 100 ${z} redstone_block`)
  }
  for(const [t,id] of [[1,'moving_piston'],[2,'moving_piston'],[3,'stone']]) {
    await step(1)
    await run(check('14 100 5',id,'push-'+t),check('1 100 7','piston[extended=false]','blocked-'+t),...(t<3?['data get block 14 100 5 progress']:[]))
  }
  group('bulb')
  await run('setblock 4 100 9 copper_bulb')
  for(let i=0;i<4;i++) {
    const p=i%2===0
    await run('setblock 4 101 9 '+(p?'redstone_block':'air'),check('4 100 9',`copper_bulb[powered=${p},lit=${i<2}]`,'edge-'+(i+1)))
  }
  group('armor')
  for(const [i,[armor,tough,type]] of [[0,0,'mob_attack'],[20,0,'mob_attack'],[20,8,'mob_attack'],[20,8,'fall']].entries()) {
    const who = '@e[tag=subject'+i+',limit=1]'
    await run(`summon zombie ${2+i*2} 100 12 {Tags:["subject${i}"],NoAI:1b,Health:20f}`,
      'attribute '+who+' minecraft:armor base set '+armor,
      'attribute '+who+' minecraft:armor_toughness base set '+tough,
      'damage '+who+' 9 minecraft:'+type,'data get entity '+who+' Health')
  }
  group('rail')
  await run('fill 2 104 2 6 104 6 stone',
    'setblock 4 105 3 rail[shape=north_south]','setblock 4 105 5 rail[shape=north_south]',
    'setblock 5 105 4 rail[shape=east_west]','setblock 4 105 4 rail',
    check('4 105 4','rail[shape=south_east]','rail-initial'),
    'setblock 3 105 4 lever[face=floor,powered=true]',check('4 105 4','rail[shape=north_east]','rail-powered'),
    'setblock 3 105 4 lever[face=floor,powered=false]',check('4 105 4','rail[shape=south_east]','rail-reset'))
  group('furnace')
  const ovens=[1,4,7]
  for (const x of ovens) {
    await run(`setblock ${x} 105 9 furnace`,
      `item replace block ${x} 105 9 container.0 with minecraft:cobblestone`,
      ...(x===4?['item replace block 4 105 9 container.2 with minecraft:stone 64']:[]),
      `data merge block ${x} 105 9 {cooking_time_spent:41,cooking_total_time:200,lit_time_remaining:${x===1?0:20}}`,
      `data get block ${x} 105 9 cooking_time_spent`)
  }
  for (let t=1;t<=3;t++){
    await step(1)
    await run(...ovens.map(x=>`data get block ${x} 105 9 cooking_time_spent`))
  }
  group('water')
  await run('fill 0 110 1 10 111 3 stone','fill 1 111 2 9 111 2 air','setblock 1 111 2 water')
  await step(40)
  await run(check('1 111 2','water[level=0]','water-source'),check('5 111 2','water[level=4]','water-four'),
    check('8 111 2','water[level=7]','water-seven'),check('9 111 2','air','water-end'))
  group('tnt')
  await run('setblock 13 100 14 tnt','setblock 13 101 14 redstone_block',check('13 100 14','air','tnt-air'),
    'execute if entity @e[type=minecraft:tnt] run say PASS-primed','execute if entity @e[type=minecraft:tnt]')
  fs.writeFileSync(new URL('../assets/data/trials.js',import.meta.url), 'window.MC_TRIALS = '+JSON.stringify(records,null,2)+';\n')
} finally {
  if (server.exitCode===null) server.stdin.end('stop\n')
}
