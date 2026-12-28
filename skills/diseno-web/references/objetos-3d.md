# Objetos persistentes y 3D movido por el scroll

El objeto que persiste es el hilo de la página (ver `interacciones.md` §B.2). Su imagen fija tiene que **empezar a verse antes de 1,2 s desde que se abre la página**, aunque sea pequeña o a medio descubrir; con golpe, el objeto termina de llegar entre 1,2 y 2,4 s (`animacion.md` §4b) y **moverse fluido en un celular de gama media y un computador con gráficos integrados**. El 3D llega después: con apertura, espera a que termine y su primer cuadro sale en menos de 1,5 s desde ahí; sin apertura, en menos de 1,5 s desde el pintado (`animacion.md` §8). Mientras, está la imagen fija. Si tarda en aparecer, se pierde justo el momento en que se gana la atención del visitante.

## Herramientas

Todas son opcionales; cómo se instalan lo dice cada proyecto. No se instala una herramienta sin leer su licencia y su código.

| Herramienta | Para qué sirve aquí |
|---|---|
| **three.js** | 3D en tiempo real. El objeto se calcula en cada cuadro, así que **cualquier posición intermedia existe**. Sirve para objetos geométricos: cubos, esferas, piezas, partículas |
| **Vídeo o secuencia de imágenes movida con el scroll** | Objetos **fotográficos o filmados**. Se suaviza con interpolación (`lerp` 0,18 por cuadro) y se usa una zona muerta para no tartamudear. Admite vídeos distintos para celular y escenas fijadas (`pin`). Todos los cuadros van como cuadros clave. Generar las imágenes con un servicio de pago **se pregunta antes** |
| **ffmpeg** | Codificar el vídeo para que avance cuadro a cuadro sin saltos (todos los cuadros clave) y sacar el póster en WebP |
| **Blender** | **Taller, no parte de la web** (script genérico y receta en `blender.md`, carpeta `blender/`). Se maneja por script (`blender -b -P script.py`): modela piezas, exporta `.glb` y renderiza el póster con la misma cámara que three.js. Cycles puede correr solo en CPU (la aceleración depende de que la tarjeta esté soportada; varios gráficos integrados no lo están); el póster de un cubo de 1024 px y 96 muestras tardó 26 s |

**Spline** es cómodo, pero su visor pesa más y depende de su servicio.

**Para que pese menos:** se mide primero qué pesa. Fuente con subconjunto y una sola familia; sin three.js si un sombreador, SVG o CSS alcanza (una web de agua embotellada: 154 KB); y `.glb` con meshopt o Draco (punto 3 de abajo).

## Cuál elegir

**Primero, qué representa.** El objeto sale de lo que la web cuenta y alguien lo reconoce sin explicación: una maqueta del local, la pieza que se vende, el recorrido de un envío. Una forma abstracta solo entra si el tema es abstracto y el plano dice qué significa cada parte.

1. **¿El objeto se puede describir con geometría simple** (cajas, esferas, líneas, partículas)? Entonces se usa **three.js procedural**.
   - No hay archivo de modelo; el código es el modelo.
   - Pesa poco, se ve nítido a cualquier resolución y puede reaccionar al cursor o al toque.
2. **¿Es algo real, fotográfico** (un plato, un satélite filmado, una persona)? Entonces se usa **un vídeo o una secuencia movida por el scroll**.
   - Pesa más, del orden de MB.
   - Los estados intermedios son los cuadros que se grabaron, no cualquiera.
3. **¿Es un modelo propio hecho en Blender, o complejo hecho por otra persona** (`.glb`)? Para el modelo propio, `blender.md` trae el flujo de exportar y renderizar el póster. Si es de otra persona, Entonces se usa three.js con GLTFLoader.
   - El modelo se comprime con meshopt o Draco si pesa más de ~10 KB sin comprimir (`blender.md` §4).
   - Antes de usarlo se comprueba su licencia.
