(() => {
  const canvas = document.querySelector('.home-hero__sky');
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
  if (!gl) return;

  const vertexSource = `
    attribute vec2 position;
    varying vec2 uv;

    void main() {
      uv = position * .5 + .5;
      gl_Position = vec4(position, 0., 1.);
    }
  `;

  const fragmentSource = `
    precision highp float;
    varying vec2 uv;
    uniform sampler2D sky, portrait, poem;
    uniform vec2 resolution, mouse, poemCenter;
    uniform float time, opening, artworkScale, skyAspect, portraitAspect;
    uniform vec3 tears[18];

    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3. - 2. * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x),
                 mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y);
    }

    float paperNoise(vec2 p) {
      float amplitude = .5, value = 0.;
      for (int i = 0; i < 4; i++) {
        value += amplitude * noise(p);
        p = p * 2.03 + 7.1;
        amplitude *= .5;
      }
      return value;
    }

    vec2 cover(vec2 p, float textureAspect, float canvasAspect) {
      vec2 scale = min(vec2(1.), vec2(canvasAspect / textureAspect, textureAspect / canvasAspect));
      return (p - .5) * scale + .5;
    }

    float mergeTears(float a, float b) {
      float t = clamp(.5 + .5 * (a - b) / .045, 0., 1.);
      return mix(b, a, t) + .045 * t * (1. - t);
    }

    void main() {
      float aspect = resolution.x / resolution.y;
      vec2 p = (uv - .5) * vec2(aspect, 1.);
      vec2 openingPosition = (p - vec2(0., -.03)) * vec2(.86, 1.);
      float edge = .235 * artworkScale * opening - length(openingPosition);
      edge += (paperNoise(p * 2.6 + 3.) - .5) * .16 * opening * artworkScale;

      for (int i = 0; i < 18; i++) {
        vec3 tear = tears[i];
        if (tear.z > 0.) edge = mergeTears(edge, tear.z - length(p - tear.xy));
      }

      edge += (paperNoise(p * 13.) - .5) * .05;
      edge += (paperNoise(p * 42. + 2.) - .5) * .022;
      edge += (noise(p * 120.) - .5) * .006;
      float rim = .007 + .016 * paperNoise(p * 9. + 5.);

      vec2 skyUv = (cover(uv, skyAspect, aspect) - .5) * .94 + .5;
      skyUv += vec2(sin(time * .05) * .012, 0.) + mouse * vec2(.006, -.005);
      skyUv += (vec2(paperNoise(skyUv * 3. + time * .02),
                     paperNoise(skyUv * 3. + 9. - time * .016)) - .5) * .006;
      vec3 top = texture2D(sky, skyUv).rgb;
      float lip = smoothstep(-.05, -rim, edge);
      top *= 1. - .13 * lip * lip;
      top += .06 * smoothstep(-.03, -rim * 1.3, edge) * (1. - smoothstep(-rim * 1.3, -rim, edge));

      vec2 portraitUv = (cover(uv, portraitAspect, aspect) - .5) * .9 + .5;
      portraitUv -= mouse * vec2(.016, -.012);
      vec3 bottom = texture2D(portrait, portraitUv).rgb;
      bottom *= mix(.42, 1., smoothstep(0., .075, edge));

      float fiber = .5 * (paperNoise(p * 90.) + noise(p * 240.));
      vec3 paper = vec3(.985, .98, .965) * (.86 + .16 * fiber);
      paper *= 1. - .22 * smoothstep(-rim * .45, 0., edge);
      vec3 color = mix(top, paper, smoothstep(-rim, -rim * .82, edge));
      color = mix(color, bottom, smoothstep(-.0012, .0012, edge));

      vec2 poemUv = (p - poemCenter) / (vec2(.34, .297) * artworkScale) + .5;
      poemUv.y = 1. - poemUv.y;
      vec2 shadowUv = poemUv - vec2(.032, .042);
      float pageOpacity = smoothstep(.55, 1., opening);
      if (all(greaterThan(shadowUv, vec2(0.))) && all(lessThan(shadowUv, vec2(1.)))) {
        float shadow = texture2D(poem, shadowUv).a * .4;
        shadow += .15 * (texture2D(poem, shadowUv + vec2(.019, .019)).a
          + texture2D(poem, shadowUv + vec2(-.019, .019)).a
          + texture2D(poem, shadowUv + vec2(.019, -.019)).a
          + texture2D(poem, shadowUv - vec2(.019, .019)).a);
        color *= 1. - .28 * shadow * pageOpacity;
      }
      if (all(greaterThan(poemUv, vec2(0.))) && all(lessThan(poemUv, vec2(1.)))) {
        vec4 page = texture2D(poem, poemUv);
        color = mix(color, page.rgb, page.a * pageOpacity);
      }

      color += (hash(uv * resolution + time) - .5) * .018;
      gl_FragColor = vec4(color, 1.);
    }
  `;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const trail = [];
  const tearBuffer = new Float32Array(18 * 3);
  let scene, frameId, startedAt, pointer, previousPoint;
  let width, height;
  let visible = true;
  let mouseX = 0;
  let mouseY = 0;

  function compileShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
    gl.deleteShader(shader);
    return null;
  }

  function createScene(images) {
    const vertex = compileShader(gl.VERTEX_SHADER, vertexSource);
    const fragment = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
    if (!vertex || !fragment) return;

    const program = gl.createProgram();
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    for (const [unit, name] of ['sky', 'portrait', 'poem'].entries()) {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, Number(name !== 'poem'));
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, images[unit]);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform1i(gl.getUniformLocation(program, name), unit);
    }

    gl.uniform1f(gl.getUniformLocation(program, 'skyAspect'), images[0].naturalWidth / images[0].naturalHeight);
    gl.uniform1f(gl.getUniformLocation(program, 'portraitAspect'), images[1].naturalWidth / images[1].naturalHeight);
    const animatedUniforms = ['resolution', 'time', 'opening', 'artworkScale', 'mouse', 'poemCenter', 'tears[0]'];
    return Object.fromEntries(animatedUniforms.map(name => [name, gl.getUniformLocation(program, name)]));
  }

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const density = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(1800000 / (bounds.width * bounds.height)));
    width = Math.round(bounds.width * density);
    height = Math.round(bounds.height * density);
    requestFrame();
  }

  function requestFrame() {
    if (scene && visible && width && height && !frameId) frameId = requestAnimationFrame(draw);
  }

  function draw(now) {
    frameId = null;
    if (!scene || !visible) return;
    // When the static painting has already been visible, join the animation
    // at the matching open frame instead of abruptly closing the tear again.
    startedAt ??= now - (now > 650 && !document.querySelector('#opening[open]') ? 1850 : 0);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    const aspect = width / height;
    const still = reducedMotion.matches;
    const time = still ? 0 : (now - startedAt) / 1000;
    const progress = still ? 1 : Math.min(1, Math.max(0, (time - .35) / 1.5));
    const opening = 1 - (1 - progress) ** 4 + Math.sin(progress * Math.PI) * .06;
    const artworkScale = Math.min(1, aspect * 1.55);

    mouseX = still ? 0 : mouseX + ((pointer ? pointer.x * 2 : 0) - mouseX) * .06;
    mouseY = still ? 0 : mouseY + ((pointer ? pointer.y * 2 : 0) - mouseY) * .06;

    tearBuffer.fill(0);
    let offset = 0;
    for (let i = trail.length - 1; !still && i >= 0; i--) {
      const tear = trail[i];
      const age = (now - tear.createdAt) / tear.lifetime;
      if (age >= 1) {
        trail.splice(i, 1);
        continue;
      }
      const remaining = 1 - age;
      const radius = tear.radius * Math.min(1, age / .07) * remaining ** 2 * (3 - 2 * remaining);
      tearBuffer.set([tear.x * aspect, tear.y, radius * artworkScale], offset);
      offset += 3;
    }
    if (pointer && !still) tearBuffer.set([pointer.x * aspect, pointer.y, .075 * artworkScale], offset);

    gl.uniform2f(scene.resolution, width, height);
    gl.uniform1f(scene.time, time);
    gl.uniform1f(scene.opening, opening);
    gl.uniform1f(scene.artworkScale, artworkScale);
    gl.uniform2f(scene.mouse, mouseX, mouseY);
    gl.uniform2f(scene.poemCenter, .129 * artworkScale - mouseX * .004,
      -.03 - .19 * artworkScale + (1 - Math.min(1, opening)) * .05 + mouseY * .004);
    gl.uniform3fv(scene['tears[0]'], tearBuffer);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (!canvas.hasAttribute('data-ready')) canvas.setAttribute('data-ready', '');
    if (!still) requestFrame();
  }

  function leaveTrail(point, radius, lifetime) {
    trail.push({ ...point, radius, lifetime, createdAt: performance.now() });
    if (trail.length > 16) trail.shift();
  }

  function pointFromEvent(event) {
    const bounds = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - bounds.left) / bounds.width - .5,
      y: .5 - (event.clientY - bounds.top) / bounds.height,
    };
  }

  function movePointer(event) {
    if (reducedMotion.matches) return;
    pointer = pointFromEvent(event);
    if (!previousPoint || Math.hypot((pointer.x - previousPoint.x) * width / height, pointer.y - previousPoint.y) > .055) {
      leaveTrail(pointer, .085 + Math.random() * .03, 2800);
      previousPoint = pointer;
    }
  }

  function clearPointer() {
    pointer = null;
    previousPoint = null;
  }

  canvas.addEventListener('pointermove', movePointer);
  canvas.addEventListener('pointerdown', event => {
    if (event.button !== 0 || reducedMotion.matches) return;
    leaveTrail(pointFromEvent(event), .17, 4200);
    movePointer(event);
  });
  canvas.addEventListener('pointerleave', clearPointer);
  canvas.addEventListener('pointercancel', clearPointer);
  canvas.addEventListener('pointerup', event => {
    if (event.pointerType === 'touch') clearPointer();
  });

  reducedMotion.addEventListener('change', () => {
    clearPointer();
    trail.length = 0;
    requestFrame();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    requestFrame();
  }).observe(canvas);
  new ResizeObserver(resize).observe(canvas);

  // Embedded textures also load when index.html is opened directly from disk.
  async function loadTexture(source) {
    const image = new Image();
    image.src = source;
    try {
      await image.decode();
    } catch (error) {
      if (!/layer1-(small\.webp|medium\.avif)$/.test(source)) throw error;
      image.src = 'home-hero/layer1.webp';
      await image.decode();
    }
    return image;
  }

  function isolatePoem(image) {
    const layer = document.createElement('canvas');
    layer.width = image.naturalWidth;
    layer.height = image.naturalHeight;
    const context = layer.getContext('2d');
    const outline = new Path2D(`M345 11 C340 28 335 47 334 66
      C334 92 324 111 314 130 C300 154 287 190 277 215
      C272 237 242 244 219 250 C194 256 164 263 137 267
      C119 271 102 263 86 270 C62 281 34 291 6 299
      C10 278 19 255 25 232 C31 208 48 181 68 160
      C92 136 121 117 149 100 C172 79 194 63 223 52
      C256 38 290 31 318 21 Z`);
    context.clip(outline);
    context.drawImage(image, 0, 0);
    return layer;
  }

  let textures;
  function start() {
    textures ??= Promise.all(skyTearTextures.map(loadTexture));
    textures.then(([sky, portrait, poem]) => {
      if (gl.isContextLost()) return;
      scene = createScene([sky, portrait, isolatePoem(poem)]);
      resize();
    }).catch(() => {
      canvas.removeAttribute('data-ready');
      textures = null;
      addEventListener('online', start, { once: true });
    });
  }

  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    scene = null;
    canvas.removeAttribute('data-ready');
  });
  canvas.addEventListener('webglcontextrestored', start);
  start();
})();
