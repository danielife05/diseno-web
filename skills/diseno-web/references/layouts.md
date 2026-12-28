# Layouts: cinco formas de organizar una pantalla

Complementa las «formas de sección» de `interacciones.md` §A con la **estructura de la rejilla**: cómo se reparte el espacio y en qué orden se lee. Cada layout dice cuándo sí, cuándo no, con qué técnica, cómo se comporta en móvil y qué costo tiene.

Evidencia: [SÓLIDA] documentación oficial o dos fuentes independientes; [MIXTA] guía de proveedor o de un profesional sin medición; [PRACTICANTE] criterio de profesional reconocido; [INFERIDO] deducido por esta skill, sin comprobar. Soporte de navegadores comprobado el 18-12-2026.

## Cómo elegir

| Layout | Úsalo cuando… | Costo |
|---|---|---|
| **Bento grid** | hay 4 a 8 capacidades o datos de **importancia desigual** y una debe dominar | 🟢 bajo (CSS) |
| **Split screen** | dos mitades hacen trabajos distintos: un mensaje y su prueba, o un objeto que acompaña a un texto largo | 🟢 bajo; 🟡 si una mitad queda fija |
| **Masonry** | hay imágenes de proporciones distintas que se exploran, no se leen en orden | 🟡 medio (soporte nativo limitado) |
| **Hero full bleed** | hay un objeto o una foto **propia** que es la primera impresión | 🟡 medio (peso y LCP) |
| **Editorial asimétrico** | el contenido cuenta algo (portafolio, caso, revista) y hay un titular con peso | 🟢 bajo; el riesgo es de accesibilidad, no de coste |

Reglas que valen para todos, y que no se relajan por usar un layout «de moda»:
- **El DOM va en el orden en que se debe leer y tabular.** Lo que reordena solo lo visual (`order`, `grid-area`, `grid-auto-flow: dense`, `flex-direction: *-reverse`) no cambia el orden de lectura ni el del tabulador, y rompe WCAG 1.3.2 y 2.4.3 si el significado depende del orden. Se arregla cambiando el HTML, no solo el CSS. [SÓLIDA] (MDN, WCAG 2.2)
- **Móvil primero**: se diseña a 375 px y el layout «de escritorio» es la ampliación. Reflow a 320 px sin scroll horizontal (WCAG 1.4.10). [SÓLIDA]
- Ningún layout se repite dos veces seguidas en el guion, y el layout se elige por lo que el contenido necesita, no por parecer actual.

## 1. Bento grid

**Qué logra.** Ordena la atención con celdas desiguales: una dominante y varias de apoyo. Lo que cuenta es la jerarquía, no las cajas.

**Cuándo sí.** 4 a 8 capacidades de importancia desigual · un conjunto cerrado · una cifra o imagen que pesa más que el resto.
**Cuándo no.** Todo pesa igual · contenido largo que se lee de corrido · un feed que crece.

**Técnica y soporte** (comprobado el 18-12-2026). CSS Grid con `grid-template-areas`; los componentes de cada celda con container queries; `subgrid` si las celdas comparten filas. Subgrid: Chrome 117, Safari 16, Firefox 71 (94,7 % de uso global); container queries: Chrome 106, Safari 16, Firefox 110 (96 %). [SÓLIDA] (caniuse)

**Receta.** Una celda hero de 2×2, dos o tres de 2×1 y cuatro a seis de 1×1; máximo tres proporciones. El espacio entre celdas, parecido al radio de las esquinas. [MIXTA] (guía de un proveedor, 16-09-2026)
```css
.bento { display: grid; gap: 12px; grid-template-columns: 1fr; }          /* 375 px: una columna */
@media (min-width: 640px) {
  .bento { grid-template-columns: repeat(4, minmax(0, 1fr));
           grid-template-areas: "a a b c" "a a d d"; }
  .t1 { grid-area: a; }  .t2 { grid-area: b; }
}
```
`minmax(0, 1fr)` evita que un hijo ancho ensanche la columna. [MIXTA]

**Orden de lectura y accesibilidad.** El HTML ya está en orden de prioridad: la celda hero primero. Las áreas se aplican **solo en escritorio**; en móvil no se usa `order`. Esto **corrige la receta anterior del catálogo**, que reordenaba con `order` y `dense`. [SÓLIDA] (MDN: son solo visuales)

**Móvil.** Una columna desde 375 px; cuatro desde ~640 px. Reflow a 320 px.

