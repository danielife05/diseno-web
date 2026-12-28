import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { abrirChrome, buscarChrome } from '../skills/diseno-web/scripts/cdp.mjs';
import { revisar, tabla } from '../skills/diseno-web/scripts/revisar-equipo.mjs';

const guion = (n) => fileURLToPath(new URL(`../skills/diseno-web/scripts/${n}`, import.meta.url));
const solo = (...rutas) => (r) => rutas.includes(r);
const WIN = {
  PROGRAMFILES: 'C:\\Program Files', 'PROGRAMFILES(X86)': 'C:\\Program Files (x86)',
  LOCALAPPDATA: 'C:\\Users\\a\\AppData\\Local', PATH: 'C:\\bin;C:\\nodejs',
};
const HAY = buscarChrome() !== null;
const sinNavegador = HAY ? false : 'no hay navegador en este equipo';

test('linux: PATH en orden y snap al final', () => {
  const env = { PATH: '/a:/b' };
  const buscar = (...r) => buscarChrome({ plataforma: 'linux', env, existe: solo(...r) });
  assert.equal(buscar('/b/chromium'), '/b/chromium');
  assert.equal(buscar('/a/brave-browser', '/b/google-chrome'), '/b/google-chrome');
  assert.equal(buscar('/b/microsoft-edge-stable'), '/b/microsoft-edge-stable');
  assert.equal(buscar('/snap/bin/chromium'), '/snap/bin/chromium');
  assert.equal(buscar(), null);
});

test('darwin: /Applications y la carpeta del usuario', () => {
  const edge = '/Users/a/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge';
  const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const env = { HOME: '/Users/a' };
  assert.equal(buscarChrome({ plataforma: 'darwin', env, existe: solo(edge) }), edge);
  assert.equal(buscarChrome({ plataforma: 'darwin', env, existe: solo(edge, chrome) }), chrome);
});

test('win32: las tres carpetas base, con rutas de Windows', () => {
  for (const ruta of [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Users\\a\\AppData\\Local\\Chromium\\Application\\chrome.exe',
  ]) assert.equal(buscarChrome({ plataforma: 'win32', env: WIN, existe: solo(ruta) }), ruta);
});

test('CHROME manda en los tres sistemas y no cae a otro', () => {
  for (const plataforma of ['linux', 'darwin', 'win32']) {
    const env = { ...WIN, HOME: '/Users/a', PATH: plataforma === 'win32' ? 'C:\\bin' : '/a', CHROME: '/no/existe' };
    assert.equal(buscarChrome({ plataforma, env, existe: (r) => r !== '/no/existe' }), null);
    assert.equal(buscarChrome({ plataforma, env: { ...env, CHROME: 'no-existe' }, existe: () => false }), null);
  }
  assert.equal(buscarChrome({ plataforma: 'linux', env: { PATH: '/a', CHROME: 'mio' }, existe: solo('/a/mio') }), '/a/mio');
  assert.equal(buscarChrome({ plataforma: 'linux', env: { CHROME: '/x/nav' }, existe: solo('/x/nav') }), '/x/nav');
});

test('sin navegador: un guion real da solo el mensaje y código 3', () => {
  const r = spawnSync(process.execPath, [guion('escala.mjs'), '--url', 'http://localhost/'], { env: { ...process.env, CHROME: '/no/existe' }, encoding: 'utf8', timeout: 30000 });
  assert.equal(r.status, 3, r.stderr);
  assert.equal(r.stdout, '');
  assert.match(r.stderr, /^Falta un navegador: Chrome, Chromium o Edge/);
  assert.match(r.stderr, /capturas ni mediciones/);
  assert.match(r.stderr, /variable CHROME/);
  assert.doesNotMatch(r.stderr, /at ChildProcess|^\s+at |node:internal/m);
});

