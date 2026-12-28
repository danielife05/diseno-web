# Modelos 3D propios con Blender, sin interfaz

Para cuando la web necesita **un objeto que no es geometría simple** (una pieza con biseles, un producto, una forma orgánica) y se quiere que sea **propio**, con licencia clara. Blender lo modela y lo exporta por script; three.js lo mueve; un **póster** con la misma cámara cubre la carga. La decisión de si hace falta 3D o basta three.js procedural, SVG o CSS está en `objetos-3d.md` («Cuál elegir»): Blender entra en el caso 3 de esa lista (modelo propio o complejo), no en el 1.

Evidencia: [SÓLIDA] = documentación oficial o medido aquí; [MIXTA] = fuente leída en resumen o de un proveedor; [PRACTICANTE] = criterio de un profesional; [INFERIDO] = deducido, sin comprobar. Comprobado el 18-12-2026 con Blender 5.2.4 LTS en Linux.

## 1. Qué hay en la skill

| Archivo | Para qué |
|---|---|
| `blender/generar.py` | Genera un modelo paramétrico (`pieza`, `esfera`, `anillo`), lo exporta a `modelo.glb`, renderiza `poster.png` (RGBA, fondo transparente) y escribe `resumen.json` con triángulos y bytes |
| `blender/camara.json` | **Fuente única** de cámara (fov, distancia), inclinación del objeto y luz. La web lee este mismo archivo; el póster sale de él |

```bash
blender -b --factory-startup -P blender/generar.py -- --salida salida/ --modelo pieza --color 3a6ea5 --compresion meshopt
```

Opciones: `--modelo`, `--color RRGGBB`, `--res` (1024), `--muestras` (64), `--compresion none|meshopt|draco`, `--camara`. Para un modelo propio se sustituye la función `malla()` por la tuya (o se construye con otra herramienta y se pasa por el mismo `exportar()`): el resto del flujo no cambia. [SÓLIDA] (ejecutado: ver §4)

## 2. El flujo

1. **Modelar** en coordenadas de three.js (y arriba). Los bordes **biselados** (radio pequeño, 3 o 4 segmentos) son lo que hace que un objeto parezca real al atrapar la luz; un cubo de aristas vivas se ve «de ordenador». [PRACTICANTE]
2. **Exportar** a `.glb` con `export_yup=False` (la malla llega a three.js sin convertir ejes) y `export_apply=True` (modificadores aplicados). [SÓLIDA] (manual de Blender)
3. **Comprimir** la malla (§4) si el modelo pasa de ~10 KB sin comprimir.
4. **Póster**: el mismo objeto, con **la misma cámara, inclinación y luz** que la web, renderizado con fondo transparente. Es lo que el visitante ve antes de que cargue three.js, y se funde con el primer cuadro 3D sin salto (receta de carga en `objetos-3d.md`).
5. **Cargar en la web**: el póster va en el HTML con `fetchpriority="high"`; three.js y el `.glb` se importan diferidos. [SÓLIDA] (web.dev, MDN)
6. **Medir** y anotar: bytes del `.glb`, triángulos, peso del póster, tiempo hasta ver el póster y hasta el primer cuadro 3D.

## 3. Cámara, ejes y luz: lo que más se descuadra

- **Ejes.** Blender es z-arriba y three.js y-arriba. El script modela en y-arriba, exporta sin convertir y, solo para el render, cuelga todo de un vacío girado +90° en X; la cámara de Blender mira desde −Y, que equivale a la de three.js en +Z. Si el póster sale girado o de lado, el fallo está aquí. [INFERIDO] (visto en una imagen del póster)
- **Orden de rotación.** La inclinación de `camara.json` es la de `object.rotation.set(x, y, 0)` de three.js, que usa el orden `XYZ`; en Blender ese orden se llama `ZYX` y el script lo aplica. Comprobado numéricamente con `mathutils` (la matriz de `Euler((x, y, 0), 'ZYX')` es igual a Rx·Ry): con el orden `XYZ` de Blender el póster salía girado distinto al 3D. [SÓLIDA] (medido el 18-12-2026)
- **Color.** El script fija `view_transform = Standard` (sRGB sin mapeo tonal, como three.js por defecto): Blender 4 y 5 traen AgX, que aclara y desatura. Si no se puede fijar, imprime un aviso. [INFERIDO]
- **Un solo archivo de cámara.** Fov vertical, distancia e inclinación viven en `camara.json`; la web importa ese JSON en vez de repetir los números. Si se cambian en dos sitios, póster y 3D dejan de coincidir. [INFERIDO]
- **La luz se iguala midiendo, no a ojo.** Se compara el color medio del lienzo three.js con el del póster y se ajusta hasta quedar a ±1 por canal; sin eso, el 3D salía bastante más claro y el cambio de póster a 3D se notaba (medido en un prototipo anterior, ver `objetos-3d.md`). [SÓLIDA]
- **Aviso de OpenColorIO.** En el equipo de pruebas, Blender 5.2 imprime un error de OpenColorIO (su configuración 2.5 no carga con la biblioteca 2.4.2 del sistema). El export y el render **terminaron bien** y el póster salió con color plausible, pero no se comprobó si el aviso altera el color final: razón de más para igualar la luz midiendo. [INFERIDO]
- **Fondo transparente (RGBA).** Permite que la apertura ponga el objeto sobre cualquier color de la página sin recuadro. Se comprueba el canal alfa del PNG (tipo de color 6), no a ojo.

