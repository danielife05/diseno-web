# Render 3D: materiales, luz y aire que hacen creíble un objeto

Se lee **después** de decidir que la web lleva 3D (`objetos-3d.md`, «Cuál elegir») y de tener el modelo (`blender.md`). Aquí están las 18 técnicas que separan un modelo «de juguete» (color plano, sin suelo, sin aire) de uno que parece estar en un lugar, con lo que cuesta cada una en una GPU integrada.

Evidencia: [SÓLIDA] = documentación oficial, código de la biblioteca o medido aquí; [MIXTA] = fuente leída en resumen; [PRACTICANTE] = criterio de un profesional; [INFERIDO] = deducido, sin comprobar. Comprobado el 23-12-2026 con three.js r188 y Blender 5.2.6 LTS.

**Qué técnicas van según de qué está hecho el objeto:** `acabados.md`. Aquí, qué es cada una y cuánto cuesta.

## 1. La regla: por capas y con motivo

**El realismo del 3D se iguala al del resto de la página.** Una primera escena con las 18 técnicas a tope impresiona sola, pero en una web de fotos y color plano el modelo destaca demasiado y genera ruido cognitivo. Se corrige quitando el neón (resplandor y luces de color fuertes) y bajando brillos, contraste y reflejos. Antes de afinar un efecto se mira **la sección entera**, con lo de arriba y lo de abajo, no la escena recortada. Si hay duda, mate y sobrio. [PRACTICANTE]

Las 18 no son una lista para cumplir. Se añaden en este orden y **se para cuando la escena ya se cree**:

1. **Lo que casi no cuesta al dibujar** (va siempre que haya un modelo): biseles, modelado por reglas, materiales PBR, oclusión horneada, texturas de ruido, tono de cine, filo de Fresnel.
2. **Lo que ancla el objeto al suelo** (la mejora más visible por su costo): sombra suave, sombra de contacto, reflejo del suelo.
3. **Lo que da ambiente** (uno o dos, si la idea lo pide): resplandor, niebla, partículas.
4. **Lo que necesita un material que lo justifique:** vidrio (algo transparente), SSS (jade, cera, piel, hojas, plástico translúcido), cáusticas (agua o vidrio).

Cada efecto lleva en el plano **qué representa**. Ejemplo real (una escena científica de flujo de datos): el vidrio va en el calorímetro porque el del detector real está hecho de cristales transparentes; las chispas se curvan porque las partículas con carga se curvan en un campo magnético. Un efecto sin respuesta a «¿qué es esto?» sobra. [PRACTICANTE]

**Cuándo no usarlas:** fondos detrás de texto, objetos de menos de ~200 px, páginas de lectura, o si el protagonista es una foto. Las reglas de `componentes/_INDICE.md` siguen mandando: el 3D con posproceso es para el **objeto protagonista**, no para un adorno.

## 2. Las 18 técnicas

«Al dibujar» es lo que cuesta en cada cuadro. Las cifras en ms son de la §4.

### Forma

| Técnica | Qué es | Cómo se hace | Costo y límite | Alternativa barata |
|---|---|---|---|---|
| **Biselado y subdivisión** (*bevel and subdivision*) | Redondear las aristas para que atrapen un filo de luz; suavizar una malla de pocas caras hasta volverla curva | Blender: modificador *Bevel* (con *Harden Normals*) y *Subdivision Surface*, aplicados al exportar | Solo triángulos y peso del `.glb`; la documentación avisa de más memoria con cada nivel [SÓLIDA]. Con muchas piezas, 1 o 2 segmentos de bisel; con un solo objeto protagonista, 3 o 4 [INFERIDO] | `RoundedBoxGeometry` de three.js |
| **Modelado procedural** (*procedural modeling*) | El objeto sale de reglas (funciones, repeticiones), no de mover puntos a mano | Script de Blender con `bmesh`, o *Geometry Nodes* | Nada al dibujar. El script es parte del entregable: se cambia un número y se regenera [SÓLIDA] | Geometría hecha en three.js |

