# Tipografía según lo que se quiere comunicar

Se consulta en el **paso 4**, junto con `references/tipografia.md` (el repertorio base, las reglas de mezcla y la escala de tamaños). Este archivo añade dos cosas: **qué rasgos de la letra comunican cada objetivo** y **cómo mostrar el texto con ese estilo** sin perder legibilidad. Al final hay un repertorio ampliado de familias nuevas, con su licencia y su paquete.

Investigación del 09-12-2026. Etiquetas: **[SÓLIDA]** · **[MIXTA]** · **[GUÍA]** (norma u organismo) · **[PRACTICANTE]** (convención de oficio, sin estudio hallado que la mida) · **[INFERIDO]** (deducción propia, a probar). **(L)** = la fuente se abrió y leyó; **(R)** = solo se vio el resumen o una cita en otro texto.

## 1. Lo que la evidencia sostiene y lo que no

1. **Los lectores atribuyen personalidad a las fuentes y coinciden entre sí.** [SÓLIDA] Shaikh, Chaparro y Fox (2006): 561 participantes, 20 fuentes, cinco factores (serif, sans, moderna, mono, script/divertida); se leyó citado en Hazlett et al. 2013 (L), el original no se abrió. (R)
   - **Redondo frente a angular** [SÓLIDA con reserva]: Velasco et al. 2015 (L, n = 101 y 99): las tipografías redondas se asociaron con lo dulce y gustaron más; las angulares, con lo amargo, salado y ácido. Sin réplicas externas verificadas. https://pmc.ncbi.nlm.nih.gov/articles/PMC4934647
   - **Serif = estable y maduro** [MIXTA]: sale de un solo estudio con Times New Roman.
   - **Convenciones de oficio** [PRACTICANTE]: alto contraste de grosor = lujo o moda; slab = oficio y robustez; condensada negra = impacto; geométrica redonda = juego o modernidad; humanista = calidez; mono = técnica; peso ligero con mayúsculas espaciadas = calma o exclusividad. Son coherentes con lo anterior, pero **no se halló estudio que mida cada par**.
2. **Fuente y mensaje congruentes ayudan, con efecto pequeño.** [MIXTA] Hazlett et al. 2013 (L): con 25 participantes y dos fuentes, las palabras afectivas se decidieron más rápido con la fuente congruente. Childers y Jass (2002) (L): la memoria mejora cuanto más coinciden fuente, imagen y texto. https://microsoft.com/en-us/research/uploads/prod/2021/06/Hazlett-Larson-Shaikh-Chaparo-2013-two-studies-on-how-a-typeface-congruent-with-content-can-enhance-onscreen-communication.pdf
   - **Evidencia contraria:** Larson et al. 2006 no halló cambio en velocidad ni comprensión por el diseño de página, y los efectos de «disfluencia» no se replican (una réplica preregistrada con 96 participantes dio nulo). (R)
   - [INFERIDO] **La incongruencia cuesta impresión y marca; no se ha mostrado que cueste comprensión.** Elegir bien la fuente es una decisión de tono, no de rendimiento.
3. **Mitos:** «Baskerville da más credibilidad» (~45 000 lectores del NYT en 2012, entorno no controlado, sin revisión por pares) y «serif en papel, sans en pantalla» (Arditi y Cho 2005 no hallaron diferencia de legibilidad por serifs; muestra muy pequeña). (R)

## 2. De objetivo a rasgos y a cómo mostrar el texto

