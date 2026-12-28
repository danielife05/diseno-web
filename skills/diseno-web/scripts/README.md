# Guiones de medición

Comprueban en un Chrome sin interfaz lo que la skill pide medir en vez de mirar a ojo. No tienen dependencias: solo Node 22 o más y Chrome, Chromium o Edge.

**Desde dónde se corren.** No se copian al proyecto: se quedan en la carpeta de la skill y se llaman con su ruta completa, **parados en la carpeta del proyecto** (ahí dejan las capturas). `<skill>` es la carpeta donde está `SKILL.md`; en un plugin, Claude la recibe al abrir la skill. Con comillas, por si la ruta tiene espacios:

```bash
node "<skill>/scripts/verificar.mjs" http://localhost:5173/
```

La dirección es la que muestra el servidor del proyecto. Una excepción: `copiar-versiones.mjs` sí se copia a `scripts/` del proyecto, porque trabaja sobre él.

| Script | Qué hace | Uso |
|---|---|---|
| `cdp.mjs` | Utilidad: abre Chrome, una página a un tamaño dado, baja a un selector, evalúa JS | la importan los demás |
| `revisar-equipo.mjs` | Dice qué herramientas tiene el equipo, cuáles faltan y qué se pierde sin cada una. No instala nada | `node <skill>/scripts/revisar-equipo.mjs` |
| `inventario.mjs` | Lista los archivos que entrega la persona (medidas, peso, duplicados, avisos) sin tocarlos. Al terminar la web, `--comparar` dice si alguno cambió | `node <skill>/scripts/inventario.mjs <carpeta> --guardar <otra carpeta>/huellas.json` · `--comparar` |
| `contraste.mjs` | Contraste del texto y los botones contra los **píxeles reales** de detrás, a 1366 y 375, también entre escenas | `node <skill>/scripts/contraste.mjs <url>` (con 3D tarda minutos: `--solo movil` y `--solo escritorio` a la vez) |
| `movimiento.mjs` | Lo que se revela al bajar aparece y entra poco a poco; con movimiento reducido no se mueve nada ni se pierde texto | `node <skill>/scripts/movimiento.mjs <url>` |
| `verificar.mjs` | Desborde, botones de 44 px, texto mínimo, errores, sin JavaScript, teclado y foco, estructura, ícono y vista al compartir | `node <skill>/scripts/verificar.mjs <url>` (`--saltar compartir`) |
| `capturas.mjs` | Capturas en posiciones de scroll (`top`, `#id@0.2`, fracción de página) | `node <skill>/scripts/capturas.mjs --url <dirección> 1366 768 v1-d "top,#seccion@0.5"` |
| `apertura.mjs` | Inspecciona la apertura: animaciones, duración total, si el titular se lee antes de 4 s, salto con un gesto, tira de fotogramas | `node <skill>/scripts/apertura.mjs --url <dirección> medir\|saltar\|tira 1366 768` (entrada corta: `REGISTRO=corta`) |
| `escala.mjs` | Lista el `font-size` de cada `h1`–`h3` a 1366 y 375 y falla si algo pasa del tope (56 px) sin ser excepción | `EXCEPCIONES=".portada h1,.cierre h2" node <skill>/scripts/escala.mjs --url <dirección>` |
| `peso.mjs` | Peso de la carga, LCP, CLS y tareas largas de la versión construida | `node <skill>/scripts/peso.mjs --url <dirección> 1366 768` (variable `REDUCIDO=1` sin apertura) |
| `paletas.mjs` | Comprueba el contraste de `plantillas/paletas.json` y dibuja la lámina para enseñarla | `node <skill>/scripts/paletas.mjs --lamina salida.png [grupo]` |
| `poster.mjs` | Saca la imagen fija del objeto 3D de la propia escena, en WebP transparente. Es el camino sin Blender | `node <skill>/scripts/poster.mjs <url> public/activos/poster.webp` |
| `muestra-identidad.mjs` | Imagen para el briefing: colores con nombre y uso, y el mismo titular en cada letra candidata. Se detiene si una letra no carga. Necesita internet | `node <skill>/scripts/muestra-identidad.mjs plantillas/muestra-identidad.json salida.png` |
| `copiar-versiones.mjs` | Copia a `dist/versiones/` las versiones anteriores construidas | se llama desde `npm run build` |

`contraste`, `movimiento` y `verificar` sirven para **cualquier página**, sin preparar nada. Salen con 0 si pasa, 1 si algo falla y 2 si no se pudo medir; aceptan `--json`. Sin navegador, todos terminan con un mensaje claro y código 3.

