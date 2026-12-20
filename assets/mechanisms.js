(() => {
  const query=document.getElementById('mechSearch');
  const sources=document.getElementById('sources');
  sources.innerHTML=MC_READING;
  query.value=MC.param('q');
  const buttons=[...document.querySelectorAll('#groups button')];
  let filter=buttons.find(b=>b.textContent===MC.param('group'))||buttons[0];
  function render(){
    const q=query.value.toLowerCase().trim();
    const group=filter.textContent;
    buttons.forEach(b=>b.classList.toggle('on',b===filter));
    const matches=MC_CHAPTERS.filter(c=>(group==='全部'||group===c.group||group==='含实测'&&c.trial)&&MC.topicSearch(c,q));
    document.getElementById('chapters').innerHTML=MC.cards(matches);
    [...sources.children].forEach(a=>a.hidden=!a.textContent.toLowerCase().includes(q));
    document.getElementById('gtmc').hidden=![...sources.children].some(a=>!a.hidden);
  }
  function change(){
    MC.setParams({group:filter===buttons[0]?'':filter.textContent,q:query.value});
    render();
  }
  buttons.forEach(b=>b.onclick=()=>{filter=b;change()});
  query.oninput=MC.debounce(change);
  MC.searchShortcut(query);
  render();
})();
