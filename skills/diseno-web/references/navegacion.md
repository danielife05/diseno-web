# Navegación — se elige según el giro del negocio

Una barra igual para todos no tiene carácter: la forma de la navegación sale del giro del negocio (una web profesional que vende un teléfono podría llevar algo como una «isla»). Y un panel que no responde nada invade espacio dentro de la página.

La barra «logo a la izquierda + 4-5 enlaces + botón» no es un error de HTML, pero **no hay una navegación por defecto**: se elige según el giro, se escribe en el plano y se justifica.

Fuente de la investigación (informe de agentes, 08-12-2026): NN/g, W3C/WAI, MDN, Chrome for Developers, Apple HIG. Cada afirmación lleva su marca: **[estudio]** hay muestra, **[guía]** lo dice un organismo o autor reconocido, **[inferido]** se deduce y no tiene estudio.

## 1. Regla principal: se innova en la forma, no en el significado ni en el orden

- **[guía]** NN/g, lista de verificación de menús (Laubheimer, 07-06-2024): hay 17 pautas, entre ellas mostrar la ubicación actual, etiquetas claras, submenús por clic y no solo por hover, y **evitar patrones llamativos**. Ley de Jakob (NN/g): lo desconocido cuesta esfuerzo.
- **[estudio]** NN/g (Pernice y Budiu, 2016; 179 usuarios): la navegación **oculta** se usó el 27 % de las veces en escritorio frente al 48 % de la visible; en móvil, el 57 % frente al 86 % de la combinada. Las tareas tardaron al menos 39 % más en escritorio.
- **No existe estudio que mida una «isla» flotante** ni un menú de comandos **[inferido]**: ahí manda el criterio, y se dice.

Entonces la forma de la navegación puede ser propia del negocio (una píldora, un panel, un riel), con estas condiciones:
1. **Los enlaces reales siguen siendo un `<nav>` con una lista de `<a>`**, en el mismo orden en todas las páginas (WCAG 3.2.3).
2. **Si son 5 o menos, se ven siempre**, también en el celular; pueden bajar de alto, no esconderse (§4). Solo con más de 5 se oculta lo que sobra en el celular, con un botón que dice «Menú» (no solo un icono).
3. **Se ve completa sin JavaScript y con movimiento reducido.**
4. **No tapa el contenido ni el foco** (WCAG 2.4.11): `scroll-padding-top` igual a su alto.
5. **Tamaño:** pequeña, opaca (nunca translúcida sobre texto), con 44 px de alto táctil (WCAG 2.5.8 pide 24 px como mínimo; esta skill usa 44).

**Logo y botón de contacto.** El logo se busca arriba a la izquierda; si el menú elegido lo mueve, sigue siendo lo primero al tabular y lleva al inicio. El botón de contacto está siempre a mano, con la forma que pida el giro; la píldora es una más.

## 2. Patrones

| Patrón | Conviene | No conviene | Costo | Respaldo |
|---|---|---|---|---|
| Barra superior visible, 4-5 enlaces | Casi todo; es lo seguro | Más de 7 secciones | CSS | **[estudio]** NN/g 2016 y 2024 |
| Fija o que se oculta al bajar y reaparece al subir | Páginas largas | Barra alta o translúcida; esconderse con 5 enlaces o menos (§4) | CSS `sticky` + JS corto | **[guía]** NN/g 2021: pequeña, opaca, vuelve con poco scroll hacia arriba, 300-400 ms |
| **Píldora flotante / «isla»** | Pocas secciones, y solo si el usuario la elige entre otras (§2b) | Más de 5 ítems; fondo translúcido | CSS + `popover` o JS corto | **[inferido]** sin estudio; Apple HIG la usa en apps |
| Lateral (riel) | Apps y documentación | Landing | CSS | **[guía]** NN/g 2024 |
| Overlay a pantalla completa | Móvil | Escritorio (peor descubribilidad) | `popover` o `dialog` | **[estudio]** NN/g 2016 |
| Menú de comandos (⌘K) | Complemento para quien ya conoce el sitio | Acceso único | JS | **[inferido]**, sin estudio |
| Mega menú | Catálogos grandes (más de 10 categorías) | Sitios chicos | CSS + JS | **[guía]** NN/g 2017, Baymard 2024 |
| Barra inferior en móvil | 3-5 destinos, etiquetas de una palabra | Escritorio | media query | **[guía]** Apple HIG, Android, NN/g 2015 |
| Anclas con scroll-spy | Página larga de un producto | Páginas cortas | CSS o IntersectionObserver | **[guía]** NN/g 2023: rotular «En esta página»; reflejar `aria-current` |
| Nav contextual que cambia por sección | Narrativa de producto | Que cambie el orden o los nombres | `@view-transition` o JS | **[inferido]** |

