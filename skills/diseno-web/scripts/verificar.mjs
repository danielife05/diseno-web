// Comprobaciones que valen para cualquier página: desborde, objetivos táctiles, tamaño de texto, errores,
// sin JavaScript, teclado, estructura y compartir.
// Uso: node verificar.mjs <url|archivo.html> [--saltar estructura,compartir] [--json]
// Criterios: desborde, tactil, texto-minimo, errores, sin-js, teclado, estructura, compartir.
import { ejecutar, navegar, en, recorrer, arriba, espera, faltantes, estables, recorta, TAMANOS, NoSePudoMedir } from './comun.mjs';

const CRITERIOS = ['desborde', 'tactil', 'texto-minimo', 'errores', 'sin-js', 'teclado', 'estructura', 'compartir'];

const DESBORDE = (w) => `(() => {
  const sobra = document.documentElement.scrollWidth - ${w};
  if (sobra <= 1) return { sobra: 0, quien: [] };
  const recortado = (e) => { for (let p = e.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) if (getComputedStyle(p).overflowX !== 'visible') return true; return false; };
  const mal = [...document.querySelectorAll('body *')].filter((e) => __m.pintado(e) && e.getBoundingClientRect().right + scrollX > ${w} + 1 && !recortado(e));
  const hojas = mal.filter((e) => !mal.some((o) => o !== e && e.contains(o)));
  return { sobra, quien: hojas.sort((a, b) => b.getBoundingClientRect().right - a.getBoundingClientRect().right).slice(0, 3).map((e) => __m.desc(e) + ' (' + Math.round(e.getBoundingClientRect().width) + ' px de ancho)') };
})()`;

const CHICOS = `__m.textos().map(({ el, n }) => ({ el: __m.desc(el), t: n.textContent.trim().slice(0, 40), px: parseFloat(getComputedStyle(el).fontSize) }))`;

const INTERACTIVOS = `[...document.querySelectorAll('a[href], area[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [tabindex]')]
  .filter((e) => !e.disabled && e.tabIndex >= 0 && __m.pintado(e) && !__m.fuera(e.getBoundingClientRect()) && !__m.soloLector(e) && !e.closest('[inert]'))`;

const TACTIL = `(() => {
  const out = { revisados: 0, exentos: 0, mal: [] };
  for (const e of ${INTERACTIVOS}) {
    if (e.matches('a') && getComputedStyle(e).display === 'inline') {
      const p = e.closest('p, li, dd, td, figcaption, blockquote');
      if (p && (p.matches('p') || p.textContent.trim().length > e.textContent.trim().length + 8)) { out.exentos++; continue; }
    }
    out.revisados++;
    let r = e.getBoundingClientRect(), h = r.height;
    if (e.matches('input[type=checkbox], input[type=radio]')) for (const l of e.labels) h = Math.max(h, l.getBoundingClientRect().height);
    if (h < 43.5) out.mal.push({ el: __m.desc(e), t: (e.textContent || e.value || e.getAttribute('aria-label') || '').trim().slice(0, 30), h: Math.round(h), w: Math.round(r.width) });
  }
  return out;
})()`;

// Firma de lo que puede marcar el foco: contorno, sombra y borde del elemento, sus pseudoelementos y su contenedor.
const FIRMA = `window.__firma = (e) => [[e], [e, '::before'], [e, '::after'], [e.parentElement], ...[...(e.labels || [])].map((l) => [l])].map(([n, p]) => {
  const c = getComputedStyle(n, p || null);
  const contorno = c.outlineStyle === 'none' || parseFloat(c.outlineWidth) === 0 || /, 0\\)$|transparent/.test(c.outlineColor) ? '' : c.outlineStyle + c.outlineWidth + c.outlineColor;
  return [contorno, c.boxShadow, ['Top', 'Right', 'Bottom', 'Left'].map((l) => c['border' + l + 'Style'] + c['border' + l + 'Width'] + c['border' + l + 'Color']).join()].join(';');
}).join('|')`;

const TECLAS = { key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 };

