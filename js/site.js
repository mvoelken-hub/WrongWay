/* Für alle Seiten: Menü auf kleinen Bildschirmen und Teamvideo */
(() => {
  // --- Menü ---------------------------------------------------------------
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('menu');
  const behind = document.querySelectorAll('main, .site-footer');

  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    behind.forEach((node) => { node.inert = open; });
  };

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  toggle.addEventListener('click', () => setMenu(!isOpen()));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setMenu(false);
      toggle.focus();
    }
  });

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });

  // Beim Wechsel auf breite Fenster darf nichts gesperrt bleiben
  matchMedia('(min-width: 48rem)').addEventListener('change', () => setMenu(false));

  // --- Teamvideo ----------------------------------------------------------
  const video = document.querySelector('[data-team-video]');
  if (!video) return;

  const button = document.querySelector('.video-toggle');
  let wanted = !matchMedia('(prefers-reduced-motion: reduce)').matches;

  const label = () => {
    button.setAttribute('aria-label', video.paused ? 'Video abspielen' : 'Video anhalten');
    button.classList.toggle('is-playing', !video.paused);
  };
  // Autoplay kann vom Browser verweigert werden, dann bleibt das Posterbild stehen
  const play = () => video.play().catch(label);

  video.controls = false;
  button.hidden = false;
  label();
  video.addEventListener('play', label);
  video.addEventListener('pause', label);

  button.addEventListener('click', () => {
    wanted = video.paused;
    if (wanted) play(); else video.pause();
  });

  // Lädt und läuft erst, wenn das Video in Sichtweite ist
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && wanted) play();
    else video.pause();
  }, { threshold: 0.2 }).observe(video);
})();