### Superficie

| Técnica | Qué es | Cómo se hace | Costo y límite | Alternativa barata |
|---|---|---|---|---|
| **Materiales PBR** (*physically based rendering*) | Describir el material con magnitudes físicas (color, metal, rugosidad) para que responda igual con cualquier luz | `MeshStandardMaterial` + `scene.environment` (un metal sin entorno que reflejar sale negro). `metalness` es 0 o casi 1; los intermedios (0,3 a 0,7) sirven para metal pintado | `MeshPhysicalMaterial` cuesta más por píxel: solo donde se use vidrio, barniz o tela [SÓLIDA] | `MeshLambertMaterial` o textura con la luz pintada |
| **Ruido procedural** (*procedural noise*) | Variación generada por fórmula: nada en la realidad es perfectamente liso | Se calcula **una vez al cargar** en una `DataTexture` periódica (se repite sin costura). Peso de descarga: 0 KB | Calcularlo por píxel en cada cuadro es lo caro; en textura cuesta una lectura [MIXTA] | Textura pequeña que se repite |
| **Mapa de normales** (*normal mapping*) | Finge relieve cambiando hacia dónde «mira» cada punto. No cambia la silueta | `normalMap` + `normalScale`; se deriva del ruido o se hornea en Blender (*Selected to Active*) | Una lectura de textura. **El fallo típico es pasarse:** con `normalScale` 0,55 el metal cepillado parecía madera; quedó en 0,16 [SÓLIDA, medido a la vista] | Ninguno: con rugosidad variable suele bastar |
| **Mapa de rugosidad** (*roughness map*) | Zonas más pulidas y más mates: el brillo se rompe y deja de parecer plástico | `roughnessMap` (three.js lee el **canal verde** y lo multiplica por `roughness`) | Una lectura. Es el mapa que más realismo da por su precio [PRACTICANTE] | `roughness` fija distinta por pieza |
| **Vidrio** (*glass transmission*) | La luz atraviesa y se desvía | `MeshPhysicalMaterial`: `transmission: 1`, `ior`, `thickness`, `attenuationColor` | three.js **dibuja otra vez los objetos opacos** en una imagen aparte con antialias; se ve a través solo lo opaco, no lo `transparent`. Bajar `renderer.transmissionResolutionScale` a 0,5 [SÓLIDA]. **Sobre un lienzo transparente sale lechoso** (three.js limpia esa imagen en blanco a media opacidad): ahí se prefiere el SSS | Material opaco con SSS o `transparent` con Fresnel |
| **Dispersión bajo la superficie** (*subsurface scattering*, SSS) | La luz entra, rebota dentro y sale por otro lado: jade, cera, piel | Aproximación de Barré-Brisebois y Bouchard (GDC 2011): sumar luz cuando la fuente está **detrás**, según un grosor. Se inyecta con `onBeforeCompile` | Unas pocas operaciones por píxel. Es un truco: funciona mejor en formas convexas y no en mallas que se deforman [SÓLIDA] | `emissive` muy bajo del mismo color |
| **Filo de Fresnel** (*fresnel rim light*) | Los bordes que se alejan de la cámara reflejan más; usado como luz de contorno separa el objeto de un fondo oscuro | `pow(1 - dot(N, V), 4)` por un color. La física ya la trae el PBR (Schlick); el filo extra es decisión artística | Casi nada. Multiplicarlo por la oclusión, o brillan los rincones [INFERIDO] | Luz direccional desde atrás |

### Luz

