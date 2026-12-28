// Lo que comparten contraste.mjs, movimiento.mjs y verificar.mjs: argumentos, navegación, ayudas
// dentro de la página y reporte. No depende de ningún selector ni gancho de una web concreta.
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { abrirChrome, espera } from './cdp.mjs';

export { espera };
export const TAMANOS = { escritorio: [1366, 768], movil: [375, 812], estrecho: [320, 640] };

export class NoSePudoMedir extends Error {}

function leerArgumentos(conValor) {
  const opts = {};
  let destino = process.env.URL;
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (!a.startsWith('--')) { destino = a; continue; }
    const [nombre, pegado] = a.slice(2).split('=');
    if (nombre === 'json') opts.json = true;
    else if (conValor.includes(nombre)) opts[nombre] = pegado ?? args[++i];
    else throw new NoSePudoMedir(`opción desconocida: --${nombre}`);
  }
  if (!destino) throw new NoSePudoMedir('falta la URL: pásala como primer argumento o en la variable URL');
  if (!/^(https?|file|data):/i.test(destino)) {
    if (!existsSync(destino)) throw new NoSePudoMedir(`no existe el archivo ${destino}`);
    destino = pathToFileURL(resolve(destino)).href;
  }
  opts.url = destino;
  return opts;
}

// Ayudas que viven dentro de la página (window.__m).
const AYUDAS = `(() => {
  if (window.__m) return;
  const m = window.__m = {};
  m.op = (el) => { let o = 1; for (let e = el; e; e = e.parentElement) o *= parseFloat(getComputedStyle(e).opacity); return o; };
  m.pintado = (el) => el.checkVisibility({ visibilityProperty: true });
  m.desc = (el) => {
    let s = el.tagName.toLowerCase();
    if (el.id) return s + '#' + el.id;
    const c = [...el.classList].slice(0, 2);
    if (c.length) return s + '.' + c.join('.');
    const p = el.parentElement;
    return p && p !== document.body && (p.id || p.classList.length) ? m.desc(p) + ' > ' + s : s;
  };
  // Escondido a propósito (solo para lector de pantalla): caja de 1 px, clip o fuera del documento.
  m.soloLector = (el) => {
    for (let e = el; e && e !== document.body && e !== document.documentElement; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.clip !== 'auto' && /rect\\((0px|1px)/.test(cs.clip)) return true;
      if (/inset\\((50%|100%)/.test(cs.clipPath)) return true;
      if (cs.overflow !== 'visible' && cs.display !== 'inline') { const r = e.getBoundingClientRect(); if (r.width <= 1 || r.height <= 1) return true; }
    }
    return false;
  };
  m.fuera = (r) => r.width <= 1 || r.height <= 1 || r.right + scrollX <= 0 || r.bottom + scrollY <= 0;
  m.textos = () => {
    const out = [];
    const w = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) {
      if (!n.textContent.trim()) continue;
      const el = n.parentElement;
      if (!el || el.closest('script,style,template,option')) continue;
      const rg = document.createRange(); rg.selectNodeContents(n);
      const rects = [...rg.getClientRects()].filter((r) => !m.fuera(r));
      if (!rects.length || !m.pintado(el) || m.soloLector(el)) continue;
      out.push({ n, el, rects });
    }
    return out;
  };
  // Texto que se ve ahora, agrupado por bloque (así un titular partido en letras sigue siendo uno).
  m.visible = (soloEnPantalla) => {
    const bloques = new Map();
    for (const { n, el, rects } of m.textos()) {
      if (m.op(el) < 0.5) continue;
      if (soloEnPantalla && !rects.some((r) => r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth)) continue;
      let b = el; while (b.parentElement && getComputedStyle(b).display.startsWith('inline')) b = b.parentElement;
      const t = n.textContent.replace(/\\s+/g, '');
      b.__mb ??= (window.__mb = (window.__mb || 0) + 1);
      const v = bloques.get(b) || { id: b.__mb, el: m.desc(b), t: '', vista: '' };
      v.t += t; v.vista += n.textContent.replace(/\\s+/g, ' '); bloques.set(b, v);
    }
    const lista = [...bloques.values()];
    return { bloques: lista, todo: lista.map((b) => b.t).join('\\n') };
  };
})()`;

