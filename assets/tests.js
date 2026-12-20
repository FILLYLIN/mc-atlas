(() => {
  const models=MC_MODELS;
  const fixed=n=>Number(n.toFixed(3));
  const cells=(name,count,color,text=()=> '')=>`<div class="track"><b>${name}</b>${Array.from({length:count},(_,i)=>`<i class="${color(i)}">${text(i)}</i>`).join('')}</div>`;
  const axis=(count,step=1)=>cells(step===2?'游戏刻':'格',count,()=> 'tick-label',i=>i%step?'':i);
  const configs={
    pulse:{
      name:'中继器与红石灯',chapter:'scheduled-tick',records:['pulse','lamp'],
      fields:[['中继器档位',3,1,4],['输入脉宽 · 游戏刻',1,1,12]],
      draw(d,w){
        const {start,end,dark}=models.pulse(d,w);
        return [`第 ${start} 刻开通，第 ${end} 刻关闭`,
          axis(dark+1,2)+cells('输入',dark+1,i=>i<w?'blue':'')+
          cells('中继器',dark+1,i=>i>=start&&i<end?'high':'')+
          cells('灯',dark+1,i=>i>=start&&i<dark?'warn':''),
          `延迟为 ${start} 游戏刻。${w<start?'输入提前结束，到期先开通，再安排关闭。':'输入持续到开通时刻，关断另有一段延迟。'}输出高电平共 ${end-start} 刻。若接一盏无其他电源的灯，它会在第 ${dark} 刻熄灭。`];
      },
      limit:'已放置、未锁定的中继器，单个高脉冲。每格代表 1 游戏刻，灯与中继器分别实测，串联结果由模型推导。'
    },
    piston:{
      name:'活塞推动上限',chapter:'piston',records:['piston'],
      fields:[['连续石头数量',12,1,13],['已推进游戏刻',2,0,3]],
      draw(n,t){
        const {state,progress,stored}=models.piston(n,t);
        const moves=state==='stone'||state==='moving';
        const end=moves?n+1:n;
        const result={blocked:'预检失败',waiting:'等待方块事件',moving:'正在移动',stone:'石头已落位'}[state];
        return [result,
          axis(15)+cells('起始',15,i=>i===0?'high':i<=n?'blue':'',i=>i===0?'P':'')+
          cells('当前',15,i=>i===0?'high':i<=end?(moves&&i===1?'high':state==='moving'?'warn':'blue'):'',i=>i===0?'P':moves&&i===1?'→':''),
          state==='blocked'?'第 13 块会让结构解析失败，活塞保持收回。':`目标是第 ${n+1} 格。当前内部进度 ${progress}，${stored===null?'没有可读取的移动实体。':'NBT 中的 progress 为 '+stored+'，记录上一次进度。'}`];
      },
      limit:'普通活塞 P 持续供电，正前方只有一行石头，末端为空。蓝色表示石头，橙色表示移动占位。'
    },
    armor:{
      name:'护甲与韧性',chapter:'armor',records:['armor'],
      fields:[['输入伤害',9,1,40],['护甲',20,0,30],['护甲韧性',0,0,20],['伤害类型',['mob_attack','fall']]],
      draw(d,a,t,b){
        const {factor,effective,loss,health}=models.armor(d,a,t,b);
        return [`剩余生命 ${health.toFixed(2)} / 20`,
          cells('生命',20,i=>i<Math.floor(health)?'high':i<health?'warn':'')+
          cells('无甲',20,i=>i<20-d?'blue':''),
          `${b?'摔落跳过护甲。':'韧性系数 '+factor+'，有效护甲 '+fixed(effective)+'，减伤 '+fixed(effective*4)+'%。'}承伤 ${loss.toFixed(2)}，比无甲少受 ${(d-loss).toFixed(2)} 点。`];
      },
      limit:'初始生命 20，单次伤害，无附魔、抗性或吸收生命。每格代表 1 点生命，橙色表示不足 1 点。'
    },
    water:{
      name:'水流与落差',chapter:'water',records:['water'],
      fields:[['落差位置',['无落差',1,2,3,4,5,6,7]]],
      draw(drop){
        const amount=i=>models.water(i,drop||Infinity);
        return [`最远水平位置为第 ${drop+7} 格`,
          axis(16)+cells('上层',16,i=>(!drop||i<=drop)&&i<=7?'blue':'',i=>(!drop||i<=drop)&&i<=7?8-i:'')+
          cells('下层',16,i=>drop&&i>=drop&&amount(i)?'high':'',i=>drop&&i>=drop?amount(i)||'':''),
          drop?`上层第 ${drop} 格有落差。下方收到来自正上方的水，内部量回到 8，并在平底槽里再向前扩散 7 格。`:'第 0 格是水源，量为 8。每前进一格减 1，第 8 格计算结果为 0，不会形成水流。'];
      },
      limit:'单水源直槽，落差后只有前方可流动。展示稳定后的内部量，省略寻路、补源与流体刻等待。'
    },
    portal:{
      name:'传送门搜索中心',chapter:'portal',
      fields:[['方向',['主世界 → 下界','下界 → 主世界']],['X',800],['Y',70],['Z',-1]],
      draw(back,x,y,z){
        const p=models.portal(x,y,z,back);
        return [`目标中心 (${p.x}, ${p.y}, ${p.z})`,
          `<code>X　${p.x-p.radius} … ${p.x+p.radius}<br>Z　${p.z-p.radius} … ${p.z+p.radius}</code>`,
          `水平搜索半径 ${p.radius} 格。候选门按三维距离平方排序，距离相等时优先 Y 更低的门方块。`];
      },
      limit:'原版维度比例，输入整数坐标，未应用世界边界。这里给出搜索范围，实际出口还取决于已有门和地形。'
    },
    blast:{
      name:'单条爆炸射线',chapter:'explosion',records:['legacy'],
      fields:[['半径参数',3,1,10],['初始随机数 × 100',50,0,99],['空气中已走步数',3,0,30],['目标材料',['泥土','石头','黑曜石']]],
      draw(r,u,n,material){
        const {power,cost,available,remaining}=models.blast(r,u/100,[.5,6,1200][material],n);
        return [available===0?'到达目标前已耗尽':remaining>0?'目标进入破坏候选集':'射线被目标截断',
          `<code>初始强度　${fixed(power)}<br>接触前　　${fixed(available)}<br>材料损耗　${fixed(cost)}</code>`,
          `${available>0?'扣除材料损耗后强度 '+fixed(remaining)+'。':''}每次前进 0.3 格再损耗约 0.225，同一格内可能有多个采样点。`];
      },
      limit:'默认抗爆计算，无流体。只计算首次接触，忽略浮点误差。历史实验仅记录一次爆炸的结果。'
    }
  };
  const records={
    setup:['实验环境','强制加载区块、固定时间并暂停游戏'],
    lamp:['红石灯','第 3 刻仍亮，第 4 刻熄灭。提前复电则保持点亮','block-update'],
    pulse:['三级中继器','输入 1 刻，第 6 刻开通，第 12 刻关闭','scheduled-tick'],
    piston:['活塞','推动 12 块成功，13 块保持收回','piston'],
    bulb:['铜灯','四次切换后，亮灭位依次为 1、1、0、0','instant-components'],
    armor:['护甲与韧性','四组剩余生命分别为 11、16.58、17.39、11','armor'],
    rail:['三向道岔','通电改变转向，断电恢复原状','rail'],
    furnace:['熔炉进度','同从 41 开始，三刻后分别为 35、0、44','block-entity'],
    water:['平底水槽','第 7 格有水，第 8 格为空气','water'],
    tnt:['TNT 普通点燃','原格变为空气，检测到 1 个 TNT 实体。复制未验证','tnt']
  };
  document.getElementById('trials').innerHTML=Object.entries(records).map(([id,[title,description,chapter]])=>{
    const groups=MC_TRIALS[id];
    const log=groups.map(g=>`<code>${g.commands.map(s=>'> '+MC.esc(s)).join('\n')}</code>\n${MC.esc(g.log.join('\n'))}`).join('\n\n');
    return `<details id="record-${id}"><summary>${title}<span>${description}</span></summary>
      <div class="record">${chapter?`<a href="mechanisms/${chapter}.html">查看机制与代码 ↗</a>`:''}
      <pre>${log}</pre><button class="btn" data-copy="${id}">复制本组命令</button></div></details>`;
  }).join('');
  const old=MC_META.gametest;
  document.querySelector('#record-legacy .record').innerHTML=Object.entries(old.checks).map(([k,v])=>`<p>${v?'✓':'×'} ${MC.esc(k)}</p>`).join('')+'<pre>'+MC.esc(old.logTail.join('\n'))+'</pre>';
  document.querySelectorAll('[data-copy]').forEach(btn=>btn.onclick=()=>MC.copy(MC_TRIALS[btn.dataset.copy].flatMap(g=>g.commands).join('\n')));
  const bench=document.getElementById('bench');
  function show(name){
    const c=configs[name];
    document.querySelectorAll('#benchTabs a').forEach(a=>a.classList.toggle('on',a.hash==='#'+name));
    bench.innerHTML=`<div class="bench-grid"><form class="controls"><h2>${c.name}</h2>${c.fields.map(([label,value,min,max])=>{
      if(Array.isArray(value))return `<label>${label}<select>${value.map((v,i)=>`<option value="${i}">${v}</option>`).join('')}</select></label>`;
      if(min===undefined)return `<label>${label}<input type="number" min="-3000000" max="3000000" required value="${value}"></label>`;
      return `<label>${label}<output>${value}</output><input type="range" min="${min}" max="${max}" value="${value}"></label>`;
    }).join('')}<button class="btn" type="reset">恢复默认值</button></form>
    <div class="results"></div></div><div class="lab-caption"><span>模型推演 · Java 26.3</span>
    <div><a href="mechanisms/${c.chapter}.html">源码推导 ↗</a>${(c.records||[]).map(id=>`<a href="#record-${id}">${records[id]?.[0]||'历史'}实测 ↓</a>`).join('')}</div></div>`;
    const form=bench.querySelector('form');
    const output=bench.querySelector('.results');
    const render=()=>{
      const values=[...form.querySelectorAll('input,select')].map(field=>{
        if(field.type==='range')field.previousElementSibling.value=field.value;
        return +field.value;
      });
      if(!form.checkValidity()){output.textContent='请输入 −3,000,000 到 3,000,000 之间的整数坐标。';return}
      const [title,chart,text]=c.draw(...values);
      output.innerHTML=`<strong>${title}</strong><div>${chart}</div><p>${text}</p><span class="hint">${c.limit}</span>`;
    };
    form.oninput=render;
    form.onreset=()=>setTimeout(render,0);
    form.onsubmit=e=>e.preventDefault();
    render();
  }
  function route(){
    const id=location.hash.slice(1);
    if(Object.hasOwn(configs,id)){
      show(id);
      if(document.getElementById('benchTabs').getBoundingClientRect().top<70)
        document.getElementById('benchTabs').scrollIntoView();
    }else{
      if(!bench.childElementCount)show('pulse');
      const detail=document.getElementById(id==='tnt-test'?'record-tnt':id);
      if(detail?.tagName==='DETAILS'){
        detail.open=true;
        detail.scrollIntoView();
      }
    }
  }
  window.addEventListener('hashchange',route);
  route();
})();
