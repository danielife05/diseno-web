# Efectos: gooey blob, cursor swarm, ink fill y cartas arrastrables

Cuatro efectos «de manos»: el visitante los provoca con el cursor o el dedo. Cada uno dice cuándo sí, cuándo no, cómo se hace hoy, qué cuesta, qué pasa en táctil y con movimiento reducido, y **un veredicto frente a las reglas de la skill**: ✅ se puede usar; ⚠️ solo con la condición escrita en el plano; ❌ no se usa. Complementa `componentes/_INDICE.md` (que ya tiene Morphing Tabs, Interactive Hover Button, Ripple Button, Image Trail, Smooth Cursor, Fluid Cursor, Particles Background, Card Stack y Fey Cards) y `interacciones.md` §D y §E.

Evidencia: [SÓLIDA] documentación oficial, especificación o dos fuentes independientes; [MIXTA] fuente leída solo en resumen o de un proveedor; [PRACTICANTE] profesional reconocido; [INFERIDO] deducido por esta skill, sin comprobar. Soporte de navegadores comprobado el 18-12-2026. Los artículos antiguos (anteriores a 2024) van marcados.

## Reglas comunes

- **Nada depende del hover ni del cursor**: todo efecto de cursor tiene un equivalente táctil o es decorativo, sin contenido que dependa de él. [regla de la skill]
- **Con `prefers-reduced-motion: reduce` el efecto se quita o pasa a un cambio instantáneo**; la página se lee entera. (WCAG 2.3.3, técnica C39) [SÓLIDA]
- **Solo `transform` y `opacity`** en lo continuo; los filtros, las máscaras y los `clip-path` animados tienen costo y se miden (las excepciones y sus límites, `animacion.md` §5). [regla de la skill]
- **Objetivos táctiles**: WCAG 2.5.8 (AA) exige 24 px como mínimo; esta skill pide 44 px, que es más estricto. [SÓLIDA]
- En `forced-colors` los colores de fondo y relleno se sustituyen por los del sistema: se comprueba que las formas siguen distinguiéndose y se pone un borde de respaldo. [SÓLIDA] (MDN)
- **Un efecto por idea.** Cada uno cuenta dentro de las siete interacciones como máximo de la página (`SKILL.md` paso 5) y lleva su motivo escrito.

## 1. Gooey blob

**Qué es y qué logra.** Formas que se funden como un líquido al acercarse: sensación de materia viva y de transición suave.

**Cuándo sí.** Un loader (nunca como pantalla de espera al abrir, `animacion.md` §4) · la píldora de una navegación o de unas pestañas (la píldora como forma plana) · una transición de estado entre 2 y 4 formas.
**Cuándo no.** Blobs flotando de fondo sin función · el filtro sobre texto o sobre áreas grandes · cuando no hay un estado que comunicar. [INFERIDO]

**Técnica y soporte** (comprobado el 18-12-2026).
- **Filtro SVG** (`feGaussianBlur` con `stdDeviation` de 8 a 10 y `feColorMatrix` que sube el alfa, con valores de 18 y −7) sobre un `<div>` HTML o un SVG inline. Los parámetros son de artículos antiguos (2015 y 2023). caniuse marca el soporte **parcial** en Safari e iOS hasta la 26 sin detallar fallos; **no verificado en iOS 26**. Un informe de WebKit (cerrado como inválido, 09-10-2024) cita que las referencias a un filtro en `url(data:…#id)` fallan: el `<filter>` va **inline en el mismo documento**. [MIXTA] / [SÓLIDA] (caniuse)
- **Canvas 2D:** no usar `ctx.filter` (desactivado por defecto en Safari e iOS 18 a 27.2, según caniuse). Alternativa: un campo de baja resolución con umbral, o un sprite de gradiente radial. [SÓLIDA] / [INFERIDO]
- **WebGL:** mínimo suave de campos de distancia (`smin`, de Íñigo Quílez); `k` es el ancho de la mezcla y **no es asociativo**: el orden importa. [SÓLIDA] (iquilezles.org)
- Morph con `border-radius`: repinta [INFERIDO; sin fuente].

