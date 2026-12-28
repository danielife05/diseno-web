// Capturas de la página real en posiciones de scroll (Chrome sin interfaz, GPU por software: sirve para juzgar cómo SE VE, no cuán fluido va).
// Uso: node <skill>/scripts/capturas.mjs --url <dirección> <ancho> <alto> <prefijo> <pos,pos,...>
//   pos: «top», «y:1200» (px) o «#id@0.5» (fracción del recorrido del elemento, para la escena fijada)
import { writeFileSync, mkdirSync } from 'node:fs';
import { abrirChrome, direccionPedida, espera } from './cdp.mjs';
const url = direccionPedida();
const [w, h, pref, lista] = [Number(process.argv[2] ?? 1366), Number(process.argv[3] ?? 768), process.argv[4] ?? 'dev-cap', process.argv[5] ?? 'top'];
if (!/^[\w.-]+$/.test(pref) || !(w > 0 && h > 0)) { console.error('El prefijo solo lleva letras, números, punto y guion; ancho y alto son números.'); process.exit(2); }
mkdirSync('docs/capturas', { recursive: true });
const chrome = await abrirChrome();
try {
  await chrome.abrir(url, w, h);
  await chrome.evalJs(`document.documentElement.classList.add('listo'); document.getAnimations().forEach((a) => { try { a.finish(); } catch {} }); 1`);
  await espera(500);
  let n = 0;
  for (const pos of lista.split(',')) {
    await chrome.evalJs(`(() => { const p = ${JSON.stringify(pos)}; let y = 0;
      if (p.startsWith('y:')) y = Number(p.slice(2));
      else if (p.startsWith('#')) { const [id, f = '0'] = p.slice(1).split('@'); const e = document.getElementById(id); if (!parseFloat(f)) { e.scrollIntoView({ block: 'start', behavior: 'instant' }); return 1; } const r = e.getBoundingClientRect(); y = r.top + scrollY + parseFloat(f) * Math.max(0, r.height - innerHeight); }
      scrollTo({ top: y, behavior: 'instant' }); return 1; })()`);
    await chrome.evalJs('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 900))))');
    await espera(900);
    const { data } = await chrome.cmd('Page.captureScreenshot', { format: 'jpeg', quality: 80 });
    const f = `docs/capturas/${pref}-${w}-${String(++n).padStart(2, '0')}.jpg`;
    writeFileSync(f, Buffer.from(data, 'base64'));
    console.log(f, pos);
  }
} finally { await chrome.cerrar(); }
