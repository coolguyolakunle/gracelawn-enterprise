document.addEventListener("DOMContentLoaded", () => {

  const grid = document.getElementById('gallery-grid');
  const lightbox = document.getElementById('lightbox');

  function openLightbox(contentHtml) {
    lightbox.innerHTML = `
      <button id="lightbox-close" class="absolute top-6 right-6 text-white text-3xl">&times;</button>
      ${contentHtml}
    `;

    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');

    document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  }

  function closeLightbox() {
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    lightbox.innerHTML = "";
  }

  grid.addEventListener('click', (e) => {
      const item = e.target.closest('.gallery-item');
      if (!item) return;

      const img = item.querySelector('img.gallery-img');
      const video = item.querySelector('video');

      // 🎥 VIDEO HANDLING
      if (video) {
        const src = video.querySelector('source')?.src;

        openLightbox(`
          <video controls autoplay class="max-w-[90%] max-h-[90%] object-contain rounded-lg shadow-lg">
            <source src="${src}" type="video/mp4">
          </video>
        `);
        return;
      }

      // 🖼 IMAGE HANDLING
      if (img) {
        openLightbox(`
          <img src="${img.src}" class="max-w-[90%] max-h-[90%] object-contain rounded-lg shadow-lg">
        `);
      }

  });

  // close on outside click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === "Escape") closeLightbox();
  });

});
