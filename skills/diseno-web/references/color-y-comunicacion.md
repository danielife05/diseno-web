# Color según lo que la página debe comunicar

Se consulta en el **paso 4** (identidad visual), después de fijar el objetivo de la página y antes de elegir la paleta. La paleta concreta sale de `references/paletas.md` (con el contraste ya calculado); este archivo dice **qué rasgos de color sirven a cada objetivo** y **qué tan firme es esa afirmación**.

Investigación del 09-12-2026. Etiquetas: **[SÓLIDA]** · **[MIXTA]** (estudios que no coinciden o pequeños) · **[GUÍA]** (norma o guía de un organismo) · **[PRACTICANTE]** (lo que repiten los diseñadores, sin estudio hallado) · **[INFERIDO]** (deducción propia, a probar). **(L)** = la fuente se abrió y leyó; **(R)** = solo se vio el resumen o el resultado de búsqueda.

## 1. Lo que la evidencia sostiene y lo que no

1. **El tono por sí solo comunica poco y con baja fiabilidad.** La revisión de Elliot (2015) dice que es «prematuro ofrecer afirmaciones definitivas»: los estudios con poca potencia sobreestiman el efecto y todo depende de cultura, género, edad y tarea. La saturación «ha sido casi totalmente ignorada». [MIXTA] (L) · Frontiers in Psychology 6:368 · https://www.frontiersin.org/articles/10.3389/fpsyg.2015.00368/full
   - El marco más defendible es el **contexto**: el mismo azul es «primer lugar» en una cinta y «podrido» en la carne (Elliot y Maier 2014, *Annual Review of Psychology* 65). (R) · https://pubmed.ncbi.nlm.nih.gov/23808916/
2. **«El rojo da energía o urgencia» no se sostiene.** Un metaanálisis (Gnambs 2020: 22 publicaciones, 38 muestras, 67 efectos) halló un efecto del rojo sobre el rendimiento pequeño (−0,13) y, corregido el sesgo de publicación, casi nulo. [MIXTA, inclinada a «no robusto»] (L) · https://pmc.ncbi.nlm.nih.gov/articles/PMC7704521/ El estudio original (Mehta y Zhu 2009, n = 69) no se replicó con n = 263 (Steele 2014). (R)
   - Consecuencia: **el rojo no se justifica ni por «energía» ni por «urgencia»**, y la urgencia falsa ya está prohibida por `persuasion.md`.
3. **Saturación y luminosidad pesan más que el tono.** Valdez y Mehrabian (1994): placer ≈ 0,69·brillo + 0,22·saturación; activación ≈ −0,31·brillo + 0,60·saturación. [SÓLIDA en laboratorio con muestras de color, no con páginas web] (R) · https://pubmed.ncbi.nlm.nih.gov/7996122/ Wilms y Oberfeld (2018, n = 62, con medidas fisiológicas) coinciden en que **la saturación sube la activación**, pero **discrepan en el brillo** (lo reduce en uno y lo sube en el otro). [MIXTA en brillo → activación] (R) · https://pubmed.ncbi.nlm.nih.gov/28612080/
4. **Credibilidad: lo que cuenta es que el color sea agradable y adecuado, no un tono concreto.** Cyr, Head y Larios (2010): el «atractivo del color» determina confianza y satisfacción, con diferencias por cultura. [MIXTA, un estudio] (R) · https://experts.mcmaster.ca/scholarly-works/58866 Coursaris et al. (2008): las combinaciones frías se valoraron más estéticas que las cálidas (muestra mayormente occidental). [MIXTA] (R) · https://uxpajournal.org/?p=1482 Fogg et al. (2003): el aspecto visual pesa mucho en la credibilidad; la cifra de 46,1 % solo se vio en Wikipedia, no en la fuente. [GUÍA]
   - **Corrección:** Bonnardel et al. (2011) trata del atractivo del sitio y de procesos cognitivos, **no de credibilidad**.
5. **Personalidad de marca (azul = competencia, rojo = excitación; Labrecque y Milne 2012)** no se pudo abrir: la asociación se vio solo en una tesis que la cita. [MIXTA, sin verificar] (R)
   - La cifra «el 62–90 % de la valoración de un producto depende del color» (Singh 2006) viene de una **revisión de literatura** y no se rastreó a ningún estudio. **Se trata como mito.** [PRACTICANTE dudoso]
6. **Cultura.** Hay un núcleo común y una parte local: 4 598 personas de 30 naciones, r = 0,88 de patrón común color-emoción, pero la nación predice más allá del patrón (Jonauskaite et al. 2020, *Psychological Science* 31(10)). [SÓLIDA] (R) · https://eprints.whiterose.ac.uk/169496/ El nivel de colorido preferido en una web cambia con el género, la educación (más educación, menos colorido) y el país (Reinecke y Gajos 2014, CHI; 2,4 M de valoraciones, 430 sitios). [SÓLIDA] (L) · https://iis.seas.harvard.edu/papers/reinecke14visual.pdf
   - **No se verificaron datos de Ecuador ni de Latinoamérica.** Si el público es de allí, se dice en el plano como suposición.

