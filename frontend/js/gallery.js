// Replaces the placeholder tiles with uploads from the admin panel
function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
}

fetch('/api/gallery')
  .then(r => r.ok ? r.json() : [])
  .then(items => {
    if (!items.length) return;
    const grid = document.getElementById('gallery-grid');
    const active = document.querySelector('.filter-btn.bg-deep-green');
    const filter = active ? active.dataset.filter : 'all';
    grid.innerHTML = '';
    items.forEach(item => {
      const wrap = el('div', 'gallery-item');
      wrap.dataset.category = item.category;
      if (filter !== 'all' && filter !== item.category) wrap.style.display = 'none';
      const box = el('div', 'relative group cursor-pointer rounded-xl overflow-hidden shadow-md aspect-square bg-pale-green');
      let media;
      if (item.media_type === 'video') {
        media = el('video', 'w-full h-full object-cover');
        media.controls = true;
        const source = el('source');
        source.src = item.image_url;
        source.type = 'video/mp4';
        media.append(source);
      } else {
        media = el('img', 'w-full h-full object-cover gallery-img');
        media.src = item.image_url;
        media.alt = item.label || '';
      }
      const overlay = el('div', 'absolute inset-0 bg-deep-green/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center');
      const info = el('div', 'text-center text-white px-3');
      info.append(
        el('i', 'fas fa-expand text-2xl mb-2 block'),
        el('p', 'text-xs font-body font-700 uppercase tracking-wider', item.label),
        el('span', 'text-[10px] text-light-green uppercase tracking-widest', item.category)
      );
      overlay.append(info);
      box.append(media, overlay);
      wrap.append(box);
      if (item.caption) wrap.append(el('p', 'text-xs text-gray-500 mt-1.5 px-1 truncate', item.caption));
      grid.append(wrap);
    });
  })
  .catch(() => {});
