// Peso de la carga y señales de rendimiento de la versión construida 
// Uso: node <skill>/scripts/peso.mjs --url <dirección> [ancho alto].
// OJO: Chrome sin interfaz usa GPU por software (SwiftShader). LCP, CLS y tareas largas de aquí NO son los de un equipo real con GPU.
import { abrirChrome, direccionPedida, espera } from './cdp.mjs';
const URL_ = direccionPedida();
const [w, h] = [Number(process.argv[2] ?? 375), Number(process.argv[3] ?? 812)];
const chrome = await abrirChrome();
try {
  await chrome.cmd('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 720 });
  await chrome.cmd('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: process.env.REDUCIDO ? 'reduce' : 'no-preference' }] });
  await chrome.cmd('Network.enable'); await chrome.cmd('Page.enable');
  await chrome.cmd('Page.addScriptToEvaluateOnNewDocument', { source: `
    window.__m = { lcp: 0, cls: 0, largas: [] };
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__m.lcp = Math.round(e.startTime); }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__m.cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__m.largas.push(Math.round(e.duration)); }).observe({ type: 'longtask', buffered: true });
  ` });
  await chrome.cmd('Page.navigate', { url: URL_ });
  await espera(6500);
  const r = JSON.parse(await chrome.evalJs(`JSON.stringify({
    recursos: performance.getEntriesByType('resource').map((e) => ({ url: e.name.replace(location.origin, ''), tipo: e.initiatorType, bytes: e.encodedBodySize })),
    nav: (() => { const n = performance.getEntriesByType('navigation')[0]; return { dcl: Math.round(n.domContentLoadedEventEnd), carga: Math.round(n.loadEventEnd), html: n.encodedBodySize }; })(),
    m: window.__m, canvas: document.querySelectorAll('canvas').length, nodos: document.querySelectorAll('*').length,
  })`));
  console.log(`Viewport ${w}×${h}${process.env.REDUCIDO ? ' · movimiento reducido (sin apertura)' : ' · con apertura'}`);
  console.table(r.recursos);
  const gz = (b, url) => (/\.(js|css)$/.test(url) ? Math.round(b * 0.31) : b);   // estimación: JS/CSS comprimen a ~31 %; woff2 ya viene comprimido
  const total = r.recursos.reduce((s, x) => s + gz(x.bytes, x.url), Math.round(r.nav.html * 0.3));
  console.log(`Recursos pedidos: ${r.recursos.length + 1} (HTML incluido) · ${r.recursos.filter((x) => x.url.endsWith('.woff2')).length} fuentes woff2`);
  console.log(`Peso de la carga ≈ ${(total / 1024).toFixed(1)} KiB con compresión estimada de texto (vite preview no comprime; sin comprimir: ${((r.recursos.reduce((s, x) => s + x.bytes, 0) + r.nav.html) / 1024).toFixed(1)} KiB)`);
  console.log(`DOMContentLoaded ${r.nav.dcl} ms · load ${r.nav.carga} ms · LCP ${r.m.lcp} ms · CLS ${r.m.cls.toFixed(4)} · tareas largas (>50 ms): ${r.m.largas.length ? r.m.largas.join(', ') + ' ms' : 'ninguna'}`);
  console.log(`<canvas>: ${r.canvas} · nodos DOM: ${r.nodos}`);
} finally { await chrome.cerrar(); }
