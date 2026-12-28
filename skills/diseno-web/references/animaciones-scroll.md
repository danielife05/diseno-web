# Animaciones de scroll: parallax, reveal de texto, pinned scroll, expand y scroll horizontal

Cinco movimientos que el visitante provoca al bajar o al tocar. Cada uno dice **cuándo sí, cuándo no, con qué técnica y soporte, y qué se hace con movimiento reducido y en móvil**. Complementa `animacion.md` (principios) e `interacciones.md` §B (catálogo); no los reemplaza.

Evidencia: [SÓLIDA] documentación oficial, especificación o dos fuentes independientes; [MIXTA] guía de proveedor o fuente leída solo en resumen; [PRACTICANTE] criterio de profesional reconocido; [INFERIDO] deducido por esta skill, sin comprobar. Soporte de navegadores comprobado el 18-12-2026.

## Reglas comunes

- **Solo `transform` y `opacity` en lo continuo.** Animar tamaño, posición o márgenes dispara layout. Las excepciones acotadas están en cada sección.
- **Lo atado al scroll es suave.** Con CSS nativo (`animation-timeline`) el suavizado lo da el compositor y el *momentum* táctil; **solo el fallback con JavaScript necesita interpolación** (lerp de 0,1 a 0,2 por cuadro). La regla está en `animacion.md` §2. [INFERIDO]
- **Con `prefers-reduced-motion: reduce` la página se lee entera**: el movimiento añadido se quita; el que es necesario para mostrar el contenido se deja en versión corta o con fundido (WCAG 2.3.3, técnica C39). [SÓLIDA] El CSS se envuelve en `@media (prefers-reduced-motion: no-preference)`; el script del fallback consulta `matchMedia` aparte, porque la media query no afecta a los estilos en línea. [SÓLIDA]
- **Nada depende del hover ni del scroll para mostrar contenido**: lo que aparece con una animación existe en el HTML y se ve sin JS.
- **El scroll nativo no se secuestra**; si una escena cambia el sentido del scroll, se avisa junto al cursor.
- **Siete interacciones como máximo por página, sin mínimo** (`SKILL.md` paso 5); cada una con su motivo escrito.

### Soporte de `animation-timeline: scroll()` y `view()`
Chrome y Edge desde la 115 (18-07-2023), Safari e iOS desde la 26 (15-09-2025), Firefox desde la 159 (27-10-2026). Baseline «recién disponible» desde 27-10-2026; uso global ≈ 90 %. Safari 26.4 (24-03-2026) las ejecuta en un hilo aparte. Quedan sin soporte iOS 18 y anteriores y los navegadores viejos. [SÓLIDA] (web-features, MDN, caniuse, notas de Apple)

Comprobación y fallback: `@supports ((animation-timeline: view()) and (animation-range: entry))`; si no se cumple, `IntersectionObserver` sobre el contenedor, con el escuchador de scroll activo solo mientras el contenedor es visible, y `transform` en línea. Chrome desaconseja el polyfill `scroll-timeline-polyfill` («no completo»). Si el efecto es decorativo, se omite el fallback. [SÓLIDA] (guía de Chrome)

## 1. Parallax

**Qué logra.** Profundidad: las capas se mueven a distinta velocidad. Sirve en portadas y relatos, no para leer.

**Cuándo sí.** Fondo o periferia de la portada o de escenas de marca, con el texto principal quieto · un solo recurso de parallax por página. [PRACTICANTE] / [INFERIDO]
**Cuándo no.** Sobre texto de lectura o en páginas de tarea (NN/g, 2019, **antigua**) · con imágenes grandes y movimiento rápido, que WebKit señala como incómodas · con `background-attachment: fixed`, que iOS Safari no respeta (fallo abierto en WebKit; leído en resultados de búsqueda, no en el informe). [PRACTICANTE] / [SÓLIDA] / [MIXTA]

**Técnica y soporte** (comprobado el 18-12-2026). Scroll-driven animations (arriba). El contenedor con `overflow: clip` y capas con `translateY`; la propiedad `animation-timeline` va **después** del shorthand `animation`. El desfase entre capas sale del recorrido en los keyframes o de `animation-range` (por ejemplo `entry 25%` a `exit 50%`, `75%`, `100%`). [SÓLIDA] (Chrome)
Por cursor, solo con `@media (hover: hover) and (pointer: fine)`; en táctil, `deviceorientation` exige un gesto del usuario y HTTPS (MDN, 04-08-2026), así que es decorativo y opcional. [INFERIDO] / [SÓLIDA]