**Costo y rendimiento.** Solo CSS. Una entrada escalonada con `opacity` y `transform`, nunca animando el tamaño de las celdas.

**Alternativa / fallback.** Sin `grid-template-areas` se ve una columna en el mismo orden: sigue siendo legible. Con movimiento reducido no hay entrada escalonada.

**Lo que lo vuelve de plantilla.** Todas las celdas del mismo peso y con el mismo borde y sombra: «inventario en lugar de argumento». Prueba: cada tamaño se justifica en una frase; si no, se iguala o se quita. [MIXTA]

## 2. Split screen

**Qué logra.** Dos mitades con funciones distintas: lo que se dice y lo que lo prueba. Variantes: 50/50 fijo, una mitad que queda fija y la otra que se desplaza, o un divisor que el usuario mueve.

**Cuándo sí.** Un objeto que acompaña a un texto largo · antes y después · dos públicos con un camino cada uno.
**Cuándo no.** Dos mensajes que compiten por la atención · en móvil, una mitad fija al lado · un texto largo en una mitad angosta.

**Técnica y soporte** (comprobado el 18-12-2026). `grid-template-columns: 1fr 1fr` y, para la mitad fija, `position: sticky` con `top` distinto de `auto`. **Falla si un ancestro tiene `overflow` hidden, auto o scroll.** Es la causa más común de «el sticky no pega». [SÓLIDA] (MDN, 26-07-2026) Divisor movible: patrón *Window Splitter* de WAI-ARIA APG (`role="separator"`, `aria-valuenow/min/max`, flechas, Home y End). [SÓLIDA]

**Receta.** Desde ~768 px (parámetro de esta skill): dos columnas; la mitad fija con `align-self: start; position: sticky; top: 0; height: 100svh`. El contenido de esa mitad cambia solo con `opacity`. [INFERIDO]

**Orden de lectura y accesibilidad.** El DOM es el mismo orden que la pila móvil. Una mitad fija puede tapar el elemento enfocado (WCAG 2.4.11): se arregla con `scroll-padding` en el contenedor que se desplaza. Reflow a 320 px (1.4.10). [SÓLIDA] (W3C)

**Móvil.** No hay mitades lado a lado. Si es el **objeto que persiste**, sigue fijo pero arriba, y el texto pasa por debajo. Si es solo una imagen de apoyo, **se apila y no se fija**. Va primero la mitad del mensaje principal; la regla de esta skill es texto primero, salvo que el objeto sea la prueba. [INFERIDO]

**Costo y rendimiento.** Bajo si es solo CSS. Con una mitad fija que cambia de contenido, medir el costo por cuadro.

**Alternativa / fallback.** Sin sticky, las dos mitades se apilan y la página se lee entera.

**Lo que lo vuelve de plantilla.** 50/50 con foto de stock y texto centrado, siempre con las mismas proporciones, en toda la página. [INFERIDO]

## 3. Masonry

**Qué logra.** Una rejilla de alturas desiguales sin huecos, para contenido visual que se explora.

**Cuándo sí.** Imágenes de proporciones variadas · tarjetas de altura desigual · exploración sin orden.
**Cuándo no.** Contenido que se lee en orden (pasos, rankings) · cuando el orden del tabulador importa · pocos elementos (una rejilla normal basta).

**Técnica y soporte** (comprobado el 18-12-2026). **El masonry nativo todavía no es seguro de usar sin alternativa.**
- `display: grid-lanes` funciona en Safari (desde la versión 26.4, anunciada el 24-03-2026). En Chrome y Edge está desactivado por defecto desde la 140, sin versión estable anunciada; en Firefox, desactivado. Uso global ≈ 11 %. MDN lo marca como experimental y sin Baseline (27-08-2026). [SÓLIDA] (caniuse, WebKit, MDN)
- El nombre de la propiedad de tolerancia ha cambiado varias veces y las fuentes de WebKit no coinciden: **no depender de ella**. [SÓLIDA] / no verificado cuál es el nombre vigente

**Receta.** Base con columnas CSS (`column-width: 220px; column-gap: 12px`, `break-inside: avoid` en cada elemento) y mejora progresiva:
```css
@supports (display: grid-lanes) {
  .m { display: grid-lanes; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; }
}
```
El polyfill de JavaScript solo si `CSS.supports` falla. [SÓLIDA] (WebKit) / la receta de columnas CSS es [INFERIDO]