| Objetivo | Rasgos | Cómo mostrar | Riesgos | Evidencia |
|---|---|---|---|---|
| **Consumo** | Sans geométrica o humanista redonda, x alta, peso 600–800 en títulos | Titular corto con una palabra enfatizada por peso; cuerpo de 16 px en el celular y 17 a 18 px en computador | Todo en negrita; parecer plantilla | [PRACTICANTE]; redondo = agradable (Velasco) |
| **Confianza** | Serif de transición o neogrotesca, peso 400–600, interletraje neutro | Cuerpo de 17 a 18 px, medida de 60 a 70, `tabular-nums`, sin animación | Script o display decorativa | [MIXTA] |
| **Lujo** | Contraste de grosor alto, mayúsculas espaciadas, pocos pesos | Pocas palabras, títulos grandes, un solo fundido | Trazo fino sobre imagen: pide más contraste | [PRACTICANTE] |
| **Tecnología** | Sans cuadrada o ancha; mono para datos | `wdth` para variar; `tabular-nums` | Una fuente «futurista» en el cuerpo | [PRACTICANTE] |
| **Juego y energía** | Redondeada, pesos 700–900, x alta | Titular grande y ajustado; cuerpo sobrio | Display redondeada en párrafos | [PRACTICANTE]; Velasco |
| **Calidez** | Humanista o serif cálida, peso 400–500 | Cuerpo de 18 px, interlineado 1,6, alineado a la izquierda | Caligráfica en párrafos | [PRACTICANTE] |
| **Calma** | Redondeada o geométrica ligera, mucho espacio | Interlineado de 1,6 a 1,7, párrafos cortos, casi sin movimiento | Peso 200–300 en el cuerpo | [PRACTICANTE] |
| **Editorial** | Serif de lectura con `opsz`, cursiva real | Cuerpo de 18 a 20 px, medida de 55 a 70 | Justificado | [PRACTICANTE] (Bringhurst) |
| **Artesanal** | Slab, serif clásica o fatface | Título con carácter, cuerpo legible | Fuente pseudo-antigua en el cuerpo | [PRACTICANTE] |
| **Deporte** | Condensada negra; mayúsculas solo en un titular corto | Titular grande, subtítulo sobrio, sin parpadeo | Mayúsculas en todo; movimiento perpetuo | [PRACTICANTE]; WCAG 2.2.2 |
| **Educación** | Letras bien distinguibles (b/d, p/q, I/l/1), x alta | Cuerpo de 18 px, alineado a la izquierda | Confiar en una «fuente para dislexia» (ver §4) | Wery 2016 y Azzarello 2026 (R); GOV.UK |
| **Arte** | Display expresiva, ejes extremos | **Una** pieza expresiva y el resto neutro | Ilegible si dura más de pocas palabras | [PRACTICANTE] |

**Cómo se usa:** el plano escribe el objetivo, los rasgos elegidos y **por qué esa familia los tiene**; se parte de una pareja de `tipografia.md` o del §5 de este archivo. Se sigue cumpliendo «una familia por defecto, dos como máximo» y que la fuente no la use otra web de la misma persona.

## 3. Mostrar el texto con estilo (técnica)

- **Fuentes variables** (MDN, L) [GUÍA]: ejes registrados `wght`, `wdth` (con `font-stretch`), `ital`, `slnt` y `opsz` (con `font-optical-sizing: auto`). Los ejes propios van en MAYÚSCULAS y solo con `font-variation-settings`, que **reemplaza todos los valores**: se usan variables CSS. Se declaran los rangos en `@font-face`, y `font-synthesis: none` evita la cursiva falsa.
  - Ejes verificados en Fontsource (L): Literata `opsz` 7–72 · Roboto Serif `opsz` 8–144, `wdth` 50–150 · Anybody `wdth` 50–150 · Archivo `wdth` 62–125 · Saira `wdth` 50–125 · Fredoka `wdth` 75–125 · Kalnia `wdth` 100–125 · Piazzolla `opsz` 8–30 · Recursive `CASL`, `MONO`, `slnt`, `wght` 300–1000.
  - [INFERIDO] Con `wdth` u `opsz`, **una sola familia** sirve para display y cuerpo sin una segunda: encaja con la regla de una familia por defecto.
- **Cifras con OpenType** (MDN, L) [GUÍA]: `font-variant-numeric: tabular-nums` (datos y precios alineados), `lining-nums`/`oldstyle-nums`, `slashed-zero`, `diagonal-fractions`.
- **Animar texto** [GUÍA]:
  - NN/g (1995, antigua): el texto en movimiento es mucho más difícil de leer que el estático; se anima una vez y se deja quieto. NN/g (2020): el movimiento sirve para respuesta, cambio de estado y orientación; la decoración se desaconseja.
  - **WCAG 2.2.2 (nivel A):** el movimiento automático de más de 5 s junto a otro contenido se puede pausar, detener u ocultar. **2.3.3 (AAA):** la animación por interacción se puede desactivar (técnica C39, `prefers-reduced-motion`).
  - GSAP SplitText (L): `aria: "auto"` pone `aria-label` y oculta los trozos, pero **no respeta enlaces anidados**; al dividir por letra se pierde el kerning (`font-kerning: none`). No menciona `prefers-reduced-motion`: se añade a mano.
  - La tipografía cinética tiene estudios de atención y ritmo (Kuraitytė 2020; Dolić 2024) (R), **pero ninguno mide palabras que giran ni brillo en la web**.
  - [INFERIDO] **Ayuda:** una revelación única, de una línea, en orden de lectura, con el texto real ya en el DOM y el estado final bajo movimiento reducido. **Estorba:** letra por letra en párrafos, rotación continua (viola 2.2.2), brillo sobre el cuerpo y revelaciones atadas al scroll que obligan a esperar.
  - Esto concuerda con el catálogo de componentes (`references/componentes/`): los efectos de texto ❌ rompen la regla 3 o la 6.