4. **¿No hay 3D que aporte?** Entonces el objeto que persiste se hace con SVG animado o tipografía. Es la opción más barata y a menudo la mejor.

## Sin Blender

No se pide instalarlo. En este orden:

1. **Three.js con formas propias.** Cajas, esferas, tubos, perfiles girados (`LatheGeometry`: botellas, tazas, jarrones) y siluetas con grosor (`ExtrudeGeometry`: letras, piezas planas), con los acabados de `plantillas/materiales/`. Cubre la mayoría de los objetos de una web.
2. **El póster sale de la misma escena:** `node "<skill>/scripts/poster.mjs" <dirección> public/activos/poster.webp`. La página, abierta con `?poster`, enciende el 3D aunque no haya tarjeta gráfica y entrega el lienzo en WebP transparente (el código va al comienzo del guion). Así coincide con el primer cuadro sin igualar cámaras.
3. **Un modelo que la persona ya tenga** (`.glb`), con su licencia revisada.
4. **Dibujo en SVG o fotos reales** si la forma es orgánica (una cara, un animal, comida): con formas simples queda de juguete.

Lo que se pierde: modelado a mano, luz calculada (oclusión horneada) y el póster con trazado de rayos. Se dice en el plano y a la persona, solo si cambia lo que va a ver.

## Receta: cubo Rubik que gira con el scroll

Se usa three.js procedural. Un cubo Rubik son 27 piezas con caras de color. Lo difícil no es el modelo, sino que **los giros intermedios se vean fluidos hacia adelante y hacia atrás**.

### Modelo

- Las piezas son 26 cubos pequeños; el centro no se ve.
- Se dibujan con `InstancedMesh` y una geometría de caja con bordes redondeados, en una sola llamada de dibujo.
- Las pegatinas pueden ser un segundo `InstancedMesh` con planos finos, o colores por cara en la geometría.
- El material es `MeshStandardMaterial` con una luz ambiental y una direccional, **sin sombras en tiempo real** en este caso: el cubo flota y no hay suelo que las reciba. (Las sombras no son lo que más cuesta: medido en un computador con gráficos integrados, 1,4 ms de 15, y la resolución 5,6. Con suelo, sí compensan: `render-3d.md` §4.) Si hace falta una, basta una sombra fija como imagen debajo.

### Línea de tiempo

1. Se fija una secuencia de giros, por ejemplo `R U R' U' F2 L' …`, de entre 8 y 16 giros. Cada giro dura una unidad de avance.
2. **Se precalculan los estados.** Se guarda la posición y la rotación de cada pieza **después** de cada giro: son N+1 estados. Así ir hacia atrás no exige deshacer giros.
3. En cada cuadro:
   - `t = progreso × N`, `i = floor(t)` y `f = suavizado(t − i)`;
   - se parte del estado `i`;
   - las 9 piezas de la capa del giro `i` se meten en un grupo pivote;
   - el pivote se rota `f × 90°` (o 180° en los dobles) alrededor del eje del giro.

   Como `f` es continuo, **todos los ángulos intermedios existen**. No hay cuadros saltados como en un vídeo.
4. **Suavizado por giro.** Con `easeInOutCubic` sobre `f`, cada giro arranca suave, acelera y se asienta, como una mano real. Opcional: una pausa breve entre giros (un tramo donde `f` se queda en 1) para que cada giro se lea.
5. **Suavizado del scroll.** La rueda del mouse avanza a saltos. Se usa un `progresoMostrado` que persigue al progreso real con `lerp` de 0,1 a 0,2 por cuadro, la misma idea que al mover un vídeo con el scroll. Con esto el giro se desliza en vez de saltar entre muescas.
6. **Además del scroll:** una inclinación leve siguiendo al cursor, o al giroscopio en móvil solo si el usuario lo permite. Se suma al giro, no lo reemplaza.

### Carga rápida: que empiece a verse antes de 1,2 s

