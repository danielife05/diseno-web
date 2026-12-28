// inventario.mjs: cada aviso, y que los originales no se tocan.
// Uso: node --test tests/inventario.test.mjs      (no necesita nada más que Node)
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  appendFileSync, linkSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync,
  symlinkSync, unlinkSync, writeFileSync, } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateSync } from 'node:zlib';

const aqui = fileURLToPath(new URL('.', import.meta.url));
const [nombre] = readdirSync(join(aqui, '..', 'skills'));
const guion = join(aqui, '..', 'skills', nombre, 'scripts', 'inventario.mjs');
const { inventariar } = await import(guion);

const u16 = (n) => { const b = Buffer.alloc(2); b.writeUInt16BE(n); return b; };
const u32 = (n) => { const b = Buffer.alloc(4); b.writeUInt32BE(n >>> 0); return b; };
const l32 = (n) => { const b = Buffer.alloc(4); b.writeUInt32LE(n); return b; };
const l24 = (n) => l32(n).subarray(0, 3);
const txt = (s) => Buffer.from(s, 'latin1');
const une = (...p) => Buffer.concat(p.map((x) => (Array.isArray(x) ? Buffer.from(x) : x)));

const trozoPng = (tipo, datos) => une(u32(datos.length), txt(tipo), datos, u32(0)); // el CRC no se comprueba
const png = (w, h, color) => une(
  [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
  trozoPng('IHDR', une(u32(w), u32(h), [8, color, 0, 0, 0])),
  trozoPng('IDAT', deflateSync(Buffer.alloc(16))),
  trozoPng('IEND', Buffer.alloc(0)),
);

// EXIF big-endian: orientación 6 y un IFD de GPS con latitud inconfundible.
const LATITUD = [3141592, 6535897, 9323846];
const exif = une(
  txt('Exif\0\0'), txt('MM'), u16(42), u32(8),
  u16(2),
  u16(0x0112), u16(3), u32(1), u16(6), u16(0),
  u16(0x8825), u16(4), u32(1), u32(38),
  u32(0),
  u16(2),
  u16(1), u16(2), u32(2), txt('S\0\0\0'),
  u16(2), u16(5), u32(3), u32(68),
  u32(0),
  ...LATITUD.map((n) => une(u32(n), u32(1))),
);
const jpeg = (w, h, conExif) => une(
  [0xff, 0xd8],
  conExif ? une([0xff, 0xe1], u16(exif.length + 2), exif) : [],
  [0xff, 0xc0], u16(11), [8], u16(h), u16(w), [1, 1, 0x11, 0],
  [0xff, 0xda], u16(8), [1, 1, 0, 0, 63, 0], [0, 0xff, 0xd9],
);

const riff = (...trozos) => { const c = une(txt('WEBP'), ...trozos); return une(txt('RIFF'), l32(c.length), c); };
const trozoW = (tipo, d) => une(txt(tipo), l32(d.length), d, d.length % 2 ? [0] : []);
const webpX = riff(trozoW('VP8X', une([0x10, 0, 0, 0], l24(1999), l24(999))));
const webp8 = riff(trozoW('VP8 ', une([0, 0, 0, 0x9d, 0x01, 0x2a], [0x58, 0x02, 0x90, 0x01])));
const webpL = riff(trozoW('VP8L', une([0x2f], l32((99 | (49 << 14) | (1 << 28)) >>> 0))));
const caja = (tipo, d) => une(u32(d.length + 8), txt(tipo), d);
const heic = une(
  caja('ftyp', une(txt('heic'), u32(0), txt('mif1heic'))),
  caja('ispe', une(u32(0), u32(160), u32(120))),
  caja('ispe', une(u32(0), u32(4000), u32(3000))),
  caja('mdat', une(u32(6), exif)),
);
const gif = une(txt('GIF89a'), [0x2c, 0x01, 0xc8, 0x00, 0, 0, 0], [0x21, 0xf9, 4, 1, 0, 0, 0, 0],
  [0x2c, 0, 0, 0, 0, 1, 0, 1, 0, 0], [2, 1, 0, 0], [0x3b]);
const svg = '<?xml version="1.0"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 100" onload="x()">'
  + '<script>alert(1)</script><image href="https://ejemplo.invalid/a.png"/></svg>';
const SECRETO = 'CLAVE_SECRETA=no-debe-salir-jamas-42';

let raiz, carpeta;
const poner = (rel, datos) => writeFileSync(join(carpeta, rel), datos);
const foto = () => readdirSync(carpeta, { recursive: true }).sort().map((r) => {
  const p = join(carpeta, r), s = lstatSync(p, { bigint: true });
  return `${r} ${s.mtimeNs} ${s.size} ${s.isFile() ? createHash('sha256').update(readFileSync(p)).digest('hex') : ''}`;
});
const correr = (...args) => {
  const r = spawnSync(process.execPath, [guion, ...args], { encoding: 'utf8', timeout: 15000 });
  return { codigo: r.status, salida: r.stdout, error: r.stderr, todo: r.stdout + r.stderr };
};

before(() => {
  raiz = mkdtempSync(join(tmpdir(), 'inventario-'));
  carpeta = join(raiz, 'entrega de Ana');
  mkdirSync(join(carpeta, 'sub'), { recursive: true });
  mkdirSync(join(carpeta, 'node_modules'));
  poner('node_modules/x.png', png(1, 1, 2));
  poner('.DS_Store', 'x');
  poner('logo con alfa.png', png(1, 1, 6));
  poner('sin-alfa.png', png(2000, 1200, 2));
  poner('media.png', png(1200, 900, 2));
  poner('girada.jpg', jpeg(2400, 1600, true));
  poner('pesada.jpg', une(jpeg(3000, 2000), Buffer.alloc(1.6 * 1024 * 1024)));
  poner('mapa.webp', webpX);
  poner('perdida.webp', webp8);
  poner('sinperdida.webp', webpL);
  poner('celular.heic', heic);
  poner('anim.gif', gif);
  poner('dibujo.svg', svg);
  poner('miente.png', jpeg(1700, 900));
  poner('vacío ñ 📷.jpg', '');
  poner('roto.png', png(10, 10, 2).subarray(0, 40));
  poner('.env', SECRETO);
  poner('mis contraseñas.txt', SECRETO);
  poner('texto.md', '# Hola\n\nSomos una panadería de barrio.\n');
  poner('sub/copia.md', '# Hola\n\nSomos una panadería de barrio.\n');
  poner('letra.woff2', une(txt('wOF2'), Buffer.alloc(40)));
  poner('diseño.psd', une(txt('8BPS'), Buffer.alloc(40)));
  poner('con\x1b[31mcontrol.txt', 'uno dos');
  writeFileSync(join(raiz, 'fuera.txt'), SECRETO);
  symlinkSync(join(raiz, 'fuera.txt'), join(carpeta, 'atajo.txt'));
});
after(() => rmSync(raiz, { recursive: true, force: true }));

describe('inventario', () => {
  const de = (inv, r) => inv.archivos.find((a) => a.ruta === r);

  test('medidas, tipos y avisos', () => {
    const inv = inventariar([carpeta]);
    const tiene = (r, patron) => assert.match((de(inv, r)?.avisos ?? inv.avisos.filter((a) => a.ruta === r).map((a) => a.aviso)).join(' | '), patron, r);
    const mide = (r, ancho, alto, transparencia) => {
      const a = de(inv, r);
      assert.deepEqual([a.ancho, a.alto, a.transparencia], [ancho, alto, transparencia], r);
    };
    mide('logo con alfa.png', 1, 1, true);
    mide('sin-alfa.png', 2000, 1200, false);
    mide('girada.jpg', 1600, 2400, false);
    mide('mapa.webp', 2000, 1000, true);
    mide('perdida.webp', 600, 400, false);
    mide('sinperdida.webp', 100, 50, true);
    mide('celular.heic', 4000, 3000, false);
    mide('anim.gif', 300, 200, true);
    mide('dibujo.svg', 300, 100, null);
    assert.deepEqual(de(inv, 'sin-alfa.png').avisos, []);
    tiene('logo con alfa.png', /solo para tamaño chico/);
    tiene('media.png', /borrosa/);
    tiene('girada.jpg', /lugar donde se tomó/);
    tiene('celular.heic', /HEIC: hay que convertirla.*lugar donde se tomó/);
    tiene('pesada.jpg', /pesa mucho/);
    tiene('dibujo.svg', /<script>.*on….*de fuera/);
    tiene('miente.png', /dice \.png pero por dentro es JPEG/);
    tiene('vacío ñ 📷.jpg', /no se pudo leer/);
    tiene('roto.png', /no se pudo leer/);
    tiene('letra.woff2', /licencia/);
    tiene('diseño.psd', /archivo de trabajo/);
    tiene('.env', /no lo abrí/);
    tiene('mis contraseñas.txt', /no lo abrí/);
    tiene('atajo.txt', /enlace simbólico/);
    assert.equal(de(inv, '.env').sha256, null);
    assert.equal(de(inv, 'atajo.txt'), undefined);
    assert.ok(!inv.archivos.some((a) => /node_modules|DS_Store/.test(a.ruta)));
    assert.equal(de(inv, 'texto.md').palabras, 6);
    assert.ok(inv.duplicados.some((g) => g.includes('texto.md') && g.includes('sub/copia.md')));
    assert.equal(de(inv, 'sin-alfa.png').sha256, createHash('sha256').update(png(2000, 1200, 2)).digest('hex'));
  });

  test('salida: sin coordenadas, sin secretos, sin caracteres de control y sin tocar los originales', () => {
    const antes = foto();
    for (const args of [[carpeta], [carpeta, '--json']]) {
      const r = correr(...args);
      assert.equal(r.codigo, 0, r.todo);
      for (const prohibido of ['no-debe-salir', ...LATITUD.map(String), '\x1b']) assert.ok(!r.todo.includes(prohibido), prohibido);
    }
    assert.match(correr(carpeta).salida, /Resumen: \d+ archivos/);
    assert.deepEqual(foto(), antes);
  });

  test('--guardar se niega dentro de la carpeta y --comparar detecta cambios', () => {
    const antes = foto();
    for (const dentro of [join(carpeta, 'huellas.json'), join(carpeta, 'sub', 'huellas.json'), join(carpeta, 'texto.md')]) {
      assert.equal(correr(carpeta, '--guardar', dentro).codigo, 2, dentro);
    }
    symlinkSync(carpeta, join(raiz, 'puente'));
    assert.equal(correr(carpeta, '--guardar', join(raiz, 'puente', 'h.json')).codigo, 2);
    assert.equal(correr(join(carpeta, 'texto.md'), '--guardar', join(carpeta, 'h.json')).codigo, 2);
    // Un destino que es otro nombre (enlace duro) de un original no lo sobrescribe.
    const gemelo = join(raiz, 'gemelo.json');
    linkSync(join(carpeta, 'media.png'), gemelo);
    assert.equal(correr(carpeta, '--guardar', gemelo).codigo, 0);
    unlinkSync(gemelo);
    assert.deepEqual(foto(), antes);

    const huellas = join(raiz, 'huellas.json');
    assert.equal(correr(carpeta, '--guardar', huellas).codigo, 0);
    assert.ok(!readFileSync(huellas, 'utf8').includes('no-debe-salir'));
    assert.equal(correr(carpeta, '--comparar', huellas).codigo, 0);
    poner('nuevo.txt', 'hola');
    const nuevo = correr(carpeta, '--comparar', huellas);
    assert.equal(nuevo.codigo, 0, nuevo.todo);
    assert.match(nuevo.salida, /es nuevo: nuevo\.txt/);
    appendFileSync(join(carpeta, 'texto.md'), 'más');
    unlinkSync(join(carpeta, 'anim.gif'));
    const cambio = correr(carpeta, '--comparar', huellas);
    assert.equal(cambio.codigo, 1, cambio.todo);
    assert.match(cambio.salida, /cambió: texto\.md/);
    assert.match(cambio.salida, /falta: anim\.gif/);
  });

  test('códigos de salida 2 y tope de 500', () => {
    assert.equal(correr(join(raiz, 'no-existe')).codigo, 2);
    const vacia = join(raiz, 'vacia');
    mkdirSync(vacia);
    assert.equal(correr(vacia).codigo, 2);
    const muchos = join(raiz, 'muchos');
    mkdirSync(muchos);
    for (let i = 0; i < 501; i++) writeFileSync(join(muchos, `${i}.txt`), String(i));
    const inv = inventariar([muchos]);
    assert.equal(inv.archivos.length, 500);
    assert.ok(inv.truncado && inv.avisos.some((a) => /más de 500/.test(a.aviso)));
  });
});
