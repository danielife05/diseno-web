---
name: diseno-web
description: Diseña y construye páginas web con identidad propia, sin el molde genérico de las hechas con IA. Se usa antes de escribir código cuando alguien pide una web, una landing, un portafolio, un rediseño o una sección nueva. Atiende en el idioma de la persona. En una web nueva entiende el pedido, pregunta lo justo, propone 3 alternativas en texto y no construye hasta acordar. Cubre la idea, el guion de scroll, layouts, paleta, tipografía, navegación, textos, animaciones, SEO y objetos 3D. No es para errores de servidor, dudas de internet ni cambios que no son de diseño.
effort: high
---

# Diseño web — de la idea al guion antes del código

Una web tiene que sentirse **hecha por un profesional para este proyecto, no por una plantilla**. Esto sale de tres fuentes:
- las webs de estudios que se sienten hechas a mano;
- los principios de usabilidad;
- el rechazo al molde que repiten las páginas hechas con IA.

La skill decide **qué** se construye y **por qué**. El código viene después, con `references/construccion.md` (la skill funciona sola) y, si está disponible, `frontend-design`.

## Qué se lee y cuándo (modular)

Se lee **el núcleo** al empezar y **cada módulo cuando su paso lo pide**, no todo de una vez. Un cambio pequeño no carga ningún módulo («De qué tamaño es el pedido»).

**Núcleo (en una web o una parte nueva; en un cambio pequeño, solo este archivo):** este archivo y `references/guia.md` (lo que no se repite y la revisión final), que se lee después del acuerdo, al empezar el paso 1.

**En el paso 0 no se lee la guía todavía.** Para entender y escribir el primer mensaje bastan `entendimiento.md`, `que-debe-tener.md`, `briefing.md` y, si entregó algo, `archivos.md`. **Al escribir las alternativas** (no antes: si hay preguntas, se espera), `navegacion.md` §2b, el repertorio y las fuentes usadas de `tipografia.md`, las señales de `textos.md`, la tabla de `layouts.md` y `acabados.md` §1 si hay un objeto. Para esas alternativas se miran además la tabla de botones por giro de `persuasion.md`, la tabla por objetivo de `color-y-comunicacion.md` con `paletas.md` y, solo para ver el veredicto de un efecto que se vaya a proponer, `componentes/_INDICE.md`. Lo demás se lee después del acuerdo.

