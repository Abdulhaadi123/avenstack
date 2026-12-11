// Device showcase: a laptop, a tablet and a phone on a glossy studio floor, rendered with plain WebGL2.
// Each screen shows real project screenshots that cross-fade every few seconds. The camera drifts slowly,
// follows the pointer and turns a little as the visitor scrolls. Frames are drawn only while visible.

// Adapted from the portfolio's device scene: lightweight plain-WebGL2 rendering (no three.js).

type Mesh = { pos: number[]; nrm?: number[]; uv?: number[]; idx?: number[] };
type Program = { p: WebGLProgram; u: Record<string, WebGLUniformLocation | null> };
type Gpu = { vao: WebGLVertexArrayObject; count: number; indexed: boolean };
type Material = { base: number[]; spec: number; gloss: number };
type Tex = { tex: WebGLTexture; w: number; h: number; ready: boolean };
type Place = { x: number; z: number; yaw: number; phase: number };
type Screen = { mesh: Gpu; m: Float32Array; aspect: number; radius: number };
type Device = {
  key: "laptop" | "tablet" | "phone";
  parts: { mesh: Gpu; m: Float32Array; mat: Material }[];
  bezel: { mesh: Gpu; m: Float32Array; aspect?: number; radius?: number };
  screen: Screen;
  place: Place;
  shadow: [number, number];
  list: string[];
};

export type DeviceSceneOptions = {
  laptop: string[];
  tablet: string[];
  phone: string[];
  /** ms each screenshot stays before the cross-fade */
  interval?: number;
  /** render one still frame at this time (seconds) instead of animating; used to create the poster */
  still?: number;
  onReady?: () => void;
};

export type DeviceScene = {
  setPointer(x: number, y: number): void;
  /** -1 shows all devices; 0 laptop, 1 tablet, 2 phone */
  setFocus(i: number): void;
  setVisible(v: boolean): void;
  destroy(): void;
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lin = (h: string): number[] => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => Math.pow(c / 255, 2.2));
};

/* ------------------------------------------------------------------ */
/* Matrices (column-major)                                             */
/* ------------------------------------------------------------------ */
const I = (): Float32Array => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
function mul(a: Float32Array, b: Float32Array): Float32Array {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++)
    o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
  return o;
}
const T = (x: number, y: number, z: number) => {
  const m = I();
  m[12] = x; m[13] = y; m[14] = z;
  return m;
};
const S = (x: number, y: number, z: number) => {
  const m = I();
  m[0] = x; m[5] = y; m[10] = z;
  return m;
};
const RX = (a: number) => {
  const m = I(), c = Math.cos(a), s = Math.sin(a);
  m[5] = c; m[6] = s; m[9] = -s; m[10] = c;
  return m;
};
const RY = (a: number) => {
  const m = I(), c = Math.cos(a), s = Math.sin(a);
  m[0] = c; m[2] = -s; m[8] = s; m[10] = c;
  return m;
};
const chain = (...ms: Float32Array[]) => ms.reduce((acc, m) => mul(acc, m));
function perspective(fovy: number, aspect: number, near: number, far: number) {
  const f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
  const m = new Float32Array(16);
  m[0] = f / aspect; m[5] = f; m[10] = (far + near) * nf; m[11] = -1; m[14] = 2 * far * near * nf;
  return m;
}
function lookAt(e: number[], t: number[], u: number[]) {
  let zx = e[0] - t[0], zy = e[1] - t[1], zz = e[2] - t[2];
  let l = Math.hypot(zx, zy, zz); zx /= l; zy /= l; zz /= l;
  let xx = u[1] * zz - u[2] * zy, xy = u[2] * zx - u[0] * zz, xz = u[0] * zy - u[1] * zx;
  l = Math.hypot(xx, xy, xz); xx /= l; xy /= l; xz /= l;
  const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
  const m = new Float32Array(16);
  m[0] = xx; m[1] = yx; m[2] = zx; m[4] = xy; m[5] = yy; m[6] = zy; m[8] = xz; m[9] = yz; m[10] = zz;
  m[12] = -(xx * e[0] + xy * e[1] + xz * e[2]);
  m[13] = -(yx * e[0] + yy * e[1] + yz * e[2]);
  m[14] = -(zx * e[0] + zy * e[1] + zz * e[2]);
  m[15] = 1;
  return m;
}