**Orden de lectura y accesibilidad.** Las columnas CSS recorren cada columna de arriba abajo; `grid-lanes` recorre por carril visible. WebKit avisa de que **cambia el orden del foco con Tab**, y un valor de tolerancia mal puesto lo hace saltar. Criterios: 2.4.3 y 1.3.2; 2.4.11 si hay cabecera fija. [SÓLIDA]

**Móvil.** Con `column-width: 220px` o `minmax(220px, 1fr)` la receta da **una** columna a 375 px; dos columnas solo con un ancho mínimo de ~150 px y tarjetas que lo toleren. [INFERIDO]

**Costo y rendimiento.** Cada imagen con `width` y `height` o `aspect-ratio`: sin eso la rejilla salta al cargar (CLS ≤ 0,1). [SÓLIDA] (web.dev)

**Alternativa / fallback.** Columnas CSS, o una rejilla normal con alturas fijas por fila.

**Lo que lo vuelve de plantilla.** Un muro de fotos de stock sin mensaje ni orden. [INFERIDO]

## 4. Hero full bleed

**Qué logra.** Una imagen o un vídeo a sangre con el titular encima: la primera impresión es el producto.

**Cuándo sí.** Hay un objeto real que mostrar · el titular cabe en dos líneas · la foto es propia.
**Cuándo no.** Stock genérico · frase larga sobre una zona de detalle · un dato clave que el recorte deja fuera.

**Técnica y soporte** (comprobado el 18-12-2026). `<picture>` con `<source media="(width < 800px)">` para otro recorte en móvil. [SÓLIDA] (MDN, 06-11-2025) La imagen principal con `fetchpriority="high"`, `width` y `height`, y **nunca** `loading="lazy"`. [SÓLIDA] (web.dev) Alto con `min-height: 100svh` (no `height` ni `100vh`, para que el texto no se corte con zoom; `animacion.md`).

**Receta.** Imagen: la que es el LCP con prioridad alta. Vídeo: el `poster` precargado (`<link rel="preload" as="image" fetchpriority="high">`), `muted loop playsinline`, sin pista de audio, WebM primero y MP4 después. [SÓLIDA] (web.dev) Legibilidad: texto sobre imagen con degradado debajo del texto y **medido** (4,5:1 el normal, 3:1 el grande ≥ 24 px o 18,5 px en negrita) contra la zona más parecida al texto, en 375 y 1366 y en el peor cuadro del vídeo. [SÓLIDA] (WCAG 1.4.3, técnica F83) / el degradado como remedio es [INFERIDO]

**Orden de lectura y accesibilidad.** Un vídeo de fondo de más de 5 s necesita un control de pausa (WCAG 2.2.2). A 200 % de zoom el texto no se corta con `100svh` (1.4.4). [SÓLIDA] / lo del zoom, [INFERIDO]

**Móvil.** Recorte propio por `<picture>`; titular de dos líneas; el objeto no queda tapado por el texto.

**Costo y rendimiento.** Es el LCP de la página: ≤ 2,5 s medido. **No hay una cifra oficial de peso máximo del hero**: se mide en el dispositivo objetivo y se anota. No verificado como número. Con movimiento reducido, solo el póster. [MIXTA] CLS: dimensiones o `aspect-ratio` fijos.

**Alternativa / fallback.** Sin JS ni vídeo, la imagen del póster con el mismo titular en HTML.

**Lo que lo vuelve de plantilla.** Foto de stock, título centrado, degradado oscuro y dos botones. [INFERIDO]

## 5. Editorial asimétrico

**Qué logra.** Una rejilla de 12 columnas con **una rotura a propósito**: da ritmo y deja una cosa dominando.

**Cuándo sí.** Contenido con relato (portafolio, caso, revista) · imágenes de tamaños distintos · un titular con peso.
**Cuándo no.** Formularios, preguntas frecuentes, precios · cuando todo es igual de importante · solapes sobre texto largo.

**Técnica y soporte** (comprobado el 18-12-2026). Colocación por líneas explícitas; el solape se logra poniendo dos elementos en las mismas celdas y ordenándolos con `z-index`. [SÓLIDA] (MDN, 07-11-2025) `reading-flow` (Chrome y Edge 137; Firefox y Safari no; uso ≈ 73 %): **solo como mejora, nunca como arreglo** del orden. [SÓLIDA] (caniuse, MDN)

