# Acabados: qué hace que un objeto parezca real, según de qué está hecho

Si se pide algo realista, cada material necesita sus técnicas. `render-3d.md` dice **qué es y cuánto cuesta** cada técnica; aquí se decide **cuáles van según el material**. Se lee en el paso 3 (al elegir el objeto) y en el 6 (al construirlo).

Evidencia: [SÓLIDA] = documentación oficial o ejecutado aquí; [PRACTICANTE] = criterio de oficio; [INFERIDO] = deducido. Comprobado el 25-12-2026 con three.js r188.

## 1. La regla

**Si el pedido dice realista, real, de verdad, fotográfico, «como el producto» o trata de vender un objeto o un lugar que existe, el acabado se elige por material y no es opcional.** No se modela nada con un color plano. En orden:

1. **Lista de materiales.** Antes de modelar se escribe de qué está hecha cada parte: «marco: aluminio anodizado; espalda: vidrio; botones: aluminio pulido». Si no se sabe, se busca la ficha del objeto o se pregunta.
2. **Cada material toma su fila** de la §3: lo que lo delata, sus técnicas y su error típico.
3. **La escena toma las suyas** (§2): sin entorno que reflejar, sombra y suelo, ningún material se cree.
4. **Se enseña la lámina** con los acabados elegidos antes de construir (§4).
5. **Se mira junto a una foto real** del mismo material, a la distancia en que se verá en la página. Si no aguanta la comparación, se corrige o se usa foto o escaneo (§5).

**Tres niveles.** Se acuerda uno en el briefing y se dice en palabras: [PRACTICANTE]

| Nivel | Cómo se ve | Qué lleva |
|---|---|---|
| **Ilustrado** | Un dibujo con volumen | Biseles, colores planos, sombra suave |
| **Maqueta** | Una maqueta de arquitecto o un juguete bien hecho | Lo anterior + materiales de la §3 sin imperfecciones, y oclusión |
| **Realista** | Se confunde con una foto a primera vista | Lo anterior + rugosidad por zonas, relieve, bordes gastados, entorno, luz con dirección y escala correcta de la textura |

Realista **no** es neón, resplandor en todo ni reflejos al máximo: eso destaca demasiado y genera ruido (`render-3d.md` §1). El realismo sale de la imperfección y de la luz.

## 2. Las 18 técnicas, repartidas

| De la forma (siempre) | Del material (según la §3) | De la escena (según el lugar) |
|---|---|---|
| **Bevel and subdivision**: ninguna arista real es un filo | **PBR materials**: base de todos | **Soft directional shadows** y **ambient occlusion**: siempre que toque un suelo o tenga rincones |
| **Procedural modeling**: repetir ventanas, tablas, teclas con pequeñas diferencias | **Roughness map**: el que más realismo da | **ACES filmic tone mapping** en ambientes; `NeutralToneMapping` si el color del producto debe ser exacto |
| | **Normal mapping** y **procedural noise**: grano, poros, tejido | **Planar reflection**: suelo pulido, agua quieta |
| | **Glass transmission**: vidrio, agua, hielo | **Volumetric fog**: interior con polvo, bosque, noche húmeda |
| | **Subsurface scattering**: cera, piel, hojas, mármol, leche | **Emissive lighting**: lámparas, pantallas, ventanas de noche; con su luz al lado |
| | **Fresnel rim light**: la física ya lo trae; el extra solo separa de un fondo oscuro | **Emissive bloom**: solo sobre lo que de verdad emite, y poco |
| | **Water caustics**: agua o vidrio con sol directo | **Particle system**: polvo, lluvia, vapor, chispas |

## 3. Material por material

«Nombre» es el que se pide en `plantillas/materiales/materiales.js`. Los valores son **puntos de partida** ajustados a la vista en la lámina, no medidas; para el color exacto de un metal o una piedra se consulta Physically Based (CC0). [PRACTICANTE]

