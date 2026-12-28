#!/usr/bin/env node
// Mira los archivos que entrega una persona (logo, fotos, textos, tipografías) y dice qué hay.
// SOLO LECTURA: no modifica, mueve, renombra ni crea nada en su carpeta.
// Uso: node <skill>/scripts/inventario.mjs <carpeta o archivos…> [--json] [--guardar huellas.json] [--comparar huellas.json]
// Sale con 0 si pudo leer, 1 si --comparar ve un original cambiado o que falta, 2 si no se pudo hacer.
import {
  closeSync, constants, fstatSync, lstatSync, openSync, readdirSync, readFileSync, readSync,
  realpathSync, renameSync, statSync, unlinkSync, writeFileSync,
} from 'node:fs';
import { createHash } from 'node:crypto';
import { basename, dirname, extname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const TOPE = 500;
const MB = 1024 * 1024;
const TROZO = 64 * 1024;
const IGNORAR = new Set(['.ds_store', 'thumbs.db', 'desktop.ini', 'node_modules', '.git']);
const SECRETOS = [/^\.env/, /\.(pem|key|kdbx)$/, /^id_rsa/, /^credentials.*\.json$/, /contraseña|password|clave/];

const AVISO = {
  secreto: 'parece tener claves: no lo abrí; sácalo de la carpeta',
  ilegible: 'no se pudo leer',
  heic: 'HEIC: hay que convertirla para la web',
  borrosa: 'pequeña: se verá borrosa a pantalla completa',
  chica: 'solo para tamaño chico',
  pesada: 'pesa mucho: se optimiza una copia',
  gps: 'guarda el lugar donde se tomó: la copia para la web irá sin ese dato',
  script: 'el SVG trae código (<script>): no se usa tal cual',
  eventos: 'el SVG trae atributos que ejecutan código (on…): no se usa tal cual',
  externo: 'el SVG enlaza a archivos de fuera: puede verse incompleto',
  licencia: 'hay que confirmar la licencia',
  trabajo: 'archivo de trabajo: pide una exportación en SVG o PNG',
  enlace: 'es un enlace simbólico: no lo seguí',
  especial: 'no es un archivo normal: no lo abrí',
};

const ORDEN = ['logo/imagen', 'foto', 'texto', 'tipografía', 'vídeo', 'hoja de cálculo', 'comprimido', 'otro'];
const ESPERADO = {
  png: ['PNG'], jpg: ['JPEG'], jpeg: ['JPEG'], webp: ['WebP'], gif: ['GIF'], avif: ['AVIF'], heic: ['HEIC'], heif: ['HEIC'],
  svg: ['SVG'], pdf: ['PDF'], docx: ['ZIP'], xlsx: ['ZIP'], odt: ['ZIP'], ods: ['ZIP'], zip: ['ZIP'], rtf: ['RTF'],
  ttf: ['TTF', 'OTF'], otf: ['OTF', 'TTF'], woff: ['WOFF'], woff2: ['WOFF2'], psd: ['PSD'],
  mp4: ['MP4'], mov: ['MP4'], m4v: ['MP4'], webm: ['WebM'], gz: ['GZIP'], '7z': ['7Z'], rar: ['RAR'],
  txt: ['texto'], md: ['texto'], csv: ['texto'],
};

const limpiar = (s) => String(s).replace(/[\u0000-\u001f\u007f-\u009f\u200e\u200f\u2028\u2029\u202a-\u202e\u2066-\u2069]/g, '');
const peso = (b) => (b >= MB ? `${(b / MB).toFixed(1).replace('.', ',')} MB` : `${b && Math.max(1, Math.round(b / 1024))} KB`);
export const esSecreto = (nombre) => SECRETOS.some((r) => r.test(nombre.normalize('NFC').toLowerCase()));

// ---------- Lectura ----------

function leer(fd, pos, n) {
  const b = Buffer.alloc(Math.max(0, n));
  let hecho = 0;
  while (hecho < b.length) {
    const r = readSync(fd, b, hecho, b.length - hecho, pos + hecho);
    if (!r) break;
    hecho += r;
  }
  return b.subarray(0, hecho);
}

function porPartes(fd, hacer) {
  const b = Buffer.alloc(TROZO);
  for (let pos = 0, n; (n = readSync(fd, b, 0, TROZO, pos)) > 0; pos += n) hacer(b.subarray(0, n), pos);
}

function huella(fd) {
  const h = createHash('sha256');
  porPartes(fd, (t) => h.update(t));
  return h.digest('hex');
}

function contarPalabras(fd) {
  const bom = leer(fd, 0, 2);
  const dec = new TextDecoder(bom[0] === 0xff && bom[1] === 0xfe ? 'utf-16le' : 'utf-8');
  let n = 0, resto = '';
  const contar = (t) => { for (const p of t.split(/\s+/)) if (/[\p{L}\p{N}]/u.test(p)) n++; };
  porPartes(fd, (t) => {
    const s = resto + dec.decode(t, { stream: true });
    const corte = s.search(/\S*$/);
    contar(s.slice(0, corte));
    resto = s.slice(corte);
  });
  contar(resto + dec.decode());
  return n;
}

// ---------- Formato real ----------

function formatoReal(c) {
  const t = (i, n) => c.toString('latin1', i, i + n);
  const h = (n) => c.toString('hex', 0, n);
  if (h(8) === '89504e470d0a1a0a') return 'PNG';
  if (h(3) === 'ffd8ff') return 'JPEG';
  if (t(0, 6) === 'GIF87a' || t(0, 6) === 'GIF89a') return 'GIF';
  if (t(0, 4) === 'RIFF') return { WEBP: 'WebP', 'AVI ': 'AVI' }[t(8, 4)] ?? (t(8, 3) === 'CDR' ? 'CDR' : null);
  if (t(4, 4) === 'ftyp') {
    const marcas = t(8, Math.max(0, Math.min(c.readUInt32BE(0), c.length) - 8));
    if (/avif|avis/.test(marcas)) return 'AVIF';
    if (/^(heic|heix|hevc|hevx|heim|heis|mif1|msf1)/.test(marcas)) return 'HEIC';
    return 'MP4';
  }
  if (t(0, 4) === '%PDF') return 'PDF';
  if (h(4) === '504b0304' || h(4) === '504b0506') return 'ZIP';
  if (t(0, 5) === '{\\rtf') return 'RTF';
  if (t(0, 4) === '8BPS') return 'PSD';
  if (h(8) === '0606edf5d81d46e5') return 'INDD';
  if (h(4) === '00010000' || t(0, 4) === 'true' || t(0, 4) === 'ttcf') return 'TTF';
  if (t(0, 4) === 'OTTO') return 'OTF';
  if (t(0, 4) === 'wOFF') return 'WOFF';
  if (t(0, 4) === 'wOF2') return 'WOFF2';
  if (h(4) === '1a45dfa3') return 'WebM';
  if (h(2) === '1f8b') return 'GZIP';
  if (h(6) === '377abcaf271c') return '7Z';
  if (t(0, 4) === 'Rar!') return 'RAR';
  if (t(257, 5) === 'ustar') return 'TAR';
  if (t(0, 2) === 'BM' && c.length > 26 && c.readUInt32LE(6) === 0) return 'BMP';
  if (h(4) === '49492a00' || h(4) === '4d4d002a') return 'TIFF';
  if (t(0, 4) === '%!PS') return 'PostScript';
  const utf16 = h(2) === 'fffe' || h(2) === 'feff';
  const texto = c.toString(utf16 && h(2) === 'fffe' ? 'utf16le' : 'utf8').replace(/^\uFEFF/, '').trimStart();
  if (texto.startsWith('<') && /<(\w+:)?svg[\s/>]/.test(texto) && !/^<(!doctype\s+html|html)/i.test(texto)) return 'SVG';
  return utf16 || !c.includes(0) ? 'texto' : null;
}

// ---------- EXIF: solo orientación y si hay GPS. Las coordenadas no se leen. ----------

function exif(b) {
  const res = { orientacion: 1, gps: false };
  if (b.toString('latin1', 0, 6) === 'Exif\0\0') b = b.subarray(6);
  const orden = b.toString('latin1', 0, 2);
  if (b.length < 8 || (orden !== 'II' && orden !== 'MM')) return res;
  const le = orden === 'II';
  const u16 = (i) => (le ? b.readUInt16LE(i) : b.readUInt16BE(i));
  const u32 = (i) => (le ? b.readUInt32LE(i) : b.readUInt32BE(i));
  const ifd = (pos, ver) => {
    if (pos < 8 || pos + 2 > b.length) return;
    const n = u16(pos);
    for (let i = 0, e = pos + 2; i < n && e + 12 <= b.length; i++, e += 12) ver(u16(e), e + 8);
  };
  ifd(u32(4), (etiqueta, v) => {
    if (etiqueta === 0x0112) res.orientacion = u16(v);
    if (etiqueta === 0x8825) ifd(u32(v), (t) => { if (t === 2 || t === 4) res.gps = true; });
  });
  return res;
}

// ---------- Medidas de imagen (lanzan si el archivo está roto) ----------

const exigir = (cond) => { if (!cond) throw new Error('roto'); };

function png(fd, total) {
  const c = leer(fd, 0, 33);
  exigir(c.length === 33 && c.toString('latin1', 12, 16) === 'IHDR');
  const r = { ancho: c.readUInt32BE(16), alto: c.readUInt32BE(20), transparencia: c[25] === 4 || c[25] === 6 };
  for (let pos = 8; ;) {
    const cab = leer(fd, pos, 8);
    exigir(cab.length === 8);
    const n = cab.readUInt32BE(0), tipo = cab.toString('latin1', 4, 8);
    exigir(pos + 12 + n <= total);
    if (tipo === 'IEND') return r;
    if (tipo === 'tRNS') r.transparencia = true;
    if (tipo === 'eXIf') r.gps = exif(leer(fd, pos + 8, Math.min(n, MB))).gps;
    pos += 12 + n;
  }
}

function jpeg(fd, total) {
  let medidas = null, orientacion = 1, gps = false;
  for (let pos = 2; pos + 4 <= total;) {
    const c = leer(fd, pos, 4);
    exigir(c[0] === 0xff);
    const m = c[1];
    if (m === 0xff) { pos++; continue; }
    if (m === 0x01 || (m >= 0xd0 && m <= 0xd8)) { pos += 2; continue; }
    if (m === 0xd9 || m === 0xda) break;
    const n = c.readUInt16BE(2);
    exigir(n >= 2 && pos + 2 + n <= total);
    if (m === 0xe1) {
      const d = leer(fd, pos + 4, n - 2);
      if (d.toString('latin1', 0, 6) === 'Exif\0\0') {
        const e = exif(d);
        orientacion = e.orientacion;
        gps ||= e.gps;
      }
    } else if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
      const d = leer(fd, pos + 4, 5);
      medidas = { alto: d.readUInt16BE(1), ancho: d.readUInt16BE(3) };
    }
    pos += 2 + n;
  }
  exigir(medidas);
  if (orientacion >= 5 && orientacion <= 8) medidas = { ancho: medidas.alto, alto: medidas.ancho };
  return { ...medidas, transparencia: false, gps };
}