**Lo que no ven:** movimiento hecho cuadro a cuadro con JavaScript, dibujos en `canvas`, vídeo, texto dentro de `iframe`, `::before` o el ejemplo gris de un campo, y el halo de una sombra de texto (puede dar un fallo que no es). Eso se mira a ojo.

## Contrato que la página debe cumplir

`contraste`, `movimiento`, `verificar`, `escala`, `peso` y `capturas` no piden nada. Solo dos lo necesitan:

**`apertura.mjs`**, si la portada tiene apertura:
1. `<html class="intro">` mientras corre y `<html class="listo">` al terminar o al saltarla.
2. `window.__LISTO__ = { t0: performance.now() }` en el momento en que arranca. Antes, `window.__LISTO__ = null`, para que los demás esperen.
3. El titular es el `<h1>` y se mueve con una animación de CSS o de la Web Animations API. Una apertura hecha cuadro a cuadro con JavaScript no se puede medir así.

**`poster.mjs`**: la página abierta con `?poster` define `window.__POSTER__` (ejemplo al comienzo del guion).

**Variables opcionales:** `CHROME` (ruta del navegador, si no lo encuentra) y `GPU_REAL=1` (usa la tarjeta gráfica del equipo; hace falta para medir milisegundos por cuadro).

## Qué hace cada uno en tu equipo

Ninguno instala nada, ninguno pide permisos de administrador y ninguno manda tus archivos a otro sitio. Todos corren solo cuando se les llama.

| Guion | Qué ejecuta | Qué escribe | Qué borra | Con quién habla |
|---|---|---|---|---|
| `cdp.mjs` (lo usan casi todos) | Tu Chrome, Chromium o Edge, sin ventana y con un perfil vacío: no ve tus sesiones ni contraseñas | Ese perfil, en la carpeta temporal | Solo ese perfil, al terminar | Con el navegador, dentro de tu equipo. Chrome intenta llamar a Google por su cuenta: aquí se le cierra el paso |
| `revisar-equipo.mjs` | Pide la versión a Node, npm, Git, ffmpeg, Blender y el navegador | Nada | Nada | Nadie |
| `inventario.mjs` | Nada | Solo el archivo de `--guardar`, que debe estar fuera de la carpeta revisada; si ya existía, lo reemplaza | Su propio archivo temporal, si algo falla | Nadie |
| `contraste.mjs` · `movimiento.mjs` · `verificar.mjs` · `escala.mjs` · `peso.mjs` | El navegador | Nada en el proyecto | — | La página que le indiques |
| `capturas.mjs` · `apertura.mjs` | El navegador | Imágenes en `docs/capturas/`; una con el mismo nombre se reemplaza | — | La página que le indiques |
| `poster.mjs` | El navegador | La imagen que indiques | — | La página que le indiques |
| `paletas.mjs` | El navegador, solo con `--lamina` | La imagen que indiques; con `--tabla`, `references/paletas.md` | Su carpeta temporal | Nadie |
| `muestra-identidad.mjs` | El navegador | La imagen que indiques | Su carpeta temporal | **Internet:** Google Fonts o Fontshare, para mostrar las letras. Avisa antes. Ellos ven tu dirección de internet y qué letras pides; los textos no salen |
| `muestrario.mjs` | El navegador y el `vite` del proyecto | La imagen que indiques | Su carpeta temporal | Nadie |
| `copiar-versiones.mjs` | Nada | Copia `versiones/` dentro de `dist/versiones/` y reemplaza lo que haya con el mismo nombre | — | Nadie |
| `construir-indice.py` | Nada | `references/componentes/_INDICE.md` | — | Nadie |
| `../blender/generar.py` | Corre dentro de Blender | `modelo.glb`, `poster.png` y `resumen.json` en la carpeta de `--salida`; reemplaza los anteriores | — | Nadie |

**La página que se mide** se abre como en cualquier navegador: si carga letras o fotos de internet, las pide. Mide solo páginas tuyas o en las que confíes. Si lleva un mapa de Google o reCAPTCHA, añade `CON_GOOGLE=1` al comienzo del comando; sin eso salen vacíos.

**Comprobado solo con Chrome en Linux:** al medir una página sin nada de internet, no sale ninguna petición del equipo. Edge, Brave y otros pueden llamar a su fabricante.

## Límite que no se olvida
Chrome sin interfaz dibuja con la GPU **por software**: los tiempos de reloj, el peso y las capturas valen; **la fluidez no**. Se mide aparte, con `GPU_REAL=1` o en el dispositivo, y se anota la cifra con el nombre del equipo. Si no se pudo, se entrega como «fluidez sin medir».

- `muestrario.mjs <proyecto> <salida.png> [acabado …]`: lámina PNG con los acabados de `plantillas/materiales/`, para elegir mirando. El proyecto debe tener `three` y `vite` instalados. Falla si un material no compila.
