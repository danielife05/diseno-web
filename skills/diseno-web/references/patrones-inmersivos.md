# Patrones vistos al recorrer seis webs de estudios (diciembre de 2026)

> **Idea central.** Se sienten profesionales y no hechas por IA. Se recorrieron en el navegador a 1366×768: espera de 15 s, scroll y movimiento del mouse. Además se miró en el código cómo hacen cada efecto.
>
> Lo que tienen en común no es un efecto concreto:
> - **Toda la página cuenta una sola idea**, con un objeto que se transforma mientras bajas.
> - **Los controles se reconocen al instante**: enlaces de verdad, en su orden de siempre, y el botón de contacto a la vista.
>
> Lo experimental está en el contenido. En la navegación se puede cambiar la forma, no lo que significa ni su orden (`navegacion.md` §1).

## Cada tipo de web en una línea

| Tipo de web | La idea que cuenta | Qué cambia con el scroll | Técnica medida |
|---|---|---|---|
| **Desarrollador independiente** | Cada idea es un universo: un astronauta cae en un agujero negro y sale por un agujero blanco | Cada sección es una escena (ojo, cubos, esfera). El fondo pasa de negro a blanco al llegar al «otro lado» | 9 `canvas` (WebGL), página de **29 700 px**, una sola fuente (Geist), sin color propio |
| **Estudio audiovisual** | Un televisor de tubo con cintas VHS | El scroll **gira un carrusel 3D de cintas** en lugar de bajar la página | La página no se desplaza: mide 768 px y todo ocurre en una sola pantalla. Fuentes pixel y mono |
| **Satélites** | De la órbita a la Tierra | El vídeo se acerca al satélite y el fondo pasa del espacio oscuro al amanecer. Una órbita dibujada recorre la sección | Framer, 8 vídeos, 11 `canvas`, Geist y Geist Mono |
| **Ingeniería de software** | Arquitectura sólida | Una figura 3D de vidrio se queda fija a la izquierda y cambia mientras la lista de servicios pasa a la derecha | Lenis (scroll suave), objetos 3D de Spline, 189 elementos con `clip-path` (revelados con máscara), reglas `animation-timeline` |
| **Automatización para bufetes** | La caja: tu sistema en una caja | El proceso se queda fijo y el número grande cuenta 01 → 02 → 03. La caja reaparece en cada sección | Lenis, GSAP ScrollTrigger (lo delata `pin-spacer`), sombreador en la portada, carga con porcentaje |
| **Estudio de producto** | Del mensaje al prototipo en semanas | **La misma interfaz se construye mientras bajas**: semana 0 mensaje, semana 1 esqueleto, semana 2 diseño. Una línea de tiempo arriba marca la semana | 17 `canvas`, una sola fuente (Space Grotesk), un acento naranja |

## Lo que se repite: por qué se sienten inmersivas

1. **Una metáfora para toda la página**, sacada de lo que venden:
   - satélites → órbita;
   - automatizaciones → una caja;
   - vídeos → cintas VHS;
   - producto → algo que se construye.
   No es un fondo bonito: es el argumento de venta hecho imagen.
2. **Un objeto que persiste y se transforma.** El visitante sigue a ese objeto y por eso no siente cortes entre secciones: el astronauta, la caja, el satélite, la interfaz que se construye.
3. **Escenas fijas.** La sección se queda clavada en pantalla y el scroll cambia lo que hay dentro, en vez de mover la página. Así un paso se ve completo antes del siguiente. Es lo que más se nota en los ejemplos:
   - el contador 01 → 03;
   - la galería de una obra a la vez;
   - la figura 3D que cambia con cada servicio.
4. **Texto que se revela con el scroll.** Va de tenue a brillante o de borroso a nítido, línea a línea. Marca el ritmo de lectura.
5. **Datos del propio mundo en pantalla**, como si fuera el panel de un aparato. Funcionan como «estado del sistema» y te dicen dónde estás:
   - distancia y tiempo en la web del desarrollador;
   - código de tiempo en el estudio audiovisual;
   - `[1/8]` en la de satélites;
   - el porcentaje de carga en la de automatización.
   Un panel fijo de progreso no va por defecto (`navegacion.md` §5).
6. **Cambios de tema con sentido.** El paso de oscuro a claro es un momento de la historia:
   - el agujero blanco;
   - el amanecer sobre la Tierra;
   - la trama de puntos que se disuelve en la web del estudio de producto;
   - la banda de píxeles en la de satélites.