**Receta.** El filtro va solo en un contenedor de ≤ ~300×120 px, con margen en la región del filtro (`x` e `y` de −20 %, `width` y `height` de 140 %) contra artefactos en los bordes; formas de color plano y fondo transparente; el texto **fuera** del grupo filtrado; transición de ≤ 600 ms. [MIXTA] / [INFERIDO]

**Accesibilidad y movimiento reducido.** El blob es `aria-hidden`. Con `prefers-reduced-motion`, forma plana sin fusión (técnica C39). [SÓLIDA]

**Táctil.** Se dispara con el toque, no con el hover; sin estado intermedio dependiente del cursor.

**Costo y rendimiento.** MDN (14-08-2026): el desenfoque «es costoso; úsalo con moderación en elementos que se animan o se desplazan»; el costo crece con el área y el radio y animar un blur es muy lento (Chrome, antigua). **Cifras de ms o fps: no verificado.** El filtro se recalcula cada vez que cambia su contenido, así que **no cumple «solo transform y opacity»**. [SÓLIDA]

**Veredicto: ⚠️** solo en áreas pequeñas y con una función (loader, píldora, estado). ❌ como fondo.

**Alternativa / fallback.** Forma plana sin fusión.

**Lo que lo vuelve de plantilla.** Blobs morados grandes y flotantes sin función, un «blob 3D» y el movimiento perpetuo. [MIXTA] (blogs de críticos, no investigación)

## 2. Cursor swarm

**Qué es y qué logra.** N puntos que siguen al cursor con retardo escalonado, como un enjambre: da vida a un momento protagonista.

**Cuándo sí.** Un portafolio visual con **un solo** momento protagonista · una sección que ya se identifica con el cursor · solo con `(hover: hover) and (pointer: fine)`.
**Cuándo no.** Como fondo permanente · en táctil sin equivalente · sobre texto o formularios · si oculta el cursor nativo. [INFERIDO]

**Técnica y soporte** (comprobado el 18-12-2026).
- Cada punto avanza hacia el anterior con `k = 1 − exp(−rate·dt)`, **independiente de los fps**; `rate` baja con el índice. [PRACTICANTE] (Lembcke 2017, antigua; Holmér, 2024)
- **DOM con `transform`** hasta ~16 puntos; **canvas 2D** para más. MDN (13-12-2026): sprite prerenderizado con `drawImage`, coordenadas enteras, llamadas agrupadas, sin `shadowBlur`, y `requestAnimationFrame`. [INFERIDO] (el umbral de 16) / [SÓLIDA] (MDN)

**Receta.** 12 a 16 puntos de 4 a 8 px; `rate` de 14 a 5 por segundo según el índice; `pointer-events: none` y `aria-hidden`; **el bucle arranca en `pointermove` y se detiene** cuando todos los puntos están a menos de 0,1 px del objetivo; pausa con `visibilitychange`. No se oculta el cursor nativo. [INFERIDO]

**Accesibilidad y movimiento reducido.** Con `prefers-reduced-motion`, **no se muestra** (la biblioteca MIT `cursor-effects` hace lo mismo). WCAG 2.2.2 no aplica porque no arranca solo. En `forced-colors` el canvas no se comprobó: se oculta el enjambre. [SÓLIDA] / [INFERIDO]

**Táctil.** `pointer` y `hover` miden solo la entrada **primaria**, y `hover` puede no dar `none` en móviles que emulan hover (MDN): se usa `(hover: hover) and (pointer: fine)` y se confirma con el primer `pointermove` de tipo `mouse` o `pen`. El equivalente táctil es una ráfaga de ≤ 600 ms en `pointerdown`, o nada: es decorativo y ningún contenido depende de él. **Es una excepción declarada a «mismo efecto en móvil»: el enjambre es decorativo y puede no existir en táctil.** [SÓLIDA] / [INFERIDO]

**Costo y rendimiento.** **Cuántas partículas aguanta un celular de gama media: no verificado** (no hay fuente con dispositivo). Presupuesto de esta skill: 12 a 16 en DOM y ≤ 150 en canvas; se mide con la CPU 4× más lenta y se reduce a la mitad si un cuadro pasa de 16,7 ms. Solo vale si el bucle **se detiene en reposo** (igual que Particles Background, ❌ en el catálogo). [INFERIDO]

