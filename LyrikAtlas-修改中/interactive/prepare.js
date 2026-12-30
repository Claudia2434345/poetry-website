// Warm the same URLs that each room will request. The ordinary browser cache
// is shared across the intro, the home page and the hall. No hidden game loops.
(() => {
  const network = navigator.connection;
  if (!/^https?:$/.test(location.protocol) || network?.saveData ||
      /(^|-)2g$/.test(network?.effectiveType) || !window.fetch) return;

  const root = new URL('.', document.currentScript.src);
  const hall = document.body.classList.contains('interactive-hall');
  const modest = network?.effectiveType === '3g' || network?.downlink < 3;
  const compact = matchMedia('(max-width:820px)').matches ||
                  network?.effectiveType === '3g' || network?.downlink < 7;
  const film = !matchMedia('(prefers-reduced-motion:reduce)').matches &&
               'VideoDecoder' in window && 'OffscreenCanvas' in window;
  const width = compact ? 1120 : 1600;
  const walk = i => 'walk-'+i+'-'+width+'.mp4?v=4';
  const room = (id, files) => files.map(file => 'experiences/' + id + '/' + file);
  const entrance = hall ? [] : ['index.html', 'assets/record-room' +
    (matchMedia('(max-width:839px)').matches ? '-small' : '') + '.webp'];
  const museum = room('motif', [
    'index.html','bg0.jpg','display/1Front.webp','light-tiles.webp',
    ...(film ? [walk(0),'clip-source.js'] : []),
    'bg1.jpg','display/2Front.webp',
    ...(film ? ['cut1.jpg','cut2.jpg'] : []),
    'display/1Left45.webp','display/1Right45.webp'
  ]);
  const gallery = room('gallery', [
    'index.html','three.module.min.js','eb.css?v=2',
    ...[1,5,9,4,8,3,7,2,6].map(i => i+'-wall.webp')
  ]);
  const planet = room('planet', ['index.html','planet-web.js','models/planet/avatar_daily.glb']);
  const sandbox = room('sandbox', ['index.html','gallery.js?v=2','assets/thumb01-rail.webp']);
  const details = room('motif', ['geist.woff2','views/0-1.webp','views/1-1.webp',
    'bg2.jpg','display/3Front.webp','display/2Left45.webp','display/2Right45.webp',
    ...[0,1,2,3].map(i => 'views/'+i+'-thumb.webp')]);
  const queue = [
    ...entrance,'experiences/return.css',...museum,
    ...gallery.slice(0, modest ? 2 : undefined),
    ...(film && !modest ? room('motif',[walk(1)]) : []),
    ...planet.slice(0, modest ? 1 : undefined),...sandbox.slice(0, modest ? 1 : undefined),
    ...(modest ? [] : details),
    ...(film && !modest ? room('motif',[walk(2)]) : [])
  ];
  // The hall reuses what finished during the intro. If the visitor stays,
  // use the remaining time for the rest of the collection.
  if (hall && !modest) {
    const more = ['bg3.jpg', 'display/4Front.webp'];
    for (let n=5;n<=12;n++) more.push('display/'+n+'Front.webp');
    queue.push(...room('motif',more));
  }

  // Only two low-priority transfers at a time. Reading, input and the visible
  // scene take precedence. Interrupted requests can be retried in the hall.
  let active = 0, ready = hall;
  async function download(file) {
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), 25000);
    try {
      const response = await fetch(new URL(file,root), {
        priority:'low', signal:abort.signal, credentials:'same-origin',
        keepalive:file.includes('/walk-')
      });
      if (response.ok) await response.arrayBuffer();
    } catch { /* A speculative miss is retried by the destination itself. */ }
    finally { clearTimeout(timer); active--; pump(); }
  }
  function pump() {
    if (!ready || document.hidden || !navigator.onLine || network?.saveData) return;
    while (active < (modest ? 1 : 2) && queue.length) {
      active++;
      download(queue.shift());
    }
  }
  function begin() { ready=true; pump(); }
  addEventListener('pageshow', pump);
  addEventListener('online', pump);
  document.addEventListener('visibilitychange', pump);

  const intro = document.querySelector('#opening[open]');
  if (intro && !intro.classList.contains('ready')) {
    const observe = new MutationObserver(() => {
      if (intro.classList.contains('ready') || !intro.open) { observe.disconnect(); begin(); }
    });
    observe.observe(intro, {attributes:true,attributeFilter:['class','open']});
  } else begin();

  // A visitor choosing a different room overrides the default order.
  let timer;
  for (const card of document.querySelectorAll('.card')) {
    const promote = () => {
      const id = card.getAttribute('href').split('/')[1];
      const score = file => Number(file.startsWith('experiences/'+id+'/'));
      queue.sort((a,b) => score(b)-score(a));
      pump();
    };
    card.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse') timer=setTimeout(promote,180);
    });
    card.addEventListener('pointerleave', () => clearTimeout(timer));
    card.addEventListener('focus', promote);
    card.addEventListener('pointerdown', promote);
  }
  document.querySelectorAll('a[href="interactive/index.html"]').forEach(link => {
    link.addEventListener('focus', begin);
    link.addEventListener('pointerdown', begin);
  });
})();