## 4. Legibilidad y accesibilidad (se mide, no se supone)

- **WCAG 1.4.12 (AA)** (L) [GUÍA]: no debe perderse contenido cuando el usuario fija interlineado 1,5, párrafos 2× el cuerpo, letra 0,12 y palabra 0,16 em. No obliga a usar esos valores. [INFERIDO] Por eso: **nada de alturas fijas ni `overflow: hidden` en bloques de texto.**
- **WCAG 1.4.4 (AA)** (L): redimensionar al 200 %; falla F94 si solo se usan unidades de viewport. [INFERIDO] **El `clamp()` lleva `rem`, no `px`**, para respetar la preferencia de tamaño del usuario (deducido; no se probó).
- **Tamaño** (GOV.UK, L, 2022) [GUÍA]: mantiene 16 y 19 px en todas las pantallas y cita a la British Dyslexia Association: no bajar de 12 pt ≈ 16 px. A igual `font-size`, una fuente de x mayor parece más grande (Legge y Bigelow 2011, L). [SÓLIDA]
- **Medida:** 45–75 caracteres, 66 ideal (Bringhurst); 50–75 (Baymard 2022, sin muestra declarada); ≤ 80 (WCAG 1.4.8, AAA). [PRACTICANTE] [MIXTA]: en pantalla, algunos estudios hallan lectura más rápida con líneas largas aunque se prefieran las cortas; las muy cortas estresan.
- **Interlineado:** ≈ 1,5 en cuerpo y ≈ 1,2 en títulos (Material 3, R); coincide con WCAG 1.4.8 (≥ 1,5). [GUÍA]
- **Contraste:** 4,5:1, o 3:1 si es texto grande (≥ 24 px regular o ≥ 18,5 px en negrita); las fuentes finas pueden necesitar más; sobre imagen se mide contra el fondo real (F83 es falla). Un velo o degradado bajo el texto es práctica de oficio. [GUÍA] [PRACTICANTE]
- **Interletraje:** ensanchar no acelera la lectura normal; la velocidad culmina cerca del espaciado estándar (Yu et al. 2007; Chung 2002) (R). [SÓLIDA] El tracking en mayúsculas es [PRACTICANTE].
- **Mayúsculas:** ventaja a tamaños muy pequeños que desaparece al crecer (Arditi y Cho 2007) (R); para texto largo, evitarlas es [PRACTICANTE]. **Justificado:** evitarlo (GOV.UK y WCAG 1.4.8, L).
- **Dislexia:** **ninguna fuente «especial» ayuda.** Wery y Diliberto 2016: sin mejora con OpenDyslexic (R); Azzarello et al. 2026: 15 estudios, 91 tamaños de efecto, N = 688, sin beneficio sustancial (R, fragmento del resumen). Para Lexend y Atkinson Hyperlegible **no se halló evidencia independiente revisada por pares**, solo la justificación de diseño de sus autores: se eligen por sus letras distinguibles, no como «solución a la dislexia».

## 5. Repertorio ampliado (familias nuevas)

Todas **OFL-1.1**, verificadas en la API de Fontsource (L). **V** = `@fontsource-variable/<id>`; **E** = `@fontsource/<id>` (estática). Se cruzaron con `tipografia.md`: ninguna estaba ya en el repertorio base. Verificados además en npm: `literata` y `spectral` 5.3.1, OFL-1.1; `marcellus` no existe en versión variable (404), coherente con ser estática.