**Receta.** Fondo a ≈ 0,1 a 0,3 de la velocidad del scroll y primer plano a 1; recorrido total ≤ ~15 % del alto de la capa. **No se halló fuente primaria para esas razones de velocidad: son un punto de partida a ajustar mirando la escena.** [INFERIDO]

**Accesibilidad y movimiento reducido.** WCAG 2.3.3 (AAA) nombra el parallax; su técnica C39 es `prefers-reduced-motion`. El movimiento necesario para mostrar el contenido al hacer scroll es esencial; el añadido no. WCAG 2.2.2 (A) aplica a lo que arranca solo y dura más de 5 s, no al parallax guiado por scroll. [SÓLIDA] Con movimiento reducido las capas quedan quietas, en su posición central.

**Móvil, costo y rendimiento.** Solo `transform`; el CSS nativo corre fuera del hilo principal (Chrome, 2023; Safari desde 26.4). Una capa de imagen grande cuesta memoria de GPU: pocas capas y bien comprimidas. [SÓLIDA] / [INFERIDO]

**Alternativa / fallback.** Sin soporte: las capas quietas, o el fallback de `IntersectionObserver`.

**Lo que lo vuelve de plantilla.** La misma imagen de stock con un desplazamiento enorme en todas las secciones; capas sin motivo narrativo; parallax encima del texto. [INFERIDO]

## 2. Reveal de texto

**Qué logra.** Marca el ritmo de lectura. Variantes: por línea o con máscara, por palabra, de borroso a nítido, y el texto que se ilumina al bajar.

**Cuándo sí.** Una frase de posicionamiento de 1 a 3 frases · un titular secundario · un dato clave. [INFERIDO]
**Cuándo no.** **En el titular o párrafo que es el LCP**: Chrome ignora como candidatos los elementos con `opacity: 0`, así que el LCP se retrasa (web.dev, 04-09-2025; Shopify dev). En la entrada corta, el titular que es LCP no se anima o, si hay animación, es un `@keyframes` CSS de menos de 0,3 s; en una apertura manda el LCP medido (`animacion.md` §4b). · Párrafos largos · texto con enlaces anidados dividido en letras. Un desarrollador midió sin diferencia de LCP con un fundido: se mide en cada caso. [SÓLIDA] / [MIXTA]

**Técnica y soporte** (comprobado el 18-12-2026).
- **Preferida: sin dividir el texto.** `overflow: clip` sobre el bloque o la línea, más `translate` y `opacity`: no rompe la accesibilidad. No se usa `clip-path` en texto, porque puede quedarse a medias (`animacion.md` §5). [INFERIDO]
- Atado al scroll: `view()` con `animation-range: entry 25% cover 50%`. [SÓLIDA] (Chrome)
- Disparado una sola vez: `animation-trigger` / `timeline-trigger` (Chrome y Edge 146; Safari y Firefox, no; artículo del 12-12-2025, comprobado el 28-12-2026): solo como mejora progresiva. [SÓLIDA]
- Las animaciones por scroll ignoran `animation-duration` y `delay`: el escalonado sale de `animation-range` por elemento. [MIXTA]
- Fallback: `IntersectionObserver` (umbral ≈ 0,2, y `unobserve` tras disparar). [INFERIDO]

**Receta.** 350 a 400 ms, `ease-out`, `translateY` de 12 a 24 px y `opacity`. Escalonado de 25 a 50 ms por palabra (Motion recomienda 30 a 40) o de 60 a 90 ms por línea; el bloque entero en menos de 1 s. (Estos valores son para texto; el escalonado de 40 a 80 ms de `animacion.md` es para piezas de interfaz.) El estado oculto solo existe bajo `.js` o dentro de `@supports`: **sin soporte o sin JS el texto se ve**. Si se divide, esperar a `document.fonts.ready` y evitar `text-wrap: balance`. [INFERIDO] / [PRACTICANTE] / [SÓLIDA] (GSAP)
La regla de 100 a 400 ms es de las respuestas a un gesto (`animacion.md` §3); las aperturas de `animacion.md` §4b duran más porque escalonan muchas piezas.

