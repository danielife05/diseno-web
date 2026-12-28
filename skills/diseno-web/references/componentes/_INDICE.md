# Catálogo de componentes — índice por función

155 componentes de **Inspira UI** (MIT; ver `NOTICE.md`) traducidos a técnicas sin framework y juzgados con las reglas de esta skill: ✅ 31 · ⚠️ 87 · ❌ 37. No se copia código: cada fila dice qué hace el efecto, cómo se logra y qué condición exige.

## Las 13 reglas del catálogo

1. Nada depende de pasar el cursor; en táctil hay otra forma.
2. Con movimiento reducido hay alternativa y todo se lee.
3. Nada gira o flota sin fin: 5 s como máximo o con pausa.
4. El costo se justifica: 3D y postproceso solo para el objeto protagonista.
5. Sale de la idea de la página; ni cajas iguales, ni cristal o degradado violeta porque sí.
6. El texto real está en el HTML y se lee desde el principio.
7. El contraste se mide en el peor cuadro.
8. Una sola escena de ese tipo y, si se fija, 300 vh como máximo.
9. La letra gigante, solo en la portada, el momento cumbre y el cierre.
10. Teclado, foco visible y 44 px.
11. Nada experimental como base.
12. Datos, citas y logos reales y con permiso, o marcados «de ejemplo».
13. El sonido empieza apagado.

**Cómo se usa.** En el guion (paso 3) y en las interacciones (paso 5), se busca por la **función** que la escena necesita, no por el nombre. ✅ se puede usar; ⚠️ solo si se cumple su condición (se anota en el plano); ❌ no se usa (rompe una regla). El detalle de cada fila y las recetas están en el archivo indicado.

**Además de este catálogo:** parallax, reveal de texto, pinned scroll, expand y scroll horizontal están en `references/animaciones-scroll.md`; gooey blob, cursor swarm, ink fill y cartas arrastrables en `references/efectos.md`; los layouts (bento, split screen, masonry, hero full bleed, editorial asimétrico) en `references/layouts.md`.

**Lo que este catálogo no cubre** (revisado con los 155 títulos): escenas fijadas con progreso, scroll horizontal, vídeo o cuadros movidos por el scroll, parallax por scroll (el único parallax, Parallax Float, reacciona al cursor) y juegos propiamente dichos (solo hay un Tetris decorativo y «rascar para revelar»). Esas formas están en `references/interacciones.md` §A y §B, y el objeto 3D que persiste en `references/objetos-3d.md`. Para «juegos» y «cambiar la dinámica con el scroll», este catálogo es un complemento, no la fuente principal.

**Atajos:** carruseles y galerías → `explorar` · juegos y descubrimiento → `jugar` · cambiar la dinámica con el scroll → `scroll` · inmersión con elementos dinámicos → `portada` y `ambiente` · mostrar un producto → `producto`.

## portada — Atraer en los primeros segundos (10)

- ✅ **Lamp Effect** · CSS — Conos de luz y línea brillante se abren una vez sobre un título → `fondos-e-inmersion.md`
- ✅ **Letter Pullup** · CSS — Las letras del titular suben una tras otra desde una línea… → `texto-botones-y-cursores.md`
- ⚠️ **Liquid Logo** · WebGL — Logo o imagen con efecto líquido y refractivo animado con… → `tarjetas-carruseles-y-3d.md`
- ⚠️ **Logo Origami** · CSS — Logo que se pliega y gira como origami → `tarjetas-carruseles-y-3d.md`
- ⚠️ **Particle Image** · Canvas 2D — Imagen que se descompone en partículas que reaccionan al cursor → `varios-efectos-y-formularios.md`
- ⚠️ **Typewriter Text** · JS corto — Texto que se escribe letra por letra con cursor parpadeante;… → `texto-botones-y-cursores.md`
- ❌ No se usan: Cosmic Portal, HTML ASCII, HTML Blaze, HTML Liquid