| Técnica | Qué es | Cómo se hace | Costo y límite | Alternativa barata |
|---|---|---|---|---|
| **Oclusión ambiental** (*ambient occlusion*, AO) | Los rincones reciben menos luz del entorno | **Hornearla en Blender** en el color de los vértices (*bake* AO → *Active Color Attribute*, con un suelo puesto) y leerla en un atributo propio | Horneada: casi 0 al dibujar y 4 bytes por vértice. **Ojo:** en glTF `COLOR_0` multiplica el color base, así que también apagaría la luz directa; hay que pasarla a la luz indirecta [SÓLIDA la especificación] | — (la AO en pantalla, GTAO, cuesta una pasada más: evitarla) |
| **Sombras suaves** (*soft directional shadows*) | La sombra del sol con borde difuso | Una sola `DirectionalLight` con `PCFShadowMap` y `shadow.radius`. **`PCFSoftShadowMap` ya no existe en r188**: avisa y usa `PCFShadowMap`, que ahora es suave | Vuelve a dibujar todo lo que proyecta sombra, por cada luz (una `PointLight`, 6 veces). Escena quieta: `shadowMap.autoUpdate = false` [SÓLIDA] | Sombra pintada o de contacto calculada en el suelo |
| **Luz emisiva** (*emissive lighting*) | Superficies que se ven encendidas: ledes, pantallas, tiras | `emissive` + `emissiveIntensity` mayor que 1 (para que el resplandor la reconozca) | **No ilumina a los demás objetos**: hay que poner al lado una `PointLight` del mismo color [MIXTA] | — |
| **Reflejo plano** (*planar reflection*) | Suelo pulido o agua quieta que refleja la escena | `Reflector` de three.js, o una cámara simétrica bajo el suelo que dibuja a una imagen de 0,4× con mipmaps (el mapa de rugosidad elige cuánto se desenfoca) | **Dibuja la escena otra vez.** Baja resolución, sin vidrio en el reflejo, y fuera en celulares lentos [SÓLIDA] | Copia del objeto volteada y desvanecida |
| **Cáusticas** (*water caustics*) | Las redes de luz que el agua o el vidrio concentran en una superficie | Dos capas de ruido «en cresta» que se mueven y se cruzan; donde coinciden, brilla. Se suma en el material del suelo | Dos o tres lecturas de ruido. Es un **dibujo que se parece**, no óptica. La versión calculada (Evan Wallace) es para agua protagonista [INFERIDO la receta] | Textura quieta |

### Aire y cámara

| Técnica | Qué es | Cómo se hace | Costo y límite | Alternativa barata |
|---|---|---|---|---|
| **Niebla volumétrica** (*volumetric fog*) | El aire tiene cuerpo: se ven los haces y la profundidad | Un rayo por píxel avanza por la capa de aire con ruido 3D y suma la luz que dispersa. **A media resolución**, 6 a 14 pasos, con un desfase por píxel que oculta las bandas, y se detiene en la profundidad de la escena | Proporcional a píxeles × pasos [SÓLIDA: GPU Gems 3, sobre muestras y resolución] | `scene.fog`, o un degradado CSS detrás |
| **Resplandor** (*emissive bloom*) | Halo alrededor de lo que brilla más que el blanco | Cadena que reduce la imagen y la vuelve a ampliar (`UnrealBloomPass`, o la de Jimenez 2014 en unas 40 líneas). Umbral alto, solo para lo emisivo | Varias pasadas, pero pequeñas. Si brilla todo, no brilla nada, y con colores vivos da **aspecto de neón**: solo si la página ya es así [PRACTICANTE] | `filter: drop-shadow` o un degradado radial en CSS |
| **Tono de cine ACES** (*ACES filmic tone mapping*) | Comprime las luces altas para que no se corten en blanco | `ACESFilmicToneMapping`, o la misma función en el último sombreador si hay posproceso | Nada. **Cambia los colores:** empuja lo brillante a blanco y hay verdes, azules y amarillos que no puede dar. Si el color exacto importa (producto, logotipo) va `NeutralToneMapping` de Khronos [SÓLIDA] | — |
| **Sistema de partículas** (*particle system*) | Muchos puntos con una regla común: chispas, polvo, lluvia | `Points` con la posición calculada en el sombreador de vértices: la CPU solo envía el tiempo. Con `AdditiveBlending` y alfa 0 **no se dibuja nada** salvo con `premultipliedAlpha: true` | Barato si son pequeñas; caro si son grandes, transparentes y se apilan [SÓLIDA: guía de Arm] | Pocas partículas con `InstancedMesh` |

