(() => {
  const room = document.querySelector('.collection');
  const windowEl = document.querySelector('.cards-window');
  if (!room || !windowEl) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let target = 0;
  let frame = 0;

  function maxScroll() {
    return Math.max(0, windowEl.scrollWidth - windowEl.clientWidth);
  }

  function animate() {
    const gap = target - windowEl.scrollLeft;
    if (Math.abs(gap) < 4) {
      windowEl.scrollLeft = target;
      frame = 0;
      return;
    }
    windowEl.scrollLeft += gap * .15;
    frame = requestAnimationFrame(animate);
  }

  function setTarget(value) {
    target = Math.max(0, Math.min(maxScroll(), value));
    if (!frame) frame = requestAnimationFrame(animate);
  }

  function center() {
    cancelAnimationFrame(frame);
    frame = 0;
    target = innerWidth <= 580 ? 0 : maxScroll() / 2;
    windowEl.scrollLeft = target;
  }

  room.addEventListener('pointermove', event => {
    if (reducedMotion.matches || event.pointerType !== 'mouse') return;
    const bounds = windowEl.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    setTarget(progress * maxScroll());
  });

  windowEl.addEventListener('focusin', event => {
    const card = event.target.closest('.card');
    if (card) card.scrollIntoView({block: 'nearest', inline: 'nearest', behavior: reducedMotion.matches ? 'instant' : 'smooth'});
  });

  windowEl.addEventListener('scroll', () => {
    if (!frame) target = windowEl.scrollLeft;
  }, {passive: true});

  addEventListener('resize', center);
  center();
})();

// Only prefetch a chosen experience on sustained hover or keyboard focus.
// Browsers can reuse these same-origin responses on navigation.
(() => {
  const connection = navigator.connection;
  if (location.protocol === 'file:' || connection?.saveData ||
      (connection?.effectiveType && connection.effectiveType !== '4g') ||
      !document.createElement('link').relList.supports?.('prefetch')) return;
  const warmed = new Set();
  const scripts = { planet: 'planet-web.js', sandbox: 'gallery.js?v=2', gallery: 'three.module.min.js' };
  let timer;
  function warm(card) {
    if (document.hidden || warmed.has(card.href)) return;
    warmed.add(card.href);
    const game = card.getAttribute('href').split('/')[1];
    const files = [card.href];
    if (scripts[game]) files.push(new URL(scripts[game], card.href).href);
    for (const href of files) {
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = href;
      document.head.append(link);
    }
  }
  const cancel = () => clearTimeout(timer);
  for (const card of document.querySelectorAll('.card')) {
    const schedule = () => {
      cancel();
      timer = setTimeout(() => warm(card), 220);
    };
    card.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') schedule(); });
    card.addEventListener('pointerleave', cancel);
    card.addEventListener('focus', schedule);
    card.addEventListener('blur', cancel);
  }
})();
