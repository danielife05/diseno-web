// Apertura (de nada a algo): se INSPECCIONA, no se mira a ojo (skill diseno-web, animacion.md §4b).
// Uso:
//   node <skill>/scripts/apertura.mjs --url <dirección> medir  <ancho> <alto>         → tabla de animaciones, duración total y titular legible
//   node <skill>/scripts/apertura.mjs --url <dirección> saltar <ancho> <alto>         → un gesto la salta y deja la portada completa
//   node <skill>/scripts/apertura.mjs --url <dirección> tira   <ancho> <alto> <pref> [ms,ms,...]  → fotogramas congelados en cada instante
// GPU por software: los tiempos de las animaciones son de reloj (valen); la fluidez NO se mide aquí.
import { writeFileSync, mkdirSync } from 'node:fs';
import { abrirChrome, direccionPedida, espera } from './cdp.mjs';

const URL_ = direccionPedida();
const [modo = 'medir', W = '1366', H = '768', pref = 'ap', lista = '0,500,900,1300,1700,1900,2100,2400,2800,3200,3600'] = process.argv.slice(2);
const [w, h] = [Number(W), Number(H)];
if (!/^[\w.-]+$/.test(pref) || !(w > 0 && h > 0)) { console.error('El prefijo solo lleva letras, números, punto y guion; ancho y alto son números.'); process.exit(2); }
const chrome = await abrirChrome();
let salida = 0;

