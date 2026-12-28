# Catálogo de interacciones y formas de sección

Sale de recorrer seis webs (diciembre de 2026): un desarrollador independiente, un estudio audiovisual, una empresa de satélites, una de ingeniería de software, una de automatización para bufetes y un estudio de producto. Aquí se nombran por su tipo. El análisis completo está en `references/patrones-inmersivos.md`.

Cada idea lleva:
- **Visto en**: la web de referencia donde aparece.
- **Sirve para**: qué principio de HCI cumple. Detalle en `hci.md`.
- **Cómo**: la técnica.
- **Coste**: 🟢 bajo, 🟡 medio, 🔴 alto, en carga y en GPU.
- **Sin movimiento**: la alternativa con `prefers-reduced-motion`.

Siete por página como máximo, sin mínimo (`SKILL.md` paso 5). No se usan todas.

## A. Formas de sección

Se combinan en el guion. Ninguna forma va dos veces seguidas, y al menos la mitad de las secciones son distintas entre sí (`SKILL.md` paso 3).

| Forma | Visto en | Cuándo |
|---|---|---|
| Portada tipográfica enorme sobre una escena | desarrollador independiente, estudio de producto | La frase es el producto |
| Vídeo o 3D a pantalla completa con el titular abajo a la izquierda | satélites, automatización para bufetes | Hay un objeto real que mostrar |
| Escena fijada con contador grande (01 → 03) | automatización para bufetes | Un proceso por pasos |
| Objeto fijo a un lado y lista que pasa al otro | ingeniería de software | Servicios o capacidades. El objeto cambia con cada ítem |
| Lista donde el ítem activo se enciende y los demás se apagan | desarrollador independiente | De 3 a 5 servicios o principios |
| Galería de una obra a la vez, con fondo difuminado de la propia obra | desarrollador independiente | Portafolio visual |
| Carrusel 3D (coverflow) | estudio audiovisual | Pocos proyectos con portada fuerte. Obliga a indicar cómo se usa |
| Cuadrícula escalonada asimétrica, sin cajas | ingeniería de software | Casos con imágenes de tamaños distintos |
| Interfaz que se construye por etapas | estudio de producto | Contar cómo trabajas o cómo evoluciona un producto |
| Maqueta isométrica o diorama del producto | satélites | Explicar algo físico o técnico de un vistazo |
| Frase-manifiesto que se revela línea a línea | estudio de producto, automatización para bufetes | Posicionamiento, en 3 o 4 frases |
| Cifra o cita grande a todo el ancho | desarrollador independiente | Un dato que vende solo |
| Cierre con el contacto como titular enorme («Let's talk.») | desarrollador independiente | Final con una sola acción. El titular es **más chico que el de la portada** (`tipografia.md`, escala) |
| Dudas del comprador en compacto: título de sección, preguntas de 20 a 28 px, dos columnas desde 900 px, filas finas con una línea encima | (regla de esta skill) | Preguntas frecuentes, condiciones, qué incluye. **No es una escena ni un cartel**: es una lista de lectura que cabe en una pantalla. Una pregunta gigante convierte una lista de lectura en un cartel |
| Cinta en movimiento (marquee) con palabras clave | ingeniería de software | Transición entre bloques, nunca como contenido |

## B. Interacciones con el scroll

1. **Escena fijada con progreso.**
   - *Visto en:* automatización para bufetes (proceso), ingeniería de software (servicios), estudio de producto (semanas).
   - *Sirve para:* un paso completo a la vez, con menos carga cognitiva.
   - *Cómo:* un contenedor de 150 a 300vh con un hijo `sticky; top: 0; height: 100svh` (no `vh` ni `dvh`: ver `animaciones-scroll.md` §4). El avance (0 a 1) maneja el contenido. Con GSAP ScrollTrigger se usan `pin` y `scrub`.
   - *Coste:* 🟢 con CSS, 🟡 con GSAP.
   - *Sin movimiento:* los pasos uno debajo del otro.
2. **Objeto que persiste y se transforma.**
   - *Visto en:* la caja de la de bufetes, el astronauta y los cubos del desarrollador independiente, la interfaz del estudio de producto.
   - *Sirve para:* continuidad: el visitante sigue algo y la historia no se corta.
   - *Cómo:* un SVG o una imagen con estados que se interpolan por avance. En 3D, Three.js o Spline.
   - *Coste:* 🟢 en SVG, 🔴 en 3D.
   - *Sin movimiento:* el estado final en cada escena.
3. **Texto que pasa de tenue a brillante, palabra a palabra.**
   - *Visto en:* el manifiesto del estudio de producto y el de la de bufetes.
   - *Sirve para:* marcar el ritmo de lectura; la emoción del momento.
   - *Cómo:* el texto se parte en `span` y la opacidad se anima con el avance.
   - *Coste:* 🟢.
   - *Sin movimiento:* el texto completo visible.
4. **Texto que pasa de borroso a nítido.**
   - *Visto en:* desarrollador independiente.
   - *Cómo:* `filter: blur()` y opacidad al entrar, como efecto puntual y medido (`animacion.md` §5, excepción c).
   - *Coste:* 🟡, porque `blur` pesa en una GPU integrada: un solo titular por página, que no sea el de la portada.
5. **Cambio de tema con sentido.**
   - *Visto en:* el agujero blanco del desarrollador independiente, el amanecer de la de satélites, la trama de puntos del estudio de producto, la banda de píxeles de la de satélites.
   - *Sirve para:* marcar el giro de la historia.
   - *Cómo:* dos capas de fondo a pantalla completa, la nueva encima con su `opacity` atada al avance (no se interpola `background-color`, que repinta todo); o un cambio disparado con máscara o trama.
   - *Coste:* 🟢.
   - *Sin movimiento:* el corte directo.
6. **Panel que entra por encima de la portada.**
   - *Visto en:* ingeniería de software, un panel blanco con esquinas redondeadas que sube sobre la portada oscura.
   - *Sirve para:* separar «quién soy» de «qué hago» sin cortar el flujo.
   - *Coste:* 🟢.
7. **Acercamiento continuo.**
   - *Visto en:* satélites, el vídeo se acerca al satélite.
   - *Cómo:* `scale` sobre un vídeo o una imagen fijada, o vídeo avanzado cuadro a cuadro.
   - *Coste:* 🟡.
8. **Órbita, trazo o línea que se dibuja con el scroll.**
   - *Visto en:* la órbita de la de satélites.
   - *Cómo:* `stroke-dashoffset` de una sola línea SVG según el avance (`animacion.md` §5, excepción d).
   - *Coste:* 🟢.
9. **Revelado con máscara.**
   - *Visto en:* ingeniería de software (189 elementos con `clip-path`).
   - *Cómo:* `clip-path: inset()` animado, solo en una capa de imagen o de luz, nunca en el texto (`animacion.md` §5).
   - *Coste:* 🟢.
   - *Sin movimiento:* visible desde el inicio.
10. **Apertura «de nada a algo» y revelado al bajar. Obligatoria, no cuenta para el tope de siete.**
    - *Visto en:* parcialmente: automatización para bufetes (carga con porcentaje), ingeniería de software (revelados con máscara) y desarrollador independiente (texto que se revela). La regla «nada aparece de golpe» y la ventana de **3 a 5 s con golpe** [INFERIDO] son de esta skill, no de las webs de referencia.
    - *Sirve para:* **respuesta del sistema** y **continuidad** (`hci.md`): el visitante ve que la página cargó y en qué orden leer. Y para el momento que se recuerda: el golpe es el «encantar» de la página (`animacion.md` §1).
    - *Cómo:* `animacion.md` §4b: color de fondo → punto → luz que crece (`clip-path`) → **golpe** (el objeto llega, el escenario tiembla, dos ondas SVG, el titular cae con rebote) → lectura escalonada. Un solo instante de referencia (`--ti`). Se salta con cualquier gesto. Debajo de la portada, `IntersectionObserver` con `data-reveal`.
    - *Coste:* 🟡. `transform` y `opacity`, más `clip-path` en una sola capa. Medido en un computador con gráficos integrados: 59 fps, pero sube el LCP a ~2,25 s.
    - *Sin movimiento:* sin apertura: todo visible desde el primer cuadro.

## C. Estado del sistema y orientación

10. **Panel de datos del mundo propio.**
    - *Visto en:* distancia y tiempo en la del desarrollador independiente, código de tiempo en la del estudio audiovisual, «608 cubes · 1216 faces».
    - *Sirve para:* Nielsen 1, visibilidad del estado. Además da credibilidad técnica.
    - *Cómo:* texto mono pequeño en una esquina, actualizado con el avance.
    - *Coste:* 🟢.
    - *Ojo:* los datos tienen que ser **verdaderos o claramente de la metáfora**. Nunca métricas inventadas que parezcan reales.
    - **Condición:** **no es por defecto.** Un panel fijo de ruta o de datos invade espacio, y si va o no depende del giro. Va solo si responde una pregunta real del visitante (¿dónde va mi carga?) y vive **dentro de la escena que lo necesita**, no en una barra fija de todas las páginas. Se escribe en el plano cuál es la pregunta; si no se puede, sobra. El otro caso que vale es una línea fina de avance en una lectura larga. Ver `navegacion.md` §5.
11. **Barra de secciones fija, con la activa marcada.**
    - *Visto en:* la barra inferior de la de satélites y la línea de semanas del estudio de producto.
    - *Sirve para:* Nielsen 6, reconocer en vez de recordar; control y libertad, porque se salta a cualquier sección.
    - *Cómo:* `IntersectionObserver` y enlaces a anclas.
    - *Coste:* 🟢.
12. **Índice de sección** (`[1/8]`, `02 — 10`).
    - *Visto en:* satélites y desarrollador independiente.
    - *Sirve para:* saber cuánto falta.
    - *Coste:* 🟢.
13. **Carga con progreso real** (`028%`). **Nunca como pantalla de espera al abrir la página** (`animacion.md` §4).
    - *Visto en:* automatización para bufetes.
    - *Sirve para:* Nielsen 1.
    - *Ojo:* solo si de verdad hay algo que cargar y dura menos de 3 s. Nunca se fabrica una espera.

## D. Cursor y hover

14. **Elemento que sigue al cursor.**
    - *Visto en:* el ojo en la del desarrollador independiente.
    - *Sirve para:* la sensación de que la página responde; meta de UX «divertida».
    - *Cómo:* `pointermove` y una transformación suavizada.
    - *Coste:* 🟢 en 2D.
    - *Sin movimiento:* quieto. En móvil no existe.
15. **Etiqueta junto al cursor con la acción posible** (`[SCROLL/DRAG]`, «Ver caso»).
    - *Visto en:* estudio audiovisual.
    - *Sirve para:* Nielsen 6 y affordance: dice qué se puede hacer cuando la interacción no es la estándar.
    - *Coste:* 🟢.
16. **Cursor propio mínimo** (un punto).
    - *Visto en:* desarrollador independiente y estudio de producto.
    - *Ojo:* nunca esconde el cursor del sistema sobre campos de texto ni enlaces. En táctil no aplica.
17. **Objeto 3D que reacciona al hover** (gira o se desarma).
    - *Coste:* 🔴. Solo si el 3D ya existe por otro motivo.
18. **Botón magnético o con relleno al pasar el mouse.**
    - *Sirve para:* Nielsen 1, el botón responde; ley de Fitts, es un objetivo grande.
    - *Coste:* 🟢.

## E. Contenido que muestra en vez de contar

19. **Interfaz de mentira que se arma por etapas.**
    - *Visto en:* estudio de producto: mensaje, luego esqueleto, luego tablero.
    - *Sirve para:* explicar un proceso sin párrafos.
    - *Ojo:* debe parecer una demostración, no un dato real.
20. **Diagrama del problema.**
    - *Visto en:* automatización para bufetes, tres sistemas desconectados con flechas.
    - *Sirve para:* que el visitante se reconozca en el dolor antes de ver la solución.
21. **Producto sobre un pedestal o en un dispositivo.**
    - *Visto en:* ingeniería de software.
    - *Sirve para:* da cuerpo a un software.
22. **Mini dibujo dentro de un titular.**
    - *Visto en:* la onda de la de satélites.
    - *Coste:* 🟢.

## F. Utilidades y control

23. **«Copiar correo»** con confirmación visible, junto a un enlace normal. Ley de Fitts, Nielsen 1.
24. **Sonido opcional, apagado por defecto,** con un interruptor visible. Nielsen 3, control.
25. **Píldora de navegación flotante, con el botón de contacto** (la «isla»).
    - *Visto en:* estudio de producto y satélites (abajo). Es una opción más, no la salida por defecto (`navegacion.md` §2b).
    - *Sirve para:* Fitts, siempre cerca; un único texto por intención.
    - *Ojo:* no hay estudio que mida una isla (`navegacion.md` §1); NN/g aconseja evitar patrones llamativos y la navegación oculta rinde peor. Por eso, si son 5 enlaces o menos, **se ven todos**; se compacta, no se esconde. Especificación completa en `navegacion.md` §4.
26. **La navegación se encoge al bajar** y vuelve al subir. Con 5 enlaces o menos solo puede bajar de alto; con más, en el celular, va tras el botón «Menú» (`navegacion.md` §4).
    - *Visto en:* automatización para bufetes y desarrollador independiente.
    - *Sirve para:* da espacio a la escena sin perder el control.

## Técnica: de lo más barato a lo más caro

1. CSS puro:
   - `position: sticky`;
   - `transition`;
   - `animation-timeline: view()/scroll()` (scroll-driven animations; MDN las marca Baseline 2026, «newly available»: van detrás de `@supports` y con alternativa);
   - `clip-path`.
2. `IntersectionObserver`, unas líneas de JS, para encender clases y marcar la sección activa.
3. GSAP con ScrollTrigger, para `pin` y `scrub` complejos. Desde el 30-04-2025 es gratis para uso comercial, plugins incluidos; ver `animacion.md` §7.
4. Lenis, para un scroll suave. Es opcional: el scroll nativo no es un defecto.
5. Three.js o Spline para 3D. Lo más caro: se mide en un celular de gama media y en un computador con gráficos integrados, y se ofrece imagen o vídeo como alternativa.

Si las librerías se empaquetan o van por CDN lo decide `construccion.md` §6.
