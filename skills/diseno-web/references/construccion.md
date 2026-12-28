# Construcción — cómo se pasa del plano al código

Esta skill decide **qué** se construye. Este archivo dice **cómo se construye** para que la skill funcione sola, sin depender de otra de diseño frontend. Si hay otra skill de interfaz disponible, se puede usar **después de** que el plano esté escrito, nunca para volver a decidir la estética: la estética ya la decidió el paso 4.

Todo lo de abajo es una regla con algo que se puede comprobar.

**Al construir no se suaviza lo acordado.** El plano ya dice qué carácter tiene la página: se ejecuta entero y con precisión, no a medias «por seguridad». Una dirección intensa pide código y movimiento a su altura; una sobria pide medidas, espacios y letra exactos, no más adornos. Antes de escribir se nombra **lo único que alguien va a recordar** (`PLANO-web` §2) y ahí se pone el mejor esfuerzo; si al terminar no se nota en la primera captura, falta.

## 1. Stack por defecto (y cuándo cambia)

| Situación | Stack | Por qué |
|---|---|---|
| Una sola página, sin imágenes de contenido | **Vite + HTML + CSS + JS sin framework** | La carga son decenas de KiB; un framework no ahorra nada en una página; lo caro son el JS y la GPU de los efectos |
| Varias páginas, imágenes de contenido o listas de datos (equipo, proyectos, catálogo) | **Astro en modo estático**, sin framework de interfaz, con los scripts de la escena en JS sin framework | Componentes compartidos (la navegación idéntica en todas las páginas), imágenes optimizadas (AVIF/WebP, tamaños, `width`/`height`) y colecciones de contenido para que otra persona edite |
| El objeto protagonista es 3D | three.js (o OGL para un solo sombreador), cargado solo en esa escena | `objetos-3d.md` |

No se instala una librería de animación «por si acaso»: se justifica con un efecto del plano y su costo.

## 2. Estructura del proyecto (la maqueta que otra persona puede editar)

La **estructura de la página** (secciones, orden, forma de cada escena) es única de cada web y sale del plano. La **estructura de edición** es siempre la misma, para que se sepa dónde tocar (`plantillas/EDITAR.md`):

```
src/contenido.*      textos y datos (separados del código)
src/tokens.css       colores, fuentes, esquinas y tiempos como variables
public/activos/      logo (SVG con currentColor) e imágenes con «ranura»: nombre, tamaño, alt, formato
docs/                PLANO.md · VERSIONES.md · capturas
tests/  scripts/     pruebas y mediciones
```
- Un **logo o imagen de relleno** se marca como tal («logo de ejemplo»); nada inventado que parezca real.
- Ningún color, fuente ni tamaño suelto fuera de `tokens.css`.

## 3. HTML

- El **texto real vive en el HTML** (indexable, legible, seleccionable); los efectos lo adornan, no lo reemplazan.
- Puntos de referencia: `header`, `nav`, `main`, `section` con `h2`, `footer`; un solo `h1`. Enlace de salto al contenido.
- Todo lo importante se **lee sin JavaScript**: la clase `js` se pone en `<html>` desde un script en línea, y lo que oculta algo hasta animarlo solo lo hace bajo `html.js`.
- **Un formulario se ve y sirve sin JavaScript.** No se esconde ni se cambia por otro texto: sus preguntas y opciones están en el HTML, y su botón ya lleva a algo que funciona (el chat con un mensaje general, el correo, el envío normal). El guion lo mejora: arma el mensaje con lo elegido.
- **Imagen para cuando se comparte el enlace**, siempre: una página aparte de 1200 × 630 (`docs/compartir.html`) con el nombre y una sola cosa, en grande; se captura con `capturas.mjs … 1200 630 compartir top` y se copia a los activos. En `og:image` va la dirección completa si ya se sabe el dominio; si no, la ruta del archivo, y en lo pendiente se dice que hay que completarla al publicar.
- Imágenes con `alt` (vacío si son decorativas), `width` y `height` (sin saltos de diseño) y `loading="lazy"` salvo la principal.
- Navegación con `aria-current="location"` en el capítulo activo; la actual marcada en sitios de varias páginas.

## 4. CSS

- Variables en `:root` (`tokens.css`); `clamp()` para tamaños fluidos; unidades `svh` (no `dvh`) para escenas a pantalla completa.
- **En lo continuo y lo atado al scroll, solo se animan `transform` y `opacity`**; las cuatro excepciones están en `animacion.md` §5. Nada de animar `width`, `top` ni `box-shadow` en bucle.
- `@media (prefers-reduced-motion: reduce)`: sin apertura, sin escena fijada, sin bucles; la página se lee entera.
- `animation-timeline` solo detrás de `@supports`, con respaldo en `IntersectionObserver`.
- Una esquina de radio para toda la página; contraste calculado (texto 4,5:1; texto grande y trazos 3:1); el acento, solo en texto grande y trazos.
- Objetivos táctiles de 44 px o más; foco visible; nada depende del `:hover`.