| Objetivo | Familias (id, tipo) | Pareja display + cuerpo | Motivo |
|---|---|---|---|
| Consumo | Red Hat Display `red-hat-display` V · Gabarito `gabarito` V · Figtree `figtree` V · Outfit `outfit` V · Plus Jakarta Sans `plus-jakarta-sans` V · Albert Sans `albert-sans` V | Gabarito + Figtree | Redondez amable en títulos y cuerpo neutro de x alta |
| Confianza | Public Sans `public-sans` V · Source Sans 3 `source-sans-3` V · Libre Franklin `libre-franklin` V · IBM Plex Sans `ibm-plex-sans` V · IBM Plex Serif `ibm-plex-serif` E · Roboto Serif `roboto-serif` V | Roboto Serif + Public Sans | Serif sobria con `opsz` y sans neutra |
| Lujo | Kalnia `kalnia` V · Libre Bodoni `libre-bodoni` V · Prata `prata` E · Marcellus `marcellus` E · Tenor Sans `tenor-sans` E · Jost `jost` V | Kalnia + Jost | Contraste alto con geométrica ligera |
| Tecnología | Sora `sora` V · Oxanium `oxanium` V · Saira `saira` V · Onest `onest` V · Archivo `archivo` V · Geologica `geologica` V | Oxanium + Onest | Titular técnico y cuerpo limpio |
| Juego | Fredoka `fredoka` V · Rubik `rubik` V · Baloo 2 `baloo-2` V · Lilita One `lilita-one` E · Bagel Fat One `bagel-fat-one` E · Nunito `nunito` V | Lilita One + Nunito | Peso alto redondeado y cuerpo legible |
| Calidez | Alegreya `alegreya` V · Alegreya Sans `alegreya-sans` E · Libre Baskerville `libre-baskerville` V · Karla `karla` V · Cabin `cabin` V · Nunito Sans `nunito-sans` V | Alegreya + Nunito Sans | Serif de trazo vivo con sans suave |
| Calma | Quicksand `quicksand` V · Comfortaa `comfortaa` V · Josefin Sans `josefin-sans` V · Questrial `questrial` E · Raleway `raleway` V · Mulish `mulish` V | Quicksand + Mulish | Formas redondas y ligeras con cuerpo claro |
| Editorial | Literata `literata` V · Spectral `spectral` E · Crimson Pro `crimson-pro` V · Vollkorn `vollkorn` V · Piazzolla `piazzolla` V · Brygada 1918 `brygada-1918` V | Literata + Libre Franklin | Serif de lectura con `opsz` y sans para metadatos |
| Artesanal | Zilla Slab `zilla-slab` E · Bitter `bitter` V · Alfa Slab One `alfa-slab-one` E · Abril Fatface `abril-fatface` E · Cardo `cardo` E · IM Fell English `im-fell-english` E | Abril Fatface + Bitter | Tradición en el título y slab de lectura |
| Deporte | Oswald `oswald` V · League Gothic `league-gothic` V · Alumni Sans `alumni-sans` V · Teko `teko` V · Antonio `antonio` V · Anybody `anybody` V | League Gothic + Archivo | Condensada de impacto y cuerpo con `wdth` |
| Educación | Lexend `lexend` V · Atkinson Hyperlegible Next `atkinson-hyperlegible-next` V · Atkinson Hyperlegible `atkinson-hyperlegible` E · Andika `andika` E · Open Sans `open-sans` V · Noto Sans `noto-sans` V | Lexend + Atkinson Next | Letras distinguibles y cuerpo claro |
| Arte | Recursive `recursive` V · Caprasimo `caprasimo` E · Shrikhand `shrikhand` E · Tilt Warp `tilt-warp` V · Climate Crisis `climate-crisis` V · Darker Grotesque `darker-grotesque` V | Caprasimo + Epilogue `epilogue` V | Expresiva en pocas palabras con cuerpo neutro |

**Condiciones antes de usar cualquiera** (no se comprobaron):
- **Cobertura del español** (ñ, ¿, ¡, tildes) de la fuente elegida: se verifica en el subconjunto latino que se vaya a servir.
- **Características OpenType** (`smcp`, `ss01`, `case`, `tnum`): no se comprobó que el subconjunto latino de Fontsource las conserve.
- Se evitaron las de licencia distinta de OFL (Apache-2.0: Syncopate, Chewy, Special Elite, Roboto Slab; UFL-1.0: Ubuntu Sans). OpenDyslexic existe en Fontsource (`opendyslexic`, OFL) pero la evidencia no la respalda.
- Las descripciones de «para qué fue diseñada» de cada familia **no se usaron ni se verificaron**; el motivo de la tabla es el rasgo, no la intención de su autor.

## 6. Lo que no se encontró (no se rellena)

- Estudio que mida cada par «forma → rasgo» (slab = oficio, condensada = impacto…), metaanálisis ni réplicas externas de Velasco 2015.
- Muestras y resultados de Brumberger 2003, Henderson et al. 2004, Doyle y Bottomley 2006 y Childers y Jass (tamaños de muestra): solo resúmenes. Siguiente búsqueda: abrirlos por DOI (`10.1509/jmkg.68.4.60.42736`, `10.1207/s15327663jcp1602_2`) para el mapeo dimensión → impresión.
- Estudio controlado de letra por letra, palabras giratorias o brillo en páginas web.
- Valores exactos de la tabla de tamaños de Material 3 (el 1,5 y el 1,2 vienen de un resumen de búsqueda) y el cuerpo del artículo de Google Fonts Knowledge sobre legibilidad.
- OpenType `smcp`, `ss01` y `case` sin fuente primaria.