**Accesibilidad y movimiento reducido.**
- GSAP SplitText (`aria: "auto"` por defecto) pone un `aria-label` y oculta las piezas, pero «no respeta la semántica ni la funcionalidad de los elementos anidados»: los enlaces se pierden. Para contenido anidado, `aria: "none"` y un duplicado solo para lectores de pantalla. [SÓLIDA] (documentación de GSAP)
- Dividir en **letras** falla en la mayoría de las combinaciones de lector de pantalla y navegador; funciona en NVDA con Firefox y en TalkBack con Chrome. JAWS no anunció el texto, VoiceOver lo leyó parcial y Narrator solo la primera letra; `aria-label` sobre un `div` está prohibido. **La división por palabras no se probó: no verificado.** [SÓLIDA] (pruebas de Adrian Roselli, 05-02-2026, actualizadas el 01-04-2026; comprobado el 28-12-2026)
- Con movimiento reducido el texto queda visible, sin estado oculto (C39). [SÓLIDA]

**Móvil, costo y rendimiento.** El desenfoque (`blur`), en un solo titular por página que no sea el de la portada (`animacion.md` §5, excepción c). Dividir muchos elementos es costoso (`revert()` al terminar) y dividir antes de cargar la fuente desplaza las líneas (CLS). Se anima desde la segunda sección para no tocar el LCP. [SÓLIDA] (GSAP, web.dev)

**Alternativa / fallback.** El texto visible, sin animación.

**Lo que lo vuelve de plantilla.** Un fade-up de 30 px con el mismo escalonado en todos los bloques, titulares con blur-in y letra por letra en cada título. [INFERIDO]

## 3. Expand

**Qué logra.** Muestra más sin cambiar de página y conserva la relación entre la vista cerrada y la abierta: preguntas frecuentes, detalle de un servicio, una tarjeta que abre su ficha.

**Cuándo sí.** Preguntas frecuentes · detalles opcionales · una tarjeta que abre su ficha. [INFERIDO]
**Cuándo no.** Acordeón exclusivo si hay que comparar (Chrome lo desaconseja) · encabezados dentro de `<summary>` (algunos lectores los omiten) · animar el ancho de columnas **al pasar el cursor como único acceso** (nada depende del hover). [SÓLIDA] (Chrome) / regla de esta skill

**Técnica y soporte** (comprobado el 18-12-2026; versiones de navegador según web-features, caniuse y MDN):

| Técnica | Chrome y Edge | Safari | Firefox |
|---|---|---|---|
| `<details>` + `::details-content` | 131 | 18.4 | 143 |
| `interpolate-size`, `calc-size()` | 129 | solo en Technology Preview | no |
| `grid-template-rows: 0fr → 1fr` | 107 | no verificado | 66 |
| View Transitions, mismo documento | 111 | 18 | 144 |
| View Transitions, entre documentos | 126 | 18.2 | 162 |

`::details-content` es Baseline «recién disponible» desde 16-09-2025. `interpolate-size` figura como disponibilidad limitada (MDN, 26-07-2026): la mejora es progresiva, y sin soporte abre y cierra al instante. Las View Transitions entre documentos son Baseline desde el 08-12-2026 (Chrome y Edge 126, Safari 18.2, Firefox 162), solo entre páginas del mismo origen (comprobado el 28-12-2026): para los navegadores anteriores, tratarlas como mejora. [SÓLIDA] Se leyeron reportes de tirones y de `transitionend` poco fiable con `grid-template-rows` (2024), sin abrirlos: no verificado. FLIP (medir el primer y el último estado y animar `transform`) es la alternativa clásica; el artículo original no se consultó. [MIXTA]

**Receta.** Para `<details>`, lo que recomienda Chrome:
```css
details { contain: layout; }
details::details-content { block-size: 0; overflow: clip;
  transition: block-size .3s ease-in-out, content-visibility .3s allow-discrete; }
details[open]::details-content { block-size: auto; }   /* con interpolate-size: allow-keywords en :root */
```
dentro de `@media (prefers-reduced-motion: no-preference)`. **Tarjeta que se expande a pantalla completa** (⚠️, una por página y medida: no entra en la excepción del panel pequeño): primero se prueba con FLIP, que solo usa `transform`; si no alcanza, un `<dialog>` modal más una View Transition de elemento compartido; cada `view-transition-name` es único (si hay dos iguales, se salta la transición) y se quita el nombre de la tarjeta antes de nombrar el detalle; `object-fit: cover` en una vista y `contain` en la otra. [SÓLIDA] / [INFERIDO] (la combinación con `<dialog>`)

