// Chrome sin interfaz controlado por el protocolo DevTools (sin dependencias).
// Lo usan todos los guiones que abren una página.
// OJO: renderiza con la GPU por software (SwiftShader), no con la GPU real.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, posix, win32 } from 'node:path';

export const espera = (ms) => new Promise((r) => setTimeout(r, ms));

// Ruta del primer `nombre` que exista en las carpetas de PATH, o null.
export function enPath(nombre, { plataforma = process.platform, env = process.env, existe = existsSync } = {}) {
  const ruta = plataforma === 'win32' ? win32 : posix;
  for (const carpeta of (env.PATH ?? env.Path ?? '').split(ruta.delimiter)) {
    if (!carpeta) continue;
    const candidato = ruta.join(carpeta, nombre);
    if (existe(candidato)) return candidato;
  }
  return null;
}

// Ruta de un navegador Chromium (Chrome, Chromium, Edge o Brave), o null.
// Si CHROME está definida, manda: si no sirve no se prueba con otro.
export function buscarChrome({ plataforma = process.platform, env = process.env, existe = existsSync } = {}) {
  const opciones = { plataforma, env, existe };
  if (env.CHROME) {
    if (existe(env.CHROME)) return env.CHROME;
    if (/[\\/]/.test(env.CHROME)) return null;
    return enPath(env.CHROME, opciones)
      ?? (plataforma === 'win32' ? enPath(`${env.CHROME}.exe`, opciones) : null);
  }

  if (plataforma === 'darwin') {
    const apps = ['Google Chrome', 'Chromium', 'Microsoft Edge', 'Brave Browser'];
    const raices = ['/Applications', env.HOME && posix.join(env.HOME, 'Applications')].filter(Boolean);
    return raices.flatMap((r) => apps.map((a) => posix.join(r, `${a}.app`, 'Contents', 'MacOS', a)))
      .find((c) => existe(c)) ?? null;
  }

  if (plataforma === 'win32') {
    const raices = [env.PROGRAMFILES, env['PROGRAMFILES(X86)'], env.LOCALAPPDATA].filter(Boolean);
    const programas = [
      ['Google', 'Chrome', 'Application', 'chrome.exe'],
      ['Microsoft', 'Edge', 'Application', 'msedge.exe'],
      ['Chromium', 'Application', 'chrome.exe'],
    ];
    return programas.flatMap((p) => raices.map((r) => win32.join(r, ...p))).find((c) => existe(c)) ?? null;
  }

  for (const nombre of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser',
    'microsoft-edge', 'microsoft-edge-stable', 'brave-browser']) {
    const encontrado = enPath(nombre, opciones);
    if (encontrado) return encontrado;
  }
  return existe('/snap/bin/chromium') ? '/snap/bin/chromium' : null;
}

const SIN_MEDIR = `No se pudo medir: sin ese navegador no hay capturas ni mediciones de la página.
La página se puede seguir construyendo.`;

function mensajeSinNavegador(env) {
  const causa = env.CHROME
    ? `La variable CHROME apunta a «${env.CHROME}» y ahí no hay ningún navegador.`
    : 'No encontré ningún navegador compatible en este equipo.';
  return `Falta un navegador: Chrome, Chromium o Edge.
${causa}
${SIN_MEDIR}
Si ya tienes uno, indica su ruta con la variable CHROME, por ejemplo:
  CHROME="/ruta/al/navegador" node <guion>`;
}

const mensajeNoArranca = (ruta, detalle) => `El navegador (Chrome, Chromium o Edge) no arrancó: ${ruta}
Motivo: ${detalle}.
${SIN_MEDIR}
Para usar otro, indica su ruta con la variable CHROME.`;

