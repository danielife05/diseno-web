// Muestra visual para el briefing: los colores con nombre y uso, y el MISMO titular en cada letra candidata.
// Existe porque un usuario no puede elegir una letra por su nombre ni un color por su código.
// Uso: node <skill>/scripts/muestra-identidad.mjs <muestra.json> <salida.png>     (formato: plantillas/muestra-identidad.json)
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { abrirChrome } from './cdp.mjs';

const [entrada, salida] = process.argv.slice(2);
if (!entrada || !salida) { console.error('Uso: node <skill>/scripts/muestra-identidad.mjs <muestra.json> <salida.png>'); process.exit(1); }
const m = JSON.parse(readFileSync(entrada, 'utf8'));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Lo del JSON va dentro de estilos: colores, letras y pesos se aceptan solo si son eso. Así un texto raro no puede pedir nada a internet.
const revisar = (o, clave = '') => { for (const [k, v] of Object.entries(o ?? {})) {
  if (v && typeof v === 'object') revisar(v, Array.isArray(o) ? clave : k);
  else if ((k === 'color' || clave === 'muestra') && !/^(#[\da-f]{3,8}|[a-z]+|(rgb|hsl|oklch)a?\([\d.,%\s/deg-]+\))$/i.test(v)) throw `«${v}» no es un color`;
  else if (k === 'familia' && !/^[\p{L}\d .-]+$/u.test(v)) throw `«${v}» no es el nombre de una letra`;
  else if (k === 'peso' && !/^\d{3,4}$/.test(v)) throw `«${v}» no es un peso de letra`;
  else if (k === 'id' && !/^[\w-]+$/.test(v)) throw `«${v}» no es un identificador de Fontshare`;
} };
try { revisar(m); } catch (e) { console.error(`${entrada}: ${e}.`); process.exit(1); }
const pesos = (l, sep) => [...new Set([400, l.peso])].join(sep); // «400;400» lo rechaza Google Fonts
const css = (l) => l.origen === 'fontshare'
  ? `https://api.fontshare.com/v2/css?f[]=${l.id}@${pesos(l, ',')}&display=block`
  : `https://fonts.googleapis.com/css2?family=${encodeURIComponent(l.familia).replace(/%20/g, '+')}:wght@${pesos(l, ';')}&display=block`;
// Cada letra puede traer sus propios colores (`muestra` y `colores`), cuando cada alternativa del briefing tiene los suyos.
const estilo = (l) => { const c = { ...m.muestra, ...l.muestra }; return `font-family:'${l.familia}';--fondo:${c.fondo};--texto:${c.texto};--apoyo:${c.apoyo};--boton:${c.boton};--tb:${c.textoBoton};--lectura:'${(l.lectura ?? l).familia}';--pl:${(l.lectura ?? l).peso}`; };
const chips = (cs) => cs.map((c) => `<div><div class="chip" style="background:${c.color}"></div><b>${esc(c.nombre)}</b>${esc(c.uso)}</div>`).join('');

// `lectura`: la letra de los párrafos y el botón cuando la del titular es solo para títulos.
for (const l of m.letras) { l.peso ??= 400; if (l.lectura) l.lectura.peso ??= 400; }
const todas = m.letras.flatMap((l) => (l.lectura ? [l, l.lectura] : [l]));

const html = `<!doctype html><html lang="es"><meta charset="utf-8">
${todas.map((l) => `<link rel="stylesheet" href="${esc(css(l))}">`).join('\n')}
<style>
*{box-sizing:border-box;margin:0} body{width:1200px;background:#fff;color:#1b1c1e;font:17px/1.45 "Open Sans","Noto Sans",sans-serif;padding:44px}
h1{font-size:30px;line-height:1.2} h2{font-size:21px;margin:36px 0 14px}
.colores{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.chip{height:96px;border-radius:12px;border:1px solid #d5d5d2;margin-bottom:10px} .chip+b{display:block}
.letra{display:grid;grid-template-columns:1fr 330px;gap:44px;align-items:center;background:var(--fondo);color:var(--texto);border-radius:12px;padding:38px 42px;margin-bottom:8px}
.titular{font-size:66px;line-height:1.02;letter-spacing:-.02em;text-wrap:balance}
.cuerpo,.boton{font-family:var(--lectura)} .cuerpo{color:var(--apoyo);margin-bottom:20px} .boton{display:inline-block;background:var(--boton);color:var(--tb);border-radius:99px;padding:13px 24px}
.pie{margin:0 0 26px;padding-left:2px} .letra+.pie:has(+.colores){margin-bottom:12px} .colores+.letra{margin-top:40px} .pie+.colores .chip{height:44px}
</style><body><h1>${esc(m.titulo)}</h1>
${m.colores?.length ? `<h2>Colores</h2><div class="colores">${chips(m.colores)}</div>` : ''}
<h2>Letras: el mismo texto en cada una</h2>
${m.letras.map((l, i) => `<div class="letra" style="${estilo(l)}"><div class="titular" style="font-weight:${l.peso}${l.mayusculas ? ';text-transform:uppercase' : ''}">${esc(m.titular)}</div>
<div><p class="cuerpo">${esc(m.cuerpo)}</p><span class="boton" style="font-weight:var(--pl)">${esc(m.boton)}</span></div></div>
<p class="pie"><b>${i + 1}. ${esc(l.nombre ?? l.familia)}.</b> ${esc(l.sensacion)}</p>${l.colores ? `<div class="colores">${chips(l.colores)}</div>` : ''}`).join('')}
</body></html>`;

const servidores = [...new Set(todas.map((l) => (l.origen === 'fontshare' ? 'fontshare.com' : 'fonts.googleapis.com')))];
console.error(`Aviso: para mostrar las letras me conecto a ${servidores.join(' y ')}. Solo se piden los nombres de las letras; los textos no salen de este equipo.`);
const chrome = await abrirChrome(); // antes de crear la carpeta temporal: sin navegador, termina aquí y no deja nada
const dir = mkdtempSync(join(tmpdir(), 'muestra-'));
const archivo = join(dir, 'muestra.html');
writeFileSync(archivo, html);
try {
  await chrome.cmd('Emulation.setDeviceMetricsOverride', { width: 1200, height: 900, deviceScaleFactor: 1.5, mobile: false });
  await chrome.cmd('Page.navigate', { url: pathToFileURL(archivo).href });
  let faltan = todas.map((l) => l.familia);
  for (let i = 0; i < 40 && faltan.length; i++) {
    await new Promise((r) => setTimeout(r, 250));
    // fonts.load devuelve [] si la hoja de la fuente no llegó: así no se enseña una letra de reemplazo como si fuera la buena.
    faltan = await chrome.evalJs(`(async () => { const f = []; for (const [n, p] of ${JSON.stringify(todas.map((l) => [l.familia, l.peso]))}) {
      const ok = (await document.fonts.load(p + ' 40px "' + n + '"', 'Pañón áé').catch(() => [])).length; if (!ok) f.push(n); } return f; })()`) ?? faltan;
  }
  if (faltan.length) { process.exitCode = 1; console.error(`No cargaron estas letras: ${faltan.join(', ')}. ¿Hay internet? No se genera la muestra.`); } else {
  const height = await chrome.evalJs('Math.ceil(document.body.getBoundingClientRect().height)');
  const { data } = await chrome.cmd('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: 1200, height, scale: 1 } });
  writeFileSync(salida, Buffer.from(data, 'base64'));
  console.log(salida);
  }
} finally { await chrome.cerrar(); rmSync(dir, { recursive: true, force: true }); }