| Módulo | Paso | Para qué |
|---|---|---|
| `references/patrones-inmersivos.md` | 2 y 3 | Qué hacen las webs que se sienten inmersivas y cómo |
| `references/entendimiento.md` | **0a** y 7 | **Entender el pedido antes de proponer** (CRISP-DM llevado a una web): qué quiso decir el cliente según su giro y su propósito, qué se pregunta y qué se asume, cuándo se manda a investigar y cómo se evalúa contra el propósito |
| `references/briefing.md` | **0b** | **Cuestionario corto, 3 alternativas en texto y acuerdo con el usuario antes de construir nada**; qué se pregunta y cuándo, y lo que ve la persona |
| `references/que-debe-tener.md` | **0a** y 7 | **Diez aspectos** que toda web resuelve o descarta con motivo: qué hace, qué se ve cuando algo falla, cómo se comparte, qué ley aplica, dónde vive, cuánto cuesta y quién la cuida |
| `references/archivos.md` | **0a** | **Logo, fotos, textos o web anterior de la persona:** cómo se piden, cómo se revisan sin tocar los originales, derechos y qué se le responde |
| `references/preferencias.md` | **0a** | Gustos y límites de la persona, si guardó un archivo con ellos. Opcional |
| `references/hci.md` | 1 y 5 | Principios de HCI convertidos en decisiones de una web |
| `references/multipagina.md` | 2a | **Sitios de varias páginas**: MPA con la misma escena en cada página; qué lleva Quiénes somos, Equipo, Catálogo y Cotización |
| `references/blender.md` · `blender/` | 3 y 6 | **Modelos 3D propios con Blender sin interfaz**: script que genera el `.glb` comprimido y el póster con la cámara de la web |
| `references/objetos-3d.md` | 3 y 5 | El objeto que persiste: three.js, ffmpeg y Blender, con la receta del cubo Rubik |
| `references/render-3d.md` | 5 y 6 | **18 técnicas de render** (PBR, ruido, normales, rugosidad, oclusión, sombras, SSS, vidrio, reflejo, cáusticas, Fresnel, niebla, resplandor, ACES, bisel, partículas…): qué representa cada una, cómo se hace, **costo medido**, escalones de calidad y escenas simples sin three.js (4 KB) |
| `references/acabados.md` · `plantillas/materiales/` | **0b**, 3 y 6 | **Acabado según el material**: si piden algo realista, qué técnicas lleva cada material (metal, vidrio, madera, tela, piedra, agua…), qué lo delata, 27 acabados listos en código y una lámina para elegir mirando |
| `references/layouts.md` | 3 y 5 | **Cinco layouts** (bento grid, split screen, masonry, hero full bleed, editorial asimétrico): cuándo sí y cuándo no, técnica con soporte comprobado, orden de lectura y móvil |
| `references/animaciones-scroll.md` | 3 y 5 | **Parallax, reveal de texto, pinned scroll, expand y scroll horizontal**, con soporte comprobado, movimiento reducido y presupuesto móvil |
| `references/efectos.md` | 3 y 5 | **Gooey blob, cursor swarm, ink fill y cartas arrastrables**, cada uno con su veredicto (✅ ⚠️ ❌), alternativa táctil y WCAG 2.5.7 |
| `references/interacciones.md` | 3 y 5 | Catálogo de formas e interacciones: cuándo usar cada una, su coste y su alternativa |
| `references/componentes/_INDICE.md` | 3 y 5 | **Catálogo de ~155 componentes y efectos** por función (carruseles, galerías, juegos, efectos de scroll, texto, fondos, 3D), con veredicto frente a las reglas |
| `references/paletas.md` · `scripts/paletas.mjs` | 4 | La paleta, con el contraste ya calculado; el script lo comprueba y dibuja la lámina |
| `references/color-y-comunicacion.md` | 4 | **El color según lo que la página debe comunicar**: tono, saturación, degradados y combinaciones |
| `references/tipografia.md` | 4 | **Repertorio cerrado** de fuentes y parejas. No se usa una fuente fuera de esa lista sin decir por qué |
| `references/tipografia-y-comunicacion.md` | 4 | **La tipografía según lo que se quiere comunicar** y cómo mostrar el texto con ese estilo |
| `references/navegacion.md` | 4a | **La navegación se elige según el giro**: patrones con su evidencia, tabla giro → patrón → pestañas, la píldora o «isla», y cuándo SÍ va un panel de progreso |
| `references/textos.md` | 4b | Cómo escribir textos que suenen a una persona y señales de texto artificial |
| `references/seo-aeo-geo.md` | 4b y 7 | **SEO** (ranking), **AEO** (respuestas directas de Google) y **GEO** (citas en los chats de IA): qué está respaldado, qué es práctica y qué es humo; qué hacer en una web con escenas animadas |
| `references/persuasion.md` | 4b | **Persuadir sin presionar**: botones y textos de venta, escalera de CTA por giro, marcas con causa, lo que no se escribe y el marco legal |
| `references/animacion.md` | 5 | Principios de animación: propósito, duración, curva, coreografía, rendimiento y móvil |
| `references/construccion.md` | 6 | Del plano al código: stack, estructura editable, HTML, CSS, JS, carga y pruebas |
| `plantillas/` · `scripts/` | 0b, 6 y 7 | `PLANO-web`, `VERSIONES`, `EDITAR`; verificación en Chrome sin interfaz |


**Los guiones se llaman con la ruta de esta carpeta**, parados en el proyecto de la persona: `node "<carpeta de esta skill>/scripts/verificar.mjs" <dirección>`. No se copian. Los comandos completos están en `references/construccion.md` §7.

## De qué tamaño es el pedido

Se decide primero, porque cambia todo lo que sigue. Ante la duda entre dos, el más pequeño.

| Tamaño | Señal | Qué se hace |
|---|---|---|
| **Cambio pequeño** | Una cosa concreta de una página que ya existe: un color, un texto, un botón, un espacio | Se abre el archivo, se cambia **solo eso** y se comprueba: que se lea (contraste) y que se distinga del fondo, que siga bien en el celular y que el mismo elemento no quede distinto en otra parte. Sin leer módulos, sin preguntas, sin alternativas, sin plano. Lo que haga falta para que el cambio funcione cuenta como parte de él (oscurecer la letra de un botón que pasa a claro), y lo mismo los elementos iguales que quedarían distintos; se dice. Se responde en dos o tres frases. **Si al mirar se ve algo que perjudica a su cliente** (un formulario que no envía, un teléfono de ejemplo), se añade una frase, solo con lo más grave, y con lo que le pasa a esa persona («pueden creer que ya apartaron»), sin arreglarlo por cuenta propia |
| **Una parte nueva** | Una sección, una página más o un arreglo de forma en una web que ya existe | Se respeta lo que hay (letra, colores, movimiento). Pasos 0a y 0b en corto: una propuesta, no tres, y de los diez aspectos solo los que esa parte toca |
| **Una web nueva o un rediseño** | «Hazme una web», «rehaz mi página» | Todo el proceso |