## ambiente — Fondo y atmósfera (40)

- ✅ **Pattern Background** · CSS — Trama de cuadrícula o puntos con máscara elíptica, a veces… → `fondos-e-inmersion.md`
- ✅ **Scales** · CSS — Patrón de líneas repetidas, diagonales, horizontales o… → `varios-efectos-y-formularios.md`
- ⚠️ **Animate Grid** · CSS — Cuadrícula de tarjetas inclinada en perspectiva, con sombra y… → `varios-efectos-y-formularios.md`
- ⚠️ **Aurora Background** · CSS — Manchas de color suaves que derivan despacio tras el contenido → `fondos-e-inmersion.md`
- ⚠️ **Flickering Grid** · Canvas 2D — Cuadrícula de cuadritos que parpadean al azar, como textura → `fondos-e-inmersion.md`
- ⚠️ **Float** · CSS — Objeto que flota con movimiento orgánico continuo en posición… → `varios-efectos-y-formularios.md`
- ⚠️ **Glowing Effect** · JS corto — Brillo en el borde de las tarjetas según la cercanía del… → `varios-efectos-y-formularios.md`
- ⚠️ **Liquid Background** · WebGL — Fondo fluido en WebGL que responde al puntero → `fondos-e-inmersion.md`
- ⚠️ **Liquid Glass Effect** · CSS — Panel de cristal que refracta y distorsiona lo que hay detrás,… → `tarjetas-carruseles-y-3d.md`
- ⚠️ **Marquee** · CSS — Cinta de contenido en bucle, horizontal o vertical, con pausa… → `varios-efectos-y-formularios.md`
- ⚠️ **Neural Background** · WebGL — Shader fluido tipo red neuronal, con tono y saturación… → `fondos-e-inmersion.md`
- ⚠️ **Orbit** · CSS — Contenido que gira en órbita circular con radio, duración y… → `tarjetas-carruseles-y-3d.md`
- ⚠️ **Parallax Float** · JS corto — Capas flotantes con distinta profundidad según la posición del… → `varios-efectos-y-formularios.md`
- ⚠️ **Path Marquee** · JS corto — Contenido repetido que sigue un trazo SVG, frena con el cursor… → `varios-efectos-y-formularios.md`
- ⚠️ **Progressive Blur** · CSS — Capas de desenfoque creciente hacia un borde, para dar… → `varios-efectos-y-formularios.md`
- ⚠️ **Ribbon Background** · WebGL — Cintas translúcidas en capas con colores, ángulo y velocidad… → `fondos-e-inmersion.md`
- ⚠️ **Ripple** · CSS — Anillos concéntricos que pulsan detrás de un elemento → `fondos-e-inmersion.md`
- ⚠️ **Shader Toy Viewer** · WebGL — Renderiza shaders GLSL de ShaderToy con uniformes y pausa… → `varios-efectos-y-formularios.md`
- ⚠️ **Silk Background** · WebGL — Movimiento de tela de seda con un shader ajustable en tono y… → `fondos-e-inmersion.md`
- ⚠️ **Singularity Background** · WebGL — Shader de fondo, sin más detalle en la documentación, sensible… → `fondos-e-inmersion.md`
- ⚠️ **Snowfall Background** · CSS — Copos de nieve que caen sin parar (100 por defecto) → `fondos-e-inmersion.md`
- ⚠️ **Stars Background** · CSS — Estrellas en capas con paralaje por puntero y bucle vertical… → `fondos-e-inmersion.md`
- ⚠️ **Warp Background** · CSS — Rejilla 3D en perspectiva como túnel, con haces de color → `fondos-e-inmersion.md`
- ❌ No se usan: Black Hole Background, Border Beam, Bubbles Background, Falling Stars Background, Glow Border, HTML Cloth, HTML in Canvas, Light Speed, Meteors, Neon Border, Particle Whirlpool, Particles Background, Sparkles, Stractium Background, Thunderstorm Background, Vortex Background, Wavy Background