**Accesibilidad y movimiento reducido.** Botón dentro de un encabezado con `aria-expanded` y `aria-controls`; Enter y Espacio (patrón APG); `<details>` ya lo trae nativo, sin flechas ni `tabindex` añadidos; en un acordeón propio, `hidden="until-found"`. **El foco al abrir una tarjeta a pantalla completa no lo cubre ninguna fuente consultada:** se pasa el foco al título o al botón de cerrar, se devuelve a la tarjeta al cerrar y Escape cierra. [SÓLIDA] / [INFERIDO] Con movimiento reducido, las View Transitions no se apagan sin más: se sustituyen por una versión más sutil. [SÓLIDA] (Chrome, 25-09-2024)

**Móvil, costo y rendimiento.** Animar `block-size` o `grid-template-rows` dispara layout, y los grupos de View Transitions también animan ancho y alto con layout por cuadro. Es la excepción (b) de `animacion.md` §5: solo si es disparado, de ≤ 300 ms, de un panel pequeño y con `contain: layout`. Si no, FLIP o solo un fundido. Una sola transición de vista a la vez; la página se congela mientras corre el callback. [SÓLIDA] (Chrome) / [INFERIDO] (el límite)

**Alternativa / fallback.** Sin soporte, abre y cierra al instante; el contenido está en el HTML.

**Lo que lo vuelve de plantilla.** Acordeones idénticos con un «+» que rota, tarjetas que crecen con rebote, y el expand al pasar el cursor. [INFERIDO]

## 4. Pinned scroll (escena fijada)

**Qué logra.** Una escena queda quieta mientras el scroll avanza su contenido o su animación: muestra un paso a la vez.

**Cuándo sí.** Un proceso de 3 a 5 pasos con un visual que persiste y que no se podría enseñar de otra forma · pocas escenas, cortas, bajo el pliegue y con tramos de scroll normal entre ellas. [MIXTA] (NN/g, **antigua**)
**Cuándo no.** Texto importante dentro de la escena fijada (NN/g lo desaconseja; lo peor es combinar texto con velocidad o dirección alteradas) · si la escena no cambia nada que el visitante necesite entender: es decoración · en móvil sin plan propio (NN/g: los problemas son peores allí). [MIXTA] (antigua)

**Técnica y soporte** (comprobado el 18-12-2026).
- **Base: `position: sticky`** dentro de un contenedor alto. Ningún ancestro con `overflow` hidden, auto o scroll; se usa `overflow: clip`. [MIXTA]
- **Animación: `animation-timeline` con `view()` o `scroll()`** (soporte en la sección «Reglas comunes»). `@supports ((animation-timeline: scroll()) and (animation-range: 0% 100%))`. Firefox exige `animation-duration` distinto de 0 y `animation-timeline` declarada después del shorthand `animation`. Si `animation-range` y `timeline-scope` funcionan en Firefox 159: **no verificado**. [MIXTA]
- Corre fuera del hilo principal. En un caso publicado (NRK), 1 ms con JavaScript contra 0,16 ms con CSS, con la CPU frenada 6×. [MIXTA]
- **GSAP ScrollTrigger** sigue siendo gratis para uso comercial (licencia del 30-04-2025, modificada el 30-05-2025; restricción: no usarlo en constructores visuales de animación sin código que compitan con Webflow). Fija con `position: fixed` o transforms, no con sticky, y sus posiciones son estáticas hasta `refresh()`. Se usa para secuencias complejas; para lo simple basta CSS. [SÓLIDA] (licencia y docs) / [INFERIDO] (la recomendación)

**Receta.**
- Contenedor de **150 a 300 `svh`** (valor de esta skill; **ninguna fuente respalda ni contradice el rango ni el tope de 2 o 3 escenas por página**). El hijo con `position: sticky; top: 0; height: 100svh`.
- **`svh`, no `vh` ni `dvh`:** `vh` equivale a `lvh` y en móvil la escena queda más alta que lo visible; `dvh` no se actualiza a 60 fps y redimensiona mientras se hace scroll. El fondo del hijo debe cubrir el área extra que aparece al esconderse la barra del navegador. [SÓLIDA] (MDN, web.dev) / lo del fondo, [INFERIDO]
- Con CSS: `animation-range: contain 0% contain 100%` sobre el contenedor. [INFERIDO; no se halló un ejemplo completo]
- **Los pasos de texto son bloques reales en el flujo**, con el visual sticky al lado; no se apilan todos en el mismo punto. Así Ctrl+F, las anclas y «atrás» siguen funcionando. [INFERIDO]