| Material (nombre) | Qué lo delata como real | Técnicas | Error típico | Versión barata |
|---|---|---|---|---|
| **Acero cepillado** (`acero_cepillado`) | El brillo se estira en una banda, perpendicular al cepillado | PBR, anisotropía, roughness map, normal mapping muy suave | Relieve fuerte: parece madera | Rugosidad 0,35 sin relieve |
| **Cromo, acero pulido** (`cromo`) | Refleja un lugar reconocible | PBR, entorno con ventanas o paneles, bevel | Sin entorno sale negro | Entorno pequeño pregenerado |
| **Aluminio anodizado** (`aluminio_anodizado`): teléfonos, laptops | Color en el metal, brillo ancho, filo claro en el canto | PBR, bevel fino, procedural noise mínimo | Tratarlo como plástico (`metalness` 0) | Sin ruido |
| **Latón, bronce** (`laton_viejo`), **cobre** (`cobre`) | Zonas pulidas por el uso y zonas oscuras en los rincones | PBR, roughness map, ambient occlusion | Dorado uniforme: parece plástico pintado | Rugosidad 0,3 fija |
| **Hierro o metal pintado** (`hierro_pintado`) | Piel de pintura: brillo débil sobre color oscuro | PBR con capa transparente leve, normal mapping | Negro puro: pierde la forma. Usar gris muy oscuro | Sin capa |
| **Pintura de auto** (`pintura_auto`) | Dos brillos: uno nítido encima y otro ancho debajo | PBR con capa transparente, ruido de escama, entorno | Un solo brillo | Capa sin escama |
| **Vidrio de objeto** (`vidrio`): copas, frascos | Dobla lo que hay detrás; bordes más oscuros o verdosos | Glass transmission, Fresnel, bevel, water caustics si hay sol | No poner nada detrás: no se nota que es vidrio | `vidrio_ventana` |
| **Vidrio esmerilado** (`vidrio_esmerilado`) | Se ve luz y color, no formas | Glass transmission con rugosidad | Confundirlo con blanco opaco | Blanco translúcido |
| **Ventana de edificio** (`vidrio_ventana`) | Refleja cielo de día y deja ver dentro de noche | Fresnel, planar reflection o entorno, emissive lighting de noche | Usar transmission en 40 ventanas: vuelve a dibujar la escena | Es la barata |
| **Agua** (`agua`) | Superficie que se mueve, fondo que se ve ondulado y más color cuanto más honda | Glass transmission, normal mapping animado, Fresnel, water caustics en el fondo | Azul plano; olas grandes en una piscina | Plano con normales animadas y degradado |
| **Mármol** (`marmol`) | Vetas de grosor irregular y luz que entra un poco | PBR pulido, vetas de procedural noise, subsurface scattering leve, planar reflection en pisos | Veta repetida y visible | Sin SSS |
| **Granito, terrazo** (`granito`) | Mezcla de granos de varios tamaños, brillo encima | Procedural noise, capa transparente | Grano grande: cambia la escala del objeto | Textura pequeña |
| **Hormigón** (`hormigon`) | Manchas amplias y poros sueltos; nada de brillo | Procedural noise, normal mapping, ambient occlusion | Gris uniforme | Solo manchas |
| **Ladrillo** (`ladrillo`) | Cada pieza de un tono; la junta está hundida | Procedural modeling o textura, normal mapping, ambient occlusion en juntas | Escala mal: un ladrillo mide unos 6-7 cm de alto | Sin relieve de lejos |
| **Estuco, pared pintada** (`estuco`) | Grano que solo se ve con luz rasante | Normal mapping suave, luz de lado, ambient occlusion | Pared lisa: es lo que más delata un edificio 3D | Color con variación mínima |
| **Madera aceitada** (`madera_mate`) y **barnizada** (`madera_barnizada`) | La veta sigue el largo de la pieza y cambia entre tablas | Procedural noise estirado, roughness map; barniz: capa transparente | Veta cruzada o igual en todas las tablas | Una textura, girada y desplazada por tabla |
| **Lino, algodón, alfombra** (`lino`) | Borde claro y suave; trama solo de cerca; pliegues | PBR con *sheen*, normal mapping, soft shadows, bevel ancho | Cama o sofá con esquinas de caja | *Sheen* sin trama |
| **Terciopelo** (`terciopelo`) | Oscuro de frente y claro en los bordes | *Sheen* alto, subdivision | Brillo de plástico | Rugosidad 1 y un borde claro (`filo`) |
| **Cuero** (`cuero`) | Poro irregular, brillo en las zonas de uso | Normal mapping, roughness map, bevel ancho | Poro enorme | Sin mapa de rugosidad |
| **Cerámica, porcelana, loza** (`ceramica`) | Reflejo nítido sobre blanco cálido | PBR con capa transparente, bevel redondo | Blanco puro: se quema y pierde volumen | Rugosidad 0,1 sin capa |
| **Plástico** (`plastico`) y **goma** (`goma`) | Plástico: brillo blanco, no del color. Goma: casi sin brillo | PBR, ruido mínimo | Metalness intermedia | Sin relieve |
| **Cera, jabón, leche** (`cera`) | Se enciende por el borde que da a la luz | Subsurface scattering | Luz solo de frente: no se nota | Emisivo muy bajo |
| **Hojas, pétalos** (`hoja`) | A contraluz se vuelven más claros y amarillos | Subsurface scattering, variación por hoja | Todas del mismo verde | Dos o tres verdes |
| **Nácar, pompa, aceite** (`nacar`) | El color cambia al girar | Iridescencia, Fresnel | Arcoíris saturado | Capa brillante sobre blanco rosado |
| **Papel, cartón** | Sin brillo; se ve el canto y una curva leve | PBR con rugosidad alta, soft shadows, normal mapping fino | Plano perfecto sin grosor | Rugosidad 0,8 y una sombra |
| **Luz: lámpara, pantalla, ventana de noche** | Ilumina lo que tiene alrededor | Emissive lighting + luz real del mismo color, bloom leve | Brilla pero no alumbra nada | Mancha de luz pintada en la pared |