## texto — Revelar o enfatizar texto (29)

- ✅ **Box Reveal** · JS corto — Una caja de color cubre el titular o la imagen y se retira,… → `texto-botones-y-cursores.md`
- ✅ **Highlight Text** · JS corto — Barrido de color detrás del texto, en una dirección, como un… → `texto-botones-y-cursores.md`
- ✅ **Media Text** · JS corto — Imagen o vídeo que aparece entre dos fragmentos de una frase → `varios-efectos-y-formularios.md`
- ✅ **Text Generate Effect** · CSS — Las palabras de una frase aparecen una a una con fundido, al… → `texto-botones-y-cursores.md`
- ✅ **Text Highlight** · JS corto — El fondo de una frase se rellena de color y, al terminar, el… → `texto-botones-y-cursores.md`
- ✅ **Text Reveal** · JS corto — El texto entra palabra por palabra o línea por línea, subiendo… → `texto-botones-y-cursores.md`
- ✅ **Underline Text** · CSS — Subrayado que aparece creciendo, para marcar que ese texto se… → `texto-botones-y-cursores.md`
- ⚠️ **3D Text** · CSS — Titular con contorno y sombras duras apiladas que le dan volumen → `texto-botones-y-cursores.md`
- ⚠️ **Blur Reveal** · JS corto — Bloque que pasa de borroso y transparente a nítido, subiendo… → `texto-botones-y-cursores.md`
- ⚠️ **Breathing Text** · CSS — Los ejes de una fuente variable (peso, ancho) oscilan en… → `texto-botones-y-cursores.md`
- ⚠️ **Container Text Flip** · JS corto — Una palabra de la frase cambia cada pocos segundos y el… → `texto-botones-y-cursores.md`
- ⚠️ **Encrypted Text** · JS corto — Texto que parte como caracteres al azar y se «descifra» al… → `texto-botones-y-cursores.md`
- ⚠️ **Flip Words** · JS corto — Una palabra de la frase se voltea por otra de una lista cada… → `texto-botones-y-cursores.md`
- ⚠️ **Hyper Text** · JS corto — Las letras se mezclan con caracteres al azar al pasar el… → `texto-botones-y-cursores.md`
- ⚠️ **Letter Swap** · CSS — Al pasar el cursor, cada letra sube y la reemplaza una copia… → `texto-botones-y-cursores.md`
- ⚠️ **Line Shadow Text** · CSS — Titular con una sombra de rayas diagonales detrás, que puede… → `texto-botones-y-cursores.md`
- ⚠️ **Radiant Text** · CSS — Un destello de luz recorre el texto de lado a lado → `texto-botones-y-cursores.md`
- ⚠️ **Screw Text** · CSS — Al pasar el cursor, cada letra gira en 3D y muestra una… → `texto-botones-y-cursores.md`
- ⚠️ **Spinning Text** · CSS — Texto sobre un círculo que gira sin parar, como un sello → `texto-botones-y-cursores.md`
- ⚠️ **Text Glitch** · CSS — Texto con copias de color desfasadas que tiemblan, en bucle o… → `texto-botones-y-cursores.md`
- ⚠️ **Text Hover Effect** · JS corto — Palabra enorme solo con contorno, con un degradado que sigue… → `texto-botones-y-cursores.md`
- ⚠️ **Variable Letter Text** · CSS — Al pasar el cursor, cada letra cambia los ejes de una fuente… → `texto-botones-y-cursores.md`
- ⚠️ **Variable Text** · JS corto — Los ejes de la fuente variable reaccionan a la distancia del… → `texto-botones-y-cursores.md`
- ⚠️ **Video Text** · JS corto — Letras grandes que muestran un video por dentro → `fondos-e-inmersion.md`
- ❌ No se usan: Colourful Text, Focus, HTML Chromatic, Morphing Text, Sparkles Text