// Se instala antes de cualquier script de la página: recoge errores y evita diálogos que la bloquean.
const ANTES = `
  window.__errores = [];
  addEventListener('error', (e) => {
    const t = e.target;
    if (t && t !== window) __errores.push('no cargó ' + (t.currentSrc || t.src || t.href || t.tagName));
    else __errores.push(String(e.message));
  }, true);
  addEventListener('unhandledrejection', (e) => __errores.push('promesa rechazada: ' + String(e.reason)));
  const _ce = console.error.bind(console);
  console.error = (...a) => { __errores.push(a.map(String).join(' ')); _ce(...a); };
  window.alert = () => {}; window.confirm = () => false; window.prompt = () => null;
`;

export async function preparar(chrome) {
  await chrome.cmd('Page.enable');
  await chrome.cmd('Page.addScriptToEvaluateOnNewDocument', { source: ANTES });
  await chrome.cmd('Emulation.setFocusEmulationEnabled', { enabled: true });
}

// Evalúa en la página con las ayudas puestas; un error dentro de la página es «no se pudo medir».
export async function en(chrome, expresion) {
  const r = await chrome.cmd('Runtime.evaluate', { expression: `${AYUDAS};\n${expresion}`, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new NoSePudoMedir(`error al medir dentro de la página: ${r.exceptionDetails.exception?.description ?? r.exceptionDetails.text}`);
  return r.result.value;
}

export async function navegar(chrome, url, [w, h], { reducido = false, sinJs = false } = {}) {
  await chrome.cmd('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 720 });
  await chrome.cmd('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reducido ? 'reduce' : 'no-preference' }] });
  await chrome.cmd('Emulation.setScriptExecutionDisabled', { value: sinJs });
  await chrome.cmd('Page.navigate', { url: 'about:blank' });
  const nav = await chrome.cmd('Page.navigate', { url });
  if (nav.errorText) throw new NoSePudoMedir(`no se pudo abrir ${url}: ${nav.errorText}`);
  let listo = false;
  for (let i = 0; i < 100 && !listo; i++) {
    await espera(150);
    listo = await chrome.evalJs(`location.href !== 'about:blank' && document.readyState === 'complete'`).catch(() => false);
  }
  if (!listo) throw new NoSePudoMedir(`${url} no terminó de cargar en 15 s`);
  const estado = await chrome.evalJs(`performance.getEntriesByType('navigation')[0]?.responseStatus || 0`);
  if (estado >= 400) throw new NoSePudoMedir(`${url} respondió ${estado}`);
  if (sinJs) { await espera(800); return; }
  await chrome.evalJs(`Promise.race([document.fonts.ready.then(() => 1), new Promise((r) => setTimeout(r, 5000))])`);
  await espera(700);
  // deja terminar la apertura (animaciones con final), como mucho 6 s
  for (let i = 0; i < 40; i++) {
    const corren = await chrome.evalJs(`document.getAnimations().some((a) => a.playState === 'running' && a.timeline === document.timeline && Number.isFinite(a.effect?.getComputedTiming().endTime))`);
    if (!corren) break;
    await espera(150);
  }
}

// Baja como una persona, a pasos; en cada posición llama a `cada()`. La espera corre en Node (vale sin JS).
export async function recorrer(chrome, { paso = 0.5, ms = 250, cada } = {}) {
  for (let i = 0; i < 300; i++) {
    const fin = await chrome.evalJs(`(() => {
      document.documentElement.style.setProperty('scroll-behavior', 'auto', 'important');
      const max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      const y = Math.min(max, ${i} * ${paso} * innerHeight);
      scrollTo({ top: y, behavior: 'instant' });
      return y >= max;
    })()`);
    await espera(ms);
    if (cada) await cada();
    if (fin) return;
  }
}

export const arriba = (chrome) => chrome.evalJs(`scrollTo({ top: 0, behavior: 'instant' })`);

// Separa los indicadores vivos (el mismo elemento muestra 3 o más textos según el scroll): no se pueden
// comparar entre modos. Un texto que solo crece (máquina de escribir) se queda con su versión completa.
export function estables(bloques) {
  const porElemento = new Map();
  for (const b of bloques) {
    const t = b.t.replace(/\d[\d.,]*/g, '#');
    porElemento.set(b.id, (porElemento.get(b.id) ?? new Map()).set(t, b));
  }
  const fijos = [], vivos = [];
  for (const m of porElemento.values()) {
    const largo = [...m.keys()].sort((a, b) => b.length - a.length)[0];
    if ([...m.keys()].every((t) => largo.includes(t))) fijos.push(m.get(largo));
    else if (m.size >= 3) vivos.push(m.get(largo));
    else fijos.push(...m.values());
  }
  return { fijos, vivos };
}

// Qué bloques de `antes` no aparecen en `despues` (se ignoran cifras y espacios).
export function faltantes(antes, despues) {
  const n = (s) => s.replace(/\d[\d.,]*/g, '#').toLowerCase();
  const todo = n(despues);
  return antes.filter((b) => !todo.includes(n(b.t)));
}

export const recorta = (s, n = 60) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

// Envoltorio común: abre Chrome, ejecuta, imprime y sale con 0 (pasa), 1 (falla) o 2 (no se pudo medir).
export async function ejecutar(nombre, conValor, medir) {
  const resultados = [];
  const extra = {};
  let opts = { json: process.argv.includes('--json') };
  let chrome, error;
  const rep = {
    ok: (criterio, frase, datos) => resultados.push({ estado: 'ok', criterio, frase, ...datos }),
    falla: (criterio, frase, datos) => resultados.push({ estado: 'falla', criterio, frase, ...datos }),
    noAplica: (criterio, frase, datos) => resultados.push({ estado: 'no aplica', criterio, frase, ...datos }),
    extra,
  };
  const guardia = setTimeout(async () => { console.error('no se pudo medir: pasaron 15 minutos'); await chrome?.cerrar().catch(() => {}); process.exit(2); }, 900000);
  try {
    opts = leerArgumentos(conValor);
    chrome = await abrirChrome();
    await preparar(chrome);
    await medir(chrome, rep, opts);
  } catch (e) {
    error = e instanceof NoSePudoMedir ? e.message : String(e.stack ?? e);
  } finally {
    clearTimeout(guardia);
    if (chrome) await chrome.cerrar().catch(() => {});
  }
  const hayFalla = resultados.some((r) => r.estado === 'falla');
  const sinMedir = resultados.filter((r) => r.criterio === 'sin-medir').length;
  const codigo = error ? 2 : hayFalla ? 1 : resultados.some((r) => r.estado === 'ok') ? 0 : 2;
  if (opts.json) console.log(JSON.stringify({ guion: nombre, url: opts.url, codigo, error, sinMedir, resultados, ...extra }, null, 2));
  else {
    for (const r of resultados) console.log(`${{ ok: 'ok       ', falla: 'FALLA    ', 'no aplica': 'no aplica' }[r.estado]} [${r.criterio}] ${r.frase}`);
    if (error) console.log(`NO SE PUDO MEDIR: ${error}`);
    console.log(codigo === 0 && sinMedir ? `\nPasa lo que se pudo medir. Quedan ${sinMedir} texto(s) sin medir: míralos a ojo antes de dar el contraste por bueno.` : ['\nPasa.', '\nFalla.', '\nNo se pudo medir.'][codigo]);
  }
  process.exitCode = codigo;
}
