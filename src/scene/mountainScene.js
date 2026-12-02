// 水墨山嵐：一座潭、環繞的六層山稜、層間流動的雲霧、一輪帶茶色的日（或月）。
// 整個畫面是一支片段著色器，不需要任何 3D 函式庫。
// 外部呼叫 setTarget() 給目標狀態，這裡負責平滑過渡。

const VERT = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform vec3 uSkyT, uSkyB, uFar, uNear, uMist, uSunCol;
uniform vec3 uSun;            // x, y（以畫面高度為單位）, 半徑
uniform float uAlt, uVeil, uMistAmt, uScale, uDrift;

float hash1(float n) { return fract(sin(n) * 43758.5453); }
float noise1(float x) {
  float i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(hash1(i), hash1(i + 1.0), f);
}
float fbm1(float x) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise1(x); x = x * 2.03 + 17.1; a *= 0.5; }
  return v;
}
float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2(1, 0)), f.x), mix(hash2(i + vec2(0, 1)), hash2(i + vec2(1, 1)), f.x), f.y);
}
float fbm2(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise2(p); p = p * 2.02 + 11.3; a *= 0.5; }
  return v;
}

float gWl;   // 潭面的高度

// 天、日、山：給定畫面上一點，回傳顏色（倒影會再呼叫一次）
vec3 scene(float x, float y, float asp) {
  vec3 col = mix(uSkyB, uSkyT, smoothstep(0.25, 1.0, y));

  // 日／月：一個帶暈的圓，裡面有極淡的漣漪
  vec2 sp = vec2(x, y - 0.5) - uSun.xy;
  float dist = length(sp);
  float r = max(uSun.z, 0.0001);
  col = mix(col, uSunCol, exp(-dist * dist / (r * r * 5.0)) * 0.2);
  float disc = smoothstep(r + 0.0025, r - 0.0025, dist);
  vec3 sc = uSunCol * (1.0 + 0.016 * sin(dist / r * 9.0 - uTime * 0.6) * smoothstep(1.0, 0.2, dist / r));
  sc = mix(sc * 0.9, sc * 1.07, smoothstep(-r, r, sp.y));
  col = mix(col, sc, disc * 0.95);

  // 山：由遠到近六層，環著潭
  float side = smoothstep(0.12, 1.0, abs(x) / (asp * 0.5));  // 越靠兩側山越高，中間留出潭面上的天
  for (int i = 0; i < 6; i++) {
    float d = float(i) / 5.0;
    float px = x * (0.5 + d * 0.9) + float(i) * 13.7 + uPointer.x * 0.035 * (0.2 + d) + uDrift * (0.15 + d * 0.6);
    float fq = mix(0.85, 1.35, d);                        // 遠山形體大而緩，近丘細碎
    float n = fbm1(px * fq);
    n = pow(n, 1.7) * 1.9;                                // 讓山有峰有谷，而不是一條波浪
    float rg = 1.0 - abs(2.0 * fbm1(px * fq + 31.0) - 1.0);
    float shape = mix(n, rg * rg * 1.15, uAlt * 0.55);    // 海拔越高，稜線越尖
    float h0 = (0.37 - d * 0.29 + shape * (0.21 + 0.17 * uAlt) * (1.0 - d * 0.6)) * uScale
             - uAlt * d * 0.07 + uPointer.y * 0.01 * d;
    float h = gWl + h0 * 0.7 + side * 0.11 * (1.0 - d * 0.45) * uScale;
    float blur = mix(0.006, 0.0018, d);
    float mask = smoothstep(h + blur, h - blur, y);

    vec3 lc = mix(uFar, uNear, pow(d, 1.25));
    lc *= 1.0 - 0.07 * fbm2(vec2(px * 9.0, y * 26.0));    // 墨色的濃淡
    float fade = smoothstep(h, h - (0.22 - 0.10 * d) * uScale, y);
    lc = mix(lc, uMist, fade * mix(0.92, 0.5, d * d));     // 山腳化入霧中
    col = mix(col, lc, mask);

    // 這一層前面的流雲
    float m = fbm2(vec2(x * 0.9 + uTime * 0.012 * (1.0 + d * 2.0) + float(i) * 3.1, y * 3.2 + float(i) * 1.7));
    float band = smoothstep(h + 0.03, h - 0.16, y);
    col = mix(col, uMist, band * smoothstep(0.38, 0.78, m) * uMistAmt * (1.0 - d * 0.45));
  }
  return col;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float asp = uRes.x / uRes.y;
  float x = (uv.x - 0.5) * asp;
  float y = uv.y;
  gWl = 0.25 * (0.55 + 0.45 * uScale);

  vec3 col;
  if (y < gWl) {
    // 潭：把上方的山與天倒映下來，帶一點水波的錯動，越近岸邊越清楚
    float depth = (gWl - y) / gWl;
    float rip = (noise2(vec2(x * 5.0 + uTime * 0.12, y * 110.0 - uTime * 0.45)) - 0.5) * 0.014 * (0.25 + depth);
    col = scene(x + rip, gWl + (gWl - y) * 1.25 + rip * 0.4, asp);
    col = mix(col, uMist, 0.26 + 0.5 * depth);
    float glint = smoothstep(0.72, 1.0, noise2(vec2(x * 2.5 + uTime * 0.04, y * 260.0)));
    col += glint * 0.03 * (1.0 - depth);
  } else {
    col = scene(x, y, asp);
  }
  col = mix(col, uMist, smoothstep(0.03, 0.0, abs(y - gWl)) * 0.45);   // 水岸的一線薄霧

  col = mix(col, uMist, uVeil);                            // 閱讀區：整體退成一層薄霧
  col += (hash2(gl_FragCoord.xy) - 0.5) * 0.018;           // 紙的顆粒
  gl_FragColor = vec4(col, 1.0);
}
`

const NUM = ['xf', 'sy', 'sr', 'alt', 'veil', 'mistAmt', 'scale', 'drift']
const COL = ['skyT', 'skyB', 'far', 'near', 'mist', 'sun']

export function createMountainScene(canvas, { calm = false, onFrame } = {}) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
  if (!gl) throw new Error('WebGL 無法使用')

  const compile = (type, src) => {
    const s = gl.createShader(type)
    gl.shaderSource(s, src)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s))
    return s
  }
  const prog = gl.createProgram()
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog))
  gl.useProgram(prog)

  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(prog, 'p')
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

  const U = {}
  for (const n of ['uRes', 'uTime', 'uPointer', 'uSkyT', 'uSkyB', 'uFar', 'uNear', 'uMist', 'uSunCol', 'uSun', 'uAlt', 'uVeil', 'uMistAmt', 'uScale', 'uDrift']) {
    U[n] = gl.getUniformLocation(prog, n)
  }

  const cur = {}, tgt = {}
  for (const k of NUM) { cur[k] = 0; tgt[k] = 0 }
  for (const k of COL) { cur[k] = [1, 1, 1]; tgt[k] = [1, 1, 1] }
  let first = true
  let w = 1, h = 1, time = Math.random() * 40, raf = 0, last = performance.now()
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 }

  function resize() {
    const nw = canvas.clientWidth, nh = canvas.clientHeight
    if (!nw || !nh) return
    // 手機螢幕畫素密度高，但水墨畫面本來就柔，用低一點的解析度換順暢的捲動
    const dpr = Math.min(window.devicePixelRatio || 1, nw < 820 ? 1.25 : 1.5)
    const bw = Math.round(nw * dpr), bh = Math.round(nh * dpr)
    w = nw; h = nh
    // 尺寸沒變就不要動畫布：重設寬高會清空畫面，手機網址列收合時會因此閃一下
    if (canvas.width === bw && canvas.height === bh) return
    canvas.width = bw
    canvas.height = bh
    gl.viewport(0, 0, bw, bh)
    if (!first) tick(0, 0)   // 立刻補畫一格，不留空白
  }

  function setTarget(s) {
    for (const k of NUM) tgt[k] = s[k] ?? 0
    for (const k of COL) tgt[k] = s[k]
    if (first) {
      for (const k of NUM) cur[k] = tgt[k]
      for (const k of COL) cur[k] = [...tgt[k]]
      first = false
    }
  }

  function onPointer(e) {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1
  }

  function tick(dt, k) {
    time += dt * (calm ? 0.2 : 1)
    for (const key of NUM) cur[key] += (tgt[key] - cur[key]) * k
    for (const key of COL) for (let i = 0; i < 3; i++) cur[key][i] += (tgt[key][i] - cur[key][i]) * k
    pointer.sx += (pointer.x - pointer.sx) * k * 0.5
    pointer.sy += (pointer.y - pointer.sy) * k * 0.5

    const asp = w / h
    gl.uniform2f(U.uRes, canvas.width, canvas.height)
    gl.uniform1f(U.uTime, time)
    gl.uniform2f(U.uPointer, calm ? 0 : pointer.sx, calm ? 0 : -pointer.sy)
    gl.uniform3fv(U.uSkyT, cur.skyT)
    gl.uniform3fv(U.uSkyB, cur.skyB)
    gl.uniform3fv(U.uFar, cur.far)
    gl.uniform3fv(U.uNear, cur.near)
    gl.uniform3fv(U.uMist, cur.mist)
    gl.uniform3fv(U.uSunCol, cur.sun)
    gl.uniform3f(U.uSun, cur.xf * asp * 0.5, cur.sy, cur.sr)
    gl.uniform1f(U.uAlt, cur.alt)
    gl.uniform1f(U.uVeil, cur.veil)
    gl.uniform1f(U.uMistAmt, cur.mistAmt)
    gl.uniform1f(U.uScale, cur.scale)
    gl.uniform1f(U.uDrift, cur.drift)
    gl.drawArrays(gl.TRIANGLES, 0, 3)

    // 回報日的螢幕位置，讓頁面上的圖（茶包）能對齊
    onFrame?.({ x: (0.5 + cur.xf * 0.5) * w, y: (0.5 - cur.sy) * h, r: cur.sr * h })
  }

  function frame(now) {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    tick(dt, 1 - Math.exp(-dt * 3.2))
  }

  function onVisibility() {
    cancelAnimationFrame(raf)
    if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame) }
  }

  resize()
  window.addEventListener('resize', resize)
  window.addEventListener('pointermove', onPointer, { passive: true })
  document.addEventListener('visibilitychange', onVisibility)
  raf = requestAnimationFrame(frame)

  return {
    setTarget,
    resize,
    // 直接跳到目標狀態並畫一格（測試、或分頁在背景時使用）
    settle() { tick(0.016, 1) },
    dispose() {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('visibilitychange', onVisibility)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}