**Veredicto: ⚠️** con la condición de un solo momento, bucle que se detiene y versión táctil o ausente.

**Alternativa / fallback.** Sin enjambre; el cursor nativo.

**Lo que lo vuelve de plantilla.** Polvo de estrellas que sigue al cursor en todas las páginas, un brillo de neón y `cursor: none`. [INFERIDO]

## 3. Ink fill

**Qué es y qué logra.** Un relleno de color que se expande desde el punto de contacto, en un botón, un texto o una sección: confirma la acción y da peso a un momento.

**Cuándo sí.** El botón principal (**uno por pantalla**) · una transición de página o de tema desde el clic · un texto de manifiesto que se «llena» con el scroll, **hecho con la opacidad de cada palabra** y no con la tinta (lo atado al scroll no usa máscaras: `animacion.md` §5).
**Cuándo no.** En todos los botones · si el contraste cae a mitad de transición · sin versión sin movimiento. [INFERIDO]

**Técnica y soporte** (comprobado el 18-12-2026). Cuatro variantes, de la más barata a la más cara:
- **Círculo con `scale` dentro de `overflow: hidden`**, centrado en el punto de contacto (`pointerdown` o `pointerenter`): solo `transform`, cumple las reglas; es la técnica de Interactive Hover Button y Ripple Button. [INFERIDO]
- **`clip-path: circle(r at x y)`** para secciones y páginas. MDN (19-12-2024) da el patrón con View Transitions: radio = `hypot(max(x, W−x), max(y, H−y))`, 500 ms, `ease-in`, sobre `::view-transition-new(root)`. Baseline «recién disponible» desde oct-2025. Fallback: actualizar el DOM sin transición. Que `clip-path` corra en el compositor: **no verificado**, se mide. [SÓLIDA] / no verificado
- **`background-clip: text`** (Baseline desde 2015) exige `color` transparente; animar `background-size` o `background-position` repinta. Con scroll, es mejor la opacidad por palabra (Text Scroll Reveal ✅ del catálogo). MDN avisa que puede dejar el texto ilegible si falla el fondo: color de respaldo y `@supports`. Su efecto en `forced-colors`: **no verificado**. [SÓLIDA] / [INFERIDO]
- **Fluido WebGL** (MIT, Dobryakov): «funciona en móvil» es solo su afirmación, sin cifras. [MIXTA]

**Receta.** 300 a 500 ms. Se elige un fondo y un relleno tales que **un solo color de texto** dé ≥ 4,5:1 contra ambos, así no se cambia el color a mitad de transición (no se releyó WCAG 1.4.3 en esta investigación). [INFERIDO]

**Accesibilidad y movimiento reducido.** El mismo relleno en `:focus-visible` y `:active` (nada solo con hover). Sin movimiento, cambio de color instantáneo (C39). En `forced-colors` el relleno desaparece: se pone un borde `ButtonText` (ejemplo de MDN). [SÓLIDA]

**Táctil.** El relleno nace en `pointerdown`, que existe en táctil; objetivo ≥ 44 px.

**Costo y rendimiento.** `scale` corre en el compositor; `clip-path` y las máscaras animadas tienen costo **sin cifras**: se usan con medida (`animacion.md` §5). [INFERIDO]

**Veredicto: ✅** la variante de `scale` en un botón principal; **⚠️** `clip-path` o `background-clip: text` con medida y alternativa; **❌** fluido WebGL salvo que el fluido sea la idea de la página.

**Alternativa / fallback.** Cambio de color instantáneo.

**Lo que lo vuelve de plantilla.** Relleno con degradado arcoíris, relleno en cada tarjeta, más de 700 ms, o un color que cambia el significado. [INFERIDO]

## 4. Cartas arrastrables

**Qué es y qué logra.** Tarjetas que se arrastran, se apilan y se lanzan: hacen que elegir o descartar sea la interacción.

**Cuándo sí.** Un mazo de 3 a 7 piezas donde elegir o descartar es lo que importa (casos, testimonios) · ordenar prioridades.
**Cuándo no.** Si 3 tarjetas caben en una cuadrícula · si el arrastre ocupa todo el ancho y pelea con el scroll vertical · si la información crítica solo se alcanza arrastrando. [INFERIDO]

