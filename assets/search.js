// Shared by the home suggestions and the source browser. Script loading also works on file://.
(() => {
  const pending=new Map();
  window.MC_DETAILS=[];
  function load(file) {
    if (!pending.has(file)) {
      pending.set(file,new Promise((resolve,reject)=>{
        const script=document.createElement('script');
        script.src='assets/data/'+file+'.js';
        script.onload=()=>resolve();
        script.onerror=()=>{
          pending.delete(file);
          reject(new Error('无法加载 '+file));
        };
        document.head.append(script);
      }));
    }
    return pending.get(file);
  }

  let types;
  function getTypes() {
    if (!types) {
      const {packages,labels,types:rows}=MC_LOOKUP;
      types=rows.map(([pkg,name,label,n,methods,regs],i)=>{
        const [layer,role]=labels[label];
        const pk=packages[pkg], f=pk+'.'+name;
        return {i,pk,f,lower:f.toLowerCase(),short:name.slice(name.lastIndexOf('.')+1),layer,role,n,methods,regs};
      });
    }
    return types;
  }

  function needsSymbols(q,scope) {
    return scope!=='classes' && /^[a-z0-9_$.]+(?:\(\))?$/.test(q);
  }

  const lowerNames=[];
  function hits(r,q,scope,limit) {
    if (!window.MC_SYMBOLS || !needsSymbols(q,scope)) return [];
    const term=q.replace(/\(\)$/,'');
    const dot=term.lastIndexOf('.');
    // A qualified substring can start inside the package or type name.
    if (dot>=0 && !r.lower.includes(term.slice(0,dot))) return [];
    const names=MC_SYMBOLS[r.i];
    const lower=lowerNames[r.i] ??= names.toLowerCase();
    if (!lower.includes(term.slice(dot+1)) && !r.lower.includes(term)) return [];
    const found=[];
    for (const entry of names.split(' ')) {
      if (!entry) continue;
      const sep=entry.indexOf(':');
      const kind=entry[sep+1];
      const method=kind==='m'||kind==='c';
      if ((scope==='methods'&&!method)||(scope==='fields'&&method)) continue;
      const key=entry.slice(0,sep);
      const hay=dot<0 ? key : r.f+'.'+key;
      if (!hay.toLowerCase().includes(term)) continue;
      found.push([key,Number(entry.slice(sep+2)),kind]);
      if (found.length===limit) break;
    }
    return found;
  }

  async function detail(r) {
    const size=MC_LOOKUP.chunkSize;
    const page=Math.floor(r.i/size);
    await load('detail/'+page);
    return {...r,...MC_DETAILS[page][r.i%size]};
  }
  MC.search={load,getTypes,needsSymbols,hits,detail};
})();