async function cargar({ congelarTemporizador = false } = {}) {
  await chrome.cmd('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 720 });
  if (congelarTemporizador) {
    // El respaldo de 5,2 s añadiría «listo» en mitad de la tira; se aleja para poder fotografiar con calma.
    await chrome.cmd('Page.addScriptToEvaluateOnNewDocument', { source: 'const _st = window.setTimeout; window.setTimeout = (f, d, ...a) => _st(f, d === 5200 ? 6e5 : d, ...a);' });
  }
  await chrome.cmd('Page.navigate', { url: URL_ });
  const t = await chrome.evalJs(`new Promise((ok) => { const fin = performance.now() + 10000; const f = () => document.documentElement.classList.contains('intro') && window.__LISTO__ ? ok(window.__LISTO__.t0) : performance.now() > fin ? ok(null) : setTimeout(f, 8); f(); })`);
  if (typeof t !== 'number') throw new Error('La página no encendió su apertura en 10 s. Si tiene una, falta la señal: clase «intro» en <html> y window.__LISTO__ = { t0 } (scripts/README.md, «Contrato»). Si no tiene, esta prueba no aplica.');
  return t; // performance.now() en que arrancó la apertura, contado desde que empezó la navegación
}

try {
  if (modo === 'medir') {
    const t0 = await cargar();
    const filas = await chrome.evalJs(`JSON.stringify([...document.getAnimations()].map((a) => {
      const t = a.effect.getComputedTiming(); const el = a.effect.target;
      const cls = (typeof el.className === 'string' ? el.className : el.className?.baseVal) || el.tagName;
      return { que: (cls.split(' ')[0] || el.tagName) + (el.tagName === 'I' ? ':' + [...el.parentNode.children].indexOf(el) : ''), anim: a.animationName, titular: !!(el.closest('h1') || el.querySelector('h1')), ini: Math.round(t.delay), fin: Math.round(t.endTime) };
    }))`);
    const an = JSON.parse(filas).sort((a, b) => a.fin - b.fin);
    console.table(an);
    const fin = Math.max(...an.map((x) => x.fin));
    const titular = an.findLast((x) => x.titular || x.anim === 'ap-titular');
    if (!titular) throw new Error('Ninguna animación de la apertura toca el <h1>: no se puede saber cuándo se lee el titular.');
    const botones = an.filter((x) => x.anim === 'ap-entra').map((x) => x.fin); // opcional, solo informa
    // «listo» real: cuándo se agrega la clase, medido en reloj de la página
    const real = await chrome.evalJs(`new Promise((ok) => { const f = () => document.documentElement.classList.contains('listo') || performance.now() - window.__LISTO__.t0 > 12000 ? ok(performance.now() - window.__LISTO__.t0) : setTimeout(f, 20); f(); })`);
    console.log(`\nInicio de la apertura tras la navegación (carga + fuentes): ${Math.round(t0)} ms`);
    console.log(`Todas las animaciones terminan a los ${fin} ms de arrancar → ${Math.round(t0 + fin)} ms desde que se abrió la página`);
    console.log(`Titular terminado (cae y queda quieto): ${titular.fin} ms → ${Math.round(t0 + titular.fin)} ms desde la navegación`);
    if (botones.length) console.log(`Botones y navegación visibles: ${Math.max(...botones)} ms de arrancar`);
    console.log(`Clase «listo» medida en reloj real: ${Math.round(real)} ms tras arrancar`);
    const corta = process.env.REGISTRO === 'corta';
    const dentro = corta ? fin <= 2000 : fin >= 3000 && fin <= 5000;
    const legible = t0 + titular.fin < 4000;
    console.log(`\n¿Duración de la apertura ${corta ? 'menor de 2 s' : 'entre 3 y 5 s'}?  ${dentro ? 'SÍ' : 'NO'} (${fin} ms)`);
    console.log(`¿Titular completo antes de los 4 s desde que se abre la página?  ${legible ? 'SÍ' : 'NO'} (${Math.round(t0 + titular.fin)} ms)`);
    if (!dentro || !legible) salida = 1;
  } else if (modo === 'saltar') {
    await cargar();
    await espera(700);
    // Las piezas con texto que la apertura mueve: después del gesto tienen que verse enteras.
    await chrome.evalJs(`window.__piezas = [...new Set(document.getAnimations().map((a) => a.effect.target))].filter((e) => e.textContent.trim()); 1`);
    const antes = await chrome.evalJs(`document.getAnimations().filter((a) => a.playState === 'running').length`);
    await chrome.cmd('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
    await espera(250);
    const r = JSON.parse(await chrome.evalJs(`JSON.stringify({
      listo: document.documentElement.classList.contains('listo'),
      corriendo: document.getAnimations().filter((a) => a.playState === 'running').length,
      titular: (() => { const r = document.querySelector('h1').getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom) }; })(),
      ocultas: window.__piezas.filter((e) => Number(getComputedStyle(e).opacity) < 1).map((e) => e.tagName + ' «' + e.textContent.trim().slice(0, 30) + '»'),
    })`));
    console.log(`Animaciones corriendo antes del gesto (a los 700 ms): ${antes}`);
    console.log('Después de una tecla:', JSON.stringify(r));
    const ok = r.listo && r.corriendo === 0 && r.titular.top >= 0 && r.titular.bottom <= h && !r.ocultas.length;
    console.log(`¿Un gesto la salta y deja la portada completa?  ${ok ? 'SÍ' : 'NO'}`);
    if (!ok) salida = 1;
  } else if (modo === 'tira') {
    await cargar({ congelarTemporizador: true });
    await chrome.evalJs(`document.getAnimations().forEach((a) => a.pause()); 1`);
    mkdirSync('docs/capturas', { recursive: true });
    for (const ms of lista.split(',').map(Number)) {
      await chrome.evalJs(`document.getAnimations().forEach((a) => { a.pause(); a.currentTime = ${ms}; }); 1`);
      await espera(450);
      const { data } = await chrome.cmd('Page.captureScreenshot', { format: 'jpeg', quality: 72 });
      const f = `docs/capturas/${pref}-${w}-${String(ms).padStart(4, '0')}.jpg`;
      writeFileSync(f, Buffer.from(data, 'base64'));
      console.log(f);
    }
  }
} catch (e) { console.error(e.message); salida = 2; } finally { await chrome.cerrar(); }
process.exit(salida);
