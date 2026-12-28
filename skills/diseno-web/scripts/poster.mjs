// Saca el póster (la imagen fija del objeto 3D) de la misma escena, en WebP y con fondo transparente. No hace falta Blender.
// Uso: node <skill>/scripts/poster.mjs <url> <salida.webp> [ancho alto]
// La página, abierta con «?poster», enciende el 3D aunque la GPU sea por software y define:
//   window.__POSTER__ = () => { renderer.render(escena, camara); return renderer.domElement.toDataURL('image/webp', 0.9); };
// (dibujar y leer en la misma función: si no, el lienzo sale vacío). El renderizador se crea con { alpha: true }.
import { writeFileSync } from 'node:fs';
import { abrirChrome, espera } from './cdp.mjs';

const [url, salida, w = '1024', h = '1024'] = process.argv.slice(2);
if (!url || !salida) { console.error('Uso: node poster.mjs <url> <salida.webp> [ancho alto]'); process.exit(1); }
const destino = new URL(url); destino.searchParams.set('poster', '');
const chrome = await abrirChrome();
let error;
try {
  await chrome.cmd('Emulation.setDeviceMetricsOverride', { width: Number(w), height: Number(h), deviceScaleFactor: 1, mobile: false });
  await chrome.cmd('Page.navigate', { url: destino.href });
  let hay = false;
  for (let i = 0; i < 80 && !hay; i++) { await espera(250); hay = await chrome.evalJs("typeof window.__POSTER__ === 'function'"); }
  const datos = hay ? await chrome.evalJs('window.__POSTER__()') : null;
  if (!hay) error = 'La página no definió window.__POSTER__ en 20 s (mira el comienzo de este guion).';
  else if (!String(datos).startsWith('data:image/webp;base64,')) error = 'window.__POSTER__ no devolvió una imagen WebP.';
  else {
    const vacio = await chrome.evalJs(`new Promise((ok) => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); x.drawImage(i, 0, 0, 32, 32); ok(!x.getImageData(0, 0, 32, 32).data.some((v) => v > 8)); }; i.src = ${JSON.stringify(datos)}; })`);
    if (vacio) error = 'La imagen salió vacía: hay que dibujar y leer el lienzo en la misma función.';
    else { const b = Buffer.from(datos.split(',')[1], 'base64'); writeFileSync(salida, b); console.log(`${salida} · ${Math.round(b.length / 1024)} KB`); }
  }
} finally { await chrome.cerrar(); }
if (error) { console.error(error); process.exit(1); }
