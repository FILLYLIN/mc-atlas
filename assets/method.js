/* 方法页：版本表与运行时基线 */
(function () {
  const m = window.MC_META;
  if (!m) return;

  const vt = document.getElementById('versionTable');
  if (vt) {
    const rows = (m.versions || []).map(function (v) {
      const s = v.stats || {};
      const current = v.version === m.version;
      return '<tr><td class="mono" data-label="版本">' + MC.esc(v.version) + '</td>' +
        '<td class="num" data-label="java 文件">' + (s.javaFiles ? MC.fmt(s.javaFiles) : '—') + '</td>' +
        '<td class="num" data-label="类型">' + (s.classes ? MC.fmt(s.classes) : '—') + '</td>' +
        '<td class="num" data-label="方法">' + (s.methods ? MC.fmt(s.methods) : '—') + '</td>' +
        '<td class="num" data-label="包">' + (s.packages ? MC.fmt(s.packages) : '—') + '</td>' +
        '<td data-label="状态">' + (v.version === m.version ? '<span class="badge ok">运行时数据源</span>' : (v.runtime ? '<span class="badge common">运行时</span>' : '<span class="badge">仅静态</span>')) + '</td></tr>';
    }).join('');
    vt.innerHTML = '<thead><tr><th>版本</th><th class="num">java 文件</th><th class="num">类型</th><th class="num">方法</th><th class="num">包</th><th>状态</th></tr></thead><tbody>' + rows + '</tbody>';
  }
})();
