// Escala de tamaños (skill diseno-web, references/tipografia.md): «lo gigante es raro».
// Lista el font-size calculado de cada h1, h2 y h3 a 1366 y 375 px y falla si algo pasa del tope
// sin estar en la lista de excepciones (portada, momento cumbre y cierre).
// Uso:
//   node <skill>/scripts/escala.mjs --url <dirección>
//   EXCEPCIONES=".portada h1,.cumbre h2,.cierre h2" TOPE=56 node <skill>/scripts/escala.mjs --url <dirección>
// Sale con 1 si algún título no exceptuado pasa del TOPE (56 px por defecto).
import { abrirChrome, direccionPedida } from './cdp.mjs';

const url = direccionPedida();
const tope = Number(process.env.TOPE ?? 56);
const excepciones = (process.env.EXCEPCIONES ?? '').split(',').map((s) => s.trim()).filter(Boolean);

const MEDIR = `((exc) => {
  const px = (el) => Math.round(parseFloat(getComputedStyle(el).fontSize) * 10) / 10;
  const eso = (el) => exc.some((s) => { try { return el.matches(s); } catch { return false; } });
  return [...document.querySelectorAll('h1,h2,h3')].map((el) => ({
    tag: el.tagName.toLowerCase(),
    texto: el.textContent.trim().replace(/\\s+/g, ' ').slice(0, 40),
    px: px(el),
    exceptuado: eso(el),
  }));
})(${JSON.stringify(excepciones)})`;

const chrome = await abrirChrome();
const fallos = [];
try {
  for (const [w, h] of [[1366, 768], [375, 812]]) {
    await chrome.abrir(url, w, h);
    const filas = await chrome.evalJs(MEDIR);
    console.log(`\n— ${w}×${h}`);
    for (const f of filas) {
      const mal = f.px > tope && !f.exceptuado;
      console.log(`${mal ? 'FALLA  ' : 'ok     '} ${f.tag} ${String(f.px).padStart(6)} px  ${f.exceptuado ? '(excepción) ' : ''}«${f.texto}»`);
      if (mal) fallos.push(`${w}px · ${f.tag} «${f.texto}» ${f.px} px`);
    }
  }
} finally {
  await chrome.cerrar();
}
if (fallos.length) { console.error(`\n${fallos.length} título(s) pasan de ${tope} px sin ser excepción`); process.exit(1); }
console.log(`\nLa escala cumple (tope ${tope} px).`);
