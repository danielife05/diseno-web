# Cómo editar esta web

La página es una **maqueta**: lo que cambia de un cliente a otro está separado del código, en estos lugares y no en otros.

| Quiero cambiar… | Dónde | Cómo |
|---|---|---|
| Textos y datos | `src/contenido.*` (o `src/content/` en Astro) | Cambiar el valor; el HTML se genera de ahí |
| Colores, fuentes, esquinas, tiempos | `src/tokens.css` | Cambiar la variable (`--color-…`, `--fuente-…`); nada de valores sueltos en otros archivos |
| Logo | `public/activos/logo.svg` | Reemplazar el archivo. Va en SVG con `fill: currentColor` para que tome el color del tema. **Si dice «logo de ejemplo», es de relleno** |
| Imágenes | `public/activos/` + `src/activos.*` | Cada imagen tiene una «ranura» (nombre, tamaño recomendado, texto alternativo, formato). Se reemplaza el archivo y se conserva el nombre |
| Menú | `src/contenido.*` → `navegacion` | Los mismos enlaces en todas las páginas |
| Apertura | `src/apertura.*` | Registro: `corta` · `construccion` · `golpe` (con movimiento reducido no hay, se apaga sola) |

## Lo que no se toca sin leer antes
- La escena fijada calcula su altura de la cantidad de pasos: si añades un paso, se ajusta sola; no cambies alturas a mano.
- Con `prefers-reduced-motion` la página se lee entera: no quites esa rama.

## Antes de publicar
```bash
npm test && npm run build
```