**Móvil** (NN/g 2016): la navegación visible rinde más que la oculta. Con 5 enlaces o menos se ven; con más, **combinada** (el CTA visible + un botón «Menú» rotulado). Una píldora con más de 5 enlaces puede ir en móvil **plegada** (muestra la página actual y «Menú») y se expande hacia abajo al tocarla.

## 2b. Repertorio de formas

**La píldora no es la salida por defecto**, porque sirve igual para cualquier tema: una píldora oscura centrada, con tres enlaces y un botón, puede ser correcta y seguir siendo la misma de todas las webs. Se eligen 2 o 3 formas de esta tabla que salgan del tema, se describen en el briefing y el usuario escoge.

**Prueba de carácter** [inferido]: si el menú se puede pasar a un negocio de otro giro sin que nadie lo note, es genérico. Es propio cuando la forma sale de un objeto o gesto del tema (los pisos de un edificio, las fichas de un archivo), usa su letra y sus palabras, y el estado activo dice algo del lugar («Estás en el piso 3»). No se encontró un estudio sobre cuándo un menú «se siente genérico».

| Forma | Le va a | No conviene | En el celular | Costo | Respaldo |
|---|---|---|---|---|---|
| **Cuatro esquinas**: un enlace por esquina | Restaurante, moda, estudio | Más de 4 destinos o texto que pase por debajo | Las mismas cuatro esquinas, con palabras cortas | CSS | [práctica] |
| **Marco**: enlaces sobre los bordes de la pantalla | Galería, arquitectura | Lectura larga | Solo el borde inferior | CSS | [práctica] |
| **Texto suelto**, sin caja | Marca sobria, autor | Fondo que cambia mucho | Igual, si son 4 o menos | CSS | [práctica] |
| **Barra partida**: marca al centro | Hotel, joyería, restaurante | Número de enlaces que crece | Marca arriba y los enlaces en una fila debajo; «Menú» solo si son más de 5 | CSS | [práctica] |
| **Índice gigante** a pantalla completa | Editorial, cultura, portafolio | Como único acceso en escritorio: es navegación oculta | Su mejor caso | CSS + `popover` | **[estudio]** en contra de ocultar (§1) |
| **Selector de pisos o ascensor** | Hotel, inmueble, centro comercial, hospital | Si no hay pisos de verdad | Lista de pisos con el dedo | CSS + JS | [práctica] |
| **La escena es el menú**: puntos sobre el objeto | Producto, inmueble, vehículo | Tareas urgentes; sin una lista al lado | Primero la lista | 3D + HTML | [práctica]; sin estudio hallado |
| **Plano o minimapa** | Campus, feria, parque | Quien no conoce el lugar y busca un dato | Lista y plano opcional | SVG + JS | [práctica] |
| **Línea de tiempo** | Historia, itinerario | Contenido sin orden | Lista vertical | CSS | [práctica] |
| **Pestañas de archivador** | Legal, recetario, expediente | Más de 6 | Se desliza, con el corte visible | CSS | [guía] NN/g: no mezclar pestañas de panel con las de navegar |
| **Riel con texto girado** | Museo, arquitectura | Rótulos largos | Pasa a fila horizontal | CSS | **[estudio]** en contra: el texto horizontal se lee 81 % más rápido que el girado. Girar, nunca apilar letras; una palabra |
| **Rueda o dial** | Audio, relojería, gastronomía | Más de 8 opciones o rótulos largos | Medio círculo abajo, o lista | JS | [estudio] solo en menús contextuales, no en webs |
| **Muelle inferior** (*dock*) | App, herramienta | Lectura con muchas secciones | 3 a 5 con rótulo | CSS | [guía] parcial |
| **Cinta de miniaturas** | Fotografía, colección | Cosas que no se distinguen por imagen | Se desliza, con rótulo | CSS | [estudio] débil: en USA.gov muchos no veían que la imagen se podía pulsar |
| **Frase con huecos** («Quiero ir el ___ con ___») | Reservas, cotizador | Como único menú | Una línea por hueco, con `<select>` | JS | [práctica]; hay un A/B de formularios (2010) sin muestra publicada |
| **Lista con foto al pasar** | Destinos, carta, portafolio | Si la foto hace falta para elegir | Miniatura fija junto al texto | CSS | [práctica]; respuesta en 0,1 s y espera de 0,3 a 0,5 s antes de abrir [guía] |
| **Migas que abren** | Catálogo profundo | Página única | El último nivel | CSS + `popover` | [guía] NN/g: complementa, no sustituye |
| **Cajón u hoja** | Filtros, ficha de un elemento | Camino principal entre páginas | Es para celular, con «Cerrar» visible | `dialog` | [guía] NN/g |

