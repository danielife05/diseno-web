// (a) Revelado al bajar: lo que empieza transparente más abajo termina visible y entra poco a poco.
// (b) prefers-reduced-motion: reduce: sin movimiento de más de 200 ms ni infinito, y sin perder texto.
// Uso: node movimiento.mjs <url|archivo.html> [--json]
import { ejecutar, navegar, en, recorrer, arriba, espera, faltantes, estables, recorta, TAMANOS, NoSePudoMedir } from './comun.mjs';

const OCULTOS = `(() => {
  const vistos = new Set(), lista = [];
  for (const { el, n, rects } of __m.textos()) {
    if (vistos.has(el) || rects[0].top + scrollY < innerHeight || __m.op(el) >= 0.05) continue;
    vistos.add(el);
    lista.push({ el, desc: __m.desc(el), t: n.textContent.trim().slice(0, 50), max: 0, medios: new Set(), animado: false });
  }
  window.__rev = lista;
  const mirar = () => {
    const anims = document.getAnimations().filter((a) => a.effect?.getKeyframes().some((k) => 'opacity' in k)
      && (a.timeline !== document.timeline || a.effect.getComputedTiming().activeDuration >= 120));
    for (const x of lista) {
      const o = __m.op(x.el);
      if (__m.pintado(x.el)) x.max = Math.max(x.max, o);
      if (o > 0.05 && o < 0.95) x.medios.add(o.toFixed(2));
      if (o < 0.95 && anims.some((a) => a.effect.target?.contains(x.el))) x.animado = true;
    }
  };
  clearInterval(window.__revT); window.__revT = setInterval(mirar, 25);
  return lista.length;
})()`;

// Se instala antes de la página con movimiento reducido: apunta toda animación que aparezca.
const ESPIA = `
  window.__mov = new Map();
  const PROPS = ['transform', 'translate', 'scale', 'rotate'];
  const mirar = () => {
    for (const a of document.getAnimations()) {
      const ef = a.effect; if (!ef || a.playState === 'idle') continue;
      const t = ef.getComputedTiming(), cuadros = ef.getKeyframes();
      const mueve = PROPS.filter((p) => { const v = cuadros.filter((k) => p in k).map((k) => k[p]); return v.length && (new Set(v).size > 1 || v.length < cuadros.length); });
      const infinita = t.iterations === Infinity;
      const scroll = a.timeline !== document.timeline;
      const ms = scroll ? null : Number(t.activeDuration);
      if (!infinita && !(mueve.length && (scroll || ms > 200))) continue;
      const el = ef.target; if (!el) continue;
      const cls = el.id ? '#' + el.id : [...el.classList].slice(0, 2).map((c) => '.' + c).join('');
      const elemento = el.tagName.toLowerCase() + cls + (ef.pseudoElement || '');
      const nombre = a.animationName || a.transitionProperty || 'animación por script';
      window.__mov.set(elemento + nombre, { elemento, nombre, mueve, infinita, scroll, ms: infinita || scroll ? null : Math.round(ms) });
    }
  };
  setInterval(mirar, 30);
`;

async function ver(chrome, enPantalla, acumulado) {
  const v = await en(chrome, `__m.visible(${enPantalla})`);
  for (const b of v.bloques) acumulado.bloques.set(b.id + '|' + b.t, b);
  acumulado.todo += '\n' + v.todo;
}

