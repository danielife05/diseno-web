# Animación: principios, rendimiento y móvil

En estas webs la animación **es** la experiencia: guía la mirada, cuenta la historia y confirma cada acción. Por eso se diseña con el mismo cuidado que el texto, y se le exige lo mismo: un motivo, ritmo y que vaya fluida en un celular.

## 1. Cada animación tiene un trabajo

| Trabajo | Ejemplo | Si no lo tiene |
|---|---|---|
| **Orientar**: dónde estoy, qué cambió | Sección activa que se enciende, transición entre escenas | Sobra |
| **Responder**: el sistema te escuchó (Nielsen 1) | Botón que reacciona al pasar el mouse, «copiado» al copiar el correo | Sobra |
| **Narrar**: la historia avanza | Objeto que persiste, texto que se revela, cambio de tema | Sobra |
| **Encantar**: el momento que se recuerda | Uno por página como máximo: el momento cumbre | Si hay tres, ninguno es cumbre |

## 2. Dos tipos de movimiento

- **Atado al scroll (scrub):** el avance del scroll **es** el tiempo de la animación. Se usa en el objeto que persiste, las escenas fijadas y el texto que se revela.
  - Lo hace el visitante, así que no tiene duración propia.
  - Necesita **suavizado**: el valor mostrado persigue al real con `lerp` de 0,1 a 0,2 por cuadro, para que las muescas de la rueda no se vean como saltos (ver `objetos-3d.md`). Con JavaScript, ese es el `lerp`; con CSS nativo (`animation-timeline`) el suavizado lo da el navegador y no se añade. Solo el fallback con JavaScript lo necesita (`animaciones-scroll.md`, «Reglas comunes»).
- **Disparado (trigger):** algo entra en pantalla o el usuario hace algo, y la animación corre su duración. Sirve para respuestas, entradas de elementos y cambios de estado.

## 3. Duración y curvas de las animaciones disparadas

Fuente: NN/g, artículo sobre duración de animaciones (nngroup.com/articles/animation-duration/), consultada el 07-12-2026.

- Respuestas a un gesto: **100 a 400 ms**. La entrada de cada pieza de la portada dura de 600 a 1200 ms (§4b), y un efecto puntual (tinta, onda), de 300 a 600 ms.
  - Una respuesta simple, como un botón o un interruptor, dura **unos 100 ms**.
  - Un cambio grande, como un panel o una transición de escena, dura **200 a 300 ms**.
- **Lo que entra dura un poco más que lo que sale**: alrededor de 300 ms frente a 200 a 250 ms.
- **Curvas:** entrar con *ease-out* (llega rápido y se asienta); salir con *ease-in* o *ease-in-out*; **nunca lineal** en interfaz. Lo lineal solo sirve en lo atado al scroll, donde el ritmo lo pone el dedo, y aun ahí el suavizado se aplica por tramo.

**Coreografía:** cuando entran varios elementos, van **escalonados** (por ejemplo de 40 a 80 ms entre uno y otro) y en el orden de lectura. Es regla de oficio, no un dato de NN/g. Nunca entra todo a la vez ni hay diez cosas moviéndose.

**Del oficio de la animación clásica** (conceptos, no cifras):
- **anticipación**: un pequeño gesto antes del movimiento grande;
- **seguimiento**: lo que llega se pasa un poco y vuelve;
- **puesta en escena**: una sola cosa importante se mueve a la vez.
Hacen que un objeto parezca tener peso, como el giro del cubo Rubik que acelera y se asienta.

## 4. La apertura: de nada a algo

1. El HTML trae el titular y el **póster** del objeto que persiste. Todo el texto está en el HTML: con JavaScript apagado o con movimiento reducido se ve completo y desde el primer cuadro.
2. **Nada aparece de golpe, y el comienzo se tiene que sentir.** Una entrada correcta pero tímida no se nota y desperdicia el primer momento: ver §4b.
3. No se espera a que cargue la librería 3D para mostrar algo: la apertura corre sobre el póster. La parte pesada (three.js, vídeo) llega **cuando la apertura termina** y **reemplaza al póster sin que se note**.
4. **La apertura no es una pantalla de carga** y no hay pantalla de espera: ni porcentaje ni ruedita. Arranca en cuanto la fuente y el póster están listos; hasta entonces (0,7 s como máximo) se ve **el color de fondo de la propia página** (oscuro solo si la idea lo es). Sin apertura, nada de esto. Nunca se fabrica una espera, y **se salta con cualquier gesto**. Los primeros segundos deciden (`hci.md`): NN/g (2011) da los primeros 10 s como los críticos; los 3 a 5 s de esta skill son un criterio propio, más exigente [INFERIDO]. Por eso la apertura completa cabe en esa ventana y el titular se lee antes de los 4 s.