**Se puede combinar**, con un solo protagonista: la forma con carácter para recorrer el tema y un botón fijo para la acción principal. Las cinco condiciones de la §1 no cambian. El color que se invierte con el fondo (`mix-blend-mode`) queda fuera: sobre fondos medios no garantiza contraste.

### Cuando el menú es un objeto 3D
- **Lista en HTML, visible y con las mismas opciones**, una por cada zona que se puede tocar. El lienzo solo no se puede leer ni recorrer con teclado. [guía, estándar HTML]
- Todo punto sobre el objeto lleva texto; si se gira arrastrando, hay botones que hacen lo mismo (WCAG 2.5.7).
- Al cambiar sin mover el foco se anuncia con `role="status"` («Piso 3, habitaciones») (WCAG 4.1.3).
- **Pisos:** si cada uno tiene su dirección o ancla, son **enlaces** con `aria-current`; si cambian un panel de la misma vista, **pestañas** verticales con flechas; si el piso es un dato de la reserva, **botones de opción**. [inferido a partir de APG]
- No se obliga a girar el teléfono (WCAG 1.3.4).

### CSS que ayuda (webstatus, 25-12-2026; comprobado el 28-12-2026)
`popover`, `@starting-style` y transiciones en la misma página: se pueden usar. Posición por ancla (el núcleo desde el 13-01-2026, completa desde el 08-12-2026), animación por scroll y transiciones entre páginas (desde el 08-12-2026, solo mismo origen) ya están en todos los navegadores actuales: solo como mejora. `scroll-target-group`/`:target-current` e `interestfor`: solo Chrome y Edge; no depender de ellos.

## 3. Giro → patrón → pestañas → CTA

Casi toda esta tabla es **[inferido]**: solo hay estudios para B2B, contacto y causas sociales. Se dice así en el plano.