function webp(fd, total) {
  const fin = leer(fd, 4, 4).readUInt32LE(0) + 8;
  exigir(fin <= total);
  const r = { transparencia: false };
  for (let pos = 12; pos + 8 <= fin;) {
    const cab = leer(fd, pos, 8);
    const tipo = cab.toString('latin1', 0, 4), n = cab.readUInt32LE(4);
    exigir(pos + 8 + n <= total);
    const d = leer(fd, pos + 8, tipo === 'EXIF' ? Math.min(n, MB) : Math.min(n, 10));
    if (tipo === 'VP8X') {
      r.transparencia = (d[0] & 0x10) !== 0;
      r.ancho = 1 + d.readUIntLE(4, 3);
      r.alto = 1 + d.readUIntLE(7, 3);
    } else if (tipo === 'VP8 ' && !r.ancho) {
      exigir(d.toString('hex', 3, 6) === '9d012a');
      r.ancho = d.readUInt16LE(6) & 0x3fff;
      r.alto = d.readUInt16LE(8) & 0x3fff;
    } else if (tipo === 'VP8L' && !r.ancho) {
      exigir(d[0] === 0x2f);
      const bits = d.readUInt32LE(1);
      r.ancho = 1 + (bits & 0x3fff);
      r.alto = 1 + ((bits >>> 14) & 0x3fff);
      r.transparencia = ((bits >>> 28) & 1) === 1;
    } else if (tipo === 'ALPH') r.transparencia = true;
    else if (tipo === 'EXIF') r.gps = exif(d).gps;
    pos += 8 + n + (n % 2);
  }
  exigir(r.ancho);
  return r;
}