**Accesibilidad y movimiento reducido.**
- Con `prefers-reduced-motion: reduce`: `animation: none; opacity: 1; transform: none`, y los pasos quedan uno bajo otro. [SÓLIDA] (Chrome, NRK)
- WCAG 2.4.11: el visual sticky no debe tapar el foco; se usa `scroll-padding`. [SÓLIDA] (W3C)
- Ocultar con `display: none` o `visibility: hidden` saca el texto de Ctrl+F; `hidden="until-found"` lo evita. Si el texto con `opacity: 0` se encuentra con Ctrl+F: **no verificado**. [MIXTA]
- Lector de pantalla, botón «atrás» y restauración del scroll con una escena fijada: **no se halló fuente; se prueban a mano.**
- El contenido no puede depender de la animación (NRK). [SÓLIDA]

**Móvil, costo y rendimiento.** Solo `transform` y `opacity`. El pin de GSAP salta cuando la barra del navegador móvil cambia el viewport; `ignoreMobileResize` y `normalizeScroll` ayudan sin garantizar. `refresh()` tras cargar fuentes e imágenes. En 375 px la escena **se mantiene** (mismo efecto, regla de esta skill) con plan propio: alto en `svh`, textos como bloques del flujo y, si el rendimiento no alcanza, la versión apilada. [PRACTICANTE] (foros de GSAP) / [SÓLIDA] (docs)

**Alternativa / fallback.** Los pasos apilados uno bajo otro, con su imagen: es la versión de movimiento reducido y la de navegadores sin soporte.

**Lo que lo vuelve de plantilla.** Todas las secciones fijadas con un título que solo escala; pasos de relleno («01, 02, 03») sin contenido propio; una barra de progreso sin función; un scrub largo sin tramos de lectura. [INFERIDO]

## 5. Scroll horizontal

**Qué logra.** Secciones que avanzan de lado. Tres modelos: (a) el scroll vertical se traduce a `translateX` con sticky; (b) un contenedor `overflow-x` con `scroll-snap`; (c) un carrusel arrastrable con JavaScript.

**Cuándo sí.** Contenido secundario y comparable (galería, tarjetas iguales, **5 elementos como máximo**), como complemento y no como único camino (NN/g, 2013, revisado 07-08-2026) · tablas anchas, donde la excepción de WCAG 1.4.10 sí aplica. [SÓLIDA]
**Cuándo no.** Contenido esencial detrás del movimiento lateral (NN/g 2014, **antigua**; Roselli 2025) · el modelo (a) en táctil (NN/g desaconseja cambiar la dirección del scroll en móvil) · texto de lectura larga dentro del recorrido. [SÓLIDA]

**Técnica recomendada** (soporte comprobado el 18-12-2026): **(b), el nativo.** Hay menos secuestro, y el teclado y el táctil funcionan; es lo que respalda la evidencia. Con solo desplazamiento nativo, WCAG 2.5.7 queda exento. [INFERIDO] (a partir de NN/g, W3C y Roselli) / [SÓLIDA] (W3C, 10-08-2026)
- **(a)** solo en escritorio y como adorno; altura del contenedor ≈ ancho de la pista − ancho de la ventana + alto de la escena (**no verificado**). **(c)**: cualquier arrastre propio exige botones anterior y siguiente, porque 2.5.7 se aplica si el contenido implementa su propio desplazamiento. [INFERIDO] / [SÓLIDA]
- `scroll-snap`: `mandatory` solo si cada hijo cabe entero (con contenido que desborda queda inalcanzable); si no, `proximity`. `scroll-snap-stop: always` frena el scroll rápido. [SÓLIDA] (MDN, 26-02-2026)
- `::scroll-button` y `::scroll-marker`: solo Chrome 135 o posterior y experimentales; mejora progresiva, nunca la base. [SÓLIDA] (MDN, 17-04-2026)