## 3. Cómo se arma el cuadro

Orden: **sombras → reflejo → escena (con vidrio) → niebla → resplandor → tono → lienzo**.

- La escena se dibuja en una imagen de punto flotante (`HalfFloatType`, `samples: 4`): sin eso no hay valores mayores que 1 y el resplandor no distingue una luz de una hoja blanca.
- **El tono y la conversión a sRGB van una sola vez, al final.** Si se aplican también en los materiales, todo sale lavado.
- **Lienzo transparente sobre la página:** el último paso escribe color premultiplicado y el alfa solo de los objetos; así la niebla y el resplandor se **suman** al fondo de la página. Los bordes del lienzo se apagan, o se ve el rectángulo.
- Un poco de grano (±0,5/255) quita las bandas de los degradados oscuros.
- Los mapas de ruido de cáusticas y niebla pueden ser el mismo bloque 3D de 32³ (32 KB en memoria, 0 de descarga).
- **CSP estricta:** nada de esto necesita WASM ni recursos externos. `KHR_mesh_quantization` baja el `.glb` sin decodificador (Draco y meshopt sí lo piden).

## 4. Cuánto cuesta: medido

Una escena científica de flujo (18 220 triángulos, 153 cubos instanciados), medida en un computador con gráficos integrados, lienzo de 1920×738, con todo menos las partículas (en esta tanda no se dibujaban por un fallo): **15 ms por cuadro**. Quitando un efecto cada vez: [SÓLIDA, con ±1 ms de ruido]

| Se quita | Baja | | Se quita | Baja |
|---|---|---|---|---|
| Resolución 1,5 → 1 | **5,6 ms** | | Tres luces puntuales | 1,8 ms |
| Reflejo plano | 2,1 ms | | Sombras | 1,4 ms |
| Vidrio | 2,1 ms | | Niebla (14 pasos, media resolución) | 0,5 ms |

Solo el posproceso con la escena vacía: 6,4 ms. **La resolución manda sobre cualquier efecto:** antes de quitar uno, se baja el `pixelRatio`.

**Las 18 a la vez** con `pixelRatio` limitado a 1,25 (algo más en vertical) y el reflejo a 0,4×: 10,9 ms a 1366 px, 14,1 ms a 1920 px con escala 1,5, y 8,1 ms emulando 375 px (sin vidrio). Antes de arreglar las partículas (580, aditivas) eran 8,5, 12,0 y 5,6: suman unos 2 ms. **Versión sobria que quedó** (sin resplandor ni vidrio): 6,5, 9,1 y 5,1 ms, y el modelo bajó de 172 a 138 KB con gzip. El presupuesto de 60 cuadros es 16,7 ms. **No medido: un celular real.**

**Cómo medir sin engañarse.** El intervalo entre `requestAnimationFrame` está topado por la pantalla: marca 16,7 ms aunque el trabajo sea de 6. Se dibuja en bucle y se llama a `readPixels` de un píxel después de cada cuadro, que obliga a la GPU a terminar. En Chrome sin interfaz hay que pedir la GPU real (`GPU_REAL=1` en los guiones de la skill, que en Linux usa `--use-angle=gl-egl`) y comprobar el nombre que devuelve.

## 5. Escalones de calidad (obligatorio si hay posproceso)