async function teclado(chrome, rep, url) {
  await navegar(chrome, url, TAMANOS.escritorio);
  await recorrer(chrome, { paso: 0.5, ms: 150 });
  await arriba(chrome);
  await espera(600);
  const total = await en(chrome, `(() => {
    const s = document.createElement('style'); s.textContent = '*,*::before,*::after{transition:none!important;scroll-behavior:auto!important}'; document.head.append(s);
    ${FIRMA}; document.activeElement?.blur();
    const grupos = new Set();
    window.__tab = ${INTERACTIVOS}.filter((e) => { if (e.type !== 'radio' || !e.name) return true; if (grupos.has(e.name)) return false; grupos.add(e.name); return true; })
      .map((e) => ({ e, antes: __firma(e), llego: false, visible: false }));
    return window.__tab.length;
  })()`);
  if (!total) return rep.noAplica('teclado', 'no hay elementos interactivos visibles');
  let quedan = total;
  for (let i = 0; i < Math.min(total * 2 + 15, 500) && quedan; i++) {
    await chrome.cmd('Input.dispatchKeyEvent', { type: 'keyDown', ...TECLAS });
    await chrome.cmd('Input.dispatchKeyEvent', { type: 'keyUp', ...TECLAS });
    await espera(30);
    quedan = await en(chrome, `(() => {
      const x = window.__tab.find((v) => v.e === document.activeElement || (v.e.type === 'radio' && v.e.name === document.activeElement?.name));
      if (x && !x.llego) { x.llego = true; x.visible = __firma(x.e) !== x.antes; }
      return window.__tab.filter((v) => !v.llego).length;
    })()`);
  }
  const res = await en(chrome, `window.__tab.map((v) => ({ el: __m.desc(v.e), t: (v.e.textContent || v.e.value || '').trim().slice(0, 30), llego: v.llego, visible: v.visible }))`);
  const lista = (l) => l.slice(0, 4).map((x) => `${x.el} «${x.t}»`).join(', ') + (l.length > 4 ? ` y ${l.length - 4} más` : '');
  const sinLlegar = res.filter((x) => !x.llego), sinFoco = res.filter((x) => x.llego && !x.visible);
  if (sinLlegar.length) rep.falla('teclado', `Tab no llega a ${lista(sinLlegar)}. Usa enlaces y botones de verdad y no atrapes el foco.`, { elementos: sinLlegar.map((x) => x.el) });
  if (sinFoco.length) rep.falla('teclado', `sin foco visible: ${lista(sinFoco)}. Añade :focus-visible con outline o box-shadow.`, { elementos: sinFoco.map((x) => x.el) });
  if (!sinLlegar.length && !sinFoco.length) rep.ok('teclado', `Tab recorre los ${total} elementos interactivos y todos muestran el foco`);
}