**Receta.** Tarjetas de ≤ 80 % del ancho del viewport (se asoma la siguiente), `scroll-padding-inline` igual al margen y `scroll-snap-align: start`; cada panel cabe en 320 px CSS (WCAG 1.4.10). Las cifras de 80 % y 5 elementos son de NN/g y del oficio; **no hay un estándar**. [SÓLIDA] (reflow) / [PRACTICANTE]
```css
.pista { overflow-x: auto; scroll-snap-type: x proximity; scroll-padding-inline: 1rem; }
.pista > * { scroll-snap-align: start; flex: 0 0 80%; }
```

**Accesibilidad y movimiento reducido.**
- WCAG 2.1.1: la región con scroll lleva `tabindex="0"` (regla axe `scrollable-region-focusable`). Chrome 132 enfoca solo los scrollers sin hijos enfocables; si tienen botones, se pone `tabindex="0"` igual. Etiqueta con `role="region"` y `aria-label` (Roselli discrepa: dice que el rol no es obligatorio). [SÓLIDA] / [PRACTICANTE]
- 2.4.11: `scroll-padding` evita que el foco quede oculto; foco visible y botones `<button>` con nombre (WebAIM). El Understanding de 2.4.7 no se leyó: no se le atribuyen requisitos aquí.
- **Cue de continuidad:** se asoma la siguiente tarjeta o hay sombras laterales; los puntos son una señal débil (NN/g 2018, **antigua**). [SÓLIDA]
- RTL: propiedades lógicas; con `translateX` en (a), se invierte el signo (**inferido**). Rueda del mouse: el scroll horizontal necesita Shift. Trackpad: **no verificado**. Táctil: se deja un margen lateral para que el gesto no dispare el «atrás» del navegador (NN/g 2018, antigua).
- Con movimiento reducido el modelo (b) no necesita cambios: es desplazamiento del usuario, no animación. En (a) se desactiva la traducción y queda una pista nativa.

**Móvil, costo y rendimiento.** El scroll nativo del modelo (b) no ejecuta JavaScript por cuadro. Lenis **no soporta** CSS scroll-snap (hay que usar `lenis/snap`). En (a), solo `transform`. [SÓLIDA] (README de Lenis) / [INFERIDO]

**Alternativa / fallback.** Sin JS, el modelo (b) sigue funcionando; en (a), las tarjetas apiladas en vertical.

**Lo que lo vuelve de plantilla.** Una franja de tarjetas idénticas con degradado y números; la flecha como único aviso de continuidad; scroll horizontal sin motivo narrativo; la pista convertida en una galería de stock. [INFERIDO]

## Secuestro del scroll y suavizado con librerías

**Secuestrar el scroll** es, según NN/g, un patrón que cambia la velocidad y a veces la dirección del scroll: casi todos los participantes quedaron desorientados y algunos abandonaron la página. Se tolera si es corto, con valor informativo, con tramos normales y bajo el pliegue; la conclusión del estudio es «más dolor que beneficios». [MIXTA] (06-08-2023, **antigua**)

**Lenis** (MIT) envuelve el scroll nativo, así que sticky y anclas siguen funcionando; `lerp` de 0,1 por defecto (coincide con esta skill); táctil nativo por defecto; respeta el movimiento reducido desde la 1.3.26. Problemas: las anclas se bloquean salvo con `anchors: true`, los scrolls anidados necesitan `data-lenis-prevent`, Safari queda limitado a 60 fps y no suaviza sobre iframes. Cómo trata Ctrl+F: **no verificado**. Es opcional, no un defecto del scroll nativo. [SÓLIDA] (README) / [MIXTA]

## Choques con reglas anteriores, resueltos aquí

- La **regla de suavizado** se cumple con JavaScript; con CSS nativo la da el compositor (`animacion.md` §2).
- `animacion.md` §5 («no animar altura») admite la excepción acotada de Expand (disparado, ≤ 300 ms, panel pequeño, `contain: layout`).
- `interacciones.md` B1 usaba `100vh` en la escena fijada: **debe ser `100svh`**.
- «Se avisa junto al cursor» no existe en táctil: en móvil el aviso va como texto breve o un indicador visible dentro de la escena (**inferido**).

## No encontrado o no verificado

- Una fuente para el rango de 150 a 300 `svh` y para el tope de 2 o 3 escenas por página: son reglas de esta skill.
- Qué hacen el lector de pantalla, «atrás» y la restauración del scroll con una escena fijada; si Ctrl+F encuentra texto con `opacity: 0`; qué hace el trackpad en un contenedor horizontal.
- Si Firefox 159 soporta `animation-range` y `timeline-scope`.
- Razones de velocidad entre capas del parallax y la división de texto por palabras con lectores de pantalla.
- Siguiente paso recomendado: probar a mano en Chrome, Firefox 159 y Safari 26 una escena sticky con Ctrl+F, anclas y «atrás».

