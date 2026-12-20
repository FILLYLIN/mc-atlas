// Native lazy loading can fetch several screens of images ahead on a slow connection.
const photos = window.IntersectionObserver && new IntersectionObserver(entries=>{
  for (const {target,isIntersecting} of entries) {
    if (!isIntersecting || !target.isConnected) continue;
    target.src=target.dataset.src;
    photos.unobserve(target);
  }
},{rootMargin:'180px 0px'});
MC.renderCards = (container,list) => {
  photos?.disconnect();
  container.innerHTML=list.map(c => `<a class="topic" href="mechanisms/${c.id}.html">
  <div class="photo"><img decoding="async" alt="" ${photos?'data-src':'src'}="assets/art/preview/${c.art}.webp"><span data-group="${c.group}">${c.tag}</span></div>
  <div class="topic-copy"><h3>${c.title}</h3><p>${c.summary}</p>
  <div><code>${c.methods[0].split('.')[0]}</code><span>${c.trial?'含实测':'源码推导'} ↗</span></div></div></a>`).join('') || '<div class="empty">没有匹配的机制，试试其他关键词。</div>';
  if (photos) container.querySelectorAll('img').forEach(image=>photos.observe(image));
};
MC.topicSearch = (c,q) => [c.tag,c.title,c.summary,c.group,c.object,...c.methods,...c.classes].join(' ').toLowerCase().includes(q);