## 4b. La apertura y el revelado

**Obligatorios en toda página**, no cuentan entre las interacciones que se eligen.

**Manda la carga.** Un elemento transparente no cuenta como pintado (web.dev, LCP), así que el titular o la imagen grande tiene que **empezar a verse** pronto: LCP de 2,5 s o menos, **medido con la apertura puesta** (`scripts/peso.mjs`). Si no llega, se acorta la apertura o se pasa a entrada corta. La ventana de 3 a 5 s es para la apertura entera, no para el titular, que se lee antes de los 4 s.

### Los tres registros

| Registro | Cuándo | Duración | Qué tiene |
|---|---|---|---|
| **Entrada corta** | Página sin objeto protagonista, o gente que llega apurada a hacer algo (reservar, llamar, consultar) o desde un buscador | Termina antes de **2 s** | El titular ya está o entra en menos de 0,3 s; las demás piezas entran una tras otra, de 600 a 1200 ms, en orden de lectura |
| **Apertura de construcción** | La idea es progresiva, seria o emotiva (un hilo que se cose, un dato que aparece, una escena que se arma) | **De 3 a 5 s** en total | Nada → el elemento de la idea crece o se dibuja → luz y forma que se asientan → lectura. **Sin temblor, sin ondas, sin rebote** |
| **Apertura con golpe** | Hay un objeto o un hecho que llega con impacto (un producto que aterriza, unos faros que se encienden, una gota que cae) y la portada es el momento de cumbre | **De 3 a 5 s** en total | Nada → punto → crecimiento con aceleración → **golpe** → lectura |

**Cómo se elige.** El registro sale de la idea central y del tono, y el plano lo escribe con su motivo. La pregunta que decide: **¿qué llega en esta página y con qué fuerza?** Si la idea tiene un impacto real (un objeto que llega, una gota que cae, unos faros que se encienden), va el **golpe**. Si es un proceso, un tono serio o emotivo, va la **construcción**. Si no hay objeto protagonista o la gente llega apurada, la **entrada corta**; las dos inmersivas van cuando la primera impresión es parte del propósito. Lo que se conserva en los tres es el «de nada a algo» y una primera impresión coherente con el giro; **el temblor y las ondas son un recurso del golpe, no el sentido de la apertura**: unos faros en una web de transporte y agua en una web de agua sí; una sacudida en un tema delicado no. No se pregunta: se decide por la idea y el tono, y cada propuesta lo cuenta como lo que se verá al entrar (`briefing.md` §4). Ante la duda no se asume el golpe.

### La apertura con golpe, en cinco tiempos

*Es la receta del registro con golpe. La **construcción** usa los mismos tiempos 1, 2, 3 y 5; en el 4 pone un asentamiento en vez de golpe: el elemento llega a su forma final con una curva suave (sin rebote), el titular se asienta (`translate` corto + `opacity`) y no hay temblor ni anillos.*

Se escribe como una tabla antes del código, con **un solo instante de referencia** (en una página de prueba, `--ti`, el golpe) del que cuelgan los demás retrasos:

| # | Tiempo | Qué ve el visitante | Cómo |
|---|---|---|---|
| 1 | **Nada** (0 a ~0,7 s) | Pantalla del color de fondo de la página (oscuro solo si la idea lo es), sin nada | Todo en espera bajo `html.js:not(.intro)`; `intro` llega cuando fuente y póster están listos (tope 0,7 s) |
| 2 | **Punto** (`--ti` −1,2 s) | El objeto, diminuto, empieza a venir hacia ti | `scale: .04 → 1` con curva de entrada larga (acelera) y un giro (`rotate`) |
| 3 | **Crecimiento** (`--ti` −1,1 s) | Un círculo de luz crece desde el objeto, cada vez más rápido | Una capa con `clip-path: circle(0 → 110vmax at <centro del objeto>)` y la curva `cubic-bezier(.7, 0, .84, 0)`: casi quieta al principio, arrasa al final |
| 4 | **GOLPE** (`--ti`) | El objeto llega y pega: el escenario tiembla, sale una onda, el titular cae con rebote | Ver abajo |
| 5 | **Lectura** (`--ti` +0,4 a +2,3 s) | Barra, frase, texto, botón, medidor, uno tras otro | `translate` corto + `opacity`, escalonados de 300 a 400 ms |