/* ------------------------------------------------------------------ */
/* Geometry                                                            */
/* ------------------------------------------------------------------ */
/** rounded box centred on x/z, y from 0 to h */
function roundedBox(w: number, h: number, d: number, r: number, seg = 6): Mesh {
  r = Math.min(r, w / 2, h / 2, d / 2);
  const half = [w / 2, h / 2, d / 2], inner = half.map((v) => v - r);
  const pos: number[] = [], nrm: number[] = [], idx: number[] = [];
  const faces = [
    [[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]],
    [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]],
    [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]],
  ];
  for (const [n, u, v] of faces) {
    const base = pos.length / 3;
    for (let j = 0; j <= seg; j++) for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * 2 - 1, b = (j / seg) * 2 - 1;
      const q = [0, 1, 2].map((k) => (n[k] + u[k] * a + v[k] * b) * half[k]);
      const c = q.map((x, k) => clamp(x, -inner[k], inner[k]));
      const dd = q.map((x, k) => x - c[k]);
      const len = Math.hypot(...dd);
      const nn = len > 1e-6 ? dd.map((x) => x / len) : n;
      pos.push(c[0] + nn[0] * r, c[1] + nn[1] * r + half[1], c[2] + nn[2] * r);
      nrm.push(...nn);
    }
    for (let j = 0; j < seg; j++) for (let i = 0; i < seg; i++) {
      const p = base + j * (seg + 1) + i;
      idx.push(p, p + seg + 1, p + 1, p + 1, p + seg + 1, p + seg + 2);
    }
  }
  return { pos, nrm, idx };
}

/** flat quad in the x/z plane at y=0: x in [x0,x1], z in [z0,z1]; uv (0,0) at (x0, z1) so the far edge is the top */
function quad(x0: number, x1: number, z0: number, z1: number): Mesh {
  return {
    pos: [x0, 0, z0, x1, 0, z0, x1, 0, z1, x0, 0, z0, x1, 0, z1, x0, 0, z1],
    uv: [0, 1, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0],
  };
}

/* ------------------------------------------------------------------ */
/* Shaders                                                             */
/* ------------------------------------------------------------------ */
const VS = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aN;
uniform mat4 uVP; uniform mat4 uModel;
out vec3 vW; out vec3 vN; out float vY;
void main(){
  vec4 w = uModel * vec4(aPos, 1.0);
  vW = w.xyz; vN = mat3(uModel) * aN; vY = aPos.y;
  gl_Position = uVP * w;
}`;

const FS = `#version 300 es
precision highp float;
in vec3 vW; in vec3 vN; in float vY;
uniform vec3 uEye; uniform vec3 uBase; uniform float uSpec; uniform float uGloss; uniform float uAlpha; uniform float uMirror;
out vec4 o;
void main(){
  vec3 n = normalize(vN);
  vec3 v = normalize(uEye - vW);
  if (dot(n, v) < 0.0) n = -n;
  vec3 L1 = normalize(vec3(-0.35, 0.9, 0.55));
  vec3 L2 = normalize(vec3(0.75, 0.35, 0.4));
  vec3 amb = mix(vec3(0.55, 0.6, 0.68), vec3(1.0), n.y * 0.5 + 0.5) * 0.48;
  float d1 = max(dot(n, L1), 0.0), d2 = max(dot(n, L2), 0.0);
  vec3 c = uBase * (amb + vec3(1.0, 0.98, 0.95) * d1 * 0.62 + vec3(0.85, 0.9, 1.0) * d2 * 0.3);
  vec3 h = normalize(L1 + v);
  c += pow(max(dot(n, h), 0.0), uGloss) * uSpec;
  float fres = pow(1.0 - max(dot(n, v), 0.0), 4.0);
  c += vec3(0.9, 0.95, 1.0) * fres * 0.12;
  c = c / (1.0 + c * 0.1);
  c = pow(c, vec3(1.0 / 2.2));
  float a = uAlpha;
  if (uMirror > 0.5) a *= exp(vW.y * 2.6); // reflection fades with depth below the floor
  o = vec4(c * a, a);
}`;

const VS_SCREEN = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=2) in vec2 aUv;
uniform mat4 uVP; uniform mat4 uModel;
out vec2 vUv; out vec3 vW;
void main(){ vec4 w = uModel * vec4(aPos, 1.0); vW = w.xyz; vUv = aUv; gl_Position = uVP * w; }`;