### Valores de partida
Rugosidad: 0 es espejo y 1 es mate. Son los de `materiales.js`; se ajustan mirando.

| Acabado | Metal | Rugosidad | Lo particular |
|---|---|---|---|
| `acero_cepillado` | 1 | 0,40 | anisotropía 0,55 |
| `cromo` | 1 | 0,04 | necesita entorno |
| `aluminio_anodizado` | 1 | 0,32 | ruido mínimo |
| `laton_viejo` | 1 | 0,28 a 0,55 por zonas | tono más oscuro donde es más áspero |
| `cobre` | 1 | 0,13 a 0,22 por zonas | — |
| `hierro_pintado` | 0 | 0,60 | capa 0,35 |
| `pintura_auto` | 0,6 | 0,45 | capa 1, casi espejo |
| `vidrio` · `vidrio_esmerilado` | 0 | 0 · 0,45 | transmisión 1, índice 1,52 |
| `vidrio_ventana` | 0 | 0,02 | opacidad 0,45, sin transmisión |
| `agua` | 0 | 0,03 | transmisión 1, índice 1,333 |
| `marmol` · `granito` | 0 | 0,22 · 0,35 | capa 0,6 · 0,4 |
| `hormigon` · `ladrillo` · `estuco` | 0 | 0,92 · 0,92 · 0,95 | relieve 0,4 · 0,55 · 0,35 |
| `madera_mate` · `madera_barnizada` | 0 | 0,62 a 0,78 · 0,50 | barniz: capa 1 |
| `lino` · `terciopelo` | 0 | 1 · 1 | *sheen* 0,6 · 1 con borde claro |
| `cuero` | 0 | 0,45 a 0,66 por zonas | capa 0,22 |
| `ceramica` | 0 | 0,35 | capa 1, casi espejo |
| `plastico` · `goma` | 0 | 0,38 · 0,86 | índice 1,49 · brillo a la mitad |
| `cera` · `hoja` · `nacar` | 0 | 0,48 · 0,52 · 0,22 | luz que atraviesa; nácar: iridescencia |