**Qué hace que el golpe se sienta** (se usan todas, una sola vez por página):
1. **Velocidad máxima y parada en seco.** El objeto no se frena: llega con la curva en su punto más rápido, se pasa un poco (≈ 10 %), rebota y se asienta (`cubo-llega`: cada tramo con su propia `animation-timing-function` dentro de los keyframes).
2. **El escenario reacciona.** Un empujón hacia afuera (`scale 1.05`) que se apaga con un temblor de unos 2 vmin en 560 ms. Se anima el contenedor con las propiedades individuales `scale` y `translate`, y se pone `overflow-x: clip` (no `hidden`: rompe el `sticky`) en el padre para que no ensanche la página.
3. **Una onda que sale del objeto.** Dos anillos SVG con `vector-effect: non-scaling-stroke` que crecen y se desvanecen (`scale .5 → 3.4`, `opacity .55 → 0`), con `fill-mode: forwards` para que no se vean antes de su hora.
4. **La luz termina de cubrir la pantalla justo ahí.** El círculo del tiempo 3 llega a su radio máximo en el instante del golpe.
5. **El titular cae con rebote.** `cubic-bezier(.18, 1.3, .34, 1)` desde fuera de la pantalla, con `scale 1.18 → 1`. «Cubo» y «3×3» no llegan a la vez: 120 ms de diferencia.
6. **Lo que informa viene después del golpe**, nunca durante: el ojo ya está en el centro.

### Límites (no se cruzan sin decir por qué)

- **La apertura completa termina entre los 3 y los 5 s** (contado desde el inicio de la carga, con el arranque incluido). **El titular completo se lee antes de los 4 s.**
- **La imagen de la portada se descubre con una máscara (`clip-path`), no desde transparente.** El navegador da por cargado lo que ya se ve: medido en la misma página de prueba, a 375 px, con `clip-path` el LCP fue de 0,2 a 0,4 s y con `opacity: 0 → 1`, de 1,9 a 2,1 s. Así una apertura larga no castiga la carga. El titular sí entra por opacidad. Ejemplo que cumple todo: `tests/paginas/apertura-construccion.html` del repo. [SÓLIDA] (medido, sin frenar la CPU)
- La **entrada corta** no usa estos límites: termina antes de 2 s y el titular se lee de inmediato.
- El **primer elemento visible** (el punto) aparece antes de 1,2 s desde que se abre la página, y **el golpe cae entre 1,2 y 2,4 s** después de que arranca la apertura.
- **Una sola vez por visita.** Nada de repetirla al volver a la portada con el scroll.
- **Se salta con cualquier gesto** (rueda, toque, tecla, clic, scroll): las animaciones se terminan al instante (`a.finish()`) y todo queda en su sitio. No hay botón visible; si se agrega, mide 44 px.
- **No secuestra el scroll:** la página se puede mover desde el primer instante; el gesto solo termina la apertura.
- **Con movimiento reducido no hay apertura:** ni fondo vacío al inicio, ni círculo, ni temblor. La luz es el fondo de siempre y todo está visible desde el primer cuadro.
- La decoración (la luz, los anillos) lleva `aria-hidden`; el texto real nunca depende de que la apertura ocurra y se oculta solo por opacidad (nunca con `visibility` ni `display`).

### El revelado al bajar

Nada aparece de golpe, pero **no todo entra igual**: el mismo movimiento de 30 px en todos los bloques es de plantilla. Lo que no está en la portada espera transparente y se revela al entrar en la ventana (`IntersectionObserver`, una sola vez). La **subida corta con fundido** (baja unos 30 px mientras se aclara) queda para los bloques de lectura; titulares, imágenes y listas usan el revelado que les corresponda, y como máximo la mitad de los bloques comparte el mismo. Una sección informativa entra una vez y **se queda quieta**. Los hermanos van escalonados, 90 ms entre uno y otro, en orden de lectura.

