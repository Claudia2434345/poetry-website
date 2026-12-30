const skyTearTextures = [
  // Bright blue painted sky
  "home-hero/layer0.webp",
  // The mobile canvas renders at most 1.5 device pixels per CSS pixel.
  matchMedia("(max-width: 700px)").matches || navigator.connection?.saveData
    ? "home-hero/layer1-small.webp" : "home-hero/layer1.webp",
  // Cropped poem layer from the approved preview
  "home-hero/layer2.webp",
];
