(() => {
  const scenes = [['主世界','night'],['下界','nether'],['末地','end'],['主世界 · 晨','sunrise'],['末地 · 水晶','crystal'],['主世界 · 运河','canal'],['主世界 · 樱林','forest']];
  let current = 0;
  const hero=document.querySelector('.panorama');
  document.querySelectorAll('.scenes button').forEach((b,i)=>b.onclick=()=>{
    current=(current+(i?1:-1)+scenes.length)%scenes.length;
    hero.dataset.world=current;
    hero.querySelector('.horizon').style.backgroundImage='url(assets/art/'+scenes[current][1]+'.webp)';
    document.getElementById('world').textContent=scenes[current][0];
  });
  document.getElementById('picks').innerHTML=MC.cards(['scheduled-tick','portal','block-entity'].map(id=>MC_CHAPTERS.find(c=>c.id===id)));
  const phases=[
    ['方块计划刻','tickBlock',823,'scheduled-tick','中继器的延迟到期了','先检查该位置的方块是否仍是计划中的类型，再交给它的 tick 方法。若在此处激活活塞，仍有机会赶上本刻的方块事件阶段。','micro-timing/scheduled-ticks'],
    ['流体计划刻','tickFluid',815,'water','水流从源头向外扩散','流体使用独立的到期队列，即使与方块计划刻有相同的触发时间，也要等方块队列先处理完。','micro-timing/tick-timing'],
    ['区块更新','tickChunk',502,'micro-timing','区块选取随机刻位置','世界通过区块源推进符合条件的区块。农作物的随机刻和中继器的延迟回调由不同路径触发。','micro-timing/intra-tick-timing'],
    ['方块事件','runBlockEvents',1264,'piston','活塞再次确认供电','伸出请求到这里才进入事件处理。电源消失可能使请求失效，成功时会安装移动方块及其方块实体。','micro-timing/block-events'],
    ['实体','tickNonPassenger',830,'entity-motion','实体读取当前碰撞形状','普通实体轮到移动时，前面安装的移动占位可能已经存在。碰撞查询读到的世界与本刻开始时不同。','entity-motion-intro/entity-move-collision'],
    ['方块实体','tickBlockEntities',527,'block-entity','熔炉推进烧炼进度','有效的更新器在位置允许执行时推进。此时若新提交方块事件，本刻的方块事件阶段已经结束。','micro-timing/block-entities']
  ];
  const steps=document.getElementById('phases');
  phases.forEach(([name,method,line,id,title,detail,ref],i)=>{
    const button=document.createElement('button');
    button.innerHTML='<span>0'+(i+1)+'</span>'+name;
    steps.append(button);
    button.onclick=()=>{
      [...steps.children].forEach(el=>el.setAttribute('aria-pressed',el===button));
      const owner=i===5?'world.level.Level':'server.level.ServerLevel';
      document.getElementById('phaseDetail').innerHTML=`<h3>${title}</h3><p>${detail}</p>
        <div class="links"><a href="classes.html?class=net.minecraft.${owner}&line=${line}"><code>${owner.split('.').pop()}.${method} · L${line}</code> ↗</a>
        <a href="mechanisms/${id}.html">机制详解 →</a><a href="https://www.techmc.wiki/zh/articles/${ref}" target="_blank" rel="noopener">GTMC 原文 ↗</a></div>`;
    };
  });
  steps.children[0].click();

  const box=document.getElementById('find');
  const pop=document.getElementById('suggestions');
  MC.searchShortcut(box);
  let loading, index, active=-1, matches=[];
  function load(name) {
    return new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src='assets/data/'+name+'.js';
      script.onload=resolve;
      script.onerror=reject;
      document.head.append(script);
    });
  }
  function prepare(){
    if(!loading)loading=Promise.all(['roles','members','objects','lang/zh_cn'].map(load)).then(()=>{
      index=MC_ROLES.map(r=>[r.f.split('.').pop(),r.f,r.role,(MC_MEMBERS[r.f]||[]).map(m=>m[0]).join(' ').toLowerCase()]);
      if(document.activeElement===box) suggest();
    }).catch(()=>{loading=null});
  }
  function close(){
    pop.hidden=true;
    box.setAttribute('aria-expanded',false);
    box.removeAttribute('aria-activedescendant');
    active=-1;
  }
  function suggest(){
    const q=box.value.trim().toLowerCase();
    close();
    if(!q || document.activeElement!==box) return;
    matches=MC_CHAPTERS.filter(c=>MC.topicSearch(c,q)).slice(0,2).map(c=>['机制',c.title,'mechanisms/'+c.id+'.html']);
    if(index){
      const objects=[];
      for(const [kind,entries] of Object.entries(MC_OBJECTS)){
        for(const o of entries){
          const name=MC_LANG_NAMES[o.ix]||'';
          if(o.id.includes(q)||name.includes(q)) objects.push(['对象', name+'  '+o.id,'objects.html?kind='+kind+'&id='+encodeURIComponent(o.id), name===q||o.id.split(':')[1]===q]);
        }
      }
      const types=[],methods=[];
      for(const [short,f,role,members] of index){
        if(f.toLowerCase().includes(q)||role.includes(q))types.push(['类型',short,'classes.html?class='+encodeURIComponent(f),short.toLowerCase()===q]);
        if(methods.length<3&&members.includes(q.split('.').pop())){
          const m=MC_MEMBERS[f]?.find(m=>(q.includes('.')?f+'.'+m[0]:m[0]).toLowerCase().includes(q));
          if(m)methods.push([['m','c'].includes(m[2])?'方法':'字段',short+'.'+m[0],'classes.html?class='+encodeURIComponent(f)+'&line='+m[1],m[0].toLowerCase()===q||(short+'.'+m[0]).toLowerCase()===q]);
        }
      }
      const exact=(a,b)=>Number(b[3])-Number(a[3]);
      matches.push(...types.sort(exact).slice(0,3),...objects.sort(exact).slice(0,2),...methods.sort(exact).slice(0,2));
      matches.sort((a,b)=>Number(!!b[3])-Number(!!a[3]));
    }
    matches=matches.slice(0,6);
    matches.push(['检索','在源码中搜索 “'+box.value.trim()+'”','classes.html?q='+encodeURIComponent(q)]);
    pop.innerHTML=matches.map(([type,title,url],i)=>`<a role="option" aria-selected="false" id="choice${i}" href="${MC.esc(url)}"><small>${type}</small><span>${MC.esc(title)}</span>↗</a>`).join('');
    pop.hidden=false;
    box.setAttribute('aria-expanded',true);
  }
  box.onfocus=()=>{prepare();suggest()};
  const refresh=MC.debounce(suggest,70);
  box.oninput=()=>{close();refresh()};
  box.onkeydown=e=>{
    if(e.key==='Escape')close();
    if(pop.hidden||!['ArrowDown','ArrowUp'].includes(e.key))return;
    e.preventDefault();
    active=active===-1?(e.key==='ArrowUp'?matches.length-1:0):(active+(e.key==='ArrowUp'?-1:1)+matches.length)%matches.length;
    [...pop.children].forEach((a,i)=>a.setAttribute('aria-selected',i===active));
    box.setAttribute('aria-activedescendant','choice'+active);
    pop.children[active].scrollIntoView({block:'nearest'});
  };
  box.form.onsubmit=e=>{
    if(active>=0){e.preventDefault();location.href=matches[active][2];return}
    if(!box.value.trim())return;
    suggest();
    if(matches.length>1&&(matches[0][0]==='对象'||(matches[0][0]==='机制'&&/[^a-z0-9_.]/i.test(box.value)))){
      e.preventDefault();
      location.href=matches[0][2];
    }
  };
  box.form.addEventListener('focusout',e=>{if(!box.form.contains(e.relatedTarget))close()});
  document.addEventListener('click',e=>{if(!box.form.contains(e.target))close()});
})();