## 5. JavaScript

- Módulos pequeños, un archivo por comportamiento (`hilo.js`, `apertura.js`, `revelado.js`…). Escuchadores `passive` para scroll y toque.
- **Se dibuja solo cuando algo cambia** (`requestAnimationFrame` encadenado mientras hay interpolación pendiente, no un bucle eterno). Lo atado al scroll lleva suavizado.
- **Nada de medir con `getBoundingClientRect` mientras algo anima** si la medida es de diseño: se usa `offset*`.
- La apertura se puede **saltar con cualquier gesto** (rueda, toque, tecla, puntero) y tiene un temporizador de respaldo.
- Todo movimiento automático de más de 5 s junto a contenido lleva pausa, en cualquier página (WCAG 2.2.2).
- Copiar al portapapeles, con respaldo (`execCommand`) y un aviso accesible (`aria-live`).

## 6. Rendimiento y carga

- Fuentes servidas desde el propio sitio (`@fontsource`), **con el CSS combinado y `unicode-range`** (no un archivo por subconjunto: medido, ahorró 17 KB), solo los pesos usados.
- **Librerías:** solo si aportan. En un proyecto que se construye (Vite, Astro), todo empaquetado y cero peticiones a terceros (sin analíticas, sin tipografías de Google). En un solo archivo HTML sin construcción, por CDN con versión exacta y SRI, y se avisa que necesita internet.
- Presupuesto: se escribe en el plano (peso máximo, LCP, CLS) y se mide con `scripts/peso.mjs`.
- Se anota el costo de la apertura (LCP con y sin ella) y se dice que **«se siente bien» lo decide quien la abre**.

## 7. Pruebas (qué se automatiza)

`node --test` con pruebas de **contenido y reglas**, no solo de código. Mínimo:
- una portada que dice qué es y para quién; un texto por botón; la navegación con sus enlaces;
- sin franjas laterales, como máximo una etiqueta en mayúsculas por cada tres secciones, sin `infinite` sin pausa, dos acentos como máximo;
- los pares de color con su contraste calculado;
- movimiento reducido y sin JS: nada queda oculto;
- cada cifra o fecha con su fuente;
- en un proyecto que se construye, ninguna petición a terceros; en un solo archivo HTML, solo las librerías declaradas, con versión exacta y SRI.

Después se mide la página **construida y servida** (`npm run preview`, o `python3 -m http.server` si no hay construcción; se usa la dirección que muestre). `<skill>` es la carpeta de esta skill, y se corre desde la del proyecto. Las cuatro primeras se pueden lanzar a la vez:

```bash
node "<skill>/scripts/verificar.mjs" <dirección>
node "<skill>/scripts/movimiento.mjs" <dirección>
node "<skill>/scripts/contraste.mjs" <dirección>
node "<skill>/scripts/escala.mjs" --url <dirección>
node "<skill>/scripts/peso.mjs" --url <dirección> 375 812
node "<skill>/scripts/apertura.mjs" --url <dirección> medir 375 812
node "<skill>/scripts/apertura.mjs" --url <dirección> saltar 375 812
node "<skill>/scripts/capturas.mjs" --url <dirección> 375 812 v1 "top,#seccion@0.5"
node "<skill>/scripts/capturas.mjs" --url <dirección> 1366 768 v1 "top,#seccion@0.5"
```

Las de apertura, solo si la portada tiene una, y la página debe dar su señal desde que se escribe: clase `intro` en `<html>` al arrancar, `listo` al terminar y `window.__LISTO__ = { t0 }` (contrato completo en `scripts/README.md`).

## 8. Antes de decir «listo»
**Se miran juntas las capturas de computador, en fila.** Si en todas hay una imagen a un lado y texto al otro, es la misma página repetida, aunque cambie el dibujo o el color: se rehacen al menos dos partes con otra forma (`layouts.md`), y la portada la primera (`SKILL.md` §2b). Pasa sobre todo cuando un objeto acompaña todo el recorrido: el objeto también cambia de tamaño y de lugar.

**Ninguna clave en el código ni en el repositorio** (la de un servicio de formularios, de mapas o de pagos): lo que llega al navegador lo ve cualquiera. Las dependencias, pocas y con versión fija; `npm audit` sin avisos graves.

`npm test` en verde, `npm run build` sin avisos, capturas a 1366 y 375 revisadas, la lista del paso 7 de `SKILL.md` marcada, y lo no medido dicho: fluidez en la GPU del dispositivo objetivo, un teléfono real, otros navegadores y lectores de pantalla.