## scroll — Cambiar la dinámica de la página con el scroll (8)

- ✅ **Card Stack** · CSS — Tarjetas que se apilan al bajar; las tapadas se encogen un poco → `tarjetas-carruseles-y-3d.md`
- ✅ **Container Scroll** · CSS — Contenedor de producto que se endereza, escala y sube según el… → `varios-efectos-y-formularios.md`
- ✅ **Scroll Swap Text** · CSS — Dos textos se intercambian con un desplazamiento vertical… → `texto-botones-y-cursores.md`
- ✅ **Text Scroll Reveal** · CSS — Un párrafo se ilumina palabra por palabra al bajar, de tenue a… → `texto-botones-y-cursores.md`
- ✅ **Timeline** · CSS — Línea de tiempo con títulos pegajosos y un hilo que se llena… → `varios-efectos-y-formularios.md`
- ✅ **Tracing Beam** · CSS — Línea vertical junto al contenido con un trazo degradado que… → `varios-efectos-y-formularios.md`
- ⚠️ **Scroll Island** · JS corto — Cápsula fija «isla» con progreso de lectura y número animado,… → `varios-efectos-y-formularios.md`
- ❌ No se usan: HTML Drag

## explorar — Carruseles, galerías, comparadores y pestañas (11)

- ✅ **Animated Tabs** · JS corto — Pestañas con píldora activa que se desliza y contenido apilado → `varios-efectos-y-formularios.md`
- ✅ **Apple Card Carousel** · JS corto — Carrusel horizontal de tarjetas grandes con imagen que carga… → `tarjetas-carruseles-y-3d.md`
- ✅ **Compare** · JS corto — Comparador de dos contenidos con deslizador y autoplay opcional → `varios-efectos-y-formularios.md`
- ⚠️ **Circular Gallery** · CSS — Elementos en círculo que giran sin parar y se detienen al… → `varios-efectos-y-formularios.md`
- ⚠️ **Cube Carousel** · JS corto — Cuatro piezas puestas como las paredes de una caja, que se… → `tarjetas-carruseles-y-3d.md`
- ⚠️ **Expandable Gallery** · CSS — Tiras de imágenes que se ensanchan al pasar el cursor → `varios-efectos-y-formularios.md`
- ⚠️ **Images Slider** · JS corto — Slider de imágenes a pantalla completa con teclado, autoplay y… → `varios-efectos-y-formularios.md`
- ⚠️ **Morphing Tabs** · JS corto — Pestañas «gooey»: la píldora activa se funde y se estira entre… → `varios-efectos-y-formularios.md`
- ❌ No se usan: 3D Carousel, Bending Gallery, Infinite Grid

## jugar — Descubrir, rascar, clicar, arrastrar, premiar (7)

- ⚠️ **Confetti** · Canvas 2D — Ráfaga de confeti en canvas con ángulo, dispersión, gravedad y… → `varios-efectos-y-formularios.md`
- ⚠️ **Images Badge** · CSS — Insignia con carpeta y texto cuyas imágenes asoman y se abren… → `varios-efectos-y-formularios.md`
- ⚠️ **Interactive Grid Pattern** · JS corto — Cuadrícula cuyas celdas se encienden al pasar el cursor → `fondos-e-inmersion.md`
- ⚠️ **Scratch To Reveal** · Canvas 2D — Capa opaca que se rasca con cursor o dedo para revelar lo de… → `varios-efectos-y-formularios.md`
- ⚠️ **SVG Mask** · JS corto — Máscara que revela una segunda capa en un círculo que sigue al… → `varios-efectos-y-formularios.md`
- ⚠️ **Tetris** · JS corto — Bloques de Tetris que caen y se eliminan al hacer clic → `fondos-e-inmersion.md`
- ⚠️ **Text Reveal Card** · JS corto — Tarjeta con un texto oculto que se descubre al mover el cursor… → `texto-botones-y-cursores.md`

