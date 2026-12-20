/* 类作用页：搜索 / 角色筛选 / 注册对象筛选 / 详情抽屉 */
(function () {
  const roles = window.MC_ROLES || [];
  const meta = window.MC_META || {};
  const roleStats = meta.roleStats || [];
  const rail = document.getElementById('roleRail');
  const tbody = document.getElementById('classRows');
  const countLine = document.getElementById('countLine');
  const moreBtn = document.getElementById('moreBtn');
  const search = document.getElementById('q');
  const layerSeg = document.getElementById('layerSeg');
  const regSwitch = document.getElementById('onlyReg');
  const roleSelect = document.getElementById('roleSelect');
  const total = roles.length;
  const scope = document.getElementById('scope');
  const members = window.MC_MEMBERS;
  scope.value = MC.param('scope');
  if (!scope.value) scope.value = '';

  const state = {
    q: (MC.param('q') || '').toLowerCase(),
    role: MC.param('role') || '',
    layer: MC.param('layer') || '',
    reg: MC.param('reg') === '1',
    limit: 140,
    selected: MC.param('class') || ''
  };
  search.value = state.q;
  regSwitch.checked = state.reg;

  const KIND = { class: 'class', interface: 'interface', enum: 'enum', record: 'record', annotation: '@interface' };
  const LAYER_ORDER = ['client', 'server', 'common', 'data'];
  const REG_LABEL = { block: '方块', item: '物品', entity: '实体', effect: '状态效果' };

  function memberMatch(r, m) {
    if (scope.value === 'classes') return false;
    const method = m[2] === 'm' || m[2] === 'c';
    if (scope.value === 'methods' && !method || scope.value === 'fields' && method) return false;
    if (!state.q) return true;
    return (state.q.includes('.') ? r.f + '.' + m[0] : m[0]).toLowerCase().includes(state.q.replace(/\(\)$/,''));
  }

  function matches(r) {
    if (state.role && r.role !== state.role) return false;
    if (state.layer && r.layer !== state.layer) return false;
    if (state.reg && !(r.regs && r.regs.length)) return false;
    if (scope.value === 'methods' || scope.value === 'fields') return (members[r.f] || []).some(m => memberMatch(r,m));
    if (state.q) {
      const regNames = (r.regs || []).map(g => [g.id, MC.nameOfReg(g),MC._langCache.zh_cn[g.ix]].join(' ')).join(' ');
      const hay = (r.f + ' ' + r.pk + ' ' + r.role + ' ' + regNames).toLowerCase();
      if (hay.indexOf(state.q) < 0) return (members[r.f] || []).some(m => memberMatch(r,m));
    }
    return true;
  }

  if (roleSelect) {
    const groups = LAYER_ORDER.map(function (layer) {
      return {
        layer,
        list: roleStats.filter(function (s) { return s.layer === layer; }).sort(function (a, b) { return b.classes - a.classes; })
      };
    }).filter(function (g) { return g.list.length; });
    roleSelect.innerHTML = '<option value="">全部角色（' + MC.fmt(total) + '）</option>' + groups.map(function (g) {
      return '<optgroup label="' + MC.esc(MC.layerLabel[g.layer] || g.layer) + '">' + g.list.map(function (s) {
        return '<option value="' + MC.esc(s.role) + '">' + MC.esc(s.role) + '（' + MC.fmt(s.classes) + '）</option>';
      }).join('') + '</optgroup>';
    }).join('');
    roleSelect.value = state.role;
    roleSelect.addEventListener('change', function () {
      state.role = roleSelect.value;
      state.limit = 140;
      MC.setParams({ role: state.role, class: '' });
      render();
    });
  }

  function renderRail() {
    const totalByLayer = { client: 0, server: 0, common: 0, data: 0 };
    roleStats.forEach(function (s) { totalByLayer[s.layer] = (totalByLayer[s.layer] || 0) + s.classes; });
    let html = '<div class="rail-group">全部</div>' +
      '<div class="rail-item ' + (state.role ? '' : 'on') + '" data-role=""><span>全部角色</span><span class="c">' + MC.fmt(total) + '</span></div>';
    LAYER_ORDER.forEach(function (layer) {
      const list = roleStats.filter(function (s) { return s.layer === layer; })
        .sort(function (a, b) { return b.classes - a.classes; });
      if (!list.length) return;
      html += '<div class="rail-group">' + MC.esc(MC.layerLabel[layer] || layer) + ' · ' + MC.fmt(totalByLayer[layer]) + '</div>';
      html += list.map(function (s) {
        return '<div class="rail-item ' + (state.role === s.role ? 'on' : '') + '" data-role="' + MC.esc(s.role) + '">' +
          '<span>' + MC.esc(s.role) + '</span><span class="c">' + MC.fmt(s.classes) + '</span></div>';
      }).join('');
    });
    rail.innerHTML = html;
    rail.querySelectorAll('[data-role]').forEach(function (el) {
      el.tabIndex = 0;
      el.addEventListener('click', function () {
        state.role = el.getAttribute('data-role');
        state.limit = 140;
        MC.setParams({ role: state.role, class: '' });
        render();
      });
    });
    const on = rail.querySelector('.rail-item.on');
    if (on && state.role) on.scrollIntoView({ block: 'nearest' });
  }

  function renderTable() {
    const all = roles.filter(matches);
    if (state.q) {
      const rank = r => r.f.split('.').pop().toLowerCase() === state.q ? 0 : r.f.toLowerCase().includes(state.q) ? 1 : 2;
      all.sort((a,b)=>rank(a)-rank(b));
    }
    const shown = all.slice(0, state.limit);
    if (!shown.length) {
      tbody.innerHTML = MC.empty(4, '没有匹配的类');
      moreBtn.style.display = 'none';
      countLine.innerHTML = '<span>匹配 0 / ' + MC.fmt(total) + '</span><span></span>';
      return;
    }
    tbody.innerHTML = shown.map(function (r) {
      const f = r.f;
      const dot = f.lastIndexOf('.');
      const pkg = dot >= 0 ? f.slice(0, dot) : '';
      const cls = dot >= 0 ? f.slice(dot + 1) : f;
      const regs = r.regs || [];
      const hits = state.q ? (members[f]||[]).filter(m=>memberMatch(r,m)) : [];
      const preview = hits.length ? '<div class="member-hint">'+hits.slice(0,2).map(m=>MC.esc(m[0])+' · L'+m[1]).join('　')+'</div>' : '';
      return '<tr tabindex="0" data-fq="' + MC.esc(f) + '" class="' + (state.selected === f ? 'sel' : '') + '">' +
        '<td class="fq"><span class="cls">' + MC.esc(cls) + '</span><span class="pkg">' + MC.esc(pkg) + '</span>' +preview+'</td>' +
        '<td>' + MC.roleBadge(r.role, r.layer) + '</td>' +
        '<td class="num">' + (regs.length ? MC.fmt(regs.length) : '<span class="mini">—</span>') + '</td>' +
        '<td class="num">' + MC.fmt(r.n) + '</td>' +
        '</tr>';
    }).join('');
    tbody.querySelectorAll('tr[data-fq]').forEach(function (tr) {
      tr.addEventListener('click', function () { select(tr.getAttribute('data-fq')); });
    });
    moreBtn.style.display = all.length > state.limit ? '' : 'none';
    countLine.innerHTML = '<span>匹配 ' + MC.fmt(all.length) + ' / ' + MC.fmt(total) + '</span><span>已显示 ' + MC.fmt(shown.length) + '</span>';
  }

  function select(fq) {
    state.selected = fq;
    const r = roles.find(function (x) { return x.f === fq; });
    if (!r) return;
    MC.setParams({ class: fq, line: '' });
    tbody.querySelectorAll('tr[data-fq]').forEach(function (tr) {
      tr.classList.toggle('sel', tr.getAttribute('data-fq') === fq);
    });
    MC.drawer.open(detailHtml(r));
  }

  function detailHtml(r) {
    const f = r.f;
    const dot = f.lastIndexOf('.');
    const pkg = dot >= 0 ? f.slice(0, dot) : '';
    const cls = dot >= 0 ? f.slice(dot + 1) : f;
    const regs = r.regs || [];
    const regHtml = regs.length ? regs.map(function (g) {
      const nm = MC.nameOfReg(g);
      const title = nm ? MC.esc(nm) + ' <span class="hint">' + MC.esc(g.id) + '</span>' : MC.esc(g.id);
      return '<a class="reg-item" href="objects.html?kind='+(g.registry==='entity'?'entities':g.registry+'s')+'&id='+encodeURIComponent(g.id)+'"><div class="rid">' + title + '</div>' +
        (g.summary ? '<div class="rs">' + MC.esc(g.summary) + '</div>' : '') + '</a>';
    }).join('') : '<div class="hint">没有被内置注册表直接引用；角色标签来自包路径与命名。</div>';
    const line = Number(MC.param('line'));
    const symbols = members[f] || [];
    const memberRows = symbols.map(m => {
      const [name,at,k,type] = m;
      const sig = type.replace('(', ' '+name+'(');
      const highlight = line ? at===line : state.q && memberMatch(r,m);
      const label = k==='m'||k==='c' ? sig.trim() : type+' '+name;
      return '<div class="member'+(highlight?' hit':'')+'"><a href="'+MC.vscode(r.p,at)+'">L'+at+'</a><code>'+MC.esc(label)+'</code></div>';
    }).join('');
    return '<div class="detail">' +
      '<div class="chips">' + MC.roleBadge(r.role, r.layer) + '<span class="badge solid">' + MC.esc(KIND[r.k] || r.k) + '</span></div>' +
      '<div class="fq"><span class="pkg">' + MC.esc(pkg ? pkg + '.' : '') + '</span>' + MC.esc(cls) + '</div>' +
      '<div class="kv">' +
      MC.detailRow('源码', '<a href="' + MC.vscode(r.p, r.l) + '">' + MC.esc(r.p) + ':' + r.l + '</a>') +
      (r.ext ? MC.detailRow('继承', MC.esc(r.ext)) : '') +
      (r.ifc && r.ifc.length ? MC.detailRow('实现', MC.esc(r.ifc.join(', '))) : '') +
      MC.detailRow('成员', MC.fmt(r.n)) +
      MC.detailRow('包', MC.esc(r.pk || '（默认包）')) +
      '</div>' +
      MC.research(f) +
      (symbols.length ? '<h3>成员索引 · '+symbols.length+'</h3><input class="member-query" placeholder="在此类型内筛选成员" aria-label="筛选成员"><div class="members">'+memberRows+'</div>' : '') +
      '<h3>游戏内对象 · ' + regs.length + '</h3>' + regHtml +
      '<div class="actions">' +
      '<button class="btn" data-copy="' + MC.esc(f) + '">复制类名</button>' +
      '<a class="btn ghost" href="' + MC.vscode(r.p, r.l) + '">VS Code 打开</a>' +
      '</div></div>';
  }

  search.addEventListener('input', MC.debounce(function () {
    state.q = search.value.trim().toLowerCase();
    state.limit = 140;
    MC.setParams({ q: state.q, class:'', line:'' });
    renderTable();
  }, 100));
  MC.searchShortcut(search);
  scope.addEventListener('change',()=>{
    state.limit=140;
    MC.setParams({scope:scope.value,class:'',line:''});
    renderTable();
  });
  document.getElementById('drawerBody').addEventListener('input',e=>{
    if(!e.target.matches('.member-query')) return;
    const term=e.target.value.trim().toLowerCase();
    document.querySelectorAll('.member').forEach(el=>el.hidden=!el.textContent.toLowerCase().includes(term));
  });

  layerSeg.querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () {
      state.layer = b.getAttribute('data-layer');
      state.limit = 140;
      layerSeg.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
      MC.setParams({ layer: state.layer });
      render();
    });
    if (b.getAttribute('data-layer') === state.layer) {
      layerSeg.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
    }
  });

  regSwitch.addEventListener('change', function () {
    state.reg = regSwitch.checked;
    state.limit = 140;
    MC.setParams({ reg: state.reg ? '1' : '' });
    render();
  });

  moreBtn.addEventListener('click', function () {
    state.limit += 160;
    renderTable();
  });

  document.getElementById('drawerBody').addEventListener('click', function (e) {
    const copy = e.target.closest('[data-copy]');
    if (copy) MC.copy(copy.getAttribute('data-copy'));
  });

  window.addEventListener('mc-lang-change', function () {
    renderTable();
    if (state.selected && document.getElementById('drawer').classList.contains('on')) {
      const r = roles.find(function (x) { return x.f === state.selected; });
      if (r) MC.drawer.open(detailHtml(r));
    }
  });

  function render() {
    renderRail();
    renderTable();
    if (roleSelect) roleSelect.value = state.role;
  }

  render();
  if (state.selected) {
    const r = roles.find(function (x) { return x.f === state.selected; });
    if (r) MC.drawer.open(detailHtml(r));
  }
})();