// Chrome llama a Google por su cuenta aunque solo abra una página vacía (medido con --log-net-log el 28-12-2026).
// Lo que se puede apagar se apaga, y a los servidores que solo usa él se les cierra la puerta.
// www.google.com y www.gstatic.com también los usan los mapas y reCAPTCHA de una página: CON_GOOGLE=1 los deja pasar.
const SOLO_DEL_NAVEGADOR = ['accounts.google.com', 'clients*.google.com', 'update.googleapis.com', 'clientservices.googleapis.com',
  'optimizationguide-pa.googleapis.com', 'content-autofill.googleapis.com', '*.gvt1.com'];
const cerrados = [...SOLO_DEL_NAVEGADOR, ...(process.env.CON_GOOGLE ? [] : ['www.google.com', 'www.gstatic.com'])];
const CALLADO = ['--disable-background-networking', '--disable-component-update', '--disable-sync', '--no-pings', '--disable-default-apps',
  '--disable-extensions', '--disable-domain-reliability', '--metrics-recording-only',
  '--disable-features=OptimizationHints,OptimizationGuideModelDownloading,OptimizationHintsFetching,MediaRouter,Translate,AutofillServerCommunication',
  `--host-resolver-rules=${cerrados.map((s) => `MAP ${s} ~NOTFOUND`).join(', ')}`];

// La dirección que se mide: «--url <dirección>» o la variable URL. No se supone ninguna.
export function direccionPedida() {
  const i = process.argv.indexOf('--url');
  const url = i > 0 ? process.argv.splice(i, 2)[1] : process.env.URL;
  if (!url) { console.error('Falta la dirección de la página: --url http://localhost:… (la que muestra tu servidor)'); process.exit(2); }
  return url;
}

