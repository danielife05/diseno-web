// Contraste del texto contra los PÍXELES que tiene detrás (WCAG 2.x, percentil 5 de cada bloque), a 1366 y 375
// y en muchas posiciones de scroll, también las intermedias entre escenas.
// Uso: node contraste.mjs <url|archivo.html> [--paso 0.5] [--max 24] [--espera 300] [--solo escritorio|movil] [--json]
// En una web con 3D tarda varios minutos: con --solo se corren los dos tamaños a la vez, cada uno en su terminal.
// En cada posición captura tres veces: con el texto en magenta, en verde (donde difieren, el texto se ve de
// verdad: lo tapado no se mide) y sin texto (el fondo). Los adornos sin letras ni cifras («·», «→») no cuentan.
import { inflateSync } from 'node:zlib';
import { ejecutar, navegar, en, recorrer, arriba, espera, recorta, TAMANOS, NoSePudoMedir } from './comun.mjs';

// PNG de 8 bits, sin entrelazado (lo que entrega Chrome).
function leerPng(base64) {
  const b = Buffer.from(base64, 'base64');
  let i = 8, ancho, alto, canales;
  const trozos = [];
  while (i < b.length) {
    const largo = b.readUInt32BE(i), tipo = b.toString('ascii', i + 4, i + 8), d = b.subarray(i + 8, i + 8 + largo);
    if (tipo === 'IHDR') {
      ancho = d.readUInt32BE(0); alto = d.readUInt32BE(4); canales = d[9] === 6 ? 4 : d[9] === 2 ? 3 : 0;
      if (d[8] !== 8 || !canales || d[12]) throw new NoSePudoMedir('formato de captura no previsto');
    } else if (tipo === 'IDAT') trozos.push(d);
    i += largo + 12;
  }
  const crudo = inflateSync(Buffer.concat(trozos)), fila = ancho * canales, px = Buffer.alloc(fila * alto);
  for (let y = 0; y < alto; y++) {
    const filtro = crudo[y * (fila + 1)], o = y * fila;
    for (let x = 0; x < fila; x++) {
      const a = x >= canales ? px[o + x - canales] : 0, up = y ? px[o + x - fila] : 0, c = y && x >= canales ? px[o + x - fila - canales] : 0;
      let v = crudo[y * (fila + 1) + 1 + x];
      if (filtro === 1) v += a;
      else if (filtro === 2) v += up;
      else if (filtro === 3) v += (a + up) >> 1;
      else if (filtro === 4) { const p = a + up - c, pa = Math.abs(p - a), pb = Math.abs(p - up), pc = Math.abs(p - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? up : c; }
      px[o + x] = v & 255;
    }
  }
  return { ancho, alto, canales, px };
}

const LIN = Array.from({ length: 256 }, (_, i) => { const c = i / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
const lum = (r, g, b) => 0.2126 * LIN[r] + 0.7152 * LIN[g] + 0.0722 * LIN[b];

// Razón en el percentil 5 de los píxeles que hay justo bajo las letras. El color con transparencia se mezcla con
// el píxel de fondo. Una letra que apenas asoma bajo una barra translúcida (menos de la mitad) está tapada.
function medirBloque(b, fondo, m1, m2) {
  const { px, canales: n, ancho } = fondo;
  const corte = Math.max(12, 765 * b.a * 0.5); // magenta contra verde difieren 765 si nada tapa
  const [x0, y0, x1, y1] = [Math.max(0, Math.floor(b.r[0])), Math.max(0, Math.floor(b.r[1])), Math.min(ancho, Math.ceil(b.r[2])), Math.min(fondo.alto, Math.ceil(b.r[3]))];
  const razones = [], [r, g, bl] = b.c, a = b.a;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
    const i = (y * ancho + x) * n;
    if (Math.abs(m1.px[i] - m2.px[i]) + Math.abs(m1.px[i + 1] - m2.px[i + 1]) + Math.abs(m1.px[i + 2] - m2.px[i + 2]) < corte) continue;
    const F = [px[i], px[i + 1], px[i + 2]];
    const t = lum(...[r, g, bl].map((c, k) => Math.round(c * a + F[k] * (1 - a)))), f = lum(...F);
    razones.push((Math.max(t, f) + 0.05) / (Math.min(t, f) + 0.05));
  }
  if (razones.length < 4) return null; // tapado o fuera de la vista
  razones.sort((p, q) => p - q);
  return razones[Math.floor(razones.length * 0.05)];
}

const RECOGER = `(() => {
  const lienzo = document.createElement('canvas'); lienzo.width = lienzo.height = 1;
  const g = lienzo.getContext('2d', { willReadFrequently: true });
  const color = (css) => { g.clearRect(0, 0, 1, 1); g.fillStyle = 'rgba(0,0,0,0)'; g.fillStyle = css; g.fillRect(0, 0, 1, 1); const d = g.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const out = [];
  window.__mid ??= 0;
  for (const { el, n, rects } of __m.textos()) {
    const op = __m.op(el);
    if (op < 0.05 || !/[\\p{L}\\p{N}]/u.test(n.textContent)) continue;
    const cs = getComputedStyle(el), svg = el instanceof SVGElement;
    let recorteTexto = false, mezcla = false, caja = [0, 0, innerWidth, innerHeight], fijo = false, capa = 0;
    for (let e = el; e; e = e.parentElement) {
      const s = getComputedStyle(e);
      if ((s.backgroundClip + s.webkitBackgroundClip).includes('text')) recorteTexto = true;
      if (s.mixBlendMode !== 'normal') mezcla = true;
      if (e !== el && e !== document.body && e !== document.documentElement && s.overflow !== 'visible' && !fijo) { const r = e.getBoundingClientRect(); caja = [Math.max(caja[0], r.left), Math.max(caja[1], r.top), Math.min(caja[2], r.right), Math.min(caja[3], r.bottom)]; }
      if (s.position === 'fixed') fijo = true;
      const propia = s.position === 'fixed' ? 2 : s.position === 'sticky' ? 1 : 0;
      if (propia) { e.setAttribute('data-mcapa', propia); capa = Math.max(capa, propia); }
    }
    const [r, gr, b, a] = color(svg ? cs.fill : cs.webkitTextFillColor);
    el.__mid ??= ++window.__mid;
    for (const q of rects) {
      const rc = [Math.max(q.left, caja[0]), Math.max(q.top, caja[1]), Math.min(q.right, caja[2]), Math.min(q.bottom, caja[3])];
      if (rc[2] - rc[0] < 3 || rc[3] - rc[1] < 3) continue;
      out.push({ capa, id: el.__mid, el: __m.desc(el), t: n.textContent.trim().replace(/\\s+/g, ' ').slice(0, 60), r: rc.map(Math.round), c: [r, gr, b], a: +(a * op).toFixed(3), op: +op.toFixed(3),
        px: parseFloat(cs.fontSize), peso: parseInt(cs.fontWeight), sin: recorteTexto ? 'texto recortado sobre un fondo (background-clip:text)' : mezcla ? 'usa mix-blend-mode' : a === 0 ? 'relleno transparente (solo trazo)' : '' });
    }
  }
  return JSON.stringify(out);
})()`;

// Termina lo que tiene final y congela lo infinito.
const ASENTAR = `for (const a of document.getAnimations()) { if (a.timeline !== document.timeline) continue; try { if (Number.isFinite(a.effect.getComputedTiming().endTime)) a.finish(); else a.pause(); } catch {} }`;

// Pinta el texto de un color. Con `capa`, solo el de esa capa (0: el que se desplaza; 1: lo pegajoso; 2: lo fijo),
// para que las letras de una barra no se confundan con las del texto que pasa por debajo.
const pintar = (color, capa) => `(() => { let s = document.getElementById('__tinta'); if (!s) { s = document.createElement('style'); s.id = '__tinta'; document.head.append(s); }
  const de = (k) => ${capa === undefined} || k === ${capa ?? 0} ? '${color}' : 'transparent';
  const regla = (sel, c) => sel + '{-webkit-text-fill-color:' + c + '!important;-webkit-text-stroke-color:transparent!important;text-shadow:none!important;text-decoration-color:transparent!important;caret-color:transparent!important;transition:none!important}';
  const svg = (sel, c) => sel + '{fill:' + c + '!important;stroke:none!important}';
  s.textContent = regla('*,*::before,*::after', de(0)) + svg('svg text,svg tspan', de(0)) + [1, 2].map((k) => {
    const c = '[data-mcapa="' + k + '"]';
    return regla([c, c + ' *', c + '::before', c + ' *::before', c + '::after', c + ' *::after'].join(), de(k)) + svg('svg' + c + ' text,' + c + ' svg text,' + c + ' svg tspan', de(k));
  }).join('');
  return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); })()`;

const captura = async (chrome) => (await chrome.cmd('Page.captureScreenshot', { format: 'png' })).data;

async function medirPosicion(chrome, ms) {
  await espera(ms);
  let antes, bloques;
  for (let i = 0; i < 8; i++) { // hasta que el texto deje de moverse o fundirse
    await en(chrome, ASENTAR);
    bloques = await en(chrome, RECOGER);
    if (bloques === antes) break;
    antes = bloques;
    await espera(250);
  }
  bloques = JSON.parse(bloques);
  if (!bloques.length) return { bloques };
  const mascaras = [];
  for (const capa of [0, 1, 2]) {
    if (!bloques.some((b) => b.capa === capa)) continue;
    await en(chrome, pintar('#ff00ff', capa)); const m1 = await captura(chrome);
    await en(chrome, pintar('#00ff00', capa)); const m2 = await captura(chrome);
    mascaras[capa] = [leerPng(m1), leerPng(m2)];
  }
  await en(chrome, pintar('transparent'));
  let fondo = await captura(chrome);
  for (let i = 0; i < 3; i++) { await espera(150); const otra = await captura(chrome); if (otra === fondo) break; fondo = otra; }
  await chrome.evalJs(`document.getElementById('__tinta')?.remove()`);
  return { bloques, fondo: leerPng(fondo), mascaras };
}

await ejecutar('contraste', ['paso', 'max', 'espera', 'solo'], async (chrome, rep, opts) => {
  const paso = Number(opts.paso ?? 0.5), max = Number(opts.max ?? 24), ms = Number(opts.espera ?? 300);
  if (!(paso > 0) || !(max >= 1)) throw new NoSePudoMedir('--paso y --max deben ser números mayores que 0');
  if (opts.solo && !['escritorio', 'movil'].includes(opts.solo)) throw new NoSePudoMedir('--solo acepta escritorio o movil');
  rep.extra.textosMedidos = 0;
  for (const tam of opts.solo ? [TAMANOS[opts.solo]] : [TAMANOS.escritorio, TAMANOS.movil]) {
    const nombre = tam.join('×');
    await navegar(chrome, opts.url, tam);
    await recorrer(chrome, { paso: 0.8, ms: 120 }); // dispara lo perezoso y los revelados de una vez
    await arriba(chrome);
    await espera(400);
    const alto = await chrome.evalJs(`[Math.max(0, document.documentElement.scrollHeight - innerHeight), innerHeight]`);
    const [fin, vh] = alto;
    let n = Math.ceil(fin / (paso * vh) - 0.01) + 1, recorte = '';
    let ys = Array.from({ length: n }, (_, i) => Math.min(fin, Math.round(i * paso * vh)));
    if (n > max) {
      ys = Array.from({ length: max }, (_, i) => Math.round((fin * i) / Math.max(1, max - 1)));
      recorte = ` (recortado de ${n} a ${max} posiciones: cada ${(fin / Math.max(1, max - 1) / vh).toFixed(2)} pantallas; sube --max para no saltar tramos)`;
    }
    const todos = [], opMax = new Map();
    for (const y of ys) {
      await chrome.evalJs(`(() => { document.documentElement.style.setProperty('scroll-behavior', 'auto', 'important'); scrollTo({ top: ${y}, behavior: 'instant' }); })()`);
      const { bloques, fondo, mascaras } = await medirPosicion(chrome, ms);
      for (const b of bloques) {
        const razon = b.sin ? null : medirBloque(b, fondo, ...mascaras[b.capa]);
        if (!b.sin && razon === null) continue;
        opMax.set(b.id, Math.max(opMax.get(b.id) ?? 0, b.op));
        todos.push({ ...b, razon, y, pos: +(y / vh).toFixed(2), umbral: b.px >= 24 || (b.px >= 18.66 && b.peso >= 700) ? 3 : 4.5 });
      }
    }
    const medidos = todos.filter((b) => !b.sin);
    rep.extra.textosMedidos += medidos.length;
    // Un texto más transparente aquí que en otra posición está a medio fundido: se avisa, no se cuenta.
    const fundido = (b) => b.op < 0.95 * opMax.get(b.id);
    const peores = new Map();
    for (const b of medidos.filter((x) => !fundido(x) && x.razon < x.umbral)) {
      const k = `${b.id}|${b.t}`, v = peores.get(k);
      if (!v || b.razon / b.umbral < v.razon / v.umbral) peores.set(k, { ...b, veces: (v?.veces ?? 0) + 1 });
      else v.veces++;
    }
    const lista = [...peores.values()].sort((a, b) => a.razon / a.umbral - b.razon / b.umbral);
    for (const b of lista.slice(0, 10)) {
      rep.falla('contraste', `${nombre}: ${b.el} «${recorta(b.t, 40)}» tiene ${b.razon.toFixed(2)}:1 y pide ${b.umbral}:1 (${Math.round(b.px)} px, a ${b.pos} pantallas de scroll, y=${b.y}; en ${b.veces} posición(es)). Oscurece o aclara el texto, o pon un velo detrás.`,
        { elemento: b.el, texto: b.t, razon: +b.razon.toFixed(2), umbral: b.umbral, pantallas: b.pos, y: b.y, tamano: nombre });
    }
    if (lista.length > 10) rep.falla('contraste', `${nombre}: otros ${lista.length - 10} textos por debajo del umbral`);
    const sin = new Map(todos.filter((b) => b.sin).map((b) => [b.id, b]));
    for (const b of [...sin.values()].slice(0, 6)) rep.noAplica('sin-medir', `${nombre}: no se pudo medir ${b.el} «${recorta(b.t, 40)}»: ${b.sin}. Míralo a ojo.`, { elemento: b.el, tamano: nombre });
    const enFundido = new Set(medidos.filter((b) => fundido(b) && b.razon < b.umbral).map((b) => b.id)).size;
    if (enFundido) rep.noAplica('en-fundido', `${nombre}: ${enFundido} texto(s) bajo el umbral solo mientras se funden; no cuentan`);
    if (!medidos.length) throw new NoSePudoMedir(`${nombre}: 0 textos medidos`);
    if (!lista.length) rep.ok('contraste', `${nombre}: ${medidos.length} mediciones en ${ys.length} posiciones, todas sobre el umbral${recorte}`, { tamano: nombre });
    else if (recorte) rep.noAplica('posiciones', `${nombre}:${recorte}`);
  }
});