const FS_SCREEN = `#version 300 es
precision highp float;
in vec2 vUv; in vec3 vW;
uniform sampler2D uA; uniform sampler2D uB;
uniform vec4 uFitA; uniform vec4 uFitB;  // uv scale.xy, offset.zw (cover fit)
uniform float uMix; uniform float uAlpha; uniform float uMirror; uniform float uAspect; uniform float uRadius;
uniform vec3 uSolid; uniform float uIsSolid;
out vec4 o;
void main(){
  // rounded corners
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  vec2 q = abs(p) - (vec2(uAspect, 1.0) * 0.5 - uRadius);
  float dist = length(max(q, 0.0)) - uRadius;
  if (dist > 0.0) discard;
  vec3 c;
  if (uIsSolid > 0.5) c = uSolid;
  else {
    vec3 a = texture(uA, vUv * uFitA.xy + uFitA.zw).rgb;
    vec3 b = texture(uB, vUv * uFitB.xy + uFitB.zw).rgb;
    c = mix(a, b, uMix);
    // soft diagonal glare
    float g = smoothstep(0.25, 0.0, abs((vUv.x - vUv.y * 0.6) - 0.15));
    c += g * 0.025;
  }
  float al = uAlpha;
  if (uMirror > 0.5) al *= exp(vW.y * 2.6);
  o = vec4(c * al, al);
}`;

const VS_SHADOW = `#version 300 es
layout(location=0) in vec2 aQ;
uniform mat4 uVP; uniform vec4 uRect;
out vec2 vQ;
void main(){ vQ = aQ; gl_Position = uVP * vec4(uRect.x + aQ.x * uRect.z, 0.001, uRect.y + aQ.y * uRect.w, 1.0); }`;
const FS_SHADOW = `#version 300 es
precision mediump float; in vec2 vQ; uniform float uAlpha; out vec4 o;
void main(){
  float d = length(vQ);
  float a = (1.0 - smoothstep(0.15, 1.0, d)) * uAlpha;
  o = vec4(vec3(0.05, 0.08, 0.12) * a, a);
}`;

function program(gl: WebGL2RenderingContext, vs: string, fs: string): Program {
  const p = gl.createProgram()!;
  const stages: [number, string][] = [
    [gl.VERTEX_SHADER, vs],
    [gl.FRAGMENT_SHADER, fs],
  ];
  for (const [type, src] of stages) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) || "shader");
    gl.attachShader(p, sh);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "link");
  const u: Program["u"] = {};
  for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number; i < n; i++) {
    const name = gl.getActiveUniform(p, i)!.name;
    u[name] = gl.getUniformLocation(p, name);
  }
  return { p, u };
}

/* ------------------------------------------------------------------ */
/* Engine                                                              */
/* ------------------------------------------------------------------ */
/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ laptop: string[], tablet: string[], phone: string[], interval?: number, onReady?: () => void }} screens
 */