await ejecutar('movimiento', [], async (chrome, rep, opts) => {
  const normales = new Map();

  for (const tam of [TAMANOS.escritorio, TAMANOS.movil]) {
    const nombre = tam.join('×');
    await navegar(chrome, opts.url, tam);
    const visto = { bloques: new Map(), todo: '' };
    const n = await en(chrome, OCULTOS);
    await ver(chrome, true, visto);
    if (!visto.bloques.size && !n) throw new NoSePudoMedir(`${nombre}: la página no muestra ningún texto`);
    await recorrer(chrome, { paso: 0.2, ms: 160, cada: () => ver(chrome, true, visto) });
    await espera(1500);
    await ver(chrome, true, visto);
    if (n) { // lo que no llegó a verse: segunda pasada, deteniéndose como quien lee (las escenas suavizadas van con retraso)
      const pendientes = () => chrome.evalJs(`window.__rev.filter((x) => x.max < 0.9).length`);
      if (await pendientes()) {
        await arriba(chrome);
        await recorrer(chrome, { paso: 0.25, ms: 900, cada: () => ver(chrome, true, visto) });
        await espera(1500);
      }
    }
    normales.set(nombre, [...visto.bloques.values()]);
    if (!n) { rep.noAplica('revelado', `${nombre}: nada empieza transparente debajo de la primera pantalla`); continue; }
    const res = await en(chrome, `(() => { clearInterval(window.__revT); return window.__rev.map((x) => ({ desc: x.desc, t: x.t, max: x.max, final: __m.op(x.el), gradual: x.medios.size >= 2 || x.animado })); })()`);
    const nunca = res.filter((x) => x.max < 0.9);
    const salta = res.filter((x) => x.max >= 0.9 && !x.gradual);
    const lista = (l) => l.slice(0, 4).map((x) => `${x.desc} «${recorta(x.t, 30)}»`).join(', ') + (l.length > 4 ? ` y ${l.length - 4} más` : '');
    if (nunca.length) rep.falla('revelado-nunca', `${nombre}: ${nunca.length} elemento(s) nunca aparecen al bajar: ${lista(nunca)}. Revisa que el observador los alcance.`, { tamano: nombre, elementos: nunca.map((x) => x.desc) });
    if (salta.length) rep.falla('revelado-salta', `${nombre}: ${salta.length} elemento(s) aparecen de golpe: ${lista(salta)}. Pon una transición de opacidad.`, { tamano: nombre, elementos: salta.map((x) => x.desc) });
    if (!nunca.length && !salta.length) rep.ok('revelado', `${nombre}: ${n} elemento(s) empiezan ocultos, todos aparecen y entran gradualmente`);
  }

  await chrome.cmd('Page.addScriptToEvaluateOnNewDocument', { source: ESPIA });
  for (const tam of [TAMANOS.escritorio, TAMANOS.movil]) {
    const nombre = tam.join('×');
    await navegar(chrome, opts.url, tam, { reducido: true });
    const visto = { bloques: new Map(), todo: '' };
    await ver(chrome, false, visto);
    await recorrer(chrome, { paso: 0.2, ms: 160, cada: () => ver(chrome, false, visto) });
    await espera(800);
    await ver(chrome, false, visto);
    const mov = await chrome.evalJs(`[...window.__mov.values()]`);
    for (const a of mov.slice(0, 6)) {
      rep.falla('reducido-movimiento', `${nombre}: con movimiento reducido sigue corriendo «${a.nombre}» en ${a.elemento} (${a.infinita ? 'infinita' : a.scroll ? 'atada al scroll, mueve ' + a.mueve.join('/') : a.ms + ' ms, mueve ' + a.mueve.join('/')}). Apágala en @media (prefers-reduced-motion: reduce).`, { tamano: nombre, ...a });
    }
    if (mov.length > 6) rep.falla('reducido-movimiento', `${nombre}: otras ${mov.length - 6} animaciones siguen corriendo`);
    if (!mov.length) rep.ok('reducido-movimiento', `${nombre}: con movimiento reducido no corre ninguna animación larga de movimiento ni infinita`);
    const { fijos: antes, vivos } = estables(normales.get(nombre));
    if (vivos.length) rep.noAplica('indicador-vivo', `${nombre}: ${vivos.map((x) => x.el).join(', ')} cambia(n) de texto con el scroll; no se compara(n), míralo(s) a mano`, { tamano: nombre });
    if (!antes.length) throw new NoSePudoMedir(`${nombre}: 0 textos en modo normal`);
    const faltan = faltantes(antes, visto.todo);
    if (faltan.length) rep.falla('reducido-texto', `${nombre}: con movimiento reducido no se ve ${faltan.length} texto(s): ${faltan.slice(0, 4).map((x) => `${x.el} «${recorta(x.vista.trim(), 30)}»`).join(', ')}. Muéstralos sin depender de la animación.`, { tamano: nombre, elementos: faltan.map((x) => x.el) });
    else rep.ok('reducido-texto', `${nombre}: los ${antes.length} textos del modo normal también se ven`);
  }
});