**Técnica y soporte** (comprobado el 18-12-2026).
- `pointerdown` → `setPointerCapture(e.pointerId)`: el arrastre sigue fuera del elemento hasta `pointerup` (lanza `NotFoundError` con un id inválido). Baseline desde 07-2020. [SÓLIDA] (MDN, 01-10-2025)
- `touch-action: none` **solo en la carta o su asa**; si no, el navegador toma el gesto y manda `pointercancel`: se maneja. Baseline desde 09-2019. [SÓLIDA] (MDN, 20-04-2026)
- **Inercia:** velocidad de las últimas muestras (~100 ms), fricción `v ·= exp(−c·dt)` y encaje en el hueco más cercano. **Apilado:** un contador de orden para el `z-index`; la carta soltada sube (Draggable lo hace con `zIndexBoost`, 1000 por defecto). [INFERIDO] / [SÓLIDA] (GSAP)
- **Librerías.** Para ≤ 7 cartas basta Pointer Events propio (~40 líneas). GSAP 3.15.1: `gsap.min.js` 73 357 B, `Draggable` 35 762 B, `InertiaPlugin` 7 335 B (minificados, sin gzip); gratis para uso comercial desde el 30-04-2025 (licencia modificada el 30-05-2025; no se puede usar en herramientas visuales sin código que compitan con Webflow); la página de InertiaPlugin aún tiene un comentario de demostración «Club GreenSock» desactualizado. **Draggable no documenta teclado ni accesibilidad.** Motion (MIT) tiene `drag()` también sin React (peso: no verificado). interact.js (MIT): mantenimiento en 2026 no verificado. [SÓLIDA] / [INFERIDO]

**Receta.** Mazo de 3 a 7 cartas, máximo 5 a 7 visibles; solo `transform` y `opacity` en la carta arrastrada (`will-change` durante el arrastre, actualizada en `requestAnimationFrame`); **botones visibles «Anterior», «Siguiente» y «Enviar al fondo»** que sirven para teclado y puntero único. [INFERIDO]

**Accesibilidad y movimiento reducido.**
- **WCAG 2.5.7 (AA): toda funcionalidad que usa arrastre se logra también con un solo puntero sin arrastrar.** Un deslizamiento rápido (*swipe* o *flick*) **no** vale como alternativa, y el teclado **no** la cumple por sí solo. Ejemplos de W3C: botones adelante y atrás en carruseles; seleccionar y mover con un botón en un Kanban. Técnica G219: tocar y que aparezcan flechas, o un menú «Mover a…». 2.5.1 (Pointer Gestures) es otro criterio, de gestos de trayectoria: no se asume que cubra el arrastre. [SÓLIDA] (W3C, 10-08-2026)
- Si el arrastre es solo un adorno y todo el contenido ya está en la página, igual se pone un botón; si cambia el estado, es obligatorio. [INFERIDO]
- **Anuncios y foco.** Atlassian: botón con menú de resultados, nombre accesible con el del ítem, región en vivo con la posición anterior y la nueva, foco devuelto al disparador; **desaconseja las flechas**. Primer de GitHub: Espacio o Enter recoge, flechas mueven, Enter suelta, Escape cancela, con anuncio de cada paso. **Las dos fuentes chocan en las flechas**: en las cartas, botones primero y flechas opcionales. Anuncio educado con `role="status"`, por ejemplo «Carta 2 de 5, ‹título›, ahora en posición 4». [SÓLIDA] (guías de diseño) / [INFERIDO] (el texto)
- Con `prefers-reduced-motion`: sin inercia ni lanzamiento; encaje inmediato. [SÓLIDA] (C39)

**Táctil.** Es el caso principal: el gesto de arrastre convive con el scroll vertical gracias a `touch-action` en el asa, y los botones son de ≥ 44 px.

**Costo y rendimiento.** Las cifras de ms o fps de un arrastre con muchas cartas: **no verificado**; se mide en un Android de gama media con la CPU frenada. [INFERIDO]

**Veredicto: ⚠️** solo con botones alternativos (2.5.7), anuncio para lector de pantalla y versión sin inercia. ❌ si el arrastre es la única forma de alcanzar el contenido.