## 4. Compresión y presupuesto

Medido el 18-12-2026 con los tres modelos de ejemplo (mismo script, solo cambia `--compresion`): [SÓLIDA]

| Modelo | Triángulos | Sin compresión | meshopt | Draco |
|---|---|---|---|---|
| `pieza` (cubo biselado) | 300 | 6 432 B | 3 996 B (−38 %) | 1 996 B (−69 %) |
| `esfera` | 2 208 | 40 888 B | 17 528 B (−57 %) | 6 356 B (−84 %) |
| `anillo` | 2 304 | 42 572 B | 18 312 B (−57 %) | 7 524 B (−82 %) |

- Blender exporta ambas compresiones de forma nativa (`KHR_draco_mesh_compression` y `EXT_meshopt_compression`). La web necesita su decodificador: `DRACOLoader` o `MeshoptDecoder` de three.js. Es un archivo extra que cargar: **con modelos de menos de ~10 KB descomprimidos, no compensa** (el decodificador pesa más que lo que ahorra). [SÓLIDA] (manual de Blender y especificaciones de Khronos) / [INFERIDO] (el umbral de ~10 KB es un criterio de esta skill, no una cifra de un estudio)
- **Presupuesto sugerido** para móvil de gama media: modelo ≤ 100 KB comprimido y ≤ ~50 000 triángulos en pantalla a la vez; se confirma midiendo los FPS, no se asume. [INFERIDO]
- **Render del póster en CPU.** Cycles sin GPU compatible tardó 2,3 s a 256 px y 8 muestras, y 7,7 s a 1024 px y 64 muestras (póster de 390 KB sin optimizar: se convierte a WebP/AVIF antes de publicar y se apunta a < 40 KB para el estado 0). [SÓLIDA] (medido) / [INFERIDO] (el objetivo de 40 KB)

### Hornear la oclusión y encoger sin decodificador

Dos pasos al final del script que mejoran mucho la escena y no cuestan casi nada en la web (en uso en un script propio): [SÓLIDA] (ejecutado el 23-12-2026)

- **Oclusión en los vértices.** Cycles, `render.bake.target = "VERTEX_COLORS"`, atributo de color por **punto** (`POINT`; por esquina, el ruido del horneado parte los vértices y engorda el archivo), un plano como suelo y `bpy.ops.object.bake(type="AO")`. Se exporta con `export_vertex_color="ACTIVE"`. Con 18 220 triángulos y 96 muestras, todo el script tarda 6 s. Cómo leerla sin que tiña el color: `render-3d.md` §2.
- **Cuantizar** (`KHR_mesh_quantization`): normales y color a 1 byte por canal. De 945 a 639 KB (de 199 a 172 KB con gzip). three.js lo lee **sin decodificador**, así que sirve con una CSP que prohíbe WASM.

**Si la escena lleva posproceso** (resplandor, niebla, tono ACES), el póster no sale de Blender: se captura de la propia escena web con la calidad máxima, o no coincidirán.

## 5. Cuándo NO usar este flujo

- Si el objeto se describe con cajas, esferas, líneas o partículas: three.js procedural pesa menos y es nítido a cualquier resolución (`objetos-3d.md`, opción 1).
- Si no hay quien mantenga el modelo: un `.glb` que nadie sabe regenerar se vuelve una pieza opaca. El script es parte del entregable.
- Si el modelo no es tuyo y no tiene licencia que lo permita: no se usa; se marca «de ejemplo» (regla dura de la skill).

## 6. Lista de comprobación

- [ ] `modelo.glb` abre en three.js sin conversión de ejes y su peso está anotado
- [ ] `poster.png` tiene canal alfa y la misma cámara que la web (`camara.json` es la única fuente)
- [ ] La luz del 3D se igualó midiendo contra el póster
- [ ] El póster está en el HTML con prioridad alta; three.js y el modelo se cargan diferidos
- [ ] Con `prefers-reduced-motion` o sin JS, el póster se queda como imagen y la página se lee entera
- [ ] El script que generó el modelo está en el repo; la licencia del modelo y las texturas, anotada

## Fuentes
- Blender Manual — exportador glTF 2.0 (draco, meshopt, ejes): https://docs.blender.org/manual/en/latest/addons/scene_gltf2.html (comprobada 18-12-2026)
- Blender Manual — línea de comandos (`-b`, `-P`, `--`): https://docs.blender.org/manual/en/latest/advanced/command_line/arguments.html (comprobada 18-12-2026)
- Khronos — KHR_draco_mesh_compression: https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_draco_mesh_compression/README.md (comprobada 18-12-2026)
- Khronos — EXT_meshopt_compression: https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Vendor/EXT_meshopt_compression/README.md (comprobada 18-12-2026)
- three.js — GLTFLoader: https://threejs.org/docs/#examples/en/loaders/GLTFLoader (comprobada 18-12-2026)
- three.js — DRACOLoader: https://threejs.org/docs/#examples/en/loaders/DRACOLoader (comprobada 18-12-2026)
- MDN — `fetchPriority`: https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/fetchPriority (comprobada 18-12-2026)
- web.dev — optimizar LCP: https://web.dev/articles/optimize-lcp (comprobada 18-12-2026)
- Mediciones propias: `blender/generar.py` ejecutado el 18-12-2026 (Blender 5.2.4 LTS, Linux); prototipo anterior citado en `objetos-3d.md`.