## Fuentes
(La lectura de las páginas la hizo un agente con una herramienta que devuelve extractos; lo marcado «resultado de búsqueda» no se abrió.)
- web-features / MDN — `animation-timeline` (16-09-2026): https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline
- caniuse — `animation-timeline: view()` (consultado 18-12-2026): https://caniuse.com/mdn-css_properties_animation-timeline_view
- Apple — notas de Safari 26.4 (24-03-2026): https://developer.apple.com/documentation/safari-release-notes/safari-26_4-release-notes
- WebKit — guía de scroll-driven animations (20-06-2025): https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/
- Chrome — scroll-driven animations (05-05-2023) y guías de parallax y scrollytelling: https://developer.chrome.com/docs/css-ui/scroll-driven-animations · https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/parallax-scroll-effects · https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/scrollytelling
- Chrome — caso NRK (26-02-2025): https://developer.chrome.com/blog/nrk-casestudy
- Chrome — disparadores de animación por scroll (12-12-2025; soporte comprobado el 28-12-2026): https://developer.chrome.com/blog/scroll-triggered-animations
- GSAP — licencia estándar (30-04-2025) y ScrollTrigger: https://gsap.com/community/standard-license/ · https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- GSAP — SplitText: https://gsap.com/docs/v3/Plugins/SplitText/
- Adrian Roselli — no dividir palabras en letras (05-02-2026, act. 01-04-2026; comprobado el 28-12-2026) y contenedores horizontales (01-08-2025): https://adrianroselli.com/2026/02/you-know-what-just-dont-split-words-into-letters.html · https://adrianroselli.com/2025/08/horizontal-scrolling-containers-are-not-a-content-strategy.html
- web.dev — LCP (04-09-2025) y `prefers-reduced-motion`: https://web.dev/articles/lcp · https://web.dev/articles/prefers-reduced-motion
- MDN — `<details>`, `::details-content`, `interpolate-size`, View Transitions: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details · https://developer.mozilla.org/en-US/docs/Web/CSS/interpolate-size · https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API/Using
- Chrome — estilos de `details` (06-11-2024) y animar a `height: auto` (17-09-2024): https://developer.chrome.com/blog/styling-details · https://developer.chrome.com/docs/css-ui/animate-to-height-auto
- NN/g — scrolljacking (06-08-2023), scroll horizontal (27-04-2014), carruseles (2013, rev. 07-08-2026) y carruseles móviles (19-08-2018): https://www.nngroup.com/articles/scrolljacking-101/ · https://www.nngroup.com/articles/horizontal-scrolling/ · https://www.nngroup.com/articles/designing-effective-carousels/ · https://www.nngroup.com/articles/mobile-carousels/
- W3C — WCAG 2.2: 2.3.3 (16-09-2025), 2.2.2, 2.4.11, 1.4.10, 2.5.7: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html · https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html
- MDN — scroll snap (26-02-2026): https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll_snap/Basic_concepts
- Lenis (README): https://github.com/darkroomengineering/lenis
- NN/g — parallax (2019, antigua) y MDN — `DeviceOrientationEvent.requestPermission`: https://www.nngroup.com/articles/parallax-usability/ · https://developer.mozilla.org/en-US/docs/Web/API/DeviceOrientationEvent/requestPermission_static
- Shopify — no esconder el LCP detrás de animaciones; Motion — animación de texto; APG — acordeón: https://shopify.dev/docs/storefronts/themes/best-practices/performance/dont-hide-lcp-image-behind-animations · https://motion.dev/docs/text-animation · https://www.w3.org/WAI/ARIA/apg/patterns/accordion/
- MDN — `<length>` (svh, dvh, lvh) y web.dev — unidades de viewport: https://developer.mozilla.org/en-US/docs/Web/CSS/length · https://web.dev/blog/viewport-units
- Deque axe — `scrollable-region-focusable`, Chrome — scrollers enfocables con teclado y WebAIM — carruseles: https://dequeuniversity.com/rules/axe/html/4.10/scrollable-region-focusable · https://developer.chrome.com/blog/keyboard-focusable-scrollers · https://webaim.org/techniques/carousels/