**Receta.** 12 columnas desde ~900 px; texto en 5 o 6 columnas (≈ 60 caracteres por línea); imagen en 6 o 7 columnas desplazada una fila; a 375 px, una columna con márgenes de 16 a 20 px y sin solapes. [INFERIDO] La medida de 45 a 75 caracteres ya está en `tipografia-y-comunicacion.md`.

**Orden de lectura y accesibilidad.** WCAG 1.3.2 y 2.4.3 (la técnica F1 marca como fallo que el CSS cambie el significado; C27 pide que el DOM coincida con lo visual); 1.4.3 si el texto va sobre imagen; 1.4.10. Se cambia el HTML, no solo el CSS, y se prueba con Tab. [SÓLIDA] (W3C, MDN)

**Móvil.** Una columna, sin solapes: la asimetría se traduce a ritmo vertical (tamaños de imagen y espacios distintos), no a desplazamientos laterales.

**Costo y rendimiento.** Bajo. Imágenes con `width` y `height`; entradas escalonadas solo con `transform` y `opacity`.

**Alternativa / fallback.** Sin soporte de líneas explícitas, una columna con el mismo orden de lectura.

**Lo que lo vuelve de plantilla.** «Asimetría» con desplazamientos al azar, una tarjeta girada sin criterio, o todas las secciones centradas. Se mantiene un ritmo claro: una rotura por pantalla, no cinco. [INFERIDO]

## No encontrado o no verificado

- Peso objetivo del hero y del póster: ninguna fuente oficial da una cifra; se mide.
- Nombre vigente de la propiedad de tolerancia de `grid-lanes` y su estado exacto en Firefox.
- Intención de publicar `grid-lanes` en Chrome estable: sin entrada en chromestatus al consultar.
- Algunas fuentes de proveedores solo se leyeron en el resumen del buscador (split screen y masonry); lo que dependía de ellas va como [MIXTA] o [INFERIDO].

## Fuentes
- WebKit — «Introducing CSS Grid Lanes» (19-12-2025): https://webkit.org/blog/17660/introducing-css-grid-lanes/
- WebKit — «When will CSS Grid Lanes arrive?» (22-01-2026): https://webkit.org/blog/17758/when-will-css-grid-lanes-arrive-how-long-until-we-can-use-it/
- Chrome for Developers — masonry (actualizado 13-02-2026): https://developer.chrome.com/blog/masonry-update
- MDN — Grid lanes (27-08-2026): https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Grid_lanes
- caniuse — grid-lanes, subgrid, container queries, reading-flow (consultado 18-12-2026): https://caniuse.com/css-grid-lanes · https://caniuse.com/css-subgrid · https://caniuse.com/css-container-queries
- MDN — `reading-flow` (10-11-2026): https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/reading-flow
- MDN — Grid layout y accesibilidad: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Accessibility
- MDN — `position` (sticky, 26-07-2026): https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position
- MDN — imágenes responsivas y `<picture>` (06-11-2025): https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images
- MDN — colocación por líneas (07-11-2025): https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Grid_layout_using_line-based_placement
- W3C — WCAG 2.2, comprender 1.3.2, 2.4.3, 2.4.11, 1.4.10, 1.4.3, 2.2.2: https://www.w3.org/WAI/WCAG22/Understanding/
- W3C — técnica F83: https://www.w3.org/WAI/WCAG22/Techniques/failures/F83
- WAI-ARIA APG — Window Splitter: https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter/
- web.dev — optimizar LCP (31-03-2025) y CLS (07-02-2025): https://web.dev/articles/optimize-lcp · https://web.dev/articles/optimize-cls
- SetProduct — guía de bento grid (16-09-2026, [MIXTA]): https://www.setproduct.com/blog/bento-grid-layout-design-guide

## Franjas y recortes: por qué una foto grande se ve pixelada

Con `object-fit: cover`, una foto panorámica dentro de una caja alta se dibuja al alto de la caja: su ancho real es **alto × proporción**, no el ancho de la caja. Si `sizes` dice el ancho de la caja, el navegador baja una versión pequeña y la estira (pasó en una web real: pedía 900 px para una foto dibujada a 1450). `sizes` se calcula con el alto y la proporción, y los `widths` llegan al doble para pantallas densas. Se comprueba con `img.currentSrc` en una pantalla a 1,5 o 2. [SÓLIDA] (medido)