7. **Elementos que reaccionan al cursor:**
   - el ojo que sigue al mouse;
   - una etiqueta junto al cursor con lo que puedes hacer (`[SCROLL/DRAG]` en el estudio audiovisual);
   - un cursor propio, mínimo, en forma de punto.
8. **Orientación siempre visible:**
   - la barra de secciones abajo, con la activa marcada (satélites);
   - la línea de semanas (estudio de producto);
   - la lista de servicios donde el actual se enciende y los demás se apagan (desarrollador).
9. **Mostrar en vez de contar:**
   - una maqueta isométrica con el haz del sensor (satélites);
   - la interfaz que se arma (estudio de producto);
   - el diagrama de tres sistemas desconectados (automatización);
   - dispositivos sobre un pedestal (ingeniería de software).
10. **Tipografía como imagen:**
    - titulares enormes;
    - texto en contorno cortado por el borde;
    - un mini dibujo dentro de una frase (una onda, en la de satélites).
11. **Paleta mínima.** Neutros más un acento (naranja en las de estudio de producto, satélites y automatización; magenta en la de ingeniería de software). En la del desarrollador el único color es el de los trabajos que muestra.
12. **Cada sección con su propia forma.** Hay portada, lista con línea, cuadrícula escalonada sin cajas, escena fija, cita grande y carrusel. **Ninguna** usa cajas con franja lateral.
13. **Controles convencionales** (ley de Jakob, Hick):
    - la navegación tiene entre 4 y 5 enlaces;
    - el logo está arriba a la izquierda;
    - hay un solo botón de contacto que se repite con el mismo texto («Start a project», «Book a call», «Inquire»), a veces como una píldora flotante abajo.
14. **Pequeñas utilidades.** «Copy email» en lugar de un `mailto:`. Sonido opcional y **apagado por defecto**, con un interruptor visible.

## Lo que no hay que copiar

- **Tiempo de carga.** El estudio audiovisual necesitó más de 25 s y la web de automatización muestra un contador. Quien estudia una web puede esperar 15 s, pero un visitante real decide en 3 a 5 s si se queda [INFERIDO] (`hci.md`). No se pone pantalla de espera, ni porcentaje ni ruedita (`animacion.md` §4).
- **Páginas eternas.** La web del desarrollador mide casi 30 000 px. Quien busca el correo o los proyectos tiene que poder saltar ahí desde la navegación.
- **Secuestrar el scroll.** En el estudio audiovisual, el scroll gira un carrusel. Es llamativo, pero rompe la expectativa: sin la etiqueta `[SCROLL/DRAG]` el visitante no sabría qué hacer.
- **Peso en la GPU.** La web del desarrollador tiene 9 `canvas` y la del estudio de producto 17. En un celular de gama media y un computador con gráficos integrados hay que medir antes de decir «fluido».

## Cómo se hace, en simple

| Efecto | Cómo | Alternativa ligera |
|---|---|---|
| Escena fija con progreso | Un contenedor alto (p. ej. 300vh) con un hijo `position: sticky; top: 0; height: 100svh`. El avance (0 a 1) dentro del contenedor mueve lo de dentro | CSS `animation-timeline: view()` (scroll-driven animations). Antes de depender de él, comprobar en caniuse que funciona en los navegadores que importan |
| Animación atada al scroll | GSAP ScrollTrigger con `pin` y `scrub` | `IntersectionObserver` que solo añade una clase al entrar |
| Scroll suave | Lenis | Ninguna: el scroll nativo está bien |
| Objeto 3D | Three.js o Spline | Un vídeo o una secuencia de imágenes que avanza con el scroll |
| Revelado con máscara | `clip-path` animado | `opacity` y `transform` |
| Texto de tenue a brillante | Partir el texto en palabras y animar su opacidad con el avance | Por líneas, al entrar en pantalla |

Todo efecto se apaga con `@media (prefers-reduced-motion: reduce)`, y el contenido se tiene que poder leer sin él.

Lo de la tabla es lo que se vio en el código al recorrerlas. GSAP y sus plugins son gratis para uso comercial desde el 30-04-2025: comprobado en gsap.com. Las scroll-driven animations de CSS son Baseline 2026 según MDN.
