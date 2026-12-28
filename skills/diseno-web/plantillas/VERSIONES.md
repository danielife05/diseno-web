# Versiones de «<nombre de la web>»

Cada ronda de comentarios produce **una versión nueva**; la anterior queda con su etiqueta de git y, si hace falta, como copia construida. Lo que le gustó al cliente no se toca en la versión siguiente.

## Cómo se abre una versión anterior
```bash
git tag                                           # v1, v2…
mkdir -p /tmp/web-vN && git archive vN | tar -x -C /tmp/web-vN
cd /tmp/web-vN && npm install && npx vite build --base=/versiones/vN/ --outDir <ruta-del-proyecto>/versiones/vN
cd <ruta-del-proyecto> && npm run build           # copia versiones/ a dist/versiones/
```

---

## v1 — <fecha> · «<nombre corto>»

**Lo que se pidió, literal:** «…»

**Cómo se interpretó** (se dice para que se corrija si no era eso): …

**Qué se hizo:** idea central · escenas · interacciones · navegación · tipografía y por qué · paleta y por qué.

**Medido:** apertura, peso, LCP/CLS, contraste, pruebas.

**No se midió:** fluidez en la GPU del dispositivo objetivo; si la apertura «se siente bien» (lo decide quien la abre); un teléfono real.

**Capturas:** `docs/capturas/v1-…`

**Se mantiene en la siguiente versión (le gustó):** …
**Abierto para v2:** …