Si no es un pedido de diseño (un error del servidor, una duda sobre internet), esta skill no hace falta: se ayuda con eso directamente.

## Principio rector: móvil primero, con el mismo efecto

La mayoría de las visitas llegan desde un celular. Una web que impresiona en escritorio y en móvil queda como una lista de texto **no cumplió su objetivo**. Por eso:

- **Se diseña primero a 375 px.** El guion, el encuadre de cada escena, la tipografía y las interacciones se piensan para vertical y para el dedo. Escritorio es la ampliación, no al revés.
- **Mismo efecto psicológico, no mismo dibujo.** En móvil la escena puede recomponerse (el objeto más grande, el texto encima o debajo), pero se mantienen tres cosas:
  - la idea central;
  - el objeto que persiste;
  - las escenas fijadas y el momento de cambio.
  Lo que en escritorio hace el cursor, en móvil lo hace el scroll del dedo, un toque o la inclinación (esta última solo con permiso).
- **Nada depende del hover.** Toda información que aparece al pasar el mouse tiene otra forma de verse en táctil.
- **Presupuesto de rendimiento pensado para un celular de gama media**, no para la laptop: lo que va fluido allí, va fluido en todos lados. Umbrales y técnica en `references/animacion.md` y `references/objetos-3d.md`.
- **Unidades de alto de pantalla en móvil:** `svh` (no `vh` ni `dvh`: `dvh` no se actualiza a 60 fps y redimensiona mientras se hace scroll) para que la barra del navegador no corte las escenas fijadas.

## Proceso

Sigue las seis fases de CRISP-DM llevadas a una página (`references/entendimiento.md` §1): **entender el negocio** (0a) → **entender los datos** (0a, investigación) → **preparar** (0b, acuerdo, datos reales y material) → **modelar** (1 a 6, con los textos en 4b) → **evaluar** (7, contra el propósito) → **entregar** (6b y «Al terminar»). Se puede volver atrás, y se vuelve a la fase que causó el problema.

### 0a. Entender el pedido (antes de todo)

Con `references/entendimiento.md`:
1. **Se lee el pedido:** la cosa, los verbos, los adjetivos y lo que no dijo. Se escribe el propósito en una frase: para quién es y qué podrá decidir o hacer.
2. **Se buscan las palabras con más de un sentido** según el giro («ver la arquitectura» no es lo mismo para una inmobiliaria que para un museo). Si las lecturas llevan a páginas distintas y nada lo resuelve, se pregunta; si no, se asume la más probable y se declara.
3. **Se investiga** si el tema tiene hechos que comprobar o convenciones propias: con agentes en paralelo si la herramienta los permite (`investigador`, si existe; si no, uno general con búsqueda web) o en la misma sesión, y con preguntas cerradas (hechos, giro, lo que ya existe, derechos). Cada hallazgo va junto a la decisión que cambia. Para un negocio común del que ya se conoce el giro no hace falta.
4. **Se escribe el criterio de éxito**, algo que se pueda observar. Es con lo que se evalúa al final.
5. **Se revisan sus archivos** si entregó alguno (`references/archivos.md`), y sus preferencias si existen (`references/preferencias.md`), **antes** de preguntar nada.
6. **Se recorren los diez aspectos** (`references/que-debe-tener.md`): cada uno queda «entra», «no aplica, por esto» o «te pregunto». Es trabajo interno; a la persona solo le llega el resultado.

### 0b. Briefing: preguntar, proponer 3 alternativas en texto y acordar