// Sin navegador, un guion termina con un mensaje claro y código 3 (sin traza de Node).
// Con { lanzar: true } se lanza el Error para que quien llama lo capture.
export async function abrirChrome({ lanzar = false, env = process.env, plataforma = process.platform } = {}) {
  const fallar = (mensaje) => {
    if (lanzar) throw new Error(mensaje);
    console.error(mensaje);
    process.exit(3);
  };
  const ejecutable = buscarChrome({ plataforma, env });
  if (!ejecutable) fallar(mensajeSinNavegador(env));

  if (typeof WebSocket === 'undefined') fallar(`Hace falta Node 22 o más; este es ${process.version}. Sin él no hay capturas ni mediciones, pero la página se puede seguir construyendo.`);

  const perfil = mkdtempSync(join(tmpdir(), 'web-chrome-'));
  const borrarPerfil = () => {
    // El perfil temporal es solo basura en la carpeta temporal: si Chrome aún lo tiene
    // abierto (en Windows los archivos quedan bloqueados), no se hace fallar la prueba.
    try { rmSync(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* lo limpia el sistema */ }
  };

  let chrome;
  let fallo; // por qué el proceso no sirve, si ya se sabe
  let salida = '';
  try {
    // Puerto 0: el sistema asigna uno libre y dos guiones a la vez no chocan.
    chrome = spawn(ejecutable, [
      '--headless=new', '--remote-debugging-port=0', '--remote-debugging-address=127.0.0.1',
      `--user-data-dir=${perfil}`,
      // GPU por software por defecto: igual en todos los equipos. GPU_REAL=1 usa la del equipo, para medir ms por cuadro.
      ...(env.GPU_REAL ? (plataforma === 'linux' ? ['--use-angle=gl-egl', '--ignore-gpu-blocklist'] : []) : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']),
      ...CALLADO,
      '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', 'about:blank',
    ], { stdio: ['ignore', 'ignore', 'pipe'] });
    chrome.on('error', (e) => { fallo = e.code ?? e.message; });
    chrome.once('exit', (codigo, senal) => { fallo ??= `se cerró al arrancar (${senal ?? `código ${codigo}`})`; });
    chrome.stderr?.on('data', (d) => { if (salida.length < 20000) salida += d; });
  } catch (e) { fallo = e.code ?? e.message; }

  // El puerto real está en DevToolsActivePort. Chromium de snap tiene su propio /tmp y ese
  // archivo no se ve desde fuera: por eso también se lee lo que anuncia por stderr.
  const direccion = () => {
    try {
      const [puerto, camino] = readFileSync(join(perfil, 'DevToolsActivePort'), 'utf8').split('\n');
      if (Number(puerto) > 0 && camino) return `ws://127.0.0.1:${Number(puerto)}${camino.trim()}`;
    } catch { /* todavía no existe */ }
    return salida.match(/DevTools listening on (ws:\/\/127\.0\.0\.1:\d+\/\S+)\s/)?.[1];
  };

  let ws;
  for (let i = 0; i < 80 && !ws && !fallo; i++) {
    const destino = direccion();
    if (destino) {
      try {
        const intento = new WebSocket(destino);
        await new Promise((ok, mal) => { intento.onopen = ok; intento.onerror = mal; });
        ws = intento;
      } catch { /* aún no acepta conexiones */ }
    }
    if (!ws) await espera(250);
  }
  if (!ws) {
    chrome?.kill();
    chrome?.stderr?.destroy();
    borrarPerfil();
    fallar(mensajeNoArranca(ejecutable, fallo ?? 'no respondió a tiempo'));
  }

  let n = 0;
  const pend = new Map();
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    const p = pend.get(d.id);
    if (!p) return;
    pend.delete(d.id);
    if (d.error) p.mal(new Error(JSON.stringify(d.error))); else p.ok(d.result);
  };
  const enviar = (method, params = {}, sessionId) => new Promise((ok, mal) => {
    const id = ++n;
    pend.set(id, { ok, mal });
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });

  const { targetId } = await enviar('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await enviar('Target.attachToTarget', { targetId, flatten: true });
  const cmd = (m, p) => enviar(m, p, sessionId);
  const evalJs = async (expresion) =>
    (await cmd('Runtime.evaluate', { expression: expresion, awaitPromise: true, returnByValue: true })).result.value;

  // Abre la página en un tamaño y espera a que la página esté lista (window.__LISTO__).
  async function abrir(url, w, h, listo = '__LISTO__') {
    await cmd('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 720 });
    await cmd('Page.navigate', { url });
    // Si la página usa la señal, se espera; si no la usa, basta con que haya cargado.
    for (let i = 0; i < 80 && !(await evalJs(`document.readyState === 'complete' && (!('${listo}' in window) || !!window.${listo})`)); i++) await espera(250);
    await espera(900);
  }

  // Baja a un selector (su borde superior), a una fracción 0..1 de la página o a un y en px.
  const bajarA = (donde, ms = 1500) => evalJs(`(async () => {
    const donde = ${JSON.stringify(donde)};
    if (typeof donde === 'number' && donde <= 1) scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * donde);
    else if (typeof donde === 'number') scrollTo(0, donde);
    else { const el = document.querySelector(donde); if (!el) return false; scrollTo(0, el.getBoundingClientRect().top + scrollY); }
    await new Promise((r) => setTimeout(r, ${ms}));
    return true;
  })()`);

  async function cerrar() {
    const terminado = () => chrome.exitCode !== null || chrome.signalCode !== null;
    const cerrado = new Promise((r) => (terminado() ? r() : chrome.once('exit', r)));
    const aLoSumo = async (ms) => {
      let reloj;
      await Promise.race([cerrado, new Promise((r) => { reloj = setTimeout(r, ms); })]);
      clearTimeout(reloj);
    };
    // Pedir el cierre al navegador cierra también sus procesos hijos (en Windows kill() no lo hace).
    if (!terminado()) {
      enviar('Browser.close').catch(() => {});
      await aLoSumo(3000);
    }
    ws.close();
    if (!terminado()) chrome.kill();
    await aLoSumo(5000); // Chrome escribe en su perfil hasta el final
    chrome.stderr?.destroy();
    borrarPerfil();
  }
  return { cmd, evalJs, abrir, bajarA, cerrar };
}
