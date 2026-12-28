// Lámina PNG con los acabados de plantillas/materiales, para elegir mirando y para comprobar que compilan.
// Uso: node <skill>/scripts/muestrario.mjs <proyecto con three y vite> <salida.png> [acabado o acabado:#color …]     (sin nombres: todos)
// <proyecto> es cualquier carpeta que ya tenga three y vite instalados: solo se leen, no se escribe nada en ella.
import { createRequire } from 'node:module';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { abrirChrome } from './cdp.mjs';

const [proyecto, salida, ...nombres] = process.argv.slice(2);
if (!proyecto || !salida) { console.error('Uso: node <skill>/scripts/muestrario.mjs <proyecto> <salida.png> [acabado …]'); process.exit(1); }
const pide = createRequire(join(resolve(proyecto), 'package.json')), three = dirname(dirname(pide.resolve('three')));
const { build } = await import(pathToFileURL(join(resolve(proyecto), 'node_modules/vite/dist/node/index.js')).href);
const entrada = join(dirname(fileURLToPath(import.meta.url)), '../plantillas/materiales/muestrario.js');
const hecho = await build({ configFile: false, logLevel: 'error', resolve: { alias: [{ find: /^three\/addons\//, replacement: `${three}/examples/jsm/` }, { find: /^three$/, replacement: `${three}/build/three.module.js` }] },
  build: { write: false, lib: { entry: entrada, formats: ['iife'], name: 'm' } } });
const codigo = [hecho].flat()[0].output[0].code.replaceAll('</script', '<\\/script');
const chrome = await abrirChrome(); // antes de crear la carpeta temporal: sin navegador, termina aquí y no deja nada
const dir = mkdtempSync(join(tmpdir(), 'muestrario-')), html = join(dir, 'm.html');
writeFileSync(html, `<!doctype html><meta charset="utf-8"><body><script>__ACABADOS__=${JSON.stringify(nombres)};onerror=(m)=>{__LISTO__={error:String(m)}}</script><script>${codigo}</script>`);
try {
  await chrome.abrir(pathToFileURL(html).href, 1400, 1300);
  const d = await chrome.evalJs('window.__LISTO__');
  if (!d || d.error || d.errores) throw new Error(`No se pudo dibujar: ${JSON.stringify(d)}`);
  const { data } = await chrome.cmd('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: d.ancho, height: d.alto, scale: 1.4 } });
  writeFileSync(salida, Buffer.from(data, 'base64')); console.log(salida, Object.keys(d.tiempos).length, 'acabados');
} finally { await chrome.cerrar(); rmSync(dir, { recursive: true, force: true }); }