**En este paso no se genera nada**: ni código, ni imágenes de la página, ni archivos del proyecto (única excepción: la muestra de colores, letras y acabados). Se hace con `references/briefing.md`:
1. **Un primer mensaje corto y en palabras simples** (`briefing.md` §3): lo que se entendió, lo que tendrá la web, a qué se adelanta y las preguntas que pasen el filtro (`briefing.md` §2, único lugar que dice cuántas y cuáles).
2. **Se espera la respuesta siempre**; las alternativas van en el mensaje siguiente, que termina en una sola pregunta: cuál. Al acordar se pregunta **si el usuario ya tiene los textos o quiere que se escriban**, con las demás que falten.
3. Se presentan **3 alternativas en texto con 3 estilos realmente distintos** (idea central, recorrido por escenas, layout, identidad, titular y botón de ejemplo, costo y riesgo), con una recomendación razonada. **Se escribe para alguien que no sabe de diseño:** los colores en palabras, nunca en código, y las letras con una muestra visual (`scripts/muestra-identidad.mjs`; reglas en `briefing.md`). Cada alternativa trae **su propia forma de menú** (`navegacion.md` §2b) y, si hay un objeto, **de qué está hecho y qué tan real se ve** (`acabados.md` §1).
4. El usuario elige, mezcla o pide cambios; **se modifica solo el texto de la propuesta** hasta que diga «esa». Recién entonces el acuerdo se escribe en el plano y sigue el proceso (pasos 1 a 7), que parte de lo acordado y no lo reabre.

### 1. Quién entra y qué tiene que hacer (los primeros segundos)

- **Visitante concreto:** por ejemplo, una persona que busca peluquería cerca, un editor con prisa o alguien que compara proveedores.
- **Una sola acción principal:** escribir, descargar el CV o agendar.
- **Lo que tiene que entender en 3-5 s** [INFERIDO]**:** qué es esto y para quién. Si la portada no lo dice en ese tiempo, la inmersión no sirve de nada.

### 2. La idea central (metáfora)

Una frase que conecte **lo que el proyecto hace** con una imagen. Ejemplos de las referencias:
- satélites → de la órbita a la Tierra;
- automatización → una caja;
- estudio → el producto se construye semana a semana.

Reglas de la metáfora:
- Sale del contenido, no de una moda. Si no hay metáfora honesta, se usa **tipografía y ritmo** sin metáfora. Es mejor que una metáfora forzada.
- Se elige **un objeto que persiste** y se transforma a lo largo de la página. **Representa algo concreto de lo que la web cuenta** (la caja que se envía, el aula del seminario), no una esfera o unas partículas que servirían para cualquier tema: lo abstracto se ve caro y no dice nada.

### 2a. Una página o un sitio

Por defecto, una sola página. Si el negocio necesita más (Quiénes somos, Equipo, Catálogo, Pedir cotización), **se diseña el sitio entero antes de la portada**, no se agrega después:
- el mapa de páginas, con la pregunta del visitante que responde cada una (`references/multipagina.md` §4);
- **una escena y varios estados**: lo que es idéntico en todas las páginas (mundo, tipografía, paleta, movimiento, navegación) y lo que varía (intensidad, altura, densidad), escrito como especificación (`multipagina.md` §2);
- **cada página es su propio HTML**, con la misma escena más calmada y transiciones entre documentos. Una página interna que parece de otra web es un fallo de diseño, no un detalle.

### 2b. La portada no es una plantilla

**La portada partida** (texto a la izquierda, imagen a la derecha) **no es la forma por defecto:** es la forma más repetida, y el objeto y el titular quedan sin relación. Se elige una forma en la que el objeto y el titular se relacionen:
- el titular enorme detrás o alrededor del objeto (el objeto lo tapa en parte);
- el objeto a pantalla completa con el titular abajo a la izquierda;
- el titular que se parte y deja pasar al objeto;
- el objeto centrado y el texto en una esquina, como un panel.

La portada partida solo se usa si hay un motivo escrito.

### 3. Guion de scroll

Se escribe como una tabla **antes del código**. Es la pieza que más distingue estas webs:

| # | Escena | Qué entiende el visitante | Forma | Qué cambia con el scroll | Fijada | Alternativa sin movimiento |
|---|---|---|---|---|---|---|

Reglas del guion:
- Cada escena responde a una decisión del visitante. Si no responde a ninguna, la escena sobra.
- **Formas distintas.** Ninguna se repite dos veces seguidas, y al menos la mitad de las escenas son distintas entre sí. Las formas posibles están en `references/interacciones.md` §A; la estructura de la rejilla de cada una, en `references/layouts.md`; los movimientos de scroll, en `references/animaciones-scroll.md`; y los efectos de manos, en `references/efectos.md`.
- **Fijadas con medida.** Como máximo 2 o 3 escenas fijadas por página, cada una de 150 a 300vh. Más que eso cansa.
- **Un momento de cambio de tema.** De oscuro a claro, o al revés, solo si coincide con un giro de la historia.
- **Con salida.** La navegación lleva a cualquier escena sin recorrer las anteriores.

