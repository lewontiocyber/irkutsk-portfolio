/* A continuous ribbon folds from broad interlocking loops into the Lev signature. */
(() => {
  const canvas = document.querySelector("#figureCanvas");
  const scene = document.querySelector(".signature");
  const pin = scene.querySelector(".signature__pin");
  const nav = document.querySelector(".pf-switch");
  const intro = scene.querySelector(".hero__grid");
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const openRibbon = [
    [[-.42,.78,-.34],[-.28,.97,-.20],[-.18,.79,-.08],[.02,.58,.02]],
    [[.02,.58,.02],[.26,.32,.38],[.35,.04,.45],[.62,.16,.13]],
    [[.62,.16,.13],[.90,.28,-.48],[.75,.69,-.55],[.49,.71,-.25]],
    [[.49,.71,-.25],[.18,.74,.08],[.17,.43,.58],[.45,.42,.67]],
    [[.45,.42,.67],[.74,.41,.76],[.91,1.05,.34],[1.37,.68,-.10]]
  ];
  const wovenRibbon = [
    [[-.14,.75,-.38],[.04,.91,-.19],[.24,.80,.34],[.39,.53,.45]],
    [[.39,.53,.45],[.65,.10,.46],[.82,-.02,-.26],[.88,.27,-.32]],
    [[.88,.27,-.32],[.97,.78,-.57],[.66,.94,-.36],[.47,.72,-.16]],
    [[.47,.72,-.16],[.27,.48,.12],[.19,.18,.65],[.40,.23,.70]],
    [[.40,.23,.70],[.64,.26,.68],[.62,.82,.39],[1.16,.71,.12]]
  ];
  const signature = [
    [[.12,.38,.16],[.02,.37,.16],[.15,.095,.16],[.29,.115,.16]],
    [[.29,.115,.16],[.52,.14,.16],[.21,.68,.26],[.12,.71,.26]],
    [[.12,.71,.26],[-.03,.79,.26],[.04,.59,-.01],[.21,.60,-.01]],
    [[.21,.60,-.01],[.31,.605,-.01],[.38,.76,.14],[.48,.65,.14]],
    [[.48,.65,.14],[.58,.59,.14],[.70,.47,.16],[.61,.425,.16]],
    [[.61,.425,.16],[.50,.38,.16],[.425,.62,.22],[.52,.675,.22]],
    [[.52,.675,.22],[.64,.745,.22],[.726,.593,.20],[.773,.511,.20]],
    [[.773,.511,.20],[.783,.498,.20],[.728,.697,.18],[.79,.67,.18]],
    [[.79,.67,.18],[.843,.647,.18],[.893,.54,.16],[.912,.50,.16]],
    [[.912,.50,.16],[.937,.465,.16],[.938,.556,.14],[1.015,.455,.14]]
  ];
  const steps = 162, channels = 16;
  const columns = channels + 1;
  const vertices = new Float32Array((steps + 1) * columns * 8);
  const indices = new Uint16Array(steps * channels * 6);
  const centers = new Float32Array((steps + 1) * 3);
  const profile = Array.from({length:columns},(_, i) => {
    const s = i / channels * 2 - 1;
    return [s, .19 * Math.cos(s * 3.1) + .018 * Math.cos(s * 19),
      -.589 * Math.sin(s * 3.1) - .342 * Math.sin(s * 19)];
  });
  let frame = 0, lastTime = 0, lastPaint = -Infinity, lastScroll = -Infinity, geometryReady = false;
  let total = 0, velocity = 0, aim = 0, start = 0, distance = 1, visible = false;
  let width = 0, height = 0, dpr = 1;
  let gl, program, buffer, viewportUniform, lightingUniform, scrollUniform, ctx, initialized = false;
  const mix = (a, b, t) => a + (b - a) * t;
  const clamp = value => Math.max(0, Math.min(1, value));
  const ease = value => { const t = clamp(value); return t * t * (3 - 2 * t); };

  let index = 0;
  for (let i = 0; i < steps; i++) {
    for (let j = 0; j < channels; j++) {
      const a = i * columns + j, b = a + columns;
      indices.set([a, b, a + 1, b, b + 1, a + 1], index);
      index += 6;
    }
  }

  function shader(type, source) {
    const object = gl.createShader(type);
    gl.shaderSource(object, source);
    gl.compileShader(object);
    if (!gl.getShaderParameter(object, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(object));
    return object;
  }

  function init() {
    gl = canvas.getContext("webgl", { alpha:true, antialias:false, premultipliedAlpha:false, powerPreference:"high-performance" });
    if (!gl) {
      ctx = canvas.getContext("2d");
      return;
    }
    const vertexShader = shader(gl.VERTEX_SHADER, `
      attribute vec3 position;
      attribute vec3 normal;
      attribute vec2 ribbon;
      uniform vec2 viewport;
      varying vec3 facing;
      varying vec2 uv;
      varying vec2 screenPoint;
      void main() {
        facing = normal;
        uv = ribbon;
        vec2 screen = position.xy / viewport;
        screenPoint = screen;
        gl_Position = vec4(screen.x * 2.0 - 1.0, 1.0 - screen.y * 2.0,
          clamp(-position.z / (viewport.y * 1.1), -0.96, 0.96), 1.0);
      }
    `);
    const fragmentShader = shader(gl.FRAGMENT_SHADER, `
      precision mediump float;
      varying vec3 facing;
      varying vec2 uv;
      varying vec2 screenPoint;
      uniform vec2 viewport;
      uniform float lighting;
      uniform float scrollProgress;
      void main() {
        vec3 n = normalize(facing);
        if (n.z < 0.0) n = -n;
        vec3 warm = normalize(vec3(-0.49 + 0.30 * sin(lighting * 0.6),
          -0.62, 0.69 + 0.12 * cos(lighting * 0.4)));
        vec3 cold = normalize(vec3(0.66,-0.23 + 0.30 * sin(lighting * 0.45),0.66));
        float body = max(0.0, dot(n, vec3(-0.32,-0.46,0.83)));
        float silk = 0.965 + 0.035 * cos(uv.y * 72.0);
        float highlight = pow(max(0.0, dot(n, warm)), 22.0);
        float reflection = pow(max(0.0, dot(n, cold)), 8.0);
        float edge = pow(abs(uv.y), 14.0) * (0.32 + 0.68 * body);
        float sweep = 0.67 + 0.33 * cos(uv.x * 18.0 - lighting + scrollProgress * 7.0);
        vec3 color = silk * mix(vec3(0.18,0.04,0.055),vec3(0.72,0.18,0.22),body);
        color += highlight * vec3(1.0,0.78,0.62) * sweep;
        color += reflection * vec3(0.22,0.24,0.42) * (0.7 + 0.3 * sin(uv.x * 13.0 + lighting));
        color += edge * vec3(0.22,0.08,0.07);
        float visibility = viewport.x > 700.0 ? smoothstep(.17,.74,screenPoint.x) : smoothstep(.24,.83,screenPoint.y);
        gl_FragColor = vec4(clamp(color, 0.0, 1.0), mix(.18,1.0,visibility));
      }
    `);
    program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    gl.useProgram(program);
    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices.byteLength, gl.DYNAMIC_DRAW);
    for (const [name, size, offset] of [["position",3,0],["normal",3,12],["ribbon",2,24]]) {
      const location = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, 32, offset);
    }
    const elements = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, elements);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
    viewportUniform = gl.getUniformLocation(program, "viewport");
    lightingUniform = gl.getUniformLocation(program, "lighting");
    scrollUniform = gl.getUniformLocation(program, "scrollProgress");
    gl.clearColor(0, 0, 0, 0);
    gl.enable(gl.DEPTH_TEST);

  }

  function point(curve, u) {
    const [a,b,c,d] = curve;
    const v = 1 - u;
    return a.map((n,k) => v ** 3 * n + 3 * v * v * u * b[k] + 3 * v * u * u * c[k] + u ** 3 * d[k]);
  }

  const signaturePoints = signature.flatMap((curve, i) =>
    Array.from({ length: 17 }, (_, j) => i && j === 0 ? null : point(curve, j / 16)).filter(Boolean)
  );
  const signatureDistances = [0];
  for (let i = 1; i < signaturePoints.length; i++) {
    const [x,y] = signaturePoints[i], [px,py] = signaturePoints[i - 1];
    signatureDistances.push(signatureDistances[i - 1] + Math.hypot(x - px, y - py));
  }
  const signatureSamples = [];
  for (let i = 0, j = 1; i <= steps; i++) {
    const distance = signatureDistances.at(-1) * i / steps;
    while (j < signaturePoints.length - 1 && signatureDistances[j] < distance) j++;
    const t = (distance - signatureDistances[j-1]) / (signatureDistances[j] - signatureDistances[j-1]);
    signatureSamples.push(signaturePoints[j-1].map((v, axis) => mix(v, signaturePoints[j][axis], t)));
  }

  function samplePath(curves, progress) {
    const position = progress * curves.length;
    const index = Math.min(curves.length - 1, Math.floor(position));
    return point(curves[index], position - index);
  }

  const openSamples = Array.from({ length:steps + 1 }, (_, i) => samplePath(openRibbon, i / steps));
  const wovenSamples = Array.from({ length:steps + 1 }, (_, i) => samplePath(wovenRibbon, i / steps));

  function build(time) {
    const mobile = width <= 700;
    const span = Math.min(width * (mobile ? 1.06 : .82), height * 2.2);
    const rise = Math.min(height * .85, span * (mobile ? 1.26 : .70));
    const left = (width - span) * (mobile ? .5 : 1.24);
    const top = (height - rise) / 2;
    const depth = rise * .57;
    const enter = ease(total / .39);
    const weave = ease((total - .12) / .58);
    const logoBlend = ease((total - .52) / .45);
    const logoWidth = Math.min(width * (mobile ? .81 : .48), height * (mobile ? .65 : .85));
    const logoHeight = logoWidth * .78;
    const logoLeft = width * (mobile ? .51 : .73) - logoWidth * .51;
    const logoTop = mobile
      ? Math.min(height - logoHeight * .80 - 20, Math.max(height * .53, intro.offsetHeight + 20) - logoHeight * .12)
      : height * .78 - logoHeight * .50;
    for (let i=0;i<=steps;i++) {
      const t = i / steps;
      const [ax,ay,az] = openSamples[i], [bx,by,bz] = wovenSamples[i];
      const x=mix(ax,bx,weave), y=mix(ay,by,weave), z=mix(az,bz,weave);
      const [lx,ly,lz] = signatureSamples[i];
      const breathe = Math.sin(t * 11 + time * .62 + total * 7) * (1 - logoBlend);
      const k=i*3;
      centers[k]=mix(left + span * (x + (1 - enter) * .97),logoLeft + lx*logoWidth,logoBlend);
      centers[k+1]=mix(top + rise * (y + .012 * breathe + (1 - enter) * .19),logoTop+ly*logoHeight,logoBlend);
      centers[k+2]=mix(depth*(z + .041*breathe),lz*depth,logoBlend);
    }
    for (let i = 0; i <= steps; i++) {
      const center=i*3, t=i/steps;
      const before=Math.max(0,i-1)*3, after=Math.min(steps,i+1)*3;
      const dx=centers[after]-centers[before],dy=centers[after+1]-centers[before+1],dz=centers[after+2]-centers[before+2];
      const tangentLength=Math.sqrt(dx*dx+dy*dy)||1;
      const sideX=-dy/tangentLength,sideY=dx/tangentLength;
      const twist = mix(-.30 + 8.6 * t + 1.2 * Math.sin(t * 8 + weave * 1.8) + weave * 2.6,
        .21 * Math.sin(t * 35 + time * .62), logoBlend);
      const relaxed = Math.min(span * .165, rise * .25) * (.66 + .34 * Math.sin(Math.PI * t) ** 2);
      const tip = .28 + .72 * Math.min(1, t * 9, (1 - t) * 9);
      const logoStroke = logoWidth * (.012 + .011 * Math.sin(2.6 + t * 25) ** 2);
      const breadth = mix(relaxed * tip, logoStroke, logoBlend);
      const sin = Math.sin(twist), cos = Math.cos(twist);
      for (let j = 0; j <= channels; j++) {
        const [s,flute,slope]=profile[j];
        const lateral = breadth * (s * cos - flute * sin);
        const offset = (i * columns + j) * 8;
        vertices[offset] = centers[center] + sideX * lateral;
        vertices[offset + 1] = centers[center+1] + sideY * lateral;
        vertices[offset + 2] = centers[center+2] + breadth * (s * sin + flute * cos);
        const lateralSlope=cos-slope*sin, verticalSlope=sin+slope*cos;
        const ux=sideX*lateralSlope, uy=sideY*lateralSlope;
        const nx=dy*verticalSlope-dz*uy,ny=dz*ux-dx*verticalSlope,nz=dx*uy-dy*ux;
        const length=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;
        vertices[offset+3]=nx/length;
        vertices[offset+4]=ny/length;
        vertices[offset+5]=nz/length;
        vertices[offset + 6] = t;
        vertices[offset + 7] = s;
      }
    }
  }

  function paintFallback() {
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const faces = [];
    for (let i = 0; i < steps; i += 2) {
      for (let j = 0; j < channels; j += 2) {
        const a = (i * columns + j) * 8, b = a + columns * 16;
        faces.push([a, b, b + 16, a + 16, vertices[a + 2] + vertices[b + 2]]);
      }
    }
    faces.sort((a,b) => a[4] - b[4]);
    for (const [a,b,c,d] of faces) {
      const sign = vertices[a + 5] < 0 ? -1 : 1;
      const light = clamp(.43 - sign * vertices[a + 4] * .33 + Math.abs(vertices[a + 5]) * .38);
      const cool = Math.max(0, vertices[a + 3] * sign);
      ctx.fillStyle = ctx.strokeStyle = `rgb(${Math.round(75 + light * 133)},${Math.round(13 + cool * 48)},${Math.round(48 + light * 31 + cool * 70)})`;
      ctx.lineWidth = .7;
      ctx.beginPath();
      ctx.moveTo(vertices[a], vertices[a + 1]);
      ctx.lineTo(vertices[b], vertices[b + 1]);
      ctx.lineTo(vertices[c], vertices[c + 1]);
      ctx.lineTo(vertices[d], vertices[d + 1]);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }

  function paint(time, rebuild) {
    if (rebuild || !geometryReady) {
      build(time);
      geometryReady = true;
      if (gl) gl.bufferSubData(gl.ARRAY_BUFFER, 0, vertices);
    }
    if (!gl) { paintFallback(); return; }
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(viewportUniform, width, height);
    gl.uniform1f(lightingUniform, time + total * 9.0);
    gl.uniform1f(scrollUniform, total);
    gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
  }

  function enabled() {
    return root.classList.contains("mode-3d") && !reduced.matches;
  }

  function tick(now) {
    frame = 0;
    if (!enabled() || !visible || document.hidden || !width || !height || !(gl || ctx)) {
      lastTime = 0;
      return;
    }
    const dt = lastTime ? Math.min(.05, (now - lastTime) / 1000) : 1 / 60;
    lastTime = now;
    // Critically damped spring with a time-based solution for variable frame rates.
    const drag = 5.2, gap = total - aim, carried = velocity + drag * gap;
    const damping = Math.exp(-drag * dt);
    total = clamp(aim + (gap + carried * dt) * damping);
    velocity = (velocity - drag * carried * dt) * damping;
    const opacity = ease((total - .008) / .16);
    canvas.style.opacity = String(opacity);
    if (opacity > .001) paint(now / 1000, Math.abs(aim - total) > .001 || total < .97);
    lastPaint = now;
    if (aim > 0 || total > .001) frame = requestAnimationFrame(tick);
  }

  function schedule() {
    if (!frame && enabled() && visible && !document.hidden) frame = requestAnimationFrame(tick);
  }

  function updateScroll() {
    lastScroll = performance.now();
    aim = clamp((scrollY - start) / distance);
    schedule();
  }

  function resize() {
    scene.style.setProperty("--signature-nav", nav.offsetHeight + "px");
    if (!enabled()) {
      scene.removeAttribute("data-renderer");
      scene.removeAttribute("data-motion");
      total = velocity = 0;
      canvas.style.opacity = "0";
      return;
    }
    if (!initialized && visible) {
      initialized = true;
      try { init(); } catch (error) {
        gl = null;
        console.warn("Не удалось запустить 3D-ленту", error);
      }
    }
    if (gl || ctx) {
      scene.dataset.renderer = gl ? "webgl" : "canvas";
      scene.dataset.motion = "";
      scene.style.setProperty("--intro-height", intro.offsetHeight + "px");
    }
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    start = scene.getBoundingClientRect().top + scrollY - nav.offsetHeight;
    distance = Math.max(1, scene.offsetHeight - pin.offsetHeight);
    if (!width || !height) return;
    geometryReady = false;
    dpr = Math.min(devicePixelRatio || 1,1.15,Math.sqrt(900000/(width*height)));
    const pixelWidth = Math.round(width * dpr), pixelHeight = Math.round(height * dpr);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    gl?.viewport(0, 0, canvas.width, canvas.height);
    lastPaint = -Infinity;
    updateScroll();
  }

  canvas.addEventListener("webglcontextlost", event => {
    event.preventDefault();
    cancelAnimationFrame(frame);
    frame = 0;
    gl = null;
    scene.removeAttribute("data-renderer");
    scene.removeAttribute("data-motion");
  });
  canvas.addEventListener("webglcontextrestored", () => {
    initialized = false;
    resize();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) resize();
  }, { rootMargin:"80px 0px" }).observe(pin);
  const sizes = new ResizeObserver(resize);
  [nav, pin, intro].forEach(element => sizes.observe(element));
  document.addEventListener("sitemode", resize);
  addEventListener("scroll", updateScroll, { passive:true });
  document.addEventListener("visibilitychange", schedule);
  reduced.addEventListener("change", resize);
  resize();
})();