**Alternativa / fallback.** Las cartas en una cuadrícula o lista, con los botones y sin arrastre.

**Lo que lo vuelve de plantilla.** Rotaciones aleatorias tipo polaroid, rebote elástico en todo, «arrástrame» sin propósito, tarjetas de cristal con texto de relleno y sin botones alternativos. [INFERIDO]

## No encontrado o no verificado

- Cifras de ms o fps de filtros SVG y de partículas en gama media (nada fiable y reciente).
- Estado exacto del filtro «goo» en iOS 26 y de `clip-path` animado en el compositor.
- Peso comprimido (gzip) de GSAP y de Motion; mantenimiento de interact.js en 2026.
- Siguiente paso recomendado: medir en Safari real y en un Android de gama media con la CPU 4× más lenta, y leer en w3.org 1.4.3, 2.1.1, 2.4.7, 2.4.11 y 4.1.3.

## Fuentes
(La lectura de las páginas la hizo un agente con una herramienta que devuelve extractos.)
- W3C — WCAG 2.2, 2.5.7 Dragging Movements (10-08-2026) y técnica G219: https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html · https://www.w3.org/WAI/WCAG22/Techniques/general/G219
- W3C — 2.5.1 Pointer Gestures y 2.5.8 Target Size (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html · https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- W3C — 2.3.3 Animation from Interactions (16-09-2025) y 2.2.2 Pause, Stop, Hide: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html · https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- MDN — `setPointerCapture` (01-10-2025) y `touch-action` (20-04-2026): https://developer.mozilla.org/en-US/docs/Web/API/Element/setPointerCapture · https://developer.mozilla.org/en-US/docs/Web/CSS/touch-action
- MDN — `@media pointer`, `hover` y `forced-colors` (20-04-2026): https://developer.mozilla.org/en-US/docs/Web/CSS/@media/pointer · https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover · https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors
- MDN — `background-clip` (20-04-2026) y `ViewTransition.ready` (19-12-2024): https://developer.mozilla.org/en-US/docs/Web/CSS/background-clip · https://developer.mozilla.org/en-US/docs/Web/API/ViewTransition/ready
- MDN — optimizar canvas (13-12-2026) y efectos SVG sobre HTML (14-08-2026): https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas · https://developer.mozilla.org/en-US/docs/Web/SVG/Guides/Applying_SVG_effects_to_HTML_content
- caniuse — filtros SVG sobre HTML y `ctx.filter` (nov-2026): https://caniuse.com/svg-html · https://caniuse.com/mdn-api_canvasrenderingcontext2d_filter
- Íñigo Quílez — smooth minimum: https://iquilezles.org/articles/smin/
- CSS-Tricks — «Gooey Effect» (04-02-2015, antigua): https://css-tricks.com/gooey-effect/
- Lembcke — «Improved Lerp Smoothing» (29-08-2017, antigua): https://howlingmoonsoftware.com/improved-lerp-smoothing/
- GSAP — licencia estándar (30-05-2025), Draggable e InertiaPlugin: https://gsap.com/standard-license/ · https://gsap.com/docs/v3/Plugins/Draggable/ · https://gsap.com/docs/v3/Plugins/InertiaPlugin/
- Motion — `drag`: https://motion.dev/docs/drag
- Atlassian — accesibilidad de arrastrar y soltar: https://atlassian.design/components/pragmatic-drag-and-drop/accessibility-guidelines/
- GitHub Primer — patrón de arrastrar y soltar: https://primer.style/accessibility/patterns/drag-and-drop
- Dobryakov — simulación de fluido WebGL (MIT): https://github.com/PavelDoGreat/WebGL-Fluid-Simulation
- Holmér — «Lerp smoothing is broken» (30-05-2024), `cursor-effects` (MIT), Chrome — blur animado (antigua), error de WebKit 261806 y Codrops — gooey cursor (07-06-2023, antigua): https://acegikmo.substack.com/p/lerp-smoothing-is-broken · https://github.com/tholman/cursor-effects · https://developer.chrome.com/blog/animated-blur · https://bugs.webkit.org/show_bug.cgi?id=261806 · https://tympanus.net/codrops/2023/06/07/gooey-cursor-effect/