1. **Póster primero.** Una imagen WebP o AVIF del cubo, sacada del mismo render en el estado 0 (menos de 40 KB), va en el HTML con `fetchpriority="high"`. Es lo que ve el visitante en el primer instante.
2. **three.js después.** Se importa con `import()` diferido cuando la página ya pintó, o cuando la sección se acerca (`IntersectionObserver`). Solo se importa lo necesario: empaquetado con Vite para quitar lo que no se usa; en un solo archivo HTML sin construcción, módulo ESM por CDN con versión exacta y SRI, avisando que necesita internet (`construccion.md` §6).
3. **Fundido de póster a canvas** cuando el primer cuadro 3D está listo. Si coinciden en encuadre, el cambio no se nota.
4. **Renderizar solo cuando cambia algo.** Ni scroll, ni cursor, ni interpolación pendiente: entonces no se dibuja. Ahorra batería y GPU, sobre todo en móvil.
5. **Pausa fuera de pantalla.** Si el canvas no se ve, no se dibuja (`IntersectionObserver`).
6. **Resolución acotada.** `renderer.setPixelRatio(Math.min(devicePixelRatio, 2))`, y 1,5 en móvil si cae de 60 fps. Es práctica común de la comunidad, no una recomendación del manual de three.js: se decide midiendo. Sin `antialias` si los bordes redondeados ya suavizan.
7. **Medir**:
   - tiempo hasta ver el póster;
   - tiempo hasta el primer cuadro 3D;
   - FPS al hacer scroll rápido, en un computador con gráficos integrados servido por http y en un celular de gama media real o emulado con la CPU frenada;
   - peso total.
   Se anota la cifra, no la impresión.

### Probado en un prototipo: una página de un cubo 3×3

Lo que confirmó y lo que cambió de la receta:

- **Funciona como se diseñó.** Cada cuadro tarda unos 3 ms (matrices, dibujo y espera a la GPU), medido en un computador con gráficos integrados, a 1366 px y en móvil emulado con DPR 2. Usa 2 llamadas de dibujo. El primer pintado pesa 109 KB y three.js llega diferido, con 161 KB más.
- **Blender hace la pieza y el póster; three.js hace los giros.** Ambos leen la misma cámara y la misma orientación de `src/config.js`, por eso el póster y el primer cuadro 3D coinciden en encuadre.
- **El póster lleva fondo transparente (canal alfa).** Así la apertura puede poner el objeto sobre negro, hacerlo venir desde un punto y que choque sobre el color de la página sin un recuadro alrededor (`animacion.md` §4b). El de ese prototipo tiene alfa 0 en las esquinas y 255 en el centro, comprobado con Pillow. La sombra va aparte (un elemento propio), para poder animarla al caer.
- **La luz se iguala midiendo, no a ojo.** El color medio del lienzo se compara con el del póster, y la luz se ajusta hasta quedar a ±1 por canal. Con la luz de partida, el 3D salía un 25 % más claro y el cambio de póster a 3D se notaba.
- **Exportar con `export_yup=False`** y modelar en coordenadas de three.js. Para el render, todo cuelga de un vacío girado +90° en X: así no hay conversión de ejes en ningún lado.
- **El giro de todo el cubo a lo largo de la página** va de una vista de tres cuartos a la opuesta. Si termina de frente, se pierde la sensación de volumen.
- **No medido:** un celular real, la red real, `prefers-reduced-motion` en el navegador.

### Móvil: el mismo efecto, no uno recortado

- El cubo está fijado en una escena de pantalla completa (`100svh`) y el dedo hace el mismo papel que la rueda.
- Se encuadra para vertical: el cubo más grande, fijo arriba, y el texto pasa por debajo, no al lado (`layouts.md` §2).
- Con `prefers-reduced-motion`, el cubo salta de estado en estado con un fundido corto en vez de girar. El contenido sigue ahí.
