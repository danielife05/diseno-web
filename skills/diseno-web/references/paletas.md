# Paletas: 30 combinaciones propias, con el contraste ya calculado

El color se nota antes que el contenido: dice qué esperar y a dónde mirar. Aquí no hay listas de colores sueltos, sino **combinaciones con papeles repartidos**: qué va de fondo, con qué se escribe y qué se reserva para el botón.

## Cómo se elige

1. **Por lo que la página debe transmitir**, no por gusto suelto: el objetivo sale del propósito y se traduce a rasgos con `color-y-comunicacion.md`. Con eso se elige un grupo.
2. **Si la persona ya tiene colores**, mandan los suyos. Se toma de aquí la estructura (fondo, texto, apoyo, un acento) y se recalcula el contraste. Un color de marca que no se lee como texto puede vivir en fondos y formas grandes.
3. **A la persona se le dice en palabras** («crema, corteza oscura y un naranja de horno solo en el botón») y se le enseña la lámina: `node <skill>/scripts/paletas.mjs --lamina <salida.png> <grupo>`. Los códigos van en `tokens.css`.
4. **Es un punto de partida.** Se puede mover el tono hacia el tema; después se corre `node <skill>/scripts/paletas.mjs` con el cambio hecho, porque el contraste se mide, no se supone.

## Los papeles

| Variable | Para qué | Mínimo que cumple aquí |
|---|---|---|
| `--bg` fondo | La página | — |
| `--panel` panel | Una zona que se separa del fondo sin borde ni franja | — |
| `--text` texto | Todo lo que se lee | 7:1 sobre fondo y panel |
| `--muted` apoyo | Fechas, notas, etiquetas | 4,5:1 sobre fondo y panel |
| `--accent` acento | **Solo** la acción principal y lo más importante | 4,5:1 sobre el fondo |
| `--on-accent` | El texto encima del acento | 4,5:1 sobre el acento |

Si el acento aparece en más de tres sitios de una pantalla, dejó de ser acento.

## Las paletas

<!-- tabla -->
### Calma: aire, silencio, cuidado
Bienestar, salud, hospedaje, terapia.

| Nombre | En palabras | Fondo · panel | Texto · apoyo | Acento · texto encima | Contraste: texto · apoyo · acento · botón |
|---|---|---|---|---|---|
| **Niebla de río** | blanco verdoso, tinta de pino, verde agua profundo | `#F3F7F4` `#E2ECE6` | `#1C2E28` `#51665D` | `#1F7564` `#FFFFFF` | 13,2 · 5,7 · 5,1 · 5,5 |
| **Lino y salvia** | lino claro, café casi negro, verde salvia oscuro | `#F6F3EA` `#E9E4D3` | `#2A2A20` `#626150` | `#566B3C` `#FFFFFF` | 13,0 · 5,7 · 5,3 · 5,9 |
| **Agua quieta** | celeste muy pálido, azul noche, azul laguna | `#EFF6F9` `#D9E8EE` | `#132A36` `#4A6472` | `#166C88` `#FFFFFF` | 13,6 · 5,7 · 5,4 · 5,9 |
| **Lavanda seca** | gris lila, ciruela oscura, lavanda tostada | `#F5F3F7` `#E6E1EB` | `#2B2433` `#665C70` | `#71558F` `#FFFFFF` | 13,6 · 5,7 · 5,6 · 6,2 |
| **Helecho al sol** | verde helecho medio, casi negro de bosque, verde botella | `#A9C4A0` `#BBD2B3` | `#11241A` `#2C4433` | `#1A4D3C` `#FFFFFF` | 8,6 · 5,6 · 5,1 · 9,7 |

### Confianza: orden, seriedad, claridad
Servicios, legal, finanzas, transporte.