| Giro | Patrón | Pestañas, en este orden | CTA fijo | Sobra |
|---|---|---|---|---|
| Producto único (un teléfono, una botella) | La escena es el menú, texto suelto o barra mínima + anclas por escena; la píldora, solo si el usuario la elige | Producto · Características · Especificaciones · Comprar | «Comprar» a la derecha | Blog, equipo |
| Catálogo / tienda | Barra + mega menú; en móvil, barra inferior o combinada | Categorías · Ofertas · Ayuda · Buscar · Carrito | Carrito y búsqueda | Más de 10 ítems por columna (Baymard) |
| Servicios B2B con cotización | Barra visible, dropdown de 2 niveles como máximo | Servicios · Casos · Equipo · Nosotros · Contacto | «Solicitar cotización» a la derecha | Segmentos vagos que se solapan |
| Consultoría / estudio | Barra visible | Servicios · Proyectos · Equipo · Contacto | «Hablemos» | Blog sin actualizar |
| Causa social / ONG | Barra visible con el CTA destacado | Qué hacemos · Impacto · Cómo se usa tu dinero · Participa · Nosotros | **[estudio]** «Donate» visible en toda página; «Contribute» confundió (NN/g 2014) | |
| Marca de consumo con causa (agua con impacto) | Texto suelto, barra partida o marco, según el tema (§2b) | Catálogo · Impacto · Nosotros · Equipo | «Pedir cotización» o «Pedir una caja» | Más de 5 destinos |
| Portafolio personal | Texto mínimo | Proyectos · Sobre mí · Contacto | Correo | Todo lo demás |
| SaaS | Barra con dropdowns | Producto · Soluciones · Precios · Docs | Primario «Empezar», secundario «Contactar ventas» | |
| Hotel, inmueble o edificio | Selector de pisos junto al edificio + marca al centro | Un enlace por piso · Ubicación | «Reservar» siempre visible | Menú de secciones que repita los pisos |
| Negocio local | Barra simple | Servicios · Ubicación y horario · Contacto | Teléfono o mapa | |

Datos con estudio: B2B (NN/g 2016: precio o rango, CTA para hablar con ventas, casos con reto-solución-resultado, equipo con contactos reales); contacto (NN/g 2019: se busca arriba a la derecha o en el pie; se rotula «Contact», no se esconde bajo «Nosotros»); donaciones (NN/g 2014: cerca de 25 % de las portadas no tenía CTA de donar).

## 4. La píldora o «isla»: especificación

**El menú al bajar, con cualquier forma:** con 5 enlaces o menos se ven siempre; puede bajar de alto, no esconderse. Solo con más de 5, en el celular, van tras un botón «Menú» con esa palabra.

Es **una** opción para marcas de producto o de causa con pocas secciones; no es la propuesta por defecto (§2b). Cómo se hace sin romper nada:

- **Semántica:** `<nav aria-label="Principal">` con `<ul>` de `<a>`; la página actual con `aria-current="page"`. El disparador en móvil es un `<button>` con `aria-expanded` y `aria-controls`; no se usa `role="menu"` (APG, patrón de navegación con disclosure). Esc cierra y devuelve el foco al botón.
- **Estados** (la forma es la del negocio; la lógica es la misma):
  - *Reposo en escritorio:* píldora con el logo, los 4 enlaces y el CTA, siempre visibles.
  - *Al bajar:* la regla de arriba; puede bajar de alto. Nada depende del hover.
  - *Móvil:* con 5 enlaces o menos, se ven. Solo con más de 5 van tras un botón «Menú», con esa palabra, que se expande hacia abajo.
- **Sin JavaScript:** la píldora queda desplegada con los enlaces; el compactado y el despliegue son mejora. Con `popover` (Baseline desde enero de 2025, MDN) se puede abrir sin JS, pero el popover no administra el foco: hay que colocarlo justo después del disparador y cerrarlo al perder el foco con un script corto (Roselli, 2026).
- **Salto:** el primer enlace de la página es «Saltar al contenido» (WCAG 2.4.1).
- **Movimiento:** la expansión dura 200-300 ms, solo con `transform` y `opacity`; con `prefers-reduced-motion` aparece sin animar.
- **Contraste:** opaca, con texto de 4,5:1 como mínimo medido sobre su fondo.

## 5. Panel de progreso: no va por defecto

Un panel fijo abajo con la ruta y los kilómetros, puesto como «estado del sistema» (catálogo de interacciones, C.10), ocupa pantalla y no contesta nada; si hace falta depende del giro. La regla:

