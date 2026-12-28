# Sitios de varias páginas — la portada y el resto son el mismo mundo

Una portada con un mundo propio y páginas internas que no lo conservan se sienten como dos webs distintas. Quien entra a «Equipo» tiene que seguir en el mismo lugar.

Fuente: informe de agentes del 08-12-2026 (MDN, Chrome for Developers, W3C, NN/g, Baymard). Marcas: **[EVIDENCIA]** leído en la fuente, **[INFERIDO]**, **[PRACTICANTE]**.

## 1. Decisión de arquitectura: cada página es su propio HTML

**Varias páginas (MPA), con la misma escena en cada una y transiciones entre documentos.** Por qué y por qué no las otras:

| Opción | Escena | SEO y sin JS | Peso | Veredicto |
|---|---|---|---|---|
| **MPA + `@view-transition`** | Se reconstruye en cada página | Cada página tiene su HTML, se lee sin JS | 0 KB de JS | **Elegida** para sitios de 4-8 páginas |
| MPA + router (Swup ~9,5 KB, Barba ~10,5 KB, Astro ClientRouter) | Persiste (el lienzo queda fuera de lo que se cambia) | Igual: son documentos reales | +10 KB | Solo si la **cámara debe moverse entre páginas** (**[PRACTICANTE]**) |
| SPA con lienzo persistente | Persiste | Depende de SSR o prerender; Google ejecuta JS pero tarda | Un marco completo | No: el sitio es pequeño y lo legible sin JS es requisito |

- **[EVIDENCIA]** `@view-transition { navigation: auto; }` en las dos páginas activa la transición entre documentos. Baseline desde el 08-12-2026: Chrome y Edge 126, Safari 18.2, Firefox 162 (estable desde esa fecha según MDN; caniuse va atrasada; comprobado el 28-12-2026). Límites (Chrome): mismo origen; si la navegación tarda más de 4 s se omite; no aplica a recarga ni a la barra de URL. Sin soporte, la regla se ignora y la navegación es normal. Es mejora progresiva y va dentro de `@media (prefers-reduced-motion: no-preference)`.
- **El costo real** es reconstruir el contexto WebGL en cada página **[INFERIDO]**, y que la primera transición pueda ocurrir sobre un lienzo vacío (Codrops, oct. 2026). Se mitiga con: el HTML pinta de entrada un degradado idéntico al cielo del estado, hasta que el lienzo dibuja; caché HTTP del sombreador; estado de lectura liviano.
- **Estado entre páginas:** `sessionStorage` para recordar que la apertura ya se vio (no se repite) y la fase del cielo.

## 2. Una escena, varios estados

La regla de la coherencia se escribe como **especificación**, no como «que se parezca». **[PRACTICANTE]** (no se encontró una fuente que la formule así; NN/g respalda consistencia y minimalismo).

| Idéntico en todas las páginas | Varía según el estado |
|---|---|
| Tipografía y escala | Altura del horizonte y del fondo |
| Paleta (el cielo como tokens: noche, alba) | Intensidad y velocidad del movimiento |
| Lenguaje de movimiento (curvas y duraciones) | Densidad de texto |
| **El mismo mundo** (en una web de agua embotellada, el mismo mar y el mismo sombreador) | Si corre o queda en foto fija |
| Logo, voz, forma de la navegación | |

Estados que se definen en el plano (cifras a validar):
- **`portada`:** secuencia completa, **una sola vez** por visita; luego sin apertura.
- **`lectura`:** el mundo al 30-40 % de intensidad, bajo un velo del color de fondo, más bajo en la pantalla, movimiento lento. El texto manda.
- **`formulario`:** casi estático.

**Cada página interna lleva un elemento propio del mundo, no solo el fondo:** en una web de agua embotellada, el mar visible en la franja superior y el reflejo del título de la página, de modo que «Equipo» se sienta del mismo lugar que la portada.

## 3. Reglas que no se negocian en las páginas de lectura

