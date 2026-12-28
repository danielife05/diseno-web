// La regla de apertura y carga se puede cumplir: dos páginas buenas la cumplen y una lenta la rompe.
// Uso: node --test tests/apertura.test.mjs      (necesita Chrome)
// Cifras de reloj en Chrome sin interfaz y sin CPU frenada: no dicen nada de la fluidez.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join } from 'node:path';

const aqui = fileURLToPath(new URL('.', import.meta.url));
const [nombre] = readdirSync(join(aqui, '..', 'skills'));
const guiones = join(aqui, '..', 'skills', nombre, 'scripts');
const { abrirChrome, espera } = await import(pathToFileURL(join(guiones, 'cdp.mjs')));
const pagina = (p) => join(aqui, 'paginas', `apertura-${p}.html`);

const OBSERVAR = `window.__m = { lcp: 0, que: '', fcp: 0 };
  new PerformanceObserver((l) => { for (const e of l.getEntries()) { __m.lcp = e.startTime; __m.que = e.element?.className || e.element?.tagName || ''; } }).observe({ type: 'largest-contentful-paint', buffered: true });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) if (e.name === 'first-contentful-paint') __m.fcp = e.startTime; }).observe({ type: 'paint', buffered: true });`;

const ENTERA = `JSON.stringify({
  listo: document.documentElement.classList.contains('listo'),
  corriendo: document.getAnimations().filter((a) => a.playState === 'running').length,
  ocultos: [...document.querySelectorAll('.isla, .dibujo, .titulo, .frase, .boton')].filter((e) => getComputedStyle(e).opacity !== '1' || getComputedStyle(e).clipPath.includes('85%')).map((e) => e.className),
})`;

async function conPagina(p, { reducido = false, sinJs = false } = {}, hacer) {
  const chrome = await abrirChrome({ lanzar: true });
  try {
    await chrome.cmd('Page.enable');
    await chrome.cmd('Emulation.setDeviceMetricsOverride', { width: 1366, height: 768, deviceScaleFactor: 1, mobile: false });
    await chrome.cmd('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reducido ? 'reduce' : 'no-preference' }] });
    await chrome.cmd('Page.addScriptToEvaluateOnNewDocument', { source: OBSERVAR });
    if (sinJs) await chrome.cmd('Emulation.setScriptExecutionDisabled', { value: true });
    await chrome.cmd('Page.navigate', { url: pathToFileURL(pagina(p)).href });
    return await hacer(chrome);
  } finally { await chrome.cerrar(); }
}

const intro = (chrome) => chrome.evalJs(`new Promise((ok) => { const f = () => document.documentElement?.classList.contains('intro') ? ok(window.__LISTO__.t0) : setTimeout(f, 8); f(); })`);

// Las cifras de una carga: espera (t0), primer elemento, titular, fin de la apertura y LCP.
const medir = (p) => conPagina(p, {}, async (chrome) => {
  const t0 = await intro(chrome);
  const an = JSON.parse(await chrome.evalJs(`JSON.stringify(document.getAnimations().map((a) => ({ n: a.animationName, fin: a.effect.getComputedTiming().endTime })))`));
  await espera(5500);
  const m = JSON.parse(await chrome.evalJs(`JSON.stringify(window.__m)`));
  const titular = t0 + an.find((a) => a.n === 'ap-titular').fin;
  const fin = Math.max(...an.map((a) => a.fin));
  return { espera: Math.round(t0), primero: Math.round(m.fcp), titular: Math.round(titular), apertura: Math.round(fin), total: Math.round(t0 + fin), lcp: Math.round(m.lcp), elementoLcp: m.que };
});

// Lo que incumple la regla; `corta` cambia la duración que se exige.
function incumple(c, corta) {
  const f = [];
  if (!(c.lcp > 0 && c.lcp <= 2500)) f.push('lcp');
  if (!(c.primero > 0 && c.primero < 1200)) f.push('primer-elemento');
  if (!(c.espera <= 750)) f.push('espera'); // 0,7 s y el margen de un temporizador
  if (!(c.titular < 4000)) f.push('titular');
  if (corta ? !(c.total < 2000) : !(c.apertura >= 3000 && c.total <= 5000)) f.push('duracion');
  return f;
}

const saltar = (p) => conPagina(p, {}, async (chrome) => {
  await intro(chrome);
  await espera(150);
  const antes = JSON.parse(await chrome.evalJs(ENTERA));
  await chrome.cmd('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  await espera(250);
  return { antes, despues: JSON.parse(await chrome.evalJs(ENTERA)) };
});

const guion = (g, p) => new Promise((ok) => {
  execFile(process.execPath, [join(guiones, `${g}.mjs`), pagina(p), '--json'], { timeout: 55000, maxBuffer: 1 << 22 }, (e, salida, err) => ok({ codigo: e ? e.code : 0, salida: salida + err }));
});

// Son tiempos de reloj: un equipo ocupado solo puede alargarlos. Se repite hasta 3 veces antes de dar un fallo;
// una página que de verdad incumple falla las tres.
async function hasta3(hacer, vale) {
  let r;
  for (let i = 0; i < 3; i++) { r = await hacer(); if (vale(r)) break; }
  return r;
}

describe('apertura', { concurrency: 3 }, () => {
  for (const p of ['construccion', 'corta']) {
    test(`${p}: cumple la regla de carga`, async (t) => {
      const c = await hasta3(() => medir(p), (x) => !incumple(x, p === 'corta').length);
      t.diagnostic(`${p} ${JSON.stringify(c)}`);
      assert.deepEqual(incumple(c, p === 'corta'), [], JSON.stringify(c));
    });
    test(`${p}: un gesto la salta`, async () => {
      const r = await hasta3(() => saltar(p), (x) => x.antes.corriendo > 0 && x.despues.listo && !x.despues.corriendo && !x.despues.ocultos.length);
      assert.ok(r.antes.corriendo > 0, JSON.stringify(r));
      assert.deepEqual(r.despues, { listo: true, corriendo: 0, ocultos: [] });
    });
    for (const [modo, opciones] of [['con movimiento reducido', { reducido: true }], ['sin JavaScript', { sinJs: true }]]) {
      test(`${p}: ${modo} se ve entera`, async () => {
        const r = await conPagina(p, opciones, async (chrome) => { await espera(600); return JSON.parse(await chrome.evalJs(ENTERA)); });
        assert.equal(r.corriendo, 0);
        assert.deepEqual(r.ocultos, []);
      });
    }
    for (const g of ['verificar', 'movimiento']) {
      test(`${p}: pasa ${g}.mjs`, async () => {
        const r = await guion(g, p);
        assert.equal(r.codigo, 0, r.salida);
      });
    }
  }
  test('lenta: rompe la regla solo por el LCP', async (t) => {
    const c = await hasta3(() => medir('lenta'), (x) => incumple(x, false).join() === 'lcp');
    t.diagnostic(`lenta ${JSON.stringify(c)}`);
    assert.deepEqual(incumple(c, false), ['lcp'], JSON.stringify(c));
  });
});