## 2. De objetivo a rasgos de color

**Base común (de esta skill y de WCAG):** texto ≥ 4,5:1; acento ≥ 3:1 y solo en texto grande o trazos; un acento, dos como máximo. Los rangos de la tabla son **[INFERIDO]**: deducciones de los estudios de arriba, **valores de partida para probar**, no cifras de ningún estudio.

| Objetivo de la página | Tono · saturación · luminosidad | Colores · degradado | Riesgos | Evidencia |
|---|---|---|---|---|
| **Vender un producto** (atención en la acción) | Neutros + 1 acento del propio producto; saturación media-alta solo en el acento; fondo claro | 1 acento · sin degradado, o de un solo tono | Saturar todo cansa; naranja o rojo «de urgencia» (prohibido) | Un elemento destaca cuando difiere de su entorno (Wolfe y Horowitz 2017, *Nature Human Behaviour*) [SÓLIDA] (L). El «tono ganador» del botón [PRACTICANTE] |
| **Confianza y seriedad** (finanzas, legal, salud) | Azul, verdoso o neutros fríos; saturación baja-media; fondo claro | 2–3 · sin degradado | El azul «corporativo» genérico; la confianza viene del orden y de las pruebas, no del tono | Azul ligado a confiabilidad (Elliot 2015) (L); Cyr 2010; Coursaris 2008 [MIXTA] |
| **Lujo y exclusividad** | Casi neutro; saturación baja; luminosidad muy baja o muy alta | 1–2 + neutro · sin degradado multitono | Dorado u ocre claro falla el contraste (se midió un acento a 1,3:1); texto claro pequeño sobre negro | Baja saturación sube el estatus percibido (Zhou, Xiao, Yoon y Zhu; revista y año sin confirmar; una tesis halló lo contrario) [MIXTA] (R); más complejidad cromática baja el estatus (Adam y Wen 2026, > 400 000 imágenes) (R); fondos oscuros en 81 homepages de lujo, sin aislar el efecto (Brun et al. 2013) [PRACTICANTE] |
| **Tecnología e innovación** | Azul o cian frío; un acento brillante; fondo oscuro habitual | 1–2 · degradado de un tono y de luminosidad | El degradado violeta-azul genérico; neón sobre oscuro vibra y cansa | Sin estudio hallado [PRACTICANTE] |
| **Juego, juventud, energía** | Saturación alta, cálidos o magenta/cian; luminosidad media | 2 acentos · degradado corto permitido | Muchas paletas vibrantes **fallan el contraste**, así que se mide antes de usarlas; fatiga | Saturación → activación (V&M; W&O) [MIXTA en brillo]; el colorido preferido cambia por género, educación y país (Reinecke) [SÓLIDA] |
| **Calidez y cercanía** (causa social, comunidad) | Tierras, terracota, rosa suave; saturación media; fondo crema | 2 · degradado muy suave | El rojo o naranja intenso se lee como presión; el amarillo de fondo fue de los menos agradables (V&M) | «Cálido = calidez» [PRACTICANTE]; en contra: lo frío se valoró más estético (Coursaris) [MIXTA] |
| **Calma y bienestar** | Azul-verde y neutros; saturación baja; luminosidad media-alta | 2 · degradado de un tono | El pastel con contraste < 3 (se ha medido **texto sobre fondo** a 1,6:1 ❌ y a 3,5:1 ⚠️) | Azul y verde fueron los tonos más agradables (V&M); «el azul acorta la espera percibida» (Gorn et al. 2004, réplicas dudosas) [MIXTA] |
| **Editorial y lectura larga** | Fondo blanco roto, texto casi negro; saturación baja | 1 acento · sin degradado | Fondo oscuro con texto pequeño | Con visión normal gana el modo claro, más cuanto menor la letra; de día no hay diferencia (NN/g 2020) (L) [MIXTA, estudios pequeños]; ofrecer interruptor [GUÍA] |
| **Artesanal y tradición** | Ocres, tierras, índigo apagado; saturación baja-media | 2–3 · sin degradado, con textura | El folclorismo; ocres que fallan el contraste | Colores apagados → herencia (Zhou et al.) [MIXTA] (R) |
| **Deporte e impacto** (sin falsa urgencia) | Contraste extremo; saturación alta solo en 1 acento; fondo muy oscuro o muy claro | 1 acento · sin degradado | El rojo-alerta como urgencia falsa | Saliencia = diferencia con el entorno (Wolfe y Horowitz) [SÓLIDA]; el rojo no mejora ni empeora el rendimiento de forma robusta (Gnambs) [MIXTA] |
| **Educación y claridad** | Fondo claro, texto oscuro; saturación media | Un color por categoría solo con etiqueta además del color · sin degradado | El color como único código | WCAG 1.4.1 [GUÍA]; sin estudio hallado |
| **Arte y creatividad** | Neutros que ceden a la obra, o una paleta derivada de ella | 1–2 · sin degradado | Un fondo que compite con la obra | Sin estudio hallado [INFERIDO] |