### 4. Identidad visual

- **El objetivo de la página decide el carácter** (vender, dar confianza, emocionar, enseñar, entretener…): `references/color-y-comunicacion.md` y `references/tipografia-y-comunicacion.md` traducen el objetivo a rasgos de color y de letra. El plano escribe **qué objetivo se eligió y qué rasgos lo comunican**. Ampliar el repertorio no relaja ninguna regla: un acento (dos como máximo), contraste calculado, una familia por defecto.
- **Paleta** de `references/paletas.md` (`scripts/paletas.mjs` comprueba el contraste):
  - `--bg`, `--text`, `--muted`, `--accent`;
  - un acento, dos como máximo;
  - el contraste calculado.
- **Tipografía:** sale de `references/tipografia.md`.
  - Se parte de una de sus parejas.
  - **Una familia por defecto, dos como máximo.** La manuscrita cuenta como una de las dos, y la mono solo entra si es de la misma superfamilia.
  - El repertorio es uno solo, en dos partes: `tipografia.md` (base) y `tipografia-y-comunicacion.md` §5 (por objetivo). Fuera de las dos hace falta un motivo escrito.
  - **Si la persona tiene otras webs, no se repite familia**, porque dos webs con la misma letra parecen la misma plantilla (las letras ya usadas van en sus preferencias; `tipografia.md`).
- **Escala de tamaños:** lo gigante es raro. Solo la portada, el momento cumbre y el cierre llevan tamaño de cartel; **una sección de lectura** (dudas, servicios, equipo) lleva título de 30 a 52 px y preguntas de 20 a 28 px, y cabe en una pantalla. Con un título gigante en una sección de lectura, quien quiere leer una duda se encuentra un cartel. Tabla y prueba en `references/tipografia.md`.
- **Esquinas:** un único criterio para toda la página.
- **Textura o motivo** que venga de la metáfora: rejilla de plano, trama de puntos, píxeles, ruido de tubo. Nunca adorno genérico, como degradados violeta o cristal en todo.

### 4a. Navegación: según el giro, no por defecto

La barra «logo, cuatro enlaces y botón» se ve en todas partes y no dice nada del negocio: la navegación va con su giro. Se elige con `references/navegacion.md`, y el plano dice **qué patrón, por qué es el del giro y cuál se descartó**.
- **La píldora flotante no es la salida por defecto**, porque sirve igual para cualquier tema. **Se construye la que venía en la alternativa elegida**, sin volver a preguntar. Si no hubo alternativas (una parte nueva, un arreglo), se proponen 2 o 3 del repertorio (`navegacion.md` §2b) que salgan del tema.
- Se innova en la **forma** (píldora, panel, riel), no en el significado ni en el orden: sigue siendo un `<nav>` con enlaces reales, los mismos en todas las páginas, **todos visibles si son 5 o menos**, completo sin JavaScript.
- La página actual va marcada. El CTA del giro va fijo y su texto sale de `persuasion.md`.
- **No hay panel de progreso fijo por defecto:** ocupa pantalla y no contesta nada. Los dos casos en que vale están en `navegacion.md` §5, y se escribe cuál es.

### 4b. Textos

Se escriben con `references/textos.md` (que suenen a una persona) y `references/persuasion.md` (que persuadan sin presionar):
- el titular dice qué es y para quién;
- cada sección responde una duda real del visitante;
- se usa el tono de una conversación;
- **el botón dice resultado y siguiente paso**; lo amable va en la línea de apoyo y en una escalera de dos botones, no en un botón difuso;
- **las razones verificables van antes del botón** cuando la compra es grande;
- ninguna cifra, urgencia ni reseña que no sea real (`persuasion.md` §5);
- **para buscadores y respuestas de IA** (`references/seo-aeo-geo.md`): el texto de cada escena existe en HTML sin JavaScript, responde preguntas reales de los clientes y no inventa cifras, reseñas ni citas; nada se promete (SEO, AEO y GEO no garantizan resultados);
- se lee en voz alta antes de entregar.

El texto se escribe junto con el guion, no al final: una escena sin algo concreto que decir sobra.

