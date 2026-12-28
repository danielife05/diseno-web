// Los tres guiones de medición: la página buena pasa y cada mala falla por SU motivo.
// Uso: node --test tests/medicion.test.mjs      (necesita Chrome)
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const aqui = fileURLToPath(new URL('.', import.meta.url));
const [nombre] = readdirSync(join(aqui, '..', 'skills'));
const guion = (g) => join(aqui, '..', 'skills', nombre, 'scripts', `${g}.mjs`);
const pagina = (p) => join(aqui, 'paginas', `${p}.html`);

const correr = (g, args) => new Promise((ok) => {
  execFile(process.execPath, [guion(g), ...args, '--json'], { timeout: 180000, maxBuffer: 1 << 22 }, (e, salida, err) => {
    let json;
    try { json = JSON.parse(salida); } catch { json = { resultados: [], error: salida + err }; }
    ok({ codigo: e ? e.code : 0, ...json });
  });
});

const fallos = (r) => r.resultados.filter((x) => x.estado === 'falla');
const informe = (r) => JSON.stringify({ error: r.error, fallos: fallos(r) }, null, 1);

// [página, guion, criterios que deben fallar (y ningún otro), texto que debe nombrar el fallo]
const MALAS = [
  ['mala-contraste-entre-escenas', 'contraste', ['contraste'], /p\.fijo/],
  ['mala-contraste-alfa', 'contraste', ['contraste'], /p\.alfa/],
  ['mala-revelado-salta', 'movimiento', ['revelado-salta'], /de golpe/],
  ['mala-revelado-nunca', 'movimiento', ['revelado-nunca'], /huerfano/],
  ['mala-movimiento', 'movimiento', ['reducido-movimiento'], /gira.*span\.sello|span\.sello.*infinita/],
  ['mala-reducido-oculta', 'movimiento', ['reducido-texto'], /«Este párrafo desaparece/],
  ['mala-desborde', 'verificar', ['desborde'], /div\.ancha/],
  ['mala-tactil', 'verificar', ['tactil'], /button\.boton\.chico/],
  ['mala-foco', 'verificar', ['teclado'], /sin foco visible/],
  ['mala-solo-js', 'verificar', ['sin-js'], /sin JavaScript falta/],
  ['mala-compartir', 'verificar', ['compartir'], /og:image/],
];

describe('medición', { concurrency: Number(process.env.A_LA_VEZ) || 3 }, () => {
  for (const g of ['contraste', 'movimiento', 'verificar']) {
    test(`buena pasa ${g}`, async () => {
      const r = await correr(g, [pagina('buena')]);
      assert.equal(r.codigo, 0, informe(r));
      assert.ok(r.resultados.some((x) => x.estado === 'ok'));
      if (g === 'contraste') assert.ok(r.textosMedidos > 0);
    });
  }
  for (const [p, g, criterios, texto] of MALAS) {
    test(`${p} falla en ${g}`, async () => {
      const r = await correr(g, [pagina(p)]);
      assert.equal(r.codigo, 1, informe(r));
      assert.deepEqual([...new Set(fallos(r).map((x) => x.criterio))], criterios, informe(r));
      assert.match(fallos(r).map((x) => x.frase).join('\n'), texto);
    });
  }
  test('el fallo entre escenas está a media pantalla, no en las anclas', async () => {
    const r = await correr('contraste', [pagina('mala-contraste-entre-escenas')]);
    for (const f of fallos(r)) assert.equal(f.pantallas % 1, 0.5, informe(r));
    assert.ok(fallos(r).length > 0);
  });
  test('un texto que no se puede medir no queda como «pasa» sin aviso', async () => {
    const r = await correr('contraste', [pagina('dudosa-degradado'), '--solo', 'movil']);
    assert.equal(r.sinMedir, 1, informe(r));
    assert.ok(r.resultados.every((x) => !x.frase.startsWith('1366')));
  });
  test('--saltar omite el criterio', async () => {
    const r = await correr('verificar', [pagina('mala-compartir'), '--saltar', 'compartir,teclado']);
    assert.equal(r.codigo, 0, informe(r));
  });
  test('sin página o sin texto es 2, nunca «pasa»', async () => {
    for (const g of ['contraste', 'movimiento', 'verificar']) {
      assert.equal((await correr(g, ['/no/existe.html'])).codigo, 2);
    }
    assert.equal((await correr('contraste', ['data:text/html,<html><body></body></html>'])).codigo, 2);
  });
});