- **Se baja solo:** se promedian ~45 cuadros; si pasan de 20 ms, se baja un escalón (vidrio fuera → menos niebla y resolución → sin reflejo, niebla ni sombras). **Nunca sube**, para que no oscile. Hay que probarlo frenando la página a propósito, incluidos cuadros de más de 250 ms. No cuentan los huecos de más de 1 s (pestaña oculta) ni los primeros cuadros tras cambiar de escalón (compilan sombreadores): sin eso, cada cambio de pestaña quitaba calidad.
- **Celular:** empieza un escalón abajo.
- **Sin GPU** (WebGL por software: SwiftShader, llvmpipe) o sin WebGL: se queda el póster. `failIfMajorPerformanceCaveat` no bastó en la prueba; se mira además el nombre del renderizador.
- **Movimiento reducido o sin JS:** el póster, capturado **de la misma escena** con la calidad máxima.
- Pausa visible, y no se dibuja fuera de pantalla. Ningún destello de más de 3 por segundo (WCAG 2.3.1): los pulsos de luz, lentos.

## 6. Escenas simples: sin three.js

three.js pesa ~164 KB con gzip. Si la escena son **pocas formas repetidas** (cubos, esferas, tubos) y luz sencilla, basta WebGL2 directo: geometría por código, una copia por pieza (`drawElementsInstanced`) y todo el movimiento en el sombreador de vértices. Medición propia con dos escenas de ejemplo en TypeScript: **4 KB** para una esfera de 760 cubos que se arma sola en la portada (≈5 ms por cuadro a 1366 px, medido en un computador con gráficos integrados) y otros 1,6 KB para un grafo 3D en otra página. three.js se reserva para modelos `.glb`, sombras o materiales físicos. [SÓLIDA]

**Objeto quieto y complejo: la luz se hornea entera.** Si nada se mueve salvo la cámara, Blender calcula sol, rebotes y sombras y los guarda en una textura; la web solo dibuja la malla con esa textura, sin luces ni sombras. Se ve mejor que el tiempo real y cuesta menos. Medido con un aula en 3D de 8 448 triángulos: visor de 3 KB, malla de 102 KB con gzip, luz de 211 KB (2048 px, webp), 2 a 3 ms por cuadro y **cero en reposo**. Horneado: 4 minutos en CPU a 160 muestras. Pasos: UV sin solapes (`smart_project`), `bake(type="COMBINED")` en imagen de punto flotante, hombro suave para los blancos, a sRGB y webp. Lo que cambia (una pantalla, un cartel) va en un plano aparte con su propia textura. No sirve para metal pulido ni vidrio: el brillo no seguiría a la cámara. [SÓLIDA]

**Texto encima de una escena que se mueve:** el contraste se mide en varios momentos y contra los píxeles más claros, no contra el color de fondo. En esa portada el párrafo daba 2,0 al pasar un cubo; con una veladura **pegada al texto** y un gris más claro quedó en 8,4. Al medir se ocultan solo las letras (`color: transparent`), porque `visibility: hidden` esconde también la veladura.

**Reflejos que barren un objeto oscuro (apertura de producto):** no se recalcula el entorno. En el sombreador se calculan 2 o 3 **paneles de luz rectangulares** a partir de la dirección reflejada y se les mueve el ángulo; el brillo recorre bordes y tapa casi gratis. Con el scroll, el mismo ángulo hace que el reflejo resbale por el metal. Medido en una apertura de producto (un portátil de 10 896 triángulos, 741 celdas instanciadas), en un computador con gráficos integrados: 7,6 a 11,3 ms por cuadro entre 390 y 1920 px.

**Que no se congele al cargar:** `renderer.compileAsync` en paralelo con las fuentes, nunca `compile` (la escena pasó de 5,5 s a menos de 1,7 s). El texto de la apertura anima solo `opacity` y `transform`: con `clip-path` se quedaba a medias mientras la GPU preparaba la escena.

**Pantalla dibujada en un lienzo 2D sobre el modelo:** la textura necesita `premultiplyAlpha = true`, o los bordes salen con una franja blanca.

## 7. Lista de comprobación