- **Por defecto no hay panel de progreso.** La orientación la da la navegación (página actual con `aria-current`) y, si hace falta, un indicador mínimo dentro de la escena que lo necesita, no una barra fija.
- **Solo entra si responde una pregunta real del visitante** (¿cuánto falta para mi envío?, ¿en qué paso voy?) y **no tapa contenido**. Vale en dos casos: dentro de la escena que lo necesita, no en una barra fija de todas las páginas; o como una línea fina en una lectura larga (más de 5 minutos), porque ahí sí contesta «cuánto falta».
- Si entra, se escribe en el plano la pregunta que responde y qué visitante la tiene. Si no se puede escribir, sobra.
- Una página de **seguimiento** de un envío (donde el visitante sí pregunta «¿dónde va mi carga?») es el caso defendible; una landing de venta no.

## 6. Revisión de la navegación

- [ ] Pasa la prueba de carácter (§2b) y el usuario escogió la forma entre 2 o 3.
- [ ] El plano dice qué patrón se eligió, por qué es el del giro y qué otra opción se descartó.
- [ ] Los enlaces son un `<nav>` con `<a>` reales, en el mismo orden en todas las páginas.
- [ ] Con 5 enlaces o menos, se ven todos, en escritorio y en móvil, a 44 px de alto y sin cortar palabras. Solo con más de 5, «Menú» rotulado en el celular.
- [ ] La página actual está marcada (`aria-current`) y se distingue sin color.
- [ ] Opaca, no tapa el foco (`scroll-padding-top`), 44 px táctiles.
- [ ] «Saltar al contenido», Tab con foco visible, Esc cierra, `prefers-reduced-motion`.
- [ ] Sin JavaScript se ve entera.
- [ ] No hay panel de progreso fijo si no responde a una pregunta del visitante.
- [ ] Se midió su alto y que no tapa contenido a 375 y 1366 px.

## Fuentes de la §2b
Abiertas el 25-12-2026, salvo lo que se indica.
- Esquinas: https://speckyboy.com/out-of-the-way-corner-navigation-in-web-design/ · Pestañas: https://www.nngroup.com/articles/tabs-used-right/ · Migas: https://www.nngroup.com/articles/breadcrumbs/ · Hoja inferior: https://www.nngroup.com/articles/bottom-sheet/ · Tiempos al pasar el mouse: https://www.nngroup.com/articles/timing-exposing-content/
- Texto girado: Yu y otros, Journal of Vision, 2010 (leídos resumen e introducción): https://legge.dl8.umn.edu/sites/legge.psych.umn.edu/files/2020-08/Yu%20Park%20Gerold%20Legge%202010%20Comparing%20reading%20speed%20for%20horizontal%20and%20vertical%20English%20text.pdf
- Menús circulares: resumen de Buxton sobre Kurtenbach (1993, 36 personas): https://www.billbuxton.com/PieMenus.html. El original de Callahan (1988) no se abrió.
- Miniaturas (USA.gov, 2010): https://www.nngroup.com/articles/usability-testing-usa-gov-mega-menus/ · Frase con huecos (2010, sin muestra publicada): https://www.lukew.com/ff/entry.asp?1007
- Lienzo: https://html.spec.whatwg.org/multipage/canvas.html · WCAG 2.2: https://www.w3.org/TR/WCAG22/ · Pestañas y opciones: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/ y https://www.w3.org/WAI/ARIA/apg/patterns/radio/ · Soporte: https://webstatus.dev/

## Lo que no se encontró (no se afirma)

- Estudio sobre puntos en una escena 3D como menú, ni ejemplos vivos comprobados de las formas sin enlace en la §2b.
- Estudio con muestra sobre píldora flotante, menú de comandos o navegación por escenas.
- Fuentes primarias para SaaS, portafolio y negocio local (esas filas son práctica de diseño).
- «Dynamic Island» en la web: solo componentes de Framer, sin abrir.
