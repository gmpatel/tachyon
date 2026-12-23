// Sunflow website: the screenshot slideshow (arrows, thumbnails, ← →, swipe, auto-advance while on screen).
(() => {
  const box = document.querySelector('.shots');
  if (!box) return;
  const slides = [...box.querySelectorAll('.stage figure')];
  const thumbs = [...box.querySelectorAll('.thumbs button')];
  let at = 0, timer = 0, seen = false;
  const show = (i) => {
    at = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('on', k === at));
    thumbs.forEach((t, k) => { t.classList.toggle('on', k === at); t.setAttribute('aria-current', k === at ? 'true' : 'false'); });
  };
  const auto = () => { clearInterval(timer); if (seen && !matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => show(at + 1), 6000); };
  const go = (i) => { show(i); auto(); };
  box.querySelector('.prev').addEventListener('click', () => go(at - 1));
  box.querySelector('.next').addEventListener('click', () => go(at + 1));
  thumbs.forEach((t, k) => t.addEventListener('click', () => go(k)));
  box.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') go(at - 1); if (e.key === 'ArrowRight') go(at + 1); });
  let x0 = null;
  const stage = box.querySelector('.stage');
  stage.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) go(at + (dx < 0 ? 1 : -1)); });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; auto(); }, { threshold: 0.4 }).observe(stage);
  show(0);
})();