## producto — Mostrar un objeto: mockups, 3D, tarjetas (16)

- ✅ **iPhone Mockup** · CSS — Marco de iPhone en SVG que enmarca una captura o un vídeo → `tarjetas-carruseles-y-3d.md`
- ✅ **Safari Mockup** · CSS — Marco de ventana de Safari en SVG con barra de URL y captura… → `tarjetas-carruseles-y-3d.md`
- ⚠️ **3D Card Effect** · JS corto — Tarjeta que se inclina en perspectiva y adelanta sus capas… → `tarjetas-carruseles-y-3d.md`
- ⚠️ **Animated List** · CSS — Lista que entra ítem por ítem con retardo, tipo notificaciones → `varios-efectos-y-formularios.md`
- ⚠️ **Bento Grid** · CSS — Cuadrícula de celdas de tamaños distintos, cada una con su… → `varios-efectos-y-formularios.md`
- ⚠️ **Book** · CSS — Libro 3D con tamaño, color y sombra configurables, fijo o con… → `varios-efectos-y-formularios.md`
- ⚠️ **Card Spotlight** · JS corto — Foco de luz radial que sigue al cursor sobre la tarjeta → `tarjetas-carruseles-y-3d.md`
- ⚠️ **Direction Aware Hover Card** · JS corto — Imagen con capa de texto que entra por el lado por donde llega… → `tarjetas-carruseles-y-3d.md`
- ⚠️ **Dither Shader** · WebGL — Tramado ordenado (dithering) en tiempo real sobre una imagen,… → `varios-efectos-y-formularios.md`
- ⚠️ **Fey Cards** · JS corto — Pila de tarjetas con imagen que se intercambian en capas al… → `tarjetas-carruseles-y-3d.md`
- ⚠️ **Flip Card** · CSS — Tarjeta que gira 180 grados en X o en Y para mostrar el reverso → `tarjetas-carruseles-y-3d.md`
- ⚠️ **Floating Card** · JS corto — Tarjeta con inclinación 3D en perspectiva y capas a distinta… → `tarjetas-carruseles-y-3d.md`
- ⚠️ **Glare Card** · JS corto — Reflejo de brillo que cruza la tarjeta siguiendo el cursor,… → `tarjetas-carruseles-y-3d.md`
- ⚠️ **Lens** · JS corto — Lupa circular que amplía una imagen o vídeo bajo el cursor → `varios-efectos-y-formularios.md`
- ⚠️ **Spring Calendar** · CSS — Calendario cuyos días se expanden para mostrar eventos, con… → `varios-efectos-y-formularios.md`
- ❌ No se usan: Spline

## confianza — Testimonios, logos y prueba social (7)

- ✅ **Testimonial Slider** · JS corto — Control ligero con imagen que rota y texto que cambia, con… → `tarjetas-carruseles-y-3d.md`
- ⚠️ **Animated Logo Cloud** · CSS — Conjunto de logos de empresas que aparecen o rotan con animación → `tarjetas-carruseles-y-3d.md`
- ⚠️ **Animated Testimonials** · JS corto — Un testimonio a la vez con foto, cita y autor que cambian con… → `tarjetas-carruseles-y-3d.md`
- ⚠️ **Animated Tooltip** · JS corto — Avatares superpuestos con etiqueta de nombre y cargo que sigue… → `varios-efectos-y-formularios.md`
- ⚠️ **Design Testimonials** · JS corto — Testimonios con tipografía enorme, paralaje magnético, texto… → `tarjetas-carruseles-y-3d.md`
- ⚠️ **Photo Gallery** · CSS — Galería de fotos del equipo con entrada animada → `varios-efectos-y-formularios.md`
- ❌ No se usan: Icon Cloud

## accion — Botones, formularios y cursor (19)

