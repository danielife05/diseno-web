// Revisa qué herramientas hay en el equipo (skill diseno-web). No instala, no cambia nada y no usa la red.
// Uso:
//   node <skill>/scripts/revisar-equipo.mjs          tabla en español
//   node <skill>/scripts/revisar-equipo.mjs --json   lo mismo para leer desde otro programa
// Sale con 0 si está lo indispensable (Node 22 o más) y con 1 si no.
import { execFileSync } from 'node:child_process';
import { existsSync, realpathSync } from 'node:fs';
import { delimiter, dirname, posix, win32 } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buscarChrome, enPath } from './cdp.mjs';

const NODE_MINIMO = 22; // el 20 no trae WebSocket encendido, y sin él no se habla con el navegador

function buscarBlender({ plataforma, env, existe }) {
  const exe = plataforma === 'win32' ? 'blender.exe' : 'blender';
  const enRuta = enPath(exe, { plataforma, env, existe });
  if (enRuta) return enRuta;
  if (plataforma === 'darwin') {
    return ['/Applications', env.HOME && posix.join(env.HOME, 'Applications')].filter(Boolean)
      .map((r) => posix.join(r, 'Blender.app', 'Contents', 'MacOS', 'Blender'))
      .find((c) => existe(c)) ?? null;
  }
  if (plataforma === 'win32') {
    // La carpeta lleva la versión («Blender 4.2»): se prueban de la más nueva a la más vieja.
    for (let mayor = 9; mayor >= 2; mayor--) {
      for (let menor = 9; menor >= 0; menor--) {
        for (const raiz of [env.PROGRAMFILES, env.PROGRAMW6432].filter(Boolean)) {
          const c = win32.join(raiz, 'Blender Foundation', `Blender ${mayor}.${menor}`, 'blender.exe');
          if (existe(c)) return c;
        }
      }
    }
    return null;
  }
  return existe('/snap/bin/blender') ? '/snap/bin/blender' : null;
}

function buscarGit({ plataforma, env, existe }) {
  const git = enPath(plataforma === 'win32' ? 'git.exe' : 'git', { plataforma, env, existe });
  // En Mac, /usr/bin/git sin las herramientas de Apple solo abre una ventana para instalarlas.
  if (plataforma === 'darwin' && git === '/usr/bin/git'
    && !existe('/Library/Developer/CommandLineTools/usr/bin/git')
    && !existe('/Applications/Xcode.app/Contents/Developer/usr/bin/git')) return null;
  return git;
}

// versionDe(ruta, argumentos) → texto que imprime el programa, o null.
function ejecutarVersion(ruta, argumentos) {
  let programa = ruta;
  let args = argumentos;
  // npm.cmd no se puede ejecutar sin shell: se llama a su guion con Node.
  if (/npm\.cmd$/i.test(ruta)) {
    const guion = win32.join(win32.dirname(ruta), 'node_modules', 'npm', 'bin', 'npm-cli.js');
    if (!existsSync(guion)) return null;
    programa = process.execPath;
    args = [guion, ...argumentos];
  }
  try {
    return execFileSync(programa, args, { encoding: 'utf8', timeout: 10000, stdio: ['ignore', 'pipe', 'ignore'], windowsHide: true });
  } catch { return null; }
}

const numero = (texto) => texto?.split('\n')[0].match(/\d+(\.\d+)+/)?.[0] ?? null;

export function revisar({ plataforma = process.platform, env = process.env, existe = existsSync, versionDe = ejecutarVersion } = {}) {
  const base = { plataforma, env, existe };
  const exe = (n) => (plataforma === 'win32' ? `${n}.exe` : n);
  const fila = (nombre, ruta, args, para, sinElla, indispensable = false) => {
    const version = ruta && args ? numero(versionDe(ruta, args)) : null;
    return { nombre, estado: ruta ? 'tiene' : 'falta', version, ruta: ruta ?? null, indispensable, para, sinElla };
  };

  const node = fila('Node', enPath(exe('node'), base), ['--version'],
    `correr los guiones de la skill (hace falta ${NODE_MINIMO} o más)`, 'sin él no se puede trabajar', true);
  if (node.estado === 'tiene' && !(Number(node.version?.split('.')[0]) >= NODE_MINIMO)) node.estado = 'antigua';

  const herramientas = [
    node,
    // En Windows, «chrome.exe --version» abre una ventana: no se ejecuta.
    fila('Navegador', buscarChrome(base), plataforma === 'win32' ? null : ['--version'],
      'capturas y mediciones de la página (Chrome, Chromium o Edge)', 'sin navegador: sin capturas ni mediciones'),
    fila('git', buscarGit(base), ['--version'],
      'guardar versiones y volver atrás', 'sin git: no hay historial de cambios'),
    fila('npm', enPath(plataforma === 'win32' ? 'npm.cmd' : 'npm', base), ['--version'],
      'instalar las librerías de un proyecto', 'sin npm: solo páginas sin paquetes que instalar'),
    fila('Blender', buscarBlender(base), ['--version'],
      'hacer el objeto 3D (opcional)', 'sin Blender: el objeto 3D se hace con código o imagen'),
    fila('ffmpeg', enPath(exe('ffmpeg'), base), ['-version'],
      'convertir y comprimir video (opcional)', 'sin ffmpeg: el video se usa tal como llega o se cambia por imagen'),
  ];
  return { listo: node.estado === 'tiene', herramientas };
}

export function tabla({ listo, herramientas }) {
  const filas = herramientas.map((h) => {
    const nota = h.estado === 'tiene' ? `Para ${h.para}.`
      : h.estado === 'antigua' ? `Versión vieja o ilegible. Para ${h.para}.`
        : `Para ${h.para}; ${h.sinElla}.`;
    return `${h.nombre.padEnd(10)} ${h.estado.padEnd(8)} ${(h.version ?? '-').padEnd(10)} ${nota}`;
  });
  return [
    `${'Qué'.padEnd(10)} ${'Estado'.padEnd(8)} ${'Versión'.padEnd(10)} Para qué sirve`,
    ...filas,
    '',
    listo ? 'Lo indispensable está. Lo que falte arriba solo limita lo que dice su fila.'
      : `Falta lo indispensable: Node ${NODE_MINIMO} o más.`,
  ].join('\n');
}

const directo = () => {
  try { return realpathSync(process.argv[1]) === fileURLToPath(import.meta.url); } catch { return false; }
};
if (directo()) {
  // El Node que corre este guion cuenta aunque no esté en PATH.
  const env = { ...process.env, PATH: [dirname(process.execPath), process.env.PATH].filter(Boolean).join(delimiter) };
  const informe = revisar({ env });
  console.log(process.argv.includes('--json') ? JSON.stringify(informe, null, 2) : tabla(informe));
  process.exitCode = informe.listo ? 0 : 1;
}