### Cómo se arma sin fallos

- Un script mínimo en el `<head>` pone la clase `js` en `<html>`. Los estados ocultos se escriben **solo bajo `.js`**: sin JS, todo se ve.
- `intro` la enciende ese script cuando las **fuentes y el póster están listos** (`document.fonts.load(...)` y `img.decode()`, con tope de 0,7 s para que la pantalla vacía nunca se alargue). `document.fonts` está vacío cuando corre el script del `<head>`: se espera a `DOMContentLoaded`.
- Mientras no hay `intro`, las piezas están en `opacity: 0` y la luz es un punto; con `intro`, cada una corre su `@keyframes` con `backwards` (o `both`, o `forwards` para las ondas) para que el retraso también las mantenga ocultas.
- Si el objeto o el contenedor ya usan `translate` o `transform` (para centrarse, para el scroll), la apertura se anima con `scale` y `rotate` individuales y no con `transform`.
- **Lo que queda pegado al borde de abajo** (el pie) no llega a «entrar» en la ventana: al llegar al final de la página se marca todo como visto.
- **La parte pesada espera a que termine TODA la apertura** (todas las `CSSAnimation`, con tope de 5,2 s): si no, el navegador compite entre animar y cargar el 3D y la apertura se atasca.
- Ocultar por **opacidad**, no con `visibility: hidden` ni `display: none`: el lector de pantalla debe leer todo.

### Costo que hay que decir

Medido en una página de prueba, en un computador con gráficos integrados: durante los 4 s los cuadros salen a 16,7 ms (59 fps), pero el **LCP** del navegador sube a ~2,25 s (el póster cuenta cuando llega a su tamaño final), contra 0,11 s sin apertura. Sigue bajo los 2,5 s «buenos», **con poco margen**: si se alarga la llegada del objeto, se pasa. Además hay un tropiezo de 65 a 85 ms **al terminar** la apertura, cuando arranca el 3D. Se anotan las dos cifras en la revisión.

### Cómo se comprueba

No mirando el vídeo ni muestreando cuadros con `requestAnimationFrame` (en una GPU lenta se atasca y engaña). Se inspeccionan las animaciones en sí:
- **`scripts/apertura.mjs medir`** (versión genérica de la que se escribió para una página de prueba) (`document.getAnimations()` al encenderse `intro`, moviendo `currentTime`): hay «nada» al empezar; cada pieza parte transparente y pasa por al menos 3 estados (no salta); el temblor y las ondas arrancan cuando el objeto llega; el orden es luz y objeto → golpe → titular → frase → texto → botón; todo termina entre 3 y 5 s (con `REGISTRO=corta`, antes de 2 s); un gesto la salta y deja todo en su sitio.
- **`scripts/apertura.mjs`**: tira de cuadros a tiempos exactos (pausa las animaciones y las mueve), a 1366 y a 375 px. Es lo que se le enseña a la persona para que vea qué pasa y en qué orden. Es GPU por software: no mide fluidez.
- **La fluidez se mide aparte, en la GPU real:** el ritmo de cuadros del panel mientras corre (la página en un `iframe` del mismo origen y un `requestAnimationFrame` en la página de arriba).
- **Contraprueba:** la versión anterior tiene que fallar la prueba.
- **Lo que ninguna prueba dice es si se siente bien.** Eso lo juzga quien la abre; se le dice.

## 5. Rendimiento: qué se anima

Fuente: web.dev, *Animations guide* (web.dev/articles/animations-guide), consultada el 07-12-2026.