| Nombre | En palabras | Fondo · panel | Texto · apoyo | Acento · texto encima | Contraste: texto · apoyo · acento · botón |
|---|---|---|---|---|---|
| **Carta sellada** | papel blanco, azul tinta, rojo lacre | `#FAFAF7` `#EBECE8` | `#17233B` `#525D73` | `#A32A2A` `#FFFFFF` | 15,0 · 6,3 · 6,9 · 7,2 |
| **Muelle temprano** | gris de mañana, azul petróleo, naranja boya | `#F1F4F5` `#DCE3E6` | `#122B35` `#4C626B` | `#B84A12` `#FFFFFF` | 13,4 · 5,8 · 4,7 · 5,2 |
| **Pizarra y tiza** | blanco tiza, pizarra, verde cuaderno | `#F7F8F6` `#E3E7E4` | `#22302E` `#566462` | `#0F6B4F` `#FFFFFF` | 12,9 · 5,8 · 6,1 · 6,5 |
| **Azul de oficio** | blanco frío, negro azulado, azul de trabajo | `#F6F8FC` `#E1E7F2` | `#141C2E` `#505B73` | `#2450B8` `#FFFFFF` | 16,0 · 6,4 · 6,8 · 7,2 |
| **Vagón verde** | verde de tren antiguo, blanco menta, durazno claro | `#0C534B` `#0A453F` | `#F5FBF7` `#C3E0D7` | `#FFC98F` `#0A3A34` | 8,5 · 6,4 · 5,9 · 8,4 |

### Calidez: cercanía, comida, hogar
Restaurantes, talleres, barrio, familia.

| Nombre | En palabras | Fondo · panel | Texto · apoyo | Acento · texto encima | Contraste: texto · apoyo · acento · botón |
|---|---|---|---|---|---|
| **Pan de la mañana** | crema, corteza oscura, horno | `#FBF4E6` `#F1E3C8` | `#33200F` `#74593D` | `#A8480F` `#FFFFFF` | 14,2 · 5,9 · 5,3 · 5,8 |
| **Barro cocido** | arcilla clara, tierra húmeda, teja | `#F8EFE9` `#EBD8CC` | `#321C14` `#75564A` | `#9E3F26` `#FFFFFF` | 14,1 · 5,8 · 5,8 · 6,6 |
| **Huerto en marzo** | crema limón, verde bosque, tomate | `#FAF7E4` `#ECE8C6` | `#20301C` `#5A664A` | `#BA3220` `#FFFFFF` | 13,0 · 5,7 · 5,5 · 5,9 |
| **Guayaba** | rosa pálido, vino oscuro, guayaba madura | `#FDF1EF` `#F7DCD8` | `#3A1420` `#7F525B` | `#BF2F4C` `#FFFFFF` | 14,6 · 5,8 · 5,1 · 5,6 |
| **Mostaza de casa** | mostaza entera, café oscuro, rojo ladrillo | `#E8B44F` `#F1C66F` | `#2A1705` `#54360F` | `#7A1C12` `#FFF6E3` | 9,1 · 5,8 · 5,5 · 9,8 |

### Energía: movimiento, juego, ganas
Deporte, eventos, juventud, producto.

| Nombre | En palabras | Fondo · panel | Texto · apoyo | Acento · texto encima | Contraste: texto · apoyo · acento · botón |
|---|---|---|---|---|---|
| **Feria de noche** | azul noche, blanco tibio, amarillo foco | `#16163A` `#24245A` | `#FFF9EC` `#BDBADB` | `#FFC928` `#16163A` | 16,5 · 9,3 · 11,3 · 11,3 |
| **Cancha recién pintada** | blanco, negro verdoso, verde cancha | `#F7FBF5` `#DFF0DA` | `#0E2413` `#4A6350` | `#0B7A34` `#FFFFFF` | 15,7 · 6,3 · 5,2 · 5,5 |
| **Jugo de mora** | blanco rosado, mora casi negra, magenta | `#FEF5FA` `#F9DEEC` | `#2E0B26` `#74506A` | `#B4177A` `#FFFFFF` | 16,5 · 6,3 · 5,9 · 6,3 |
| **Mandarina eléctrica** | mandarina entera, tinta negra | `#FF9A3D` `#FFB266` | `#1E1206` `#4D2F10` | `#1E1206` `#FFE9D2` | 8,7 · 5,7 · 8,7 · 15,6 |
| **Lima y uva** | lima viva, verde casi negro, morado uva | `#C5E34D` `#D6EE78` | `#1A2208` `#3F4E14` | `#4F1F86` `#FFFFFF` | 11,3 · 6,3 · 7,7 · 11,2 |

### Elegancia: oficio fino, pausa, detalle
Joyería, moda, arquitectura, vino.

