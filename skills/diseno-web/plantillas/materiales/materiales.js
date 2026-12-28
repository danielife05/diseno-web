// Acabados realistas para three.js (r188). Se pide por nombre: material('marmol', { sol, repetir, color }).
// Las texturas se calculan una vez al cargar (0 KB de descarga) y se repiten sin costura. Qué técnica usa cada uno: references/acabados.md
import * as THREE from 'three';

const N = 512, limitar = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mezclar = (a, b, t) => a + (b - a) * t;
const escalon = (a, b, x) => { const t = limitar((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const azar = (x, y, s = 0) => { let h = Math.imul(x + 374761, 668265263) ^ Math.imul(y + 982451, 374761393) ^ Math.imul(s + 1, 1274126177); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };

// Ruido periódico: u, v en 0..1; px, py = celdas por lado (enteros, para que la textura no tenga costura).
function ruido(u, v, px, py = px, s = 0) {
  const x = u * px, y = v * py, i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, f = a * a * (3 - 2 * a), g = b * b * (3 - 2 * b);
  const q = (m, n) => azar(((m % px) + px) % px, ((n % py) + py) % py, s);
  return mezclar(mezclar(q(i, j), q(i + 1, j), f), mezclar(q(i, j + 1), q(i + 1, j + 1), f), g);
}
function fbm(u, v, px, py = px, octavas = 5, s = 0) {
  let t = 0, a = 0.5, n = 0;
  for (let o = 0; o < octavas; o++) { t += a * ruido(u, v, px << o, py << o, s + o); n += a; a *= 0.5; }
  return t / n;
}
// Celdas (cuero, granito): distancia al borde entre los dos puntos más cercanos, 0 en la grieta.
function celdas(u, v, p, s = 0) {
  const x = u * p, y = v * p, i = Math.floor(x), j = Math.floor(y); let d1 = 9, d2 = 9;
  for (let m = -1; m <= 1; m++) for (let n = -1; n <= 1; n++) {
    const a = ((i + m) % p + p) % p, b = ((j + n) % p + p) % p;
    const d = Math.hypot(i + m + azar(a, b, s) - x, j + n + azar(a, b, s + 9) - y);
    if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
  }
  return d2 - d1;
}
// Hiladas de ladrillo: devuelve [altura, número de ladrillo].
function hiladas(u, v, col = 4, fil = 10) {
  const f = Math.floor(v * fil), x = u * col + (f % 2) * 0.5, c = Math.floor(x), a = x - c, b = v * fil - f;
  return [Math.min(escalon(0.02, 0.05, Math.min(a, 1 - a)), escalon(0.06, 0.14, Math.min(b, 1 - b))), azar(((c % col) + col) % col, f, 5)];
}
const tejido = (u, v, p) => { const a = Math.sin(u * p * Math.PI * 2), b = Math.sin(v * p * Math.PI * 2), k = (Math.floor(u * p * 2) + Math.floor(v * p * 2)) % 2; return k ? Math.abs(a) : Math.abs(b); };
// Color de cada grano (granito): el azar del punto más cercano.
function grano(u, v, p, s = 0) {
  const x = u * p, y = v * p, i = Math.floor(x), j = Math.floor(y); let d1 = 9, k = 0;
  for (let m = -1; m <= 1; m++) for (let n = -1; n <= 1; n++) {
    const a = ((i + m) % p + p) % p, b = ((j + n) % p + p) % p, d = Math.hypot(i + m + azar(a, b, s) - x, j + n + azar(a, b, s + 9) - y);
    if (d < d1) { d1 = d; k = azar(a, b, s + 4); }
  }
  return k;
}
// La veta corre a lo largo de u y casi no se tuerce: se gira la pieza (o su textura) para que siga el largo de la tabla.
const veta = (u, v) => { const w = (v + ruido(u, v, 2, 3, 13) * 0.05) % 1; return escalon(0.28, 0.72, 0.55 * ruido(u, w, 1, 13, 3) + 0.3 * ruido(u, w, 1, 34, 5) + 0.15 * ruido(u, w, 2, 90, 7)); };
const venas = (u, v) => { const o = fbm(u, v, 3, 3, 6, 11); return 1 - escalon(0, 0.07, Math.abs(fbm((u + o * 0.4) % 1, (v + o * 0.25) % 1, 2, 2, 5, 21) - 0.5)); };

const guardadas = new Map();
function textura(clave, pintar, repetir, color = false) {
  if (!guardadas.has(clave)) {
    const d = new Uint8Array(N * N * 4);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const [r, g, b] = pintar(x / N, y / N), i = (y * N + x) * 4; d[i] = r * 255; d[i + 1] = g * 255; d[i + 2] = b * 255; d[i + 3] = 255; }
    const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter;
    t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; if (color) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
    guardadas.set(clave, t);
  }
  const t = guardadas.get(clave).clone(); t.repeat.set(repetir, repetir); t.needsUpdate = true; return t;
}
// Relieve -> mapa de normales.
function normales(clave, altura, repetir) {
  if (guardadas.has(`${clave}/n`)) return textura(`${clave}/n`, null, repetir);
  const h = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) h[y * N + x] = altura(x / N, y / N);
  const q = (x, y) => h[((y + N) % N) * N + ((x + N) % N)];
  return textura(`${clave}/n`, (u, v) => { const x = Math.round(u * N), y = Math.round(v * N), a = (q(x - 1, y) - q(x + 1, y)) * 8, b = (q(x, y - 1) - q(x, y + 1)) * 8, l = Math.hypot(a, b, 1); return [a / l / 2 + 0.5, b / l / 2 + 0.5, 1 / l / 2 + 0.5]; }, repetir);
}
const tinte = (hex, k) => { const c = new THREE.Color(hex).convertLinearToSRGB(); return [limitar(c.r * k), limitar(c.g * k), limitar(c.b * k)]; };
const entre = (a, b, t) => { const p = tinte(a, 1), q = tinte(b, 1); return p.map((x, i) => mezclar(x, q[i], t)); };

// p: propiedades de MeshPhysicalMaterial · alt: relieve · nor: fuerza · rug: rugosidad por zonas · tono: color por zonas · sss: color de la luz que atraviesa · filo: borde claro (pelo de la tela)
export const ACABADOS = {
  acero_cepillado: { p: { color: '#b9b5ae', metalness: 1, roughness: 0.4, anisotropy: 0.55 }, rug: (u, v) => 0.75 + 0.25 * fbm(u, v, 2, 128, 2), alt: (u, v) => fbm(u, v, 2, 128, 2) * 0.12, nor: 0.14 },
  cromo: { p: { color: '#d4d8da', metalness: 1, roughness: 0.04 } },
  aluminio_anodizado: { p: { color: '#c46a7f', metalness: 1, roughness: 0.32 }, rug: (u, v) => 0.9 + 0.1 * ruido(u, v, 256), alt: (u, v) => ruido(u, v, 256) * 0.1, nor: 0.1 },
  laton_viejo: { p: { color: '#d8b467', metalness: 1, roughness: 0.55 }, rug: (u, v) => mezclar(0.5, 1, fbm(u, v, 3)), tono: (u, v) => entre('#ffffff', '#a88a55', escalon(0.4, 0.8, 0.7 * fbm(u, v, 2) + 0.3 * fbm(u, v, 24, 24, 3, 6))) },
  cobre: { p: { color: '#eaa58a', metalness: 1, roughness: 0.22 }, rug: (u, v) => 0.6 + 0.4 * fbm(u, v, 6) },
  hierro_pintado: { p: { color: '#43474c', metalness: 0, roughness: 0.6, clearcoat: 0.35, clearcoatRoughness: 0.35 }, alt: (u, v) => fbm(u, v, 24, 24, 3) * 0.35, nor: 0.3 },
  pintura_auto: { p: { color: '#8a1428', metalness: 0.6, roughness: 0.45, clearcoat: 1, clearcoatRoughness: 0.02 }, alt: (u, v) => azar(Math.floor(u * 256), Math.floor(v * 256)) * 0.12, nor: 0.3 },
  vidrio: { p: { color: '#ffffff', roughness: 0, transmission: 1, ior: 1.52, thickness: 0.6, attenuationColor: '#cfe9e2', attenuationDistance: 2.5 } },
  vidrio_esmerilado: { p: { color: '#ffffff', roughness: 0.45, transmission: 1, ior: 1.52, thickness: 0.5 }, alt: (u, v) => ruido(u, v, 128) * 0.15, nor: 0.2 },
  vidrio_ventana: { p: { color: '#22343d', roughness: 0.02, metalness: 0, transparent: true, opacity: 0.45, ior: 2, envMapIntensity: 3.2 } },
  agua: { p: { color: '#eefafa', roughness: 0.03, transmission: 1, ior: 1.333, thickness: 0.7, attenuationColor: '#7fd0d6', attenuationDistance: 2.4 }, alt: (u, v) => fbm(u, v, 5, 3, 2) * 1.6, nor: 0.9 },
  marmol: { p: { color: '#ffffff', roughness: 0.22, clearcoat: 0.6, clearcoatRoughness: 0.08 }, tono: (u, v) => entre('#ece8e1', '#80807f', venas(u, v) * (0.25 + 0.75 * fbm(u, v, 4, 4, 3, 8))), sss: '#4a3a30' },
  hormigon: { p: { color: '#ffffff', roughness: 0.92 }, tono: (u, v) => entre('#8e8c88', '#b3b0aa', fbm(u, v, 3, 3, 6)), alt: (u, v) => fbm(u, v, 16, 16, 4) * 0.5 - (azar(Math.floor(u * 64), Math.floor(v * 64), 3) > 0.985 ? 0.4 : 0), nor: 0.4 },
  ladrillo: { p: { color: '#ffffff', roughness: 0.92 }, tono: (u, v) => { const [h, k] = hiladas(u, v); return entre('#b5aca0', '#93432f', h).map((c) => c * mezclar(1, 0.72 + 0.4 * k, h) * (0.85 + 0.3 * fbm(u, v, 16, 16, 3))).map((c) => limitar(c)); }, alt: (u, v) => hiladas(u, v)[0] * 0.7 + fbm(u, v, 24, 24, 3) * 0.3, nor: 0.55 },
  estuco: { p: { color: '#ece4d6', roughness: 0.95 }, alt: (u, v) => fbm(u, v, 24, 24, 4), nor: 0.35 },
  granito: { p: { color: '#ffffff', roughness: 0.35, clearcoat: 0.4, clearcoatRoughness: 0.15 }, tono: (u, v) => { const g = grano(u, v, 34, 2), f = grano(u, v, 80, 7); return entre('#4a4847', '#d6cfc6', limitar((g < 0.18 ? 0.05 : g < 0.55 ? 0.55 : 0.85) + (f - 0.5) * 0.35)); } },
  madera_mate: { p: { color: '#ffffff', roughness: 0.78 }, tono: (u, v) => entre('#bd9263', '#8f6440', limitar(veta(u, v) * 0.55 + fbm(u, v, 2, 128, 2) * 0.45)), rug: (u, v) => 0.8 + 0.2 * veta(u, v), alt: (u, v) => fbm(u, v, 2, 128, 2) * 0.5, nor: 0.2 },
  madera_barnizada: { p: { color: '#ffffff', roughness: 0.5, clearcoat: 1, clearcoatRoughness: 0.09 }, tono: (u, v) => entre('#84502f', '#4a2716', limitar(veta(u, v) * 0.55 + fbm(u, v, 2, 128, 2) * 0.45)) },
  lino: { p: { color: '#d9cdb8', roughness: 1, sheen: 0.6, sheenRoughness: 0.6, sheenColor: '#fff6e6' }, alt: (u, v) => tejido(u, v, 48) * (0.7 + 0.6 * ruido(u, v, 96)), nor: 0.5 },
  terciopelo: { p: { color: '#1a3a32', roughness: 1, sheen: 1, sheenRoughness: 0.35, sheenColor: '#a9e6d2' }, alt: (u, v) => fbm(u, v, 64, 64, 2) * 0.3, nor: 0.25, filo: '#3d8a74' },
  cuero: { p: { color: '#6f4026', roughness: 0.6, clearcoat: 0.22, clearcoatRoughness: 0.45 }, alt: (u, v) => escalon(0, 0.4, celdas(u, v, 56)) * 0.7 + fbm(u, v, 8, 8, 3) * 0.3, nor: 0.28, rug: (u, v) => 1.1 - 0.35 * escalon(0, 0.4, celdas(u, v, 56)) },
  ceramica: { p: { color: '#f1efe9', roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.02 } },
  plastico: { p: { color: '#e0a02a', roughness: 0.38, ior: 1.49 }, alt: (u, v) => ruido(u, v, 128) * 0.1, nor: 0.12 },
  goma: { p: { color: '#38383a', roughness: 0.86, specularIntensity: 0.5 }, alt: (u, v) => fbm(u, v, 64, 64, 2) * 0.3, nor: 0.25 },
  cera: { p: { color: '#f0dcae', roughness: 0.48 }, sss: '#ff7a1c' },
  hoja: { p: { color: '#3f7a2b', roughness: 0.52, clearcoat: 0.2, clearcoatRoughness: 0.4 }, tono: (u, v) => tinte('#ffffff', 0.75 + 0.35 * fbm(u, v, 5)), sss: '#a5d02c' },
  nacar: { p: { color: '#efe6e0', roughness: 0.22, iridescence: 1, iridescenceIOR: 1.68, iridescenceThicknessRange: [260, 520], clearcoat: 0.5 }, sss: '#5a4238' },
};

/** sol: vector hacia la luz principal, en el mundo (solo lo usan los que dejan pasar luz). repetir: veces que cabe la textura. filo: color de la luz de borde. */
export function material(nombre, { color, repetir = 1, sol = new THREE.Vector3(1, 2, 2), filo } = {}) {
  const a = ACABADOS[nombre]; if (!a) throw new Error(`No existe el acabado «${nombre}». Hay: ${Object.keys(ACABADOS).join(', ')}`);
  const m = new THREE.MeshPhysicalMaterial(a.p); m.name = nombre;
  if (color) m.color.set(color);
  if (a.tono) m.map = textura(`${nombre}/c`, a.tono, repetir, true);
  if (a.rug) m.roughnessMap = textura(`${nombre}/r`, (u, v) => { const x = limitar(a.rug(u, v)); return [x, x, 0]; }, repetir);
  if (a.alt) { m.normalMap = normales(nombre, a.alt, repetir); m.normalScale.setScalar(a.nor); }
  filo ??= a.filo;
  if (a.sss || filo) {
    const u = { uSol: { value: sol.clone().normalize() }, uSss: { value: new THREE.Color(a.sss ?? '#000') }, uFilo: { value: new THREE.Color(filo ?? '#000') } };
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uSol, uSss, uFilo;')
        .replace('#include <opaque_fragment>', `{ vec3 V = normalize(vViewPosition), L = normalize((viewMatrix * vec4(uSol, 0.)).xyz);
          float detras = pow(saturate(dot(V, -normalize(L + normal * .4))), 3.), borde = 1. - saturate(dot(normal, V)), giro = saturate(dot(normal, L) + .55) * saturate(1. - dot(normal, L));
          outgoingLight += uSss * (detras * 1.3 + giro * .5) + uFilo * pow(borde, 2.6); }
        #include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => 'luz-que-atraviesa';
  }
  return m;
}