function gif(fd, total) {
  const b = leer(fd, 0, Math.min(total, 30 * MB));
  exigir(b.length >= 13);
  const r = { ancho: b.readUInt16LE(6), alto: b.readUInt16LE(8), transparencia: false };
  const tabla = (f) => (f & 0x80 ? 3 * (2 << (f & 7)) : 0);
  const saltar = (p) => { while (p < b.length && b[p]) p += b[p] + 1; return p + 1; };
  let p = 13 + tabla(b[10]);
  while (p < b.length && b[p] !== 0x3b && !r.transparencia) {
    if (b[p] === 0x21) {
      if (b[p + 1] === 0xf9 && b[p + 3] & 1) r.transparencia = true;
      p = saltar(p + 2);
    } else if (b[p] === 0x2c) p = saltar(p + 11 + tabla(b[p + 9]));
    else exigir(false);
  }
  exigir(p < b.length || total > b.length);
  return r;
}

// HEIC y AVIF: la caja ispe más grande (las otras son miniaturas o mosaicos) y el giro irot.
function isobmff(fd, total) {
  const c = leer(fd, 0, Math.min(total, 2 * MB));
  let r = null;
  for (let i = c.indexOf('ispe'); i >= 0; i = c.indexOf('ispe', i + 4)) {
    if (i + 16 > c.length) break;
    const ancho = c.readUInt32BE(i + 8), alto = c.readUInt32BE(i + 12);
    if (!r || ancho * alto > r.ancho * r.alto) r = { ancho, alto };
  }
  exigir(r);
  const giro = c.indexOf('irot');
  if (giro >= 0 && c[giro + 4] & 1) r = { ancho: r.alto, alto: r.ancho };
  r.transparencia = c.includes('auxid:1') || c.includes('aux:alpha');
  // El bloque EXIF puede estar en cualquier sitio: se busca por partes.
  let cola = Buffer.alloc(0), donde = -1;
  porPartes(fd, (t, pos) => {
    if (donde >= 0) return;
    const j = Buffer.concat([cola, t]);
    for (const marca of ['Exif\0\0II*\0', 'Exif\0\0MM\0*']) {
      const i = j.indexOf(marca, 0, 'latin1');
      if (i >= 0) { donde = pos - cola.length + i; break; }
    }
    cola = Buffer.from(j.subarray(-16));
  });
  if (donde >= 0) r.gps = exif(leer(fd, donde, 256 * 1024)).gps;
  return r;
}