- [ ] Se miró la sección completa en la página: la escena no se despega del resto
- [ ] Cada efecto tiene escrito qué representa; los que no, se quitaron
- [ ] El relieve no se nota como textura a la distancia real (si «parece otro material», bajar `normalScale`)
- [ ] Los colores de marca se compararon después del tono, no antes
- [ ] El lienzo no deja ver su rectángulo (niebla, suelo y resplandor se apagan antes del borde)
- [ ] ms por cuadro medidos con `readPixels`, por tamaño, y anotados
- [ ] La bajada automática se probó frenando la página; sin GPU queda el póster
- [ ] El póster se volvió a capturar después del último cambio

## 8. Lo que es aproximado

Son **aproximaciones**, no simulación: SSS, cáusticas, sombra de contacto del suelo y filo de Fresnel.

## Fuentes
Comprobadas el 23-12-2026.
- three.js — MeshPhysicalMaterial: https://threejs.org/docs/pages/MeshPhysicalMaterial.html · MeshStandardMaterial: https://threejs.org/docs/pages/MeshStandardMaterial.html · WebGLRenderer: https://threejs.org/docs/pages/WebGLRenderer.html · Reflector: https://threejs.org/docs/pages/Reflector.html · UnrealBloomPass: https://threejs.org/docs/pages/UnrealBloomPass.html · Points: https://threejs.org/docs/pages/Points.html
- three.js — manual de sombras: https://raw.githubusercontent.com/mrdoob/three.js/r188/manual/pages/shadows.html · guía de migración: https://github.com/mrdoob/three.js/wiki/Migration-Guide · código r188 leído en local (`WebGLShadowMap.js`, `WebGLRenderer.js`, `tonemapping_pars_fragment.glsl.js`)
- three.js — foro, lo emisivo no ilumina a otros (2021, no es documentación oficial): https://discourse.threejs.org/t/light-emitting-objects/24533
- Khronos — glTF 2.0: https://raw.githubusercontent.com/KhronosGroup/glTF/main/specification/2.0/Specification.adoc · KHR_materials_transmission: https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_materials_transmission/README.md · estado de las extensiones: https://github.com/KhronosGroup/glTF/blob/main/extensions/README.md. Las de dispersión (`KHR_materials_scatter`, `diffuse_transmission`) **no están ratificadas**: no construir sobre ellas
- Khronos — PBR Neutral: https://github.com/KhronosGroup/ToneMapping/blob/main/PBR_Neutral/README.md · comparación de tonos: https://modelviewer.dev/examples/tone-mapping
- Blender 5.2 — horneado, bisel y subdivisión: https://projects.blender.org/blender/blender-manual/raw/branch/blender-v5.2-release/manual/render/cycles/baking.rst
- Barré-Brisebois y Bouchard, GDC 2011 (SSS aproximado): https://www.slideshare.net/slideshow/colin-barrebrisebois-gdc-2011-approximating-translucency-for-a-fast-cheap-and-convincing-subsurfacescattering-look-7170855/7170855
- Filament (Google) — PBR y Schlick: https://google.github.io/filament/Filament.md.html
- GPU Gems 3, cap. 13 (haces de luz en pantalla, 2007): https://developer.nvidia.com/gpugems/gpugems3/part-ii-light-and-shadows/chapter-13-volumetric-light-scattering-post-process
- LearnOpenGL — bloom físico, a partir de Jimenez 2014 (no se abrió el original): https://learnopengl.com/Guest-Articles/2022/Phys.-Based-Bloom
- Evan Wallace — agua con cáusticas calculadas: https://madebyevan.com/webgl-water/
- MDN — buenas prácticas de WebGL: https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices
- Arm GPU Best Practices 101897, rev. 3.4 (2025), §7: mezcla, transparencia y MSAA. Es de GPUs Arm; aplicarlo a una Intel es [INFERIDO]
- El ruido y el modelado procedural no llevan fuente externa: son código propio, comprobado al ejecutarlo.
- **No encontrado:** una fuente primaria barata para cáusticas a través de vidrio, ni costos publicados por técnica en GPU integrada (por eso la §4).
