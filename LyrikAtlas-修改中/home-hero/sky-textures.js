// The renderer caps its backing store at 1.8 Mpx, even on Retina screens.
const skyTearTextures = (() => {
  const scale = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(1800000 / (innerWidth * innerHeight)));
  const width = Math.max(innerWidth, (innerHeight - 76) * 1.79) * scale;
  const compact = matchMedia('(max-width:700px)').matches || navigator.connection?.saveData;
  const portrait = compact || width <= 1296 ? 'layer1-small.webp'
    : width <= 1800 ? 'layer1-medium.avif' : 'layer1.webp';
  return ['layer0.webp', portrait, 'layer2.webp'].map(file => 'home-hero/' + file);
})();