test('lanzar: true lanza el error (sin archivo, sin permiso y que se cierra solo)', { skip: process.platform === 'win32' }, async () => {
  await assert.rejects(abrirChrome({ lanzar: true, env: { CHROME: '/no/existe' } }), /Falta un navegador/);
  const dir = mkdtempSync(join(tmpdir(), 'equipo-'));
  try {
    const falso = join(dir, 'navegador');
    writeFileSync(falso, 'no soy un programa');
    await assert.rejects(abrirChrome({ lanzar: true, env: { CHROME: falso } }), /no arrancó[\s\S]*EACCES/);
    writeFileSync(falso, '#!/bin/sh\nexit 1\n');
    chmodSync(falso, 0o755);
    await assert.rejects(abrirChrome({ lanzar: true, env: { CHROME: falso } }), /se cerró al arrancar/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('dos abrirChrome a la vez no chocan', { skip: sinNavegador, timeout: 50000 }, async () => {
  const [a, b] = await Promise.all([abrirChrome({ lanzar: true }), abrirChrome({ lanzar: true })]);
  try {
    await a.evalJs('window.marca = "a"');
    await b.evalJs('window.marca = "b"');
    assert.equal(await a.evalJs('window.marca'), 'a');
    assert.equal(await b.evalJs('window.marca'), 'b');
  } finally { await Promise.all([a.cerrar(), b.cerrar()]); }
});

const NOMBRES = ['Node', 'Navegador', 'git', 'npm', 'Blender', 'ffmpeg'];
const RUTAS = {
  linux: ['/a/node', '/a/google-chrome', '/a/git', '/a/npm', '/a/blender', '/a/ffmpeg'],
  darwin: ['/a/node', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/a/git', '/a/npm',
    '/Applications/Blender.app/Contents/MacOS/Blender', '/a/ffmpeg'],
  win32: ['C:\\nodejs\\node.exe', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\bin\\git.exe',
    'C:\\nodejs\\npm.cmd', 'C:\\Program Files\\Blender Foundation\\Blender 4.2\\blender.exe', 'C:\\bin\\ffmpeg.exe'],
};
const versionDe = () => 'programa 22.1.0\n';

for (const [plataforma, rutas] of Object.entries(RUTAS)) {
  test(`revisar ${plataforma}: con todo y sin cada herramienta`, () => {
    const env = plataforma === 'win32' ? WIN : { PATH: '/a' };
    const correr = (hay) => revisar({ plataforma, env, existe: solo(...hay), versionDe });
    const todo = correr(rutas);
    assert.deepEqual(todo.herramientas.map((h) => [h.nombre, h.estado]), NOMBRES.map((n) => [n, 'tiene']));
    assert.equal(todo.listo, true);
    NOMBRES.forEach((nombre, i) => {
      const r = correr(rutas.filter((_, j) => j !== i));
      assert.deepEqual(r.herramientas.filter((h) => h.estado === 'falta').map((h) => h.nombre), [nombre]);
      assert.equal(r.listo, nombre !== 'Node');
      assert.ok(tabla(r).includes(r.herramientas[i].sinElla));
    });
  });
}

test('revisar: Node viejo, versión ilegible, navegador en Windows y git vacío de Mac', () => {
  const linux = { plataforma: 'linux', env: { PATH: '/a' }, existe: solo('/a/node') };
  assert.equal(revisar({ ...linux, versionDe: () => 'v18.19.0' }).herramientas[0].estado, 'antigua');
  assert.equal(revisar({ ...linux, versionDe: () => null }).listo, false);
  const win = revisar({
    plataforma: 'win32', env: WIN, existe: solo(...RUTAS.win32),
    versionDe: (ruta) => { assert.doesNotMatch(ruta, /chrome\.exe$/); return '22.1.0'; },
  });
  assert.equal(win.herramientas[1].version, null);
  const mac = revisar({ plataforma: 'darwin', env: { PATH: '/usr/bin' }, existe: solo('/usr/bin/git'), versionDe });
  assert.equal(mac.herramientas[2].estado, 'falta');
});

test('revisar-equipo --json sale con 0 en este equipo', () => {
  const r = spawnSync(process.execPath, [guion('revisar-equipo.mjs'), '--json'], { encoding: 'utf8', timeout: 50000 });
  assert.equal(r.status, 0, r.stderr);
  assert.equal(JSON.parse(r.stdout).listo, true);
});

const pagina = (n) => new URL(`./paginas/${n}`, import.meta.url).href;
const correrEn = (dir, g, ...a) => spawnSync(process.execPath, [guion(g), ...a], { cwd: dir, encoding: 'utf8', timeout: 60000 });
const enCarpeta = (hacer) => { const d = mkdtempSync(join(tmpdir(), 'guiones-')); try { hacer(d); } finally { rmSync(d, { recursive: true, force: true }); } };

test('sin dirección, los medidores lo dicen y no suponen ninguna', () => enCarpeta((d) => {
  for (const g of ['escala.mjs', 'peso.mjs', 'capturas.mjs', 'apertura.mjs']) {
    const env = { ...process.env }; delete env.URL;
    const r = spawnSync(process.execPath, [guion(g)], { cwd: d, env, encoding: 'utf8' });
    assert.equal(r.status, 2, g); assert.match(r.stderr, /Falta la dirección/);
  }
}));

test('Node sin WebSocket: mensaje claro, no «el navegador no arrancó»', { skip: sinNavegador }, () => enCarpeta((d) => {
  const r = spawnSync(process.execPath, ['--no-experimental-websocket', guion('escala.mjs'), '--url', pagina('buena.html')], { cwd: d, encoding: 'utf8' });
  assert.equal(r.status, 3); assert.match(r.stderr, /Node 22 o más/);
}));

test('un prefijo con ruta no escribe fuera de docs/capturas', () => enCarpeta((d) => {
  for (const [g, ...a] of [['capturas.mjs', '375', '812', '../../fuera', 'top'], ['apertura.mjs', 'tira', '375', '812', '../../fuera', '0']]) {
    assert.equal(correrEn(d, g, '--url', pagina('buena.html'), ...a).status, 2, g);
  }
}));

test('muestra-identidad rechaza estilos escondidos en el JSON', () => enCarpeta((d) => {
  const base = { titulo: 't', titular: 't', cuerpo: 'c', boton: 'b', muestra: { fondo: '#fff', texto: '#000', apoyo: '#333', boton: '#000', textoBoton: '#fff' }, colores: [], letras: [{ familia: 'Lora', peso: 400, sensacion: 's' }] };
  const malos = [{ ...base, muestra: { ...base.muestra, fondo: 'url(http://malo.test/x)' } }, { ...base, letras: [{ familia: "x';background:url(//malo.test)", sensacion: 's' }] },
    { ...base, letras: [{ familia: 'Lora', peso: '400;x', sensacion: 's' }] }, { ...base, colores: [{ color: 'red;background:url(//malo.test)', nombre: 'n', uso: 'u' }] }];
  malos.forEach((m, i) => { writeFileSync(join(d, 'm.json'), JSON.stringify(m)); const r = correrEn(d, 'muestra-identidad.mjs', 'm.json', 's.png'); assert.equal(r.status, 1, `caso ${i}`); assert.match(r.stderr, / no es (un|el) /); });
}));

test('poster: saca la imagen, y una vacía es un fallo', { skip: sinNavegador }, () => enCarpeta((d) => {
  assert.equal(correrEn(d, 'poster.mjs', pagina('poster.html'), 'p.webp').status, 0);
  const r = correrEn(d, 'poster.mjs', `${pagina('poster.html')}#vacio`, 'v.webp');
  assert.equal(r.status, 1); assert.match(r.stderr, /vacía/);
}));