await ejecutar('verificar', ['saltar'], async (chrome, rep, opts) => {
  const saltar = (opts.saltar ?? '').split(',').filter(Boolean);
  const raro = saltar.filter((s) => !CRITERIOS.includes(s));
  if (raro.length) throw new NoSePudoMedir(`--saltar no conoce «${raro}»; criterios: ${CRITERIOS.join(', ')}`);
  const toca = (c) => !saltar.includes(c);

  const errores = new Set(), chicos = new Map(), conJs = { bloques: new Map(), todo: '' };
  for (const tam of [TAMANOS.escritorio, TAMANOS.movil, TAMANOS.estrecho]) {
    const nombre = tam.join('×'), [w] = tam;
    await navegar(chrome, opts.url, tam);
    let desborde = await en(chrome, DESBORDE(w));
    const esEscritorio = tam === TAMANOS.escritorio;
    const ver = async () => {
      if (!esEscritorio) return;
      const v = await en(chrome, '__m.visible(true)');
      for (const b of v.bloques) conJs.bloques.set(b.id + '|' + b.t, b);
    };
    await ver();
    await recorrer(chrome, { paso: 0.5, ms: 220, cada: ver });
    await espera(700);
    await ver();
    if (!desborde.sobra) desborde = await en(chrome, DESBORDE(w));
    const textos = await en(chrome, CHICOS);
    if (!textos.length) throw new NoSePudoMedir(`${nombre}: la página no muestra ningún texto`);
    for (const t of textos) if (t.px < 13 && !chicos.has(t.el + t.t)) chicos.set(t.el + t.t, { ...t, tamano: nombre });

    if (toca('desborde')) {
      if (desborde.sobra) rep.falla('desborde', `${nombre}: la página se desborda ${desborde.sobra} px a lo ancho por ${desborde.quien.join(', ') || 'un margen o pseudoelemento'}. Limita su ancho (max-width:100%, min-width:0, salto de línea).`, { tamano: nombre, elementos: desborde.quien });
      else rep.ok('desborde', `${nombre}: sin desborde horizontal`);
    }
    if (toca('tactil') && tam === TAMANOS.movil) {
      const t = await en(chrome, TACTIL);
      const exentos = `${t.exentos} enlace(s) dentro de un párrafo, exentos`;
      if (t.mal.length) rep.falla('tactil', `${nombre}: miden menos de 44 px de alto: ${t.mal.slice(0, 5).map((x) => `${x.el} «${x.t}» ${x.w}×${x.h}`).join(', ')}${t.mal.length > 5 ? ` y ${t.mal.length - 5} más` : ''}. Sube su min-height o el padding (${exentos}).`, { elementos: t.mal.map((x) => x.el), exentos: t.exentos });
      else if (t.revisados) rep.ok('tactil', `${nombre}: ${t.revisados} objetivos de 44 px o más (${exentos})`, { exentos: t.exentos });
      else rep.noAplica('tactil', `${nombre}: no hay objetivos táctiles que medir (${exentos})`, { exentos: t.exentos });
    }
    const propios = await chrome.evalJs(`[...window.__errores, ...performance.getEntriesByType('resource')
      .filter((r) => r.responseStatus >= 400 && new URL(r.name).origin === location.origin && !(new URL(r.name).pathname === '/favicon.ico' && !document.querySelector('link[rel~="icon"]'))).map((r) => r.responseStatus + ' en ' + r.name)]`);
    for (const e of propios) errores.add(e);
  }

  if (toca('texto-minimo')) {
    const l = [...chicos.values()];
    if (l.length) rep.falla('texto-minimo', `hay texto de menos de 13 px: ${l.slice(0, 5).map((x) => `${x.el} «${recorta(x.t, 25)}» ${+x.px.toFixed(1)} px`).join(', ')}${l.length > 5 ? ` y ${l.length - 5} más` : ''}. Súbelo a 13 px o más.`, { elementos: l.map((x) => x.el) });
    else rep.ok('texto-minimo', 'ningún texto por debajo de 13 px');
  }
  if (toca('errores')) {
    if (errores.size) rep.falla('errores', `errores de consola o recursos que no cargan: ${[...errores].slice(0, 5).join(' | ')}. Corrige el script o la ruta.`, { elementos: [...errores] });
    else rep.ok('errores', 'sin errores de consola ni recursos propios rotos');
  }

  if (toca('sin-js')) {
    const { fijos: antes, vivos } = estables([...conJs.bloques.values()]);
    if (vivos.length) rep.noAplica('indicador-vivo', `${vivos.map((x) => x.el).join(', ')} cambia(n) de texto con el scroll; sin JavaScript no se compara(n)`);
    await navegar(chrome, opts.url, TAMANOS.escritorio, { sinJs: true });
    let sin = '';
    await recorrer(chrome, { paso: 0.5, ms: 150, cada: async () => { sin += '\n' + (await en(chrome, '__m.visible(false)')).todo; } });
    await chrome.cmd('Emulation.setScriptExecutionDisabled', { value: false });
    if (!antes.length) throw new NoSePudoMedir('0 textos visibles con JavaScript');
    const faltan = faltantes(antes, sin);
    const largo = (l) => l.reduce((s, b) => s + b.t.length, 0);
    const pct = Math.round((100 * largo(faltan)) / largo(antes));
    if (pct > 10) rep.falla('sin-js', `sin JavaScript falta el ${pct} % del texto: ${faltan.slice(0, 4).map((x) => `${x.el} «${recorta(x.vista.trim(), 30)}»`).join(', ')}. Ponlo en el HTML y oculta solo bajo una clase que pone el script.`, { porcentaje: pct, elementos: faltan.map((x) => x.el) });
    else rep.ok('sin-js', `sin JavaScript se lee el texto (falta el ${pct} %)`, { porcentaje: pct });
  }

  if (toca('teclado')) await teclado(chrome, rep, opts.url);

  if (toca('estructura') || toca('compartir')) {
    await navegar(chrome, opts.url, TAMANOS.escritorio);
    const d = await en(chrome, `(async () => {
      const meta = (s) => document.querySelector(s)?.getAttribute('content')?.trim() || '';
      const icono = document.querySelector('link[rel~="icon"]')?.getAttribute('href')?.trim() || '';
      const img = meta('meta[property="og:image"]');
      const carga = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(true); i.onerror = () => ok(false); i.src = src; setTimeout(() => ok(false), 5000); });
      const propio = (s) => { if (!s) return false; if (s.startsWith('data:')) return true; try { const u = new URL(s, document.baseURI); return u.protocol === location.protocol && u.host === location.host; } catch { return false; } };
      return { h1: document.querySelectorAll('h1').length, title: document.title.trim(), desc: meta('meta[name="description"]'), lang: document.documentElement.lang.trim(),
        icono, ogt: meta('meta[property="og:title"]'), ogd: meta('meta[property="og:description"]'), ogi: img,
        iconoCarga: propio(icono) ? await carga(icono) : null, imgCarga: propio(img) ? await carga(img) : null };
    })()`);
    if (toca('estructura')) {
      const f = [d.h1 !== 1 && `hay ${d.h1} elementos h1 (debe haber uno)`, !d.title && 'falta <title>', !d.desc && 'falta <meta name="description">', !d.lang && 'falta lang en <html>'].filter(Boolean);
      if (f.length) rep.falla('estructura', f.join('; '), { elementos: f });
      else rep.ok('estructura', 'un h1, title, meta description y lang');
    }
    if (toca('compartir')) {
      const f = [!d.icono && 'falta <link rel="icon">', !d.ogt && 'falta og:title', !d.ogd && 'falta og:description', !d.ogi && 'falta og:image',
        d.iconoCarga === false && `el icono no carga (${recorta(d.icono)})`, d.imgCarga === false && `og:image no carga (${recorta(d.ogi)})`].filter(Boolean);
      const externa = d.ogi && d.imgCarga === null ? ' (og:image está en otro dominio: no se comprobó que exista)' : '';
      if (f.length) rep.falla('compartir', f.join('; ') + externa, { elementos: f });
      else rep.ok('compartir', 'icono, og:title, og:description y og:image' + externa);
    }
  }
});
