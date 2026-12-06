/* Sharp metal mark on the right of the homepage hero. Pauses offscreen. */
(() => {
  const canvas = document.querySelector("#heroStage");
  const root = document.documentElement;
  if (!canvas) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let gl, program, buffer, count = 0;
  let frame = 0, visible = false, width = 0, height = 0;
  const model = new Float32Array(16);
  const view = new Float32Array(16);
  const projection = new Float32Array(16);

  function mul(out, a, b) {
    for (let c = 0; c < 4; c++) {
      for (let r = 0; r < 4; r++) {
        out[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
      }
    }
  }
  function perspective(out, fov, aspect, near, far) {
    const f = 1 / Math.tan(fov / 2);
    out.fill(0);
    out[0] = f / aspect;
    out[5] = f;
    out[10] = (far + near) / (near - far);
    out[11] = -1;
    out[14] = (2 * far * near) / (near - far);
  }
  function lookAt(out, eye, target) {
    const zx = eye[0] - target[0], zy = eye[1] - target[1], zz = eye[2] - target[2];
    let zl = Math.hypot(zx, zy, zz) || 1;
    const znx = zx / zl, zny = zy / zl, znz = zz / zl;
    const xx = zny * 0 - znz * 1, xy = znz * 0 - znx * 0, xz = znx * 1 - zny * 0;
    let xl = Math.hypot(xx, xy, xz) || 1;
    const xnx = xx / xl, xny = xy / xl, xnz = xz / xl;
    const ynx = zny * xnz - znz * xny, yny = znz * xnx - znx * xnz, ynz = znx * xny - zny * xnx;
    out.set([
      xnx, ynx, znx, 0,
      xny, yny, zny, 0,
      xnz, ynz, znz, 0,
      -(xnx * eye[0] + xny * eye[1] + xnz * eye[2]),
      -(ynx * eye[0] + yny * eye[1] + ynz * eye[2]),
      -(znx * eye[0] + zny * eye[1] + znz * eye[2]),
      1
    ]);
  }

  function addBox(data, hx, hy, hz, ox, oy, oz) {
    const faces = [
      [[1, 0, 0], [0, hy, 0], [0, 0, hz], [ox + hx, oy, oz]],
      [[-1, 0, 0], [0, hy, 0], [0, 0, hz], [ox - hx, oy, oz]],
      [[0, 1, 0], [hx, 0, 0], [0, 0, hz], [ox, oy + hy, oz]],
      [[0, -1, 0], [hx, 0, 0], [0, 0, hz], [ox, oy - hy, oz]],
      [[0, 0, 1], [hx, 0, 0], [0, hy, 0], [ox, oy, oz + hz]],
      [[0, 0, -1], [hx, 0, 0], [0, hy, 0], [ox, oy, oz - hz]]
    ];
    for (const [n, u, v, c] of faces) {
      const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      const verts = corners.map(([s, t]) => [
        c[0] + u[0] * s + v[0] * t,
        c[1] + u[1] * s + v[1] * t,
        c[2] + u[2] * s + v[2] * t,
        n[0], n[1], n[2]
      ]);
      for (const i of [0, 1, 2, 0, 2, 3]) data.push(...verts[i]);
    }
  }

  function init() {
    gl = canvas.getContext("webgl", { antialias: true, alpha: true, powerPreference: "high-performance" });
    if (!gl) return false;
    const data = [];
    addBox(data, 0.07, 1.05, 0.38, -0.05, 0.08, 0);
    addBox(data, 0.92, 0.065, 0.32, 0.22, -0.38, 0.04);
    addBox(data, 0.045, 0.55, 0.5, 0.55, 0.32, -0.02);
    const vertices = new Float32Array(data);
    count = vertices.length / 6;
    const vs = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vs, `
      attribute vec3 position;
      attribute vec3 normal;
      uniform mat4 mvp;
      uniform mat4 model;
      varying vec3 vNormal;
      varying vec3 vPosition;
      void main() {
        vec4 world = model * vec4(position, 1.0);
        vPosition = world.xyz;
        vNormal = (model * vec4(normal, 0.0)).xyz;
        gl_Position = mvp * vec4(position, 1.0);
      }
    `);
    gl.compileShader(vs);
    if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(vs));
    const fs = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fs, `
      precision mediump float;
      varying vec3 vNormal;
      varying vec3 vPosition;
      uniform float time;
      void main() {
        vec3 n = normalize(vNormal);
        vec3 light = normalize(vec3(0.45, 0.85, 0.55));
        vec3 rimLight = normalize(vec3(-0.6, 0.2, -0.4));
        float lambert = max(0.0, dot(n, light));
        float rim = pow(1.0 - max(0.0, dot(n, normalize(vec3(0.0, 0.15, 1.0)))), 3.0);
        float edge = pow(1.0 - abs(dot(n, light)), 6.0);
        vec3 color = mix(vec3(0.1, 0.11, 0.13), vec3(0.78, 0.8, 0.84), lambert * 0.75 + 0.18);
        color += pow(lambert, 8.0) * vec3(0.95, 0.96, 1.0);
        color += rim * vec3(0.75, 0.12, 0.16) * 0.55;
        color += edge * 0.04;
        color += max(0.0, dot(n, rimLight)) * vec3(0.35, 0.16, 0.1);
        float sweep = 0.5 + 0.5 * sin(vPosition.y * 3.0 - time * 0.8);
        color += sweep * lambert * vec3(0.05, 0.05, 0.06);
        gl_FragColor = vec4(color, 1.0);
      }
    `);
    gl.compileShader(fs);
    if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(fs));
    program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      return false;
    }
    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
    gl.useProgram(program);
    const stride = 24;
    const position = gl.getAttribLocation(program, "position");
    const normal = gl.getAttribLocation(program, "normal");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 3, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(normal);
    gl.vertexAttribPointer(normal, 3, gl.FLOAT, false, stride, 12);
    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0, 0, 0, 0);
    return true;
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height || !gl) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(width * dpr), pixelHeight = Math.round(height * dpr);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
  }

  function enabled() {
    return root.classList.contains("mode-3d") && !reduced.matches && !document.hidden && visible && width && height;
  }

  function tick(now) {
    frame = 0;
    if (!enabled() || !gl) return;
    const t = now * 0.001;
    const c = Math.cos(t * 0.45), s = Math.sin(t * 0.45);
    const tilt = Math.sin(t * 0.3) * 0.18;
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    model.set([
      c, 0, -s, 0,
      st * s, ct, st * c, 0,
      ct * s, -st, ct * c, 0,
      0, 0, 0, 1
    ]);
    lookAt(view, [1.6, 1.05, 3.4], [0, 0, 0]);
    perspective(projection, 0.7, width / Math.max(height, 1), 0.1, 30);
    const vp = new Float32Array(16);
    const mvp = new Float32Array(16);
    mul(vp, projection, view);
    mul(mvp, vp, model);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(gl.getUniformLocation(program, "mvp"), false, mvp);
    gl.uniformMatrix4fv(gl.getUniformLocation(program, "model"), false, model);
    gl.uniform1f(gl.getUniformLocation(program, "time"), t);
    gl.drawArrays(gl.TRIANGLES, 0, count);
    frame = requestAnimationFrame(tick);
  }

  function kick() {
    if (!frame && enabled()) frame = requestAnimationFrame(tick);
  }

  if (!init()) return;
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    resize();
    kick();
  }).observe(canvas);
  new ResizeObserver(() => { resize(); kick(); }).observe(canvas);
  document.addEventListener("sitemode", () => { resize(); kick(); });
  document.addEventListener("visibilitychange", kick);
  reduced.addEventListener("change", kick);
  resize();
  kick();
})();