- **En lo continuo y lo atado al scroll, solo `transform` y `opacity`.** Se resuelven en la etapa de composición, en la GPU, sin recalcular la página.
- **No se animan** `width`, `height`, `top`, `left`, `margin` ni `box-shadow` grande: obligan a recalcular el layout o a repintar.
- **Hay cuatro excepciones, cada una con su límite, y nada más:**
  - **(a)** `clip-path` en una sola capa de luz o de imagen, en la apertura o en un revelado puntual. **Nunca para el texto:** con `clip-path` el texto puede quedarse a medias.
  - **(b)** abrir un panel pequeño, disparado, de 300 ms o menos y con `contain: layout` (`animaciones-scroll.md` §3).
  - **(c)** `filter`, máscara o tinta en un efecto puntual, disparado, medido y con su veredicto en `efectos.md`. El **desenfoque al entrar** entra aquí con ⚠️: un solo titular por página, que no sea el de la portada (retrasa que se lea), de 600 ms o menos y medido.
  - **(d)** `stroke-dashoffset` de **una** línea fina (una ruta, un hilo), que puede ir atada al scroll. Repinta solo su trazo; se mide si el dibujo es grande.
- `filter: blur()` y `clip-path` cuestan más: se usan con medida y dentro de esas excepciones.
- `will-change: transform` solo en lo que de verdad se va a mover, y se quita después.
- En lo atado al scroll, el trabajo se hace en `requestAnimationFrame` y **solo cuando el valor cambió**.

## 6. Movimiento reducido

Fuente: web.dev, *prefers-reduced-motion* (web.dev/articles/prefers-reduced-motion), consultada el 07-12-2026.

- Las animaciones decorativas se escriben dentro de `@media (prefers-reduced-motion: no-preference)`. Así, quien pidió menos movimiento no las recibe por defecto.
- En JS se lee `matchMedia('(prefers-reduced-motion: reduce)')` y se escucha su evento `change`.
- **Se mantiene el movimiento que informa**, como las respuestas de botones o los cambios de estado, en versión corta o con fundido. Se quita el que solo decora: grandes desplazamientos, parallax, giros continuos.
- El contenido **nunca** depende de que la animación ocurra.

## 7. Herramientas: estado comprobado el 07-12-2026

> Versiones de navegador de scroll-driven animations, `details`, View Transitions y `interpolate-size`: verificadas el 18-12-2026 en `animaciones-scroll.md`.

- **CSS scroll-driven animations** (`animation-timeline: scroll()` y `view()`). MDN las marca **Baseline 2026, «newly available»**: funcionan en los navegadores actuales, pero los viejos no las tienen. Se usan detrás de `@supports (animation-timeline: scroll())`, con una alternativa en JS o estática. Las versiones exactas por navegador no se verificaron.
- **GSAP y sus plugins** (ScrollTrigger, SplitText, MorphSVG) son **gratis para uso comercial** desde el 30-04-2025, con la licencia estándar de gsap.com (modificada el 30-05-2025). Hay que respetar sus restricciones: no usarlo en herramientas no-code que compitan con Webflow y no quitar los avisos.
- **Lenis** (scroll suave) es opcional. El scroll nativo no es un defecto.
- **Unidades `svh`, `dvh` y `lvh`**: Chrome 108+, Safari 15.4+, Firefox 101+, alrededor del 96 % del uso global según caniuse. Las escenas fijadas en móvil usan `100svh`.

## 8. Presupuesto móvil, la meta que se mide

Umbrales «buenos» de Core Web Vitals según web.dev (*Web Vitals*, actualizado el 31-10-2024), medidos en el percentil 75 de las visitas:

| Métrica | Bueno | Qué significa aquí |
|---|---|---|
| **LCP** (pintado del elemento principal) | **≤ 2,5 s** | El titular o el póster del objeto se ven antes de 2,5 s, también en móvil |
| **INP** (respuesta a una interacción) | **≤ 200 ms** | Tocar un botón o el menú responde enseguida aunque haya 3D detrás |
| **CLS** (saltos del diseño) | **≤ 0,1** | Nada salta cuando llega la fuente, el póster o el canvas |

Además, como metas propias de la skill:
- **60 fps** al hacer scroll rápido en un celular de gama media y en un computador con gráficos integrados;
- **primer cuadro 3D en menos de 1,5 s**: con apertura, el 3D espera a que termine y se cuenta desde ahí; sin apertura, desde el pintado. Mientras, está la imagen fija;
- **peso del primer pintado menor de 500 KB**, sin contar lo que se carga diferido.

Son metas de oficio para esta skill, no cifras de web.dev. Se miden con las DevTools del navegador (Performance, frenando la CPU 4× para simular un móvil) y se anotan las cifras.