**Cómo se usa la tabla:** se elige el objetivo principal (uno), se toman sus rasgos como punto de partida, se busca en `paletas.md` una del **grupo** que más se acerque (Calma, Confianza, Calidez, Energía, Elegancia, Técnica), se comprueba su contraste de fondo y texto, y se ajusta. El plano escribe **qué objetivo se eligió y qué rasgos de color lo comunican**. Si el objetivo es mixto (p. ej. «confianza» y «calidez»), manda el que decide la compra o la acción, y el otro entra en el acento.

## 3. Reglas de saturación, luminosidad, degradados y combinaciones

1. **Saturación → excitación.** Saturación alta solo en el acento; para calma o prestigio, baja. [MIXTA]
2. **Luminosidad → agrado.** El fondo claro lee mejor en general; el oscuro es una decisión de tono, con el texto del cuerpo más grande y firme. [MIXTA] [INFERIDO]
3. **Pocos colores.** Hay apoyo para el estatus (Adam y Wen 2026), pero **ningún estudio hallado** para «60-30-10» ni para armonías (análogos, complementarios, triádicos). Quedan como [PRACTICANTE].
4. **Degradados: sin evidencia a favor ni en contra.** Regla propia [INFERIDO]: de un solo tono, variando la luminosidad, y **si lleva texto encima, el contraste se calcula en el punto peor del degradado**. Los degradados violeta y el cristal en todo siguen prohibidos (`guia.md`).
5. **El botón se distingue por contraste con su entorno y por ser el único de su clase; el tono lo decide la paleta.** El mito «el botón rojo convierte más» **no tiene ningún estudio revisado por pares ni experimento de campo hallado**: lo que circula son blogs sin metodología, que se contradicen (+34 % rojo, +21 % verde) y cuya fuente principal no se pudo abrir. Von Restorff (Hunt y Lamb 2001) se refiere a la **memoria de recuerdo** de un ítem aislado, no a clics. [PRACTICANTE] / [INFERIDO]

## 4. Accesibilidad (se mide, no se supone)

- **WCAG 2.2** es Recomendación del W3C desde el 12-12-2024 (L) · https://www.w3.org/TR/WCAG22/ [GUÍA]
  - 1.4.3 (AA): texto ≥ 4,5:1; texto grande ≥ 3:1 (18 pt, o 14 pt en negrita; ≈ 24 px y ≈ 18,7 px, conversión propia). El logotipo está exento.
  - 1.4.11 (AA): controles y gráficos ≥ 3:1 frente a los colores adyacentes.
  - 1.4.1 (A): el color no puede ser el único medio visual: se acompaña de texto, forma o icono.
- **APCA no es estándar.** WCAG 3 sigue en borrador («incompleto, cambiará»); el algoritmo de contraste «está por determinarse» y APCA se retiró del borrador de julio de 2023 (Roselli, abr. 2026) (L) · https://adrianroselli.com/2026/04/wcag3-contrast-as-of-april-2026.html. Se puede usar como complemento, **nunca en lugar de WCAG 2**. [GUÍA]
- **Modo oscuro:** la ventaja del modo claro crece al reducirse la letra y desaparece con luz diurna fuerte (NN/g 2020) (L) · https://www.nngroup.com/articles/dark-mode/. Las páginas oscuras e inmersivas llevan el cuerpo más grande y firme. [INFERIDO]
- **Daltonismo:** ≈ 8 % de los hombres y ≈ 0,4–0,5 % de las mujeres de ascendencia europea; 4–6,5 % en hombres chinos y japoneses (Birch 2012) (R) · https://pubmed.ncbi.nlm.nih.gov/22472762/. Rojo/verde es la confusión clásica. [GUÍA]
- El contraste se mide sobre el **fondo animado en sus peores cuadros**, no sobre el color base.

## 5. Lo que no se encontró (no se rellena)

- **Degradados, armonías, 60-30-10 y número óptimo de colores:** ningún estudio hallado, y no se buscó a fondo. Siguiente búsqueda: «gradient background perceived quality website experiment», «color harmony website aesthetics eye tracking».
- **Ecuador y Latinoamérica:** significados del color, daltonismo y preferencias. No se verificó si las muestras de Jonauskaite 2020 o Reinecke 2014 incluyen Ecuador.
- **Fuentes que no se pudieron abrir:** Labrecque y Milne 2012, Steele 2014, Bonnardel 2011, Singh 2006 (solo el resumen) y la fuente principal de los blogs de «botón rojo» (error 403/521). Zhou, Xiao, Yoon y Zhu: revista y año sin confirmar. Origen del «62–90 %»: sin rastrear.
- **Qué combinaciones fallan en daltonismo** además de rojo-verde (marrón/verde, azul/morado, rosa/gris): sin fuente. Halación y modo oscuro (APCA, astigmatismo): sin fuente.
- **Efecto del fondo oscuro aislado** en lujo y tecnología, y **color-código en educación:** sin estudio hallado.