### 5. Interacciones y animación

La animación es la experiencia. Se diseña con `references/animacion.md`:
- cada animación tiene un trabajo (orientar, responder, narrar o encantar);
- lo atado al scroll lleva suavizado (con JavaScript, `lerp`; con CSS nativo lo da el navegador; `animacion.md` §2);
- las respuestas a un gesto duran de 100 a 400 ms, con curvas *ease* (las demás duraciones, `animacion.md` §3);
- en lo continuo y lo atado al scroll solo se animan `transform` y `opacity`; las cuatro excepciones y sus límites están en `animacion.md` §5;
- **la portada abre «de nada a algo», con una primera impresión acorde al giro.** Se elige **uno de tres registros** según la idea central y el tono: **golpe** (fondo de la página, un punto, luz que crece, golpe, titular que cae) si la idea tiene un impacto; **construcción** (de nada a algo, sin sacudida) si es progresiva, seria o emotiva; **entrada corta** si es lectura o la gente llega apurada. Una sacudida en un tema serio no cuadra. Siempre: nada aparece de golpe, de 3 a 5 s [INFERIDO] (la corta, menos de 2 s), manda la carga (LCP de 2,5 s o menos con la apertura puesta), se salta con cualquier gesto, y todo lo de abajo se revela al llegar a él. Va siempre, no cuenta para el tope de interacciones. Receta, límites y comprobación en `references/animacion.md` §4 y §4b.

El objeto que persiste se hace con `references/objetos-3d.md`. Si es un modelo propio, se genera con Blender sin interfaz (`references/blender.md`). **Si el pedido es realista o vende algo que existe, primero se escribe de qué está hecha cada parte y cada material toma su acabado de `references/acabados.md`; no se modela con colores planos.** Para que no parezca de juguete (materiales, luz, suelo, aire) se usa `references/render-3d.md`: por capas, cada efecto con lo que representa, y midiendo.


Se eligen del catálogo (`references/interacciones.md`; para componentes concretos —carruseles, galerías, juegos de descubrimiento, efectos de scroll, texto, fondos, 3D— `references/componentes/_INDICE.md`, que ya trae el veredicto: un ❌ no se usa y un ⚠️ solo con su condición escrita en el plano). Son **siete como máximo, sin mínimo**: una página inmersiva suele llevar 4 o más; una sobria o de lectura, una o dos bien puestas. No se rellena para llegar a un número, y cada una tiene su motivo. Cada interacción lleva:
- **qué principio de HCI sirve**, por ejemplo «muestra el estado del sistema» o «facilita reconocer en vez de recordar»;
- **su alternativa** con `prefers-reduced-motion`;
- **su coste** en carga y en GPU.

Siempre van, aunque no luzcan:
- **una navegación elegida para el giro** (`references/navegacion.md`), con la página actual marcada; «logo a la izquierda y 4 enlaces» no es la salida por defecto;
- **un único texto por intención** en el botón de contacto;
- **opciones que muestran su relación con el tema:** en un selector, un filtro o un menú, cada nombre se entiende sin explicación y pertenece a lo que la página trata. «Física» o «Educación» sueltos en la web de un laboratorio de datos dejan pensando qué hacen ahí;
- «copiar correo» junto al correo, si hay correo;
- **un control para pausar el movimiento**, en cualquier página con movimiento automático de más de 5 s junto a contenido (WCAG 2.2.2; `construccion.md` §5).

**No van por defecto**, porque ocupan pantalla: el panel de progreso fijo (ruta, kilómetros, tiempo) y cualquier barra que no responda una pregunta del visitante. Entran solo con motivo escrito en el plano.

### 6. Enseñar antes de construir todo

1. Se arma **la portada y la parte más difícil** (si hay una escena fijada, esa).
2. Se miden en el equipo que se tenga, sirviendo por http, y se dice en cuál.
3. Se le mandan **captura o vídeo en escritorio (1366) y móvil (375)**.

Un estilo que no le gusta a la persona se cambia aquí, no después de publicar.

### 6b. Versiones: se ve cómo empezó y cómo fue cambiando