- ✅ **Animated Modal** · JS corto — Diálogo modal con entrada 3D y fondo desenfocado → `varios-efectos-y-formularios.md`
- ✅ **Balance Slider** · JS corto — Para repartir algo entre dos opciones arrastrando un punto, y… → `varios-efectos-y-formularios.md`
- ✅ **Color Picker** · JS corto — Selector de color con varios formatos, muestras y relación de… → `varios-efectos-y-formularios.md`
- ✅ **Interactive Hover Button** · CSS — Un punto crece y rellena el botón al pasar el cursor; cambia… → `texto-botones-y-cursores.md`
- ✅ **Ripple Button** · JS corto — Al hacer clic, una onda circular nace del punto tocado y se… → `texto-botones-y-cursores.md`
- ⚠️ **Dock** · JS corto — Barra de íconos estilo macOS que se agrandan con la cercanía… → `varios-efectos-y-formularios.md`
- ⚠️ **File Upload** · JS corto — Zona de carga con tarjeta que se inclina en 3D, arrastrar y… → `varios-efectos-y-formularios.md`
- ⚠️ **Gradient Button** · CSS — Botón con borde de degradado cónico que gira sin parar → `texto-botones-y-cursores.md`
- ⚠️ **Image Trail Cursor** · JS corto — Al mover el cursor aparecen imágenes que se desvanecen y dejan… → `texto-botones-y-cursores.md`
- ⚠️ **Input** · CSS — Campo de texto con resplandor radial que sigue al cursor → `varios-efectos-y-formularios.md`
- ⚠️ **Link Preview** · CSS — Tarjeta con la imagen de la página enlazada al pasar sobre un… → `varios-efectos-y-formularios.md`
- ⚠️ **Placeholders And Vanish Input** · Canvas 2D — Campo con placeholders que rotan y texto que se desvanece en… → `varios-efectos-y-formularios.md`
- ⚠️ **Shimmer Button** · CSS — Botón oscuro con una luz que le recorre el borde o el fondo,… → `texto-botones-y-cursores.md`
- ⚠️ **Smooth Cursor** · JS corto — Cursor propio, con forma de flecha, que sigue al puntero con… → `texto-botones-y-cursores.md`
- ❌ No se usan: Fluid Cursor, Halo Search, Rainbow Button, Sleek Line Cursor, Tailed Cursor

## datos — Visualización: globo, mapa, progreso, línea de tiempo (8)

- ✅ **Animated Circular Progress Bar** · JS corto — Medidor circular que llena un arco hasta un porcentaje → `varios-efectos-y-formularios.md`
- ✅ **File Tree** · CSS — Árbol desplegable de carpetas y archivos con elemento… → `tarjetas-carruseles-y-3d.md`
- ✅ **Number Ticker** · JS corto — Un número sube o baja hasta su valor final al entrar en pantalla → `texto-botones-y-cursores.md`
- ⚠️ **Animated Beam** · JS corto — Trazo SVG que conecta dos elementos con un pulso de luz → `varios-efectos-y-formularios.md`
- ⚠️ **Github Globe** · WebGL — Globo 3D interactivo con arcos animados entre puntos,… → `tarjetas-carruseles-y-3d.md`
- ⚠️ **Globe** · WebGL — Globo giratorio interactivo con marcadores, arrastrable → `tarjetas-carruseles-y-3d.md`
- ⚠️ **Multi Step Loader** · JS corto — Pantalla de carga con pasos que se marcan uno a uno según… → `varios-efectos-y-formularios.md`
- ⚠️ **World Map** · CSS — Mapa mundial de puntos con arcos animados y pulsos entre… → `tarjetas-carruseles-y-3d.md`

## Archivos

- `fondos-e-inmersion.md` — 34 componentes
- `tarjetas-carruseles-y-3d.md` — 30 componentes
- `texto-botones-y-cursores.md` — 42 componentes
- `varios-efectos-y-formularios.md` — 49 componentes