**Lo que el código no trae** y se hace en cada proyecto: mover las normales del agua, las cáusticas, el reflejo del suelo, la suciedad en rincones y los bordes gastados.

Un objeto con varios materiales se gana la credibilidad en **las uniones**: junta, sombra y bisel donde uno toca al otro. [PRACTICANTE]

## 4. El código y la lámina

- `plantillas/materiales/materiales.js`: `material('marmol', { sol, repetir, color, filo })`. Calcula las texturas al cargar: 0 KB de descarga. Copiarlo al proyecto y borrar de `ACABADOS` los que no se usan.
- **La escala manda:** `repetir` se calcula con el tamaño real de la pieza. En una cara de `RoundedBoxGeometry` o de caja la textura entra una vez; en una esfera se estira hacia los polos. La veta corre a lo largo de la U: en una tabla vertical se gira.
- **Lámina para elegir mirando:** `node <skill>/scripts/muestrario.mjs <proyecto con three y vite> salida.png marmol laton_viejo lino`. `terciopelo:#7a2433` lo pide en ese color. `<proyecto>` es cualquier carpeta que ya tenga `three` y `vite`: solo se leen, así que sirve durante el briefing sin crear el proyecto. Si no hay ninguna, se comparan los materiales en palabras y se dice que falta verlos. Se envía al usuario con nombres en palabras. Sin nombres, salen los 27.
- **Costo:** los de vidrio con `transmission` y `agua` vuelven a dibujar lo opaco: uno o dos objetos por escena. Los demás cuestan lecturas de textura. Calcular una textura de 512 px toma tiempo al cargar: se generan solo las que se usan y se mide.
- **Límite honesto:** el SSS y las cáusticas son aproximaciones que se parecen, no simulación.

## 5. Cuándo el código no alcanza

Personas, comida, animales, plantas de cerca, telas con caída y lugares reales **no** se resuelven con fórmulas: se ven falsos. Ahí va, en este orden: foto o video propio del cliente; escaneo o textura con licencia CC0 (Poly Haven y ambientCG publican así; se comprueba la página del recurso y se anota); luz horneada en Blender (`render-3d.md` §6). Un modelo propio de un producto de marca es una **ilustración** y se dice en la página.

## 6. Lista de comprobación

- [ ] El plano tiene la lista de materiales por parte y el nivel acordado (ilustrado, maqueta, realista)
- [ ] Cada material muestra lo que lo delata (§3), mirado a la distancia real
- [ ] Hay entorno que reflejar, sombra y contacto con el suelo
- [ ] Ninguna arista viva; ningún negro ni blanco puros
- [ ] Las texturas tienen la escala del objeto y no se nota la repetición
- [ ] La lámina se enseñó antes de construir
- [ ] ms por cuadro medidos (`render-3d.md` §4)

## Fuentes
Comprobadas el 25-12-2026.
- Physically Based, base de datos de valores medidos para CG, licencia CC0: https://physicallybased.info/ y https://api.physicallybased.info/v2 [SÓLIDA]
- three.js, MeshPhysicalMaterial (anisotropía, capa transparente, iridescencia, *sheen*, transmisión): https://threejs.org/docs/pages/MeshPhysicalMaterial.html [SÓLIDA]
- Licencias de recursos: https://polyhaven.com/license y https://docs.ambientcg.com/license/ [SÓLIDA]
- Las técnicas y sus fuentes: `render-3d.md`. «Qué lo delata» y «error típico» son criterio de oficio, sin estudio detrás [PRACTICANTE]