| Nombre | En palabras | Fondo · panel | Texto · apoyo | Acento · texto encima | Contraste: texto · apoyo · acento · botón |
|---|---|---|---|---|---|
| **Terciopelo verde** | verde muy oscuro, marfil, latón | `#0F2420` `#1A3630` | `#F4EEDD` `#B3BDAE` | `#CFA651` `#0F2420` | 14,0 · 8,4 · 7,1 · 7,1 |
| **Mármol y vino** | mármol, negro cálido, vino tinto | `#F7F5F3` `#E7E2DE` | `#211A1B` `#655A5B` | `#721C35` `#FFFFFF` | 15,7 · 6,1 · 10,0 · 10,9 |
| **Tinta y nácar** | nácar, tinta, sin color de más | `#F4F3F0` `#E4E2DC` | `#1B1B1D` `#5C5B5E` | `#1B1B1D` `#F4F3F0` | 15,5 · 6,1 · 15,5 · 15,5 |
| **Cacao amargo** | cacao, crema de leche, cobre claro | `#241612` `#38241D` | `#F6EADF` `#C4AC9D` | `#E08F5F` `#241612` | 14,8 · 8,1 · 6,9 · 6,9 |
| **Vino de guarda** | vino tinto entero, crema rosada, durazno pálido | `#5E1527` `#4B0F1E` | `#FCF0E8` `#E6C3C3` | `#F4BFA2` `#4B0F1E` | 11,6 · 8,0 · 8,0 · 9,2 |

### Técnica: precisión, datos, herramienta
Software, ciencia, ingeniería, talleres técnicos.

| Nombre | En palabras | Fondo · panel | Texto · apoyo | Acento · texto encima | Contraste: texto · apoyo · acento · botón |
|---|---|---|---|---|---|
| **Plano de obra** | azul plano, blanco de línea, amarillo de marca | `#123A6B` `#1C4C86` | `#F3F8FF` `#B9CDE6` | `#FFD65A` `#123A6B` | 10,7 · 7,0 · 8,1 · 8,1 |
| **Banco de pruebas** | gris taller, negro, naranja de seguridad | `#ECEEEE` `#D8DCDC` | `#181C1D` `#4F585A` | `#AD4300` `#FFFFFF` | 14,7 · 6,3 · 5,0 · 5,9 |
| **Señal nocturna** | negro azulado, gris claro, verde señal | `#0D1418` `#18242A` | `#E9F0F1` `#9DB0B5` | `#3FD69A` `#0D1418` | 16,1 · 8,2 · 10,0 · 10,0 |
| **Cuaderno de campo** | papel cuadriculado, grafito, azul de bolígrafo | `#FBFAF3` `#ECEADB` | `#26282B` `#5D6065` | `#3346A8` `#FFFFFF` | 14,1 · 6,0 · 7,8 · 8,1 |
| **Tinta cian** | cian de imprenta suave, azul petróleo casi negro, óxido | `#8CC6D4` `#A6D5E0` | `#08222B` `#1F4450` | `#7E1D0C` `#FFFFFF` | 8,7 · 5,6 · 5,4 · 10,2 |
<!-- /tabla -->

## Notas de uso

- **Fondo claro, de color u oscuro:** no se cae en el casi blanco por costumbre. En cada grupo hay al menos una con **color de lado a lado**: Helecho al sol, Vagón verde, Mostaza de casa, Lima y uva, Mandarina eléctrica, Vino de guarda, Plano de obra y Tinta cian. Van bien cuando el color es parte de la idea o hay poco texto y grande. Cinco son oscuras: Feria de noche, Terciopelo verde, Cacao amargo, Plano de obra y Señal nocturna. Con mucho para leer, el fondo claro cansa menos [INFERIDO], o se deja el color para la portada y el cierre.
- **Texto claro sobre oscuro o color hondo:** un poco más grande y firme.
- **Una foto sobre un fondo de color** se tiñe a la vista: se prueba con las fotos reales antes de acordar.
- **Cambio de tema a mitad de página:** se puede pasar de una paleta clara a una oscura del mismo grupo, una vez, cuando la historia gira.
- **No repetir:** si la persona tiene otras webs, se elige otra paleta y otro acento.
- El contraste de texto sobre una foto o una escena no lo garantiza ninguna tabla: se mide con `scripts/contraste.mjs`.

## De dónde salen
Los colores, los nombres y los grupos son de esta skill. Los mínimos son de WCAG 2.2 (1.4.3 y 1.4.11); los 7:1 del texto son más exigentes a propósito, para que aguante un celular al sol [INFERIDO]. Qué comunica cada tono está discutido, y con qué evidencia, en `color-y-comunicacion.md`.