export function createDeviceScene(canvas: HTMLCanvasElement, { laptop, tablet, phone, interval = 4200, still, onReady }: DeviceSceneOptions): DeviceScene | null {
  const ctx = canvas.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!ctx) return null;
  const gl: WebGL2RenderingContext = ctx;
  let solid: Program, screen: Program, shadow: Program;
  try {
    solid = program(gl, VS, FS);
    screen = program(gl, VS_SCREEN, FS_SCREEN);
    shadow = program(gl, VS_SHADOW, FS_SHADOW);
  } catch (err) {
    console.warn("[device-scene] WebGL setup failed:", err);
    return null;
  }
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

  const upload = (m: Mesh): Gpu => {
    const vao = gl.createVertexArray()!;
    gl.bindVertexArray(vao);
    const put = (data: number[], loc: number, size: number) => {
      const b = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    };
    put(m.pos, 0, 3);
    if (m.nrm) put(m.nrm, 1, 3);
    if (m.uv) put(m.uv, 2, 2);
    let count = m.pos.length / 3;
    if (m.idx) {
      const ib = gl.createBuffer()!;
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(m.idx), gl.STATIC_DRAW);
      count = m.idx.length;
    }
    gl.bindVertexArray(null);
    return { vao, count, indexed: !!m.idx };
  };

  /* ---------- materials ---------- */
  const M: Record<string, Material> = {
    silver: { base: lin("#d7dce2"), spec: 0.35, gloss: 60 },
    silverDark: { base: lin("#aab2bc"), spec: 0.25, gloss: 40 },
    keys: { base: lin("#2b3138"), spec: 0.12, gloss: 30 },
    graphite: { base: lin("#2a3038"), spec: 0.4, gloss: 70 },
    dock: { base: lin("#1a2132"), spec: 0.3, gloss: 50 },
  };

  /* ---------- device definitions ---------- */
  // Each device: solid parts {mesh, local matrix, material}, a screen {mesh, matrix, aspect, radius}, a bezel.
  const LID_W = 3.3, LID_D = 2.15, LID_T = 0.07;
  const laptopParts = [
    { mesh: upload(roundedBox(3.3, 0.12, 2.25, 0.09)), m: I(), mat: M.silver },
    { mesh: upload(roundedBox(2.95, 0.02, 0.98, 0.04)), m: T(0, 0.11, -0.4), mat: M.keys },
    { mesh: upload(roundedBox(1.05, 0.015, 0.62, 0.05)), m: T(0, 0.115, 0.6), mat: M.silverDark },
  ];
  const LID_ANGLE = -1.83; // ~105 degrees open
  const lidM = chain(T(0, 0.12, -1.1), RX(LID_ANGLE), T(0, 0, LID_D / 2));
  laptopParts.push({ mesh: upload(roundedBox(LID_W, LID_T, LID_D, 0.07)), m: lidM, mat: M.silver });
  const laptopBezel = { mesh: upload(quad(-1.6, 1.6, -1.02, 1.02)), m: chain(lidM, T(0, -0.002, 0)) };
  const laptopScreen = { mesh: upload(quad(-1.5, 1.5, -0.925, 0.95)), m: chain(lidM, T(0, -0.004, 0)), aspect: 3 / 1.875, radius: 0.01 }; // 16:10

  const TAB_W = 2.3, TAB_D = 1.5125; // screen area is 16:10
  const tabBody = chain(T(0, 0.1, 0), RX(-1.78), T(0, 0, TAB_D / 2));
  const tabletParts = [
    { mesh: upload(roundedBox(1.3, 0.1, 0.62, 0.05)), m: T(0, 0, -0.1), mat: M.dock },
    { mesh: upload(roundedBox(TAB_W, 0.07, TAB_D, 0.12)), m: tabBody, mat: M.graphite },
  ];
  const tabletBezel = { mesh: upload(quad(-TAB_W / 2 + 0.02, TAB_W / 2 - 0.02, -TAB_D / 2 + 0.02, TAB_D / 2 - 0.02)), m: chain(tabBody, T(0, -0.002, TAB_D / 2 - TAB_D / 2)), aspect: (TAB_W - 0.04) / (TAB_D - 0.04), radius: 0.1 };
  const tabletScreen = { mesh: upload(quad(-TAB_W / 2 + 0.1, TAB_W / 2 - 0.1, -TAB_D / 2 + 0.1, TAB_D / 2 - 0.1)), m: chain(tabBody, T(0, -0.004, 0)), aspect: (TAB_W - 0.2) / (TAB_D - 0.2), radius: 0.05 };

  const PH_W = 0.82, PH_D = 1.7;
  const phBody = chain(T(0, 0.12, 0), RX(-1.75), T(0, 0, PH_D / 2));
  const phoneParts = [
    { mesh: upload(roundedBox(0.78, 0.12, 0.5, 0.06)), m: T(0, 0, -0.06), mat: M.dock },
    { mesh: upload(roundedBox(PH_W, 0.08, PH_D, 0.14)), m: phBody, mat: M.graphite },
  ];
  const phoneBezel = { mesh: upload(quad(-PH_W / 2 + 0.015, PH_W / 2 - 0.015, -PH_D / 2 + 0.015, PH_D / 2 - 0.015)), m: chain(phBody, T(0, -0.002, 0)), aspect: (PH_W - 0.03) / (PH_D - 0.03), radius: 0.12 };
  const phoneScreen = { mesh: upload(quad(-PH_W / 2 + 0.05, PH_W / 2 - 0.05, -PH_D / 2 + 0.05, PH_D / 2 - 0.05)), m: chain(phBody, T(0, -0.004, 0)), aspect: (PH_W - 0.1) / (PH_D - 0.1), radius: 0.09 };

  const devices: Device[] = [
    { key: "laptop", parts: laptopParts, bezel: laptopBezel, screen: laptopScreen, place: { x: 0.15, z: -0.35, yaw: 0, phase: 0 }, shadow: [1.95, 1.35], list: laptop },
    { key: "tablet", parts: tabletParts, bezel: tabletBezel, screen: tabletScreen, place: { x: -2.55, z: 0.95, yaw: 0.38, phase: 1.7 }, shadow: [1.35, 0.75], list: tablet },
    { key: "phone", parts: phoneParts, bezel: phoneBezel, screen: phoneScreen, place: { x: 2.5, z: 1.05, yaw: -0.4, phase: 3.1 }, shadow: [0.65, 0.5], list: phone },
  ];

  /* ---------- textures ---------- */
  const placeholder = (() => {
    const t = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([236, 240, 244, 255]));
    return { tex: t, w: 1, h: 1 };
  })();
  const cache = new Map<string, Tex>();
  let pending = 0;
  const load = (src: string): Tex => {
    const hit = cache.get(src);
    if (hit) return hit;
    const entry: Tex = { ...placeholder, ready: false };
    cache.set(src, entry);
    pending++;
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      if (dead) return;
      const t = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const ext = gl.getExtension("EXT_texture_filter_anisotropic");
      if (ext) gl.texParameterf(gl.TEXTURE_2D, ext.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
      Object.assign(entry, { tex: t, w: img.naturalWidth, h: img.naturalHeight, ready: true });
      if (--pending === 0) onReady?.();
      kick();
    };
    img.onerror = () => {
      if (--pending === 0) onReady?.();
    };
    img.src = src;
    return entry;
  };
  // the first image of each device loads immediately, the rest shortly after
  devices.forEach((d) => load(d.list[0]));
  const later = still === undefined ? setTimeout(() => devices.forEach((d) => d.list.slice(1).forEach(load)), 1200) : 0;

  /** cover-fit, aligned to the top of the screenshot (screens and screenshots share aspect ratios, so nothing is cut) */
  const fit = (entry: Tex, aspect: number): number[] => {
    const ia = entry.w / entry.h;
    if (ia > aspect) {
      const sx = aspect / ia;
      return [sx, 1, (1 - sx) / 2, 0];
    }
    const sy = ia / aspect;
    return [1, sy, 0, 0];
  };

  /* ---------- runtime ---------- */
  let raf = 0, last = 0, time = still ?? 0, dead = false, visible = true, cssW = 1, cssH = 1;
  let ptX = 0, ptY = 0, curX = 0, curY = 0;
  let focusIdx = -1, fX = 0, fZ = 0, fYaw = 0, fZoom = 0; // camera focus on one device
  const slots = devices.map((d, i) => ({ cur: 0, next: 0, t: 1, at: interval * (0.6 + i * 0.33) }));

  const quadVao = (() => {
    const v = gl.createVertexArray()!;
    gl.bindVertexArray(v);
    const b = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
    return v;
  })();

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    cssW = Math.max(1, r.width);
    cssH = Math.max(1, r.height);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(cssW * dpr), h = Math.round(cssH * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    kick();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  function frame(now: number) {
    raf = 0;
    if (dead) return;
    const dtMs = Math.min(50, last ? now - last : 16);
    const dt = dtMs / 1000;
    last = now;
    if (!reduceMotion && still === undefined) time += dt;
    const kp = 1 - Math.exp(-dt * 4);
    curX += (ptX - curX) * kp;
    curY += (ptY - curY) * kp;
    const fd = focusIdx >= 0 ? devices[focusIdx].place : null;
    const kf = reduceMotion ? 1 : 1 - Math.exp(-dt * 2.6);
    const toX = fd ? fd.x * 0.2 : 0, toZ = fd ? fd.z * 0.2 : 0, toYaw = fd ? -fd.yaw * 0.3 : 0, toZoom = fd ? 1 : 0;
    fX += (toX - fX) * kf;
    fZ += (toZ - fZ) * kf;
    fYaw += (toYaw - fYaw) * kf;
    fZoom += (toZoom - fZoom) * kf;
    const focusMoving = Math.abs(toX - fX) + Math.abs(toYaw - fYaw) + Math.abs(toZoom - fZoom) > 0.001;

    // screen rotation
    let fading = false;
    slots.forEach((s, i) => {
      const list = devices[i].list;
      if (list.length < 2) return;
      if (s.t < 1) {
        s.t = Math.min(1, s.t + dt / 0.9);
        fading = true;
        if (s.t >= 1) s.cur = s.next;
      } else if (!reduceMotion && visible && !document.hidden) {
        s.at -= dtMs;
        if (s.at <= 0) {
          const nxt = (s.cur + 1) % list.length;
          if (load(list[nxt]).ready) {
            s.next = nxt;
            s.t = 0;
            s.at = interval;
          } else s.at = 400;
        }
      }
    });

    /* ----- camera ----- */
    const aspect = cssW / cssH;
    const fovY = (26 * Math.PI) / 180;
    const fovX = 2 * Math.atan(Math.tan(fovY / 2) * aspect);
    const halfW = 3.75, halfH = 1.65;
    const yaw = Math.sin(time * 0.22) * 0.12 + curX * 0.18 + fYaw;
    const pitch = 0.36 + Math.sin(time * 0.17) * 0.025 - curY * 0.05 + fZoom * 0.04;
    const distW = halfW / Math.tan(fovX / 2) + 1.0;
    const distH = halfH / Math.tan(fovY / 2) + 1.0;
    const dist = Math.max(distW, distH) * (1 - fZoom * 0.1); // gentle, so neighbouring devices stay in frame
    const target3 = [-0.12 * (1 - fZoom) + fX, 0.8, 0.35 + fZ];
    const eye = [target3[0] + Math.sin(yaw) * Math.cos(pitch) * dist, target3[1] + Math.sin(pitch) * dist, target3[2] + Math.cos(yaw) * Math.cos(pitch) * dist];
    const vp = mul(perspective(fovY, aspect, 0.1, dist * 4), lookAt(eye, target3, [0, 1, 0]));

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.CULL_FACE);

    const placeOf = (d: Device) => {
      const bob = reduceMotion ? 0 : Math.sin(time * 0.9 + d.place.phase) * (d.key === "laptop" ? 0 : 0.025);
      return chain(T(d.place.x, bob, d.place.z), RY(d.place.yaw));
    };

    const drawAll = (mirror: boolean) => {
      const flip = mirror ? S(1, -1, 1) : I();
      const alpha = mirror ? 0.24 : 1;
      // solids
      gl.useProgram(solid.p);
      gl.uniformMatrix4fv(solid.u.uVP, false, vp);
      gl.uniform3fv(solid.u.uEye, eye);
      gl.uniform1f(solid.u.uAlpha, alpha);
      gl.uniform1f(solid.u.uMirror, mirror ? 1 : 0);
      for (const d of devices) {
        const P = mul(flip, placeOf(d));
        for (const part of d.parts) {
          gl.uniformMatrix4fv(solid.u.uModel, false, mul(P, part.m));
          gl.uniform3fv(solid.u.uBase, part.mat.base);
          gl.uniform1f(solid.u.uSpec, part.mat.spec);
          gl.uniform1f(solid.u.uGloss, part.mat.gloss);
          gl.bindVertexArray(part.mesh.vao);
          gl.drawElements(gl.TRIANGLES, part.mesh.count, gl.UNSIGNED_SHORT, 0);
        }
      }
      // bezels and screens
      gl.useProgram(screen.p);
      gl.uniformMatrix4fv(screen.u.uVP, false, vp);
      gl.uniform1f(screen.u.uAlpha, alpha);
      gl.uniform1f(screen.u.uMirror, mirror ? 1 : 0);
      gl.uniform1i(screen.u.uA, 0);
      gl.uniform1i(screen.u.uB, 1);
      devices.forEach((d, i) => {
        const P = mul(flip, placeOf(d));
        // bezel
        const bz = d.bezel;
        gl.uniformMatrix4fv(screen.u.uModel, false, mul(P, bz.m));
        gl.uniform1f(screen.u.uIsSolid, 1);
        gl.uniform3f(screen.u.uSolid, 0.035, 0.04, 0.05);
        gl.uniform1f(screen.u.uAspect, bz.aspect || 3.2 / 2.04);
        gl.uniform1f(screen.u.uRadius, bz.radius || 0.02);
        gl.bindVertexArray(bz.mesh.vao);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        // screen
        const s = slots[i];
        const A = load(d.list[s.cur]), B = load(d.list[s.t < 1 ? s.next : s.cur]);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, A.tex);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, B.tex);
        gl.uniform4fv(screen.u.uFitA, fit(A, d.screen.aspect));
        gl.uniform4fv(screen.u.uFitB, fit(B, d.screen.aspect));
        const e = s.t < 1 ? s.t * s.t * (3 - 2 * s.t) : 0;
        gl.uniform1f(screen.u.uMix, e);
        gl.uniform1f(screen.u.uIsSolid, 0);
        gl.uniform1f(screen.u.uAspect, d.screen.aspect);
        gl.uniform1f(screen.u.uRadius, d.screen.radius);
        gl.uniformMatrix4fv(screen.u.uModel, false, mul(P, d.screen.m));
        gl.bindVertexArray(d.screen.mesh.vao);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      });
    };

    // 1. reflection on the glossy floor
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    drawAll(true);
    gl.clear(gl.DEPTH_BUFFER_BIT);

    // 2. contact shadows
    gl.disable(gl.DEPTH_TEST);
    gl.useProgram(shadow.p);
    gl.uniformMatrix4fv(shadow.u.uVP, false, vp);
    gl.bindVertexArray(quadVao);
    for (const d of devices) {
      gl.uniform4f(shadow.u.uRect, d.place.x, d.place.z + (d.key === "laptop" ? 0 : -0.05), d.shadow[0], d.shadow[1]);
      gl.uniform1f(shadow.u.uAlpha, d.key === "laptop" ? 0.32 : 0.38);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    // 3. the devices
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(1, 1);
    drawAll(false);
    gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.bindVertexArray(null);

    const settling = Math.abs(ptX - curX) > 0.001 || Math.abs(ptY - curY) > 0.001 || fading || focusMoving;
    if (still === undefined && visible && !document.hidden && (!reduceMotion || settling)) kick();
  }

  function kick() {
    if (!raf && !dead) raf = requestAnimationFrame(frame);
  }
  const onVis = () => {
    if (!document.hidden) {
      last = 0;
      kick();
    }
  };
  document.addEventListener("visibilitychange", onVis);
  resize();

  return {
    setPointer(x: number, y: number) {
      if (!visible) return;
      ptX = clamp(x, -1, 1);
      ptY = clamp(y, -1, 1);
      kick();
    },
    /** -1 shows all devices; 0 laptop, 1 tablet, 2 phone */
    setFocus(i: number) {
      focusIdx = i;
      kick();
    },
    setVisible(v: boolean) {
      visible = v;
      if (v) {
        last = 0;
        kick();
      }
    },
    destroy() {
      dead = true;
      clearTimeout(later);
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