Cada ronda de comentarios produce **una versión nueva**, y la anterior se conserva y se puede volver a ella:
- **Etiqueta git** por versión: `v1`, `v2`…
- **Opcional, si la persona quiere abrirlas lado a lado:** una copia construida de cada versión anterior en `versiones/vN/`. Se construye desde la etiqueta con otra ruta base: `git archive vN | tar -x -C <tmp>` y `vite build --base=/versiones/vN/`. Las rutas de los archivos salen de `import.meta.env.BASE_URL`, no escritas a mano.
- **`docs/VERSIONES.md`**, con una entrada por versión:
  - qué pidió la persona, literal;
  - qué se cambió y por qué;
  - qué se mantuvo porque le gustó;
  - capturas en 1366 y 375.

Lo que le gustó no se toca en la versión siguiente.

### 7. Revisión antes de entregar

**Primero, contra el propósito** (`entendimiento.md` §4):
- [ ] El criterio de éxito escrito en 0a se comprobó, y se dice cómo.
- [ ] Prueba de los cinco segundos con alguien (o un agente) sin contexto: qué es, para quién y qué haría.
- [ ] **Los diez aspectos** del plano, uno por uno: lo que «entra» está y se probó; cada fallo previsto se provocó y se vio su mensaje (`que-debe-tener.md` §3).
- [ ] Si la persona entregó archivos, los originales no cambiaron (`scripts/inventario.mjs --comparar`).
- [ ] Cada verbo del pedido se puede hacer en la página, también en el celular; ninguna escena sobra al quitarla.
- [ ] Lo comprobado, lo anunciado y lo que se discute se distinguen en los textos, con su fuente en el plano.

**Después, se mide** la página construida con los comandos de `references/construccion.md` §7 (`verificar`, `movimiento`, `contraste` y los demás). Un fallo se corrige o se explica por escrito; lo que dicen que no pudieron medir se mira a ojo. Si no hay navegador, se dice que quedó sin medir (`scripts/revisar-equipo.mjs` muestra qué falta).

Se hace la de la guía (franjas 0, eyebrows, acentos, formas, contraste) y además:

- [ ] **Componentes:** ninguno ❌ del catálogo; cada ⚠️ cumple su condición, anotada en el plano.
- [ ] **Layouts** (`layouts.md`): el DOM está en el orden en que se lee y se tabula; nada se reordena solo en lo visual (`order`, `dense`); reflow a 320 px sin scroll horizontal; el hero full bleed tiene el LCP medido y el texto sobre imagen tiene su contraste medido.
- [ ] **Animaciones y efectos** (`animaciones-scroll.md`, `efectos.md`): cada uno tiene su alternativa para movimiento reducido y su equivalente táctil; las cartas arrastrables llevan botones alternativos (WCAG 2.5.7); ninguna escena fijada usa `100vh`; los filtros y máscaras animados están medidos.
- [ ] **SEO, AEO y GEO** (`seo-aeo-geo.md`): `curl` y la página con JavaScript desactivado muestran el texto de cada escena; title, description, encabezados y JSON-LD coherentes con lo visible; `robots.txt` y los rastreadores de IA decididos con la persona; ningún dato inventado ni promesa de posicionamiento.
- [ ] **Modelo 3D de Blender** (`blender.md`), si lo hay: peso del `.glb` y del póster anotados, cámara compartida en `camara.json`, luz igualada midiendo, y el script que lo generó en el repo.
- [ ] **Render 3D** (`render-3d.md` §7), si hay escena: cada efecto dice qué representa, los ms por cuadro se midieron con `readPixels` y la tarjeta gráfica real (si no se pudo, se dice «fluidez sin medir»), la bajada automática de calidad se probó, sin GPU queda el póster y el póster se recapturó al final.
- [ ] **Acabados** (`acabados.md` §6), si hay objeto: lista de materiales en el plano, cada uno muestra lo que lo delata a la distancia real, y la lámina se enseñó antes de construir.
- [ ] **Editable:** textos y datos, tokens y activos están separados del código y hay un `EDITAR.md` (`plantillas/EDITAR.md`); los logos e imágenes de relleno están marcados como tales.
- [ ] Los textos pasan la lectura en voz alta (`references/textos.md`) y ninguno está en la tabla de señales artificiales.
- [ ] La fuente no la usa otra web suya, y la portada no es la partida texto|imagen sin un motivo escrito.
- [ ] La portada dice qué es y para quién: el texto está en el HTML, se ve completo sin JavaScript y con movimiento reducido, y **el titular completo se lee antes de los 4 s** de la apertura. La apertura es parte de la historia y se puede saltar con cualquier gesto.
- [ ] **Apertura y revelado:** hay «nada» al empezar; cada pieza de la portada parte transparente y no salta; el registro elegido (golpe, construcción o entrada corta) cumple su tabla, y **si es golpe** (temblor, ondas, caída del titular) cae cuando el objeto llega y el plano dice qué impacto tiene la idea: nunca «porque sí»; **toda la apertura termina en su ventana (de 3 a 5 s; la entrada corta, menos de 2 s)**; un gesto la salta; y cada elemento de abajo espera transparente hasta que se llega a él. Se comprueba **inspeccionando las animaciones**, no a ojo (`animacion.md` §4b), y la versión anterior debe fallar esa prueba.
- [ ] **Costo de la apertura anotado:** LCP del navegador y tropiezos de cuadros en la GPU real, con la cifra. Y se le dice a la persona que **si se siente bien lo decide quien la abre**: ninguna prueba lo mide.
- [ ] **Escala de tamaños medida:** se listan los `font-size` calculados de los `h1`, `h2` y `h3` a 375 y 1366 px. Nada pasa de 56 px salvo portada, mensajes de la escena fijada, cumbre y cierre; el cierre es más chico que la portada y las listas de lectura caben en una pantalla.
- [ ] **Navegación del giro** (`navegacion.md` §6): el plano dice qué patrón y por qué; son enlaces reales en un `<nav>`, mismo orden en todas las páginas, todos visibles si son 5 o menos, completa sin JS, no tapa el foco; **no hay panel de progreso fijo sin motivo escrito**.
- [ ] **Botones y textos** (`persuasion.md`): cada botón dice resultado y siguiente paso; hay una escalera de dos botones; la objeción principal se responde bajo el botón; ninguna cifra, urgencia, reseña ni «gratis» que no sea real; lo que la persona no pueda defender con una fuente se anota.
- [ ] **Sitio de varias páginas** (`multipagina.md`): cada página interna se siente del mismo mundo que la portada (se compara una captura de la portada con la de Equipo a 1366 y 375); la apertura no se repite; hay `@view-transition` con alternativa; el movimiento continuo se puede pausar; el contraste se midió sobre el fondo animado real.
- [ ] Con `prefers-reduced-motion: reduce` la página se lee entera y nada se queda oculto.
- [ ] Con el teclado (Tab) se llega a la navegación, al botón de contacto y a los enlaces, con foco visible.
- [ ] El scroll nativo no está secuestrado. Si una escena cambia el sentido del scroll, lo dice junto al cursor.
- [ ] El sonido, si hay, empieza apagado.
- [ ] El peso y la fluidez están medidos y anotados: tamaño total, número de `canvas`, FPS en el equipo donde se midió. Se anota la cifra medida, no la impresión.
- [ ] **Móvil:** se comprueba en 375 × 812, emulando y en un teléfono real si se puede.
  - La idea central, el objeto que persiste y las escenas fijadas siguen ahí.
  - Nada depende del hover.
  - Los botones miden 44 px o más.
  - Las cifras de rendimiento cumplen el presupuesto de `references/animacion.md`.

## Reglas duras

- **No se propone antes de entender.** Las alternativas se escriben después de fijar el propósito y de investigar lo que haga falta; una palabra con dos sentidos que cambian la página no se adivina en silencio.
- **No se construye antes de acordar.** El briefing (paso 0) termina con una alternativa elegida por el usuario; hasta entonces no se genera código, imágenes de la página ni archivos del proyecto (sí la muestra de colores, letras y acabados).
- **No se copia una web de referencia.** Se toman patrones (escena fijada, panel de datos, objeto que persiste), nunca su marca, su metáfora, sus textos ni su diseño.
- **La inmersión no reemplaza el contenido.** El texto real (qué hace, proyectos, contacto) existe en HTML, se puede leer y se puede indexar.
- **Lo legal y lo ético también son diseño:** licencias de fuentes, imágenes, logos, marcas de terceros y modelos 3D (no se usan sin licencia o permiso del titular; si no hay, se marcan «de ejemplo»), crédito a los autores, nada de datos personales sin motivo (teléfono, dirección), y la ley de datos personales del país de la persona si hay formulario (`que-debe-tener.md`).
- **No se declara algo que no se midió.** «Fluido», «rápido» o «accesible» solo se escriben con la medición al lado.

## Al terminar

Se le dice en simple a la persona:
- la idea central y el guion de escenas;
- qué interacciones se usaron y por qué;
- qué se midió (peso, FPS, contraste);
- qué queda abierto.