- **Pausa (WCAG 2.2.2, nivel A) [EVIDENCIA]:** una animación automática de más de 5 s, junto a otro contenido, necesita un mecanismo para pausarla, detenerla u ocultarla. Un mar que se mueve sin parar detrás de un texto lo requiere: un botón «Pause motion» visible y/o que el mar se congele tras unos segundos en lectura. Con `prefers-reduced-motion`, foto fija desde el primer cuadro.
- **Contraste (WCAG 1.4.3) [EVIDENCIA]:** 4,5:1 para texto normal y 3:1 para grande, **medido sobre el fondo real** (el fondo animado no puede ser la excusa).
- **Rendimiento [EVIDENCIA]:** dibujar a menor resolución y escalar con CSS (MDN); tope de pixel ratio (en lectura, 1-1,25 **[PRACTICANTE]**); no dibujar si no cambia ni si no es visible (IntersectionObserver; WebKit 2019); 30 fps en lectura **[PRACTICANTE]**. **No se encontró una medición publicada del costo por página: se mide en un celular de gama media y en un computador con gráficos integrados.**
- El texto sigue siendo del HTML, indexable y legible sin JavaScript.

## 4. Qué lleva cada página interna

Todo con evidencia de NN/g y Baymard cuando se indica; el resto es **[INFERIDO]**.

**Quiénes somos** (NN/g, 2019): los usuarios esperan claridad y transparencia, comparan con reseñas de terceros, valoran fotos de empleados reales y varias vías de contacto; les molestan las fotos de stock y la jerga. Muchos la saltan si Google responde antes: un resumen breve con pocos hechos fuertes. En un sitio pequeño, equipo y «quiénes somos» pueden ir juntos; si hay varias personas que mostrar o la persona lo prefiere, separados.
- Estructura: qué hacemos en una frase → 3-4 hechos comprobables → a quién servimos → cómo trabajamos → resumen del equipo → contacto visible.

**Equipo** (NN/g, «Photos as Web Content»): el usuario miró más los retratos que las biografías, aunque estas ocupaban 316 % más espacio; las fotos de stock se ignoran. **No hay cifra** sobre cuántas personas mostrar. Una foto real, nombre, rol y **una línea sobre qué resuelve esa persona**. En un equipo pequeño, se muestra a todos. En un prototipo sin fotos reales se usa un retrato marcado «foto de ejemplo» o iniciales, nunca fotos de stock hechas pasar por personas.

**Catálogo** (Baymard, ecommerce, act. 2025): al menos 2 miniaturas extra por producto; filtros de selección múltiple y resumen de filtros aplicados; un ítem por producto aunque tenga variantes; precio por unidad; un filtro por cada atributo que se muestra en la tarjeta. Baymard estudia compras con precio, no cotizaciones. Si es por cotización **[INFERIDO]**: tarjeta con imagen, nombre, 2-3 atributos iguales en todas y el botón «Cotizar este producto»; detalle con galería, especificaciones, lo que incluye y lo que no, y el formulario precargado con el producto.

**Pedir cotización** (NN/g, contacto 2019 y formularios 2016): 3-5 campos; el formulario no es la única vía de contacto; plazo de respuesta visible (solo si se cumple); sin crear cuenta; una columna; etiquetas fuera del campo; opcionales marcados. Estructura: paso único con contacto, producto y cantidad; opcionales (plazo, ciudad, mensaje); confirmación que dice qué pasa ahora y cuándo. **Datos personales:** ver `persuasion.md` §5 (LOPDP).

## 5. Qué se aprendió y qué no

- **No se encontraron** sitios con la escena en las páginas internas, verificados. Lo único documentado son tutoriales de la técnica (Codrops, 2026). Antes de afirmar que «los sitios inmersivos conservan la escena», se mira en DevTools el número de `<canvas>` y si el documento se recarga.
- **No hay estudio** sobre cuántos sitios mantienen un fondo animado en lectura.
- **No se midió** el costo por página: se mide en el equipo que se tenga y se dice en cuál.
