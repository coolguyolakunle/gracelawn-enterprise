// Fills in the text and links edited in the admin panel
fetch(window.gracelawnApiUrl('/api/content'))
  .then(r => r.ok ? r.json() : {})
  .then(c => {
    document.querySelectorAll('[data-content]').forEach(el => {
      const v = c[el.dataset.content];
      if (v) el.textContent = v.replace(/^(tel|mailto):/, '');
    });
    document.querySelectorAll('[data-content-href]').forEach(el => {
      const k = el.dataset.contentHref;
      let v = c[k];
      if (!v) return;
      if (k === 'email') v = 'mailto:' + v.replace(/^mailto:/, '');
      if (k === 'phone') v = 'tel:' + v.replace(/^tel:/, '');
      el.href = v;
    });
    document.querySelectorAll('[data-content-bg]').forEach(el => {
      const v = c[el.dataset.contentBg];
      if (v) el.style.backgroundImage = `url('${v}')`;
    });
  })
  .catch(() => {});
