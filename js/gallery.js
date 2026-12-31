/* Galerie: Fotos, Filter und Großansicht aus data/gallery.json.
   fetch() braucht einen Webserver, als file:// geöffnet bleibt die Galerie leer. */
(() => {
  const ALL = 'Alle';
  const grid = document.getElementById('galleryGrid');
  const filter = document.getElementById('galleryFilter');
  const status = document.getElementById('galleryStatus');
  const lightbox = document.getElementById('lightbox');
  const lightboxCount = document.getElementById('lightboxCount');
  const prevButton = document.getElementById('prevBtn');
  const nextButton = document.getElementById('nextBtn');

  const lightboxImage = new Image();
  lightboxImage.className = 'lightbox__image';

  const wide = matchMedia('(min-width: 64rem)');
  const medium = matchMedia('(min-width: 48rem)');

  let photos = [];
  let visible = [];
  let category = ALL;
  let current = 0;

  // --- Fotos und Filter ---------------------------------------------------
  const createPhoto = (photo, index, columnCount) => {
    const img = new Image(photo.width, photo.height);
    img.alt = photo.alt;
    img.decoding = 'async';
    if (index > 3) img.loading = 'lazy';
    if (photo.small) {
      const sources = [`${photo.small} 480w`, `${photo.src} ${photo.width}w`];
      if (photo.medium) sources.push(`${photo.medium} 960w`);
      img.sizes = `${Math.round(100 / columnCount)}vw`;
      img.srcset = sources.join(', ');
    }
    img.src = photo.src;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery__photo';
    button.setAttribute('aria-haspopup', 'dialog');
    button.append(img);
    button.addEventListener('click', () => openLightbox(visible.indexOf(photo)));
    return button;
  };

  // Jedes Foto kommt in die gerade kürzeste Spalte, so enden alle ähnlich
  const layout = () => {
    const columnCount = Math.min(wide.matches ? 4 : medium.matches ? 3 : 2, visible.length);
    const columns = Array.from({ length: columnCount }, () => ({ node: document.createElement('div'), height: 0 }));
    visible.forEach((photo, index) => {
      const shortest = columns.reduce((a, b) => (b.height < a.height - 0.01 ? b : a));
      shortest.node.append(createPhoto(photo, index, columnCount));
      shortest.height += photo.height / photo.width;
    });
    columns.forEach(({ node }) => { node.className = 'gallery__column'; });
    grid.replaceChildren(...columns.map(({ node }) => node));
  };

  const show = (selected) => {
    category = selected;
    visible = photos.filter((photo) => category === ALL || photo.category === category);
    layout();
    filter.querySelectorAll('button').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.value === category));
    });
    status.textContent = `${category}: ${visible.length} ${visible.length === 1 ? 'Foto' : 'Fotos'}`;
  };

  // Neue Kategorien aus der JSON-Datei erscheinen automatisch als Filter
  const createFilter = () => {
    const names = [ALL, ...new Set(photos.map((photo) => photo.category))];
    filter.append(...names.map((name) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'filter-button';
      button.value = name;
      button.textContent = name;
      button.addEventListener('click', () => show(name));
      return button;
    }));
  };

  // --- Großansicht --------------------------------------------------------
  const preload = (index) => { new Image().src = visible[index].src; };
  const wrap = (index) => (index + visible.length) % visible.length;

  const showPhoto = (index) => {
    current = wrap(index);
    const photo = visible[current];
    lightboxImage.width = photo.width;
    lightboxImage.height = photo.height;
    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.alt;
    lightboxCount.textContent = `Foto ${current + 1} von ${visible.length}`;
    preload(wrap(current + 1));
    preload(wrap(current - 1));
  };

  const openLightbox = (index) => {
    prevButton.hidden = visible.length < 2;
    nextButton.hidden = visible.length < 2;
    showPhoto(index);
    lightbox.prepend(lightboxImage);
    // Natives <dialog>: hält den Fokus, schließt mit Esc und gibt den Fokus zurück
    lightbox.showModal();
    document.body.classList.add('lightbox-open');
  };

  prevButton.addEventListener('click', () => showPhoto(current - 1));
  nextButton.addEventListener('click', () => showPhoto(current + 1));
  document.getElementById('closeLightbox').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('close', () => document.body.classList.remove('lightbox-open'));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  lightbox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') showPhoto(current + 1);
    if (event.key === 'ArrowLeft') showPhoto(current - 1);
  });

  // Wischen: nur mit einem Finger und klar waagerecht, damit Zoomen möglich bleibt
  let start = null;
  lightbox.addEventListener('touchstart', (event) => {
    const [touch] = event.touches;
    start = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
  }, { passive: true });

  lightbox.addEventListener('touchend', (event) => {
    if (!start || event.touches.length > 0) return;
    const [touch] = event.changedTouches;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    start = null;
    const zoomed = window.visualViewport && window.visualViewport.scale > 1.05;
    if (zoomed || visible.length < 2 || Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    showPhoto(current + (dx < 0 ? 1 : -1));
  }, { passive: true });

  // Hineingezoomt soll sich das Foto wieder mit einem Finger verschieben lassen
  window.visualViewport?.addEventListener('resize', () => {
    lightbox.style.touchAction = window.visualViewport.scale > 1.05 ? 'auto' : '';
  });

  // --- Start --------------------------------------------------------------
  fetch('data/gallery.json')
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((data) => {
      photos = data;
      createFilter();
      show(ALL);
      wide.addEventListener('change', layout);
      medium.addEventListener('change', layout);
    })
    .catch((error) => {
      console.error('Galerie konnte nicht geladen werden:', error);
      grid.textContent = 'Die Fotos lassen sich gerade nicht laden. Versuch es bitte später noch einmal.';
      grid.classList.add('noscript-note');
    });
})();