function svg(fd, total) {
  const s = leer(fd, 0, Math.min(total, 8 * MB)).toString('utf8').replace(/<!--[\s\S]*?-->/g, '');
  const etiquetas = s.match(/<[A-Za-z_](?:[^<>"']|"[^"]*"|'[^']*')*>/g) ?? [];
  const raiz = etiquetas.find((e) => /^<(\w+:)?svg[\s/>]/.test(e));
  exigir(raiz && (total > 8 * MB || /<\/(\w+:)?svg\s*>|\/>\s*$/.test(s)));
  const atr = (n) => raiz.match(new RegExp(`\\s${n}\\s*=\\s*(["'])(.*?)\\1`))?.[2];
  const px = (v) => (/^\s*[\d.]+\s*(px)?\s*$/.test(v ?? '') ? parseFloat(v) : null);
  const caja = atr('viewBox')?.trim().split(/[\s,]+/).map(Number);
  let ancho = px(atr('width')), alto = px(atr('height'));
  if (!(ancho && alto) && caja?.length === 4) [, , ancho, alto] = caja;
  const fuera = (v) => !/^\s*(#|data:|$)/i.test(v);
  const avisos = [];
  if (/<(\w+:)?script[\s/>]/i.test(s)) avisos.push(AVISO.script);
  if (etiquetas.some((e) => /[\s"'/]on[a-z]+\s*=/i.test(e.replace(/=\s*("[^"]*"|'[^']*')/g, '=""')))) avisos.push(AVISO.eventos);
  const enlaces = [
    ...etiquetas.flatMap((e) => [...e.matchAll(/[\s"'](?:xlink:href|href|src)\s*=\s*(["'])(.*?)\1/gi)].map((m) => m[2])),
    ...[...s.matchAll(/url\(\s*["']?([^"')]*)/gi)].map((m) => m[1]),
  ];
  if (enlaces.some(fuera) || /@import/i.test(s) || /<!ENTITY\s[^>]*(SYSTEM|PUBLIC)/i.test(s)) avisos.push(AVISO.externo);
  return { ancho: ancho || null, alto: alto || null, transparencia: null, vectorial: true, avisos };
}

const MEDIR = { PNG: png, JPEG: jpeg, WebP: webp, GIF: gif, HEIC: isobmff, AVIF: isobmff, SVG: svg };

// ---------- Un archivo ----------

function tipoDe(ext, formato, nombre) {
  if (['psd', 'ai', 'cdr', 'indd', 'canva'].includes(ext) || ['PSD', 'INDD', 'CDR'].includes(formato)) return 'otro';
  if (['docx', 'pdf', 'odt', 'rtf', 'txt', 'md'].includes(ext)) if (!MEDIR[formato]) return 'texto';
  if (['xlsx', 'csv', 'xls', 'ods'].includes(ext) && !MEDIR[formato]) return 'hoja de cálculo';
  if (MEDIR[formato] || ['BMP', 'TIFF'].includes(formato)) {
    return ['JPEG', 'HEIC'].includes(formato) && !/logo|isotipo|icono|ícono/i.test(nombre) ? 'foto' : 'logo/imagen';
  }
  if (['TTF', 'OTF', 'WOFF', 'WOFF2'].includes(formato) || ['ttf', 'otf', 'woff', 'woff2'].includes(ext)) return 'tipografía';
  if (['MP4', 'WebM', 'AVI'].includes(formato) || ['mp4', 'mov', 'webm', 'avi', 'mkv', 'm4v'].includes(ext)) return 'vídeo';
  if (['ZIP', 'GZIP', '7Z', 'RAR', 'TAR'].includes(formato) || ['zip', 'gz', 'tgz', '7z', 'rar', 'tar'].includes(ext)) return 'comprimido';
  if (['PDF', 'RTF', 'texto'].includes(formato) && !ext) return 'texto';
  return ESPERADO[ext]?.some((f) => MEDIR[f]) ? 'logo/imagen' : 'otro';
}

function mirar(ruta, rel) {
  const nombre = basename(ruta);
  const ext = extname(nombre).slice(1).toLowerCase();
  const a = { ruta: rel, tipo: 'otro', formato: null, bytes: 0, peso: '0 KB', sha256: null, avisos: [] };
  let fd;
  try {
    a.bytes = lstatSync(ruta).size;
    a.peso = peso(a.bytes);
    if (esSecreto(nombre)) return { ...a, secreto: true, avisos: [AVISO.secreto] };
    fd = openSync(ruta, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0));
    exigir(fstatSync(fd).isFile());
    a.sha256 = huella(fd);
    const formato = formatoReal(leer(fd, 0, TROZO));
    a.formato = formato;
    a.tipo = tipoDe(ext, formato, nombre);
    if (!a.bytes) { a.avisos.push(AVISO.ilegible); return a; }

    const esperado = ESPERADO[ext];
    if (esperado && !esperado.includes(formato)) {
      if (formato) a.avisos.push(`la extensión dice .${ext} pero por dentro es ${formato}`);
      else a.avisos.push(AVISO.ilegible);
    }
    if (a.tipo === 'tipografía') a.avisos.push(AVISO.licencia);
    if (['psd', 'ai', 'cdr', 'indd', 'canva'].includes(ext) || ['PSD', 'INDD', 'CDR'].includes(formato)) a.avisos.push(AVISO.trabajo);
    if (['txt', 'md'].includes(ext) && formato === 'texto') a.palabras = contarPalabras(fd);
    if (formato === 'HEIC') a.avisos.push(AVISO.heic);

    if (MEDIR[formato]) {
      const { gps, avisos = [], ...medidas } = MEDIR[formato](fd, a.bytes);
      Object.assign(a, medidas);
      a.avisos.push(...avisos);
      if (gps) {
        a.avisos.push(AVISO.gps);
        if (a.tipo === 'logo/imagen' && !/logo|isotipo/i.test(nombre)) a.tipo = 'foto';
      }
      if (!medidas.vectorial) {
        const lado = Math.max(a.ancho, a.alto);
        if (lado < 800) a.avisos.push(AVISO.chica);
        else if (lado < 1600) a.avisos.push(AVISO.borrosa);
      }
      if (a.bytes > 1.5 * MB) a.avisos.push(AVISO.pesada);
    }
  } catch {
    if (!a.avisos.includes(AVISO.ilegible)) a.avisos.push(AVISO.ilegible);
  } finally {
    if (fd !== undefined) closeSync(fd);
  }
  return a;
}

// ---------- El conjunto ----------

export function inventariar(rutas) {
  const lista = [].concat(rutas);
  const entradas = lista.map((r) => {
    const abs = resolve(r);
    try { return { abs, st: lstatSync(abs) }; } catch { throw new Error(`no existe: ${limpiar(r)}`); }
  });
  if (!entradas.length) throw new Error('falta la carpeta o los archivos');

  // Las rutas se dan relativas a la carpeta común de todo lo entregado.
  let base = null;
  for (const { abs, st } of entradas) {
    const d = st.isDirectory() ? abs : dirname(abs);
    if (base === null) base = d;
    while (d !== base && !d.startsWith(base.endsWith(sep) ? base : base + sep)) base = dirname(base);
  }
  const rel = (p) => relative(base, p).split(sep).join('/');

  const encontrados = new Set(), avisos = [];
  let truncado = false;
  const visitar = (abs, st) => {
    if (truncado || IGNORAR.has(basename(abs).toLowerCase())) return;
    if (st.isSymbolicLink()) avisos.push({ ruta: rel(abs) || basename(abs), aviso: AVISO.enlace });
    else if (st.isDirectory()) {
      let nombres;
      try { nombres = readdirSync(abs).sort(); } catch { avisos.push({ ruta: rel(abs), aviso: AVISO.ilegible }); return; }
      for (const n of nombres) {
        const hijo = join(abs, n);
        try { visitar(hijo, lstatSync(hijo)); } catch { avisos.push({ ruta: rel(hijo), aviso: AVISO.ilegible }); }
      }
    } else if (!st.isFile()) avisos.push({ ruta: rel(abs), aviso: AVISO.especial });
    else if (encontrados.size >= TOPE && !encontrados.has(abs)) truncado = true;
    else encontrados.add(abs);
  };
  for (const { abs, st } of entradas) visitar(abs, st);

  const archivos = [...encontrados].map((p) => mirar(p, rel(p)));
  for (const a of archivos) for (const aviso of a.avisos) avisos.push({ ruta: a.ruta, aviso });

  const porHuella = new Map();
  for (const a of archivos) if (a.sha256 && a.bytes) porHuella.set(a.sha256, [...(porHuella.get(a.sha256) ?? []), a.ruta]);
  const duplicados = [...porHuella.values()].filter((g) => g.length > 1);

  if (truncado) avisos.push({ ruta: '', aviso: `hay más de ${TOPE} archivos: solo miré los primeros ${TOPE}` });
  return { archivos, duplicados, avisos, truncado };
}

export function comparar(antes, ahora) {
  const nuevos = new Map(ahora.map((a) => [a.ruta, a]));
  const cambiaron = [], faltan = [];
  for (const v of antes) {
    const a = nuevos.get(v.ruta);
    if (!a) faltan.push(v.ruta);
    else if (v.sha256 !== a.sha256) cambiaron.push(v.ruta);
    nuevos.delete(v.ruta);
  }
  return { cambiaron, faltan, nuevos: [...nuevos.keys()] };
}

// ¿El destino cae dentro de lo entregado? Se compara por identidad en disco, no por el texto de la ruta.
function dentroDeLoEntregado(destino, rutas) {
  const id = (p) => { const s = statSync(p); return `${s.dev}:${s.ino}`; };
  const carpetas = new Set(rutas.map((r) => id(statSync(r).isDirectory() ? r : dirname(resolve(r)))));
  for (let d = realpathSync(dirname(resolve(destino))); ; d = dirname(d)) {
    if (carpetas.has(id(d))) return true;
    if (d === dirname(d)) return false;
  }
}

function guardar(destino, rutas, archivos) {
  let previo = null;
  try { previo = lstatSync(destino); } catch { /* no existe: bien */ }
  if (previo && !previo.isFile()) throw new Error('--guardar necesita la ruta de un archivo normal');
  let dentro;
  try { dentro = dentroDeLoEntregado(destino, rutas); } catch { throw new Error('la carpeta donde guardar las huellas no existe'); }
  if (dentro) throw new Error('no escribo dentro de la carpeta entregada: elige otra ruta para --guardar');
  const huellas = { version: 1, archivos: archivos.map(({ ruta, bytes, sha256 }) => ({ ruta, bytes, sha256 })) };
  // Temporal y renombrar: si el destino fuera otro nombre de un original, el original no se toca.
  const temporal = `${resolve(destino)}.${process.pid}.tmp`;
  writeFileSync(temporal, JSON.stringify(huellas, null, 1) + '\n', { flag: 'wx' });
  try { renameSync(temporal, destino); } catch (e) { unlinkSync(temporal); throw e; }
}

// ---------- Salida ----------

function informe(inv, dif) {
  const out = [];
  for (const tipo of ORDEN) {
    const grupo = inv.archivos.filter((a) => a.tipo === tipo);
    if (!grupo.length) continue;
    out.push(`${tipo[0].toUpperCase()}${tipo.slice(1)} (${grupo.length})`);
    for (const a of grupo) {
      const d = [a.formato, a.peso];
      if (a.ancho) d.push(`${a.ancho}×${a.alto}`);
      if (a.vectorial) d.push('vectorial');
      if (a.transparencia != null) d.push(a.transparencia ? 'con transparencia' : 'sin transparencia');
      if (a.palabras != null) d.push(`${a.palabras} palabras`);
      out.push(`  ${limpiar(a.ruta)} · ${d.filter(Boolean).join(' · ')}`);
    }
    out.push('');
  }
  const total = inv.archivos.reduce((s, a) => s + a.bytes, 0);
  const nAvisos = inv.avisos.length + inv.duplicados.length;
  const cuantos = (n, palabra) => `${n} ${palabra}${n === 1 ? '' : 's'}`;
  out.push(`Resumen: ${cuantos(inv.archivos.length, 'archivo')}, ${peso(total)}, ${cuantos(nAvisos, 'aviso')}. No toqué nada de tu carpeta.`);
  if (nAvisos) {
    out.push('', 'Avisos:');
    for (const { ruta, aviso } of inv.avisos) out.push(`- ${ruta ? `${limpiar(ruta)}: ` : ''}${aviso}`);
    for (const g of inv.duplicados) out.push(`- son el mismo archivo repetido: ${g.map(limpiar).join(' = ')}`);
  }
  if (dif) {
    out.push('', 'Comparado con las huellas guardadas:');
    for (const [titulo, l] of [['cambió', dif.cambiaron], ['falta', dif.faltan], ['es nuevo', dif.nuevos]]) {
      for (const r of l) out.push(`- ${titulo}: ${limpiar(r)}`);
    }
    if (!dif.cambiaron.length && !dif.faltan.length) out.push('- ningún original cambió ni falta');
  }
  return out.join('\n');
}

function principal(args) {
  const rutas = [], o = {};
  for (let i = 0; i < args.length; i++) {
    const [a, pegado] = args[i].startsWith('--') ? args[i].split(/=(.*)/s) : [args[i]];
    if (a === '--json') o.json = true;
    else if (a === '--guardar' || a === '--comparar') {
      o[a.slice(2)] = pegado ?? args[++i];
      if (!o[a.slice(2)]) throw new Error(`falta el archivo después de ${a}`);
    } else if (a.startsWith('--')) throw new Error(`opción desconocida: ${limpiar(a)}`);
    else rutas.push(a);
  }
  let antes;
  if (o.comparar) {
    try { antes = JSON.parse(readFileSync(o.comparar, 'utf8')).archivos; } catch { antes = null; }
    if (!Array.isArray(antes)) throw new Error('no pude leer las huellas de --comparar');
  }
  const inv = inventariar(rutas);
  const dif = antes ? comparar(antes, inv.archivos) : null;
  if (!inv.archivos.length && !antes?.length) {
    for (const { ruta, aviso } of inv.avisos) console.error(`- ${limpiar(ruta)}: ${aviso}`);
    throw new Error('no hay archivos que mirar');
  }
  if (o.guardar) guardar(o.guardar, rutas, inv.archivos);
  const escapar = (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`;
  console.log(o.json
    ? JSON.stringify({ ...inv, ...(dif && { comparacion: dif }) }, null, 1).replace(/[\u007f-\u009f\u200e\u200f\u2028\u2029\u202a-\u202e\u2066-\u2069]/g, escapar)
    : informe(inv, dif));
  return dif && (dif.cambiaron.length || dif.faltan.length) ? 1 : 0;
}

const directo = () => { try { return realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url)); } catch { return false; } };
if (directo()) {
  try { process.exitCode = principal(process.argv.slice(2)); }
  catch (e) { console.error(`Inventario: ${limpiar(e.message)}`); process.exitCode = 2; }
}
