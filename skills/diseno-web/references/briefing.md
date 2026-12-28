# Briefing: preguntar lo justo, proponer 3 alternativas y acordar antes de construir

Se usa **después de entender el pedido** (`entendimiento.md`) y de recorrer los diez aspectos (`que-debe-tener.md`). Sirve para que quien pide la web y quien la hace estén de acuerdo en qué página será, sin gastar tiempo en construir lo que no era.

> **Regla de oro: en este paso no se genera nada.** Ni código, ni imágenes de la página, ni archivos del proyecto, ni instalaciones. Solo se lee, se pregunta y se escribe en el chat. **Única excepción:** la muestra de colores, letras y acabados (más abajo), porque nada de eso se puede elegir leyendo su nombre. Construir empieza cuando la persona dice cuál alternativa quiere.

## 1. El orden, de una vez

1. **En silencio:** se leen el pedido, los archivos (`archivos.md`) y las preferencias si existen; se investiga lo que haga falta; se recorren los diez aspectos.
2. **Primer mensaje** (§3): lo que se entendió, lo que tendrá la web y las preguntas que pasen el filtro del §2, **tres como máximo**.
   - **El mensaje termina ahí y se espera, siempre.** Las alternativas nunca van en él: juntas no caben, y dependen de lo que conteste.
   - **Si ninguna pregunta pasa el filtro**, se cierra con «¿Entendí bien? Con tu sí te propongo tres estilos».
3. **Las 3 alternativas** (§4), en el siguiente mensaje, con una recomendación. **Ese mensaje termina en una sola pregunta: cuál.** Nombre, teléfono, zona y horario se piden después de que elija (punto 5).
4. **Se ajusta** solo el texto de la propuesta, mostrando qué cambió, hasta que la persona diga «esa». Si tras tres rondas no hay acuerdo, no se propone una cuarta: se pregunta con un contraste puntual («¿más sobria o más atrevida?»).
5. **Al acordar**, las preguntas que quedan (§2), **cuatro como máximo**, juntas.
6. **Se congela el acuerdo** en el plano y recién entonces se construye.

Si quien ejecuta la skill **no puede preguntarle a la persona** (un subagente, una tarea automática), no construye: devuelve el primer mensaje y, si no había preguntas, también las alternativas.

## 2. Qué se pregunta y cuándo

**Este es el único lugar que dice cuántas preguntas hay.** Tres antes de proponer y cuatro al acordar: son topes, no metas. Lo normal es una o dos antes.

**Filtro.** Una pregunta se hace antes de proponer solo si las tres son ciertas:
1. No la contestan el pedido, los archivos, las preferencias, el giro ni una búsqueda.
2. Las respuestas posibles llevan a **páginas distintas** (cambia a quién le habla, qué se puede hacer o qué partes tiene), a un costo distinto o a más trabajo diario para la persona.
3. Equivocarse no se arregla cambiando un texto.

Si falla una, **no se pregunta: se decide y se declara**. Los derechos sobre un archivo que sí se va a usar no necesitan pasar el filtro: se preguntan.

**Antes de proponer, por prioridad** (se toman las primeras que pasen el filtro, hasta completar tres):
1. **Dos lecturas** de una palabra que dan webs distintas (`entendimiento.md` §2d).
2. **Cómo se cumple la acción principal, de punta a punta,** cuando hay varias formas. Son hasta dos preguntas: la forma, y **el dato del negocio que cambia la página**, que casi nadie cuenta si no se le pregunta:

| Si la acción es… | La forma | El dato que cambia la página |
|---|---|---|
| Reservar o pedir cita | ¿Cómo prefieres que reserven: te escriben y confirmas, o eligen solos una hora libre? | ¿Atiende una persona o varias? |
| Comprar un producto | ¿Cómo prefieres cobrar: como hasta ahora, o en la página? | ¿Cómo llega: se recoge, se envía, a dónde? |
| Inscribirse a algo con cupo | ¿Confirmas tú cada lugar, o la página lleva la cuenta? | ¿Cuántos caben y cada cuánto se repite? |
| Pedir precio | ¿Qué necesitas saber para darlo? | ¿Quién contesta y en cuánto tiempo? |
| Entrar con usuario | ¿Para qué necesitan cuenta? | ¿Quién da de alta y de baja a la gente? |

   Si el negocio hace dos cosas (vende y da clases), se pregunta por la que trae gente o dinero cada semana (si no se sabe, la primera que mencionó) y la otra se decide y se declara.
3. **Algo delicado:** cobrar, pedir datos de salud o de menores, crear cuentas (`que-debe-tener.md` §6).
4. **Derechos dudosos** sobre un archivo que vale la pena usar (`archivos.md` §3). Si no sirve de todas formas, no se pregunta: se dice que no se usa.
5. **Quién entra y qué debería hacer**, si ni el giro lo sugiere.

**Al acordar**, solo las que apliquen:
- Si ya tiene los textos o se los escribo, y con qué datos reales (dirección, horarios, precios).
- En qué ciudad o zona están sus clientes.
- Si ya tiene dirección de internet, y a qué correo o teléfono llegan los mensajes.
- Quién la va a cambiar después, y si hay una fecha.

**No se pregunta nunca:** qué color, qué letra, qué estilo, cuántas secciones, si debe verse en el celular (siempre), si quiere que sea rápida (siempre), nada que ya dijo, y nada que haya que saber del oficio para contestar.

**Cómo se pregunta:** una sola cosa por pregunta (nada de «¿cómo lo haces hoy y cómo lo quieres?»), en palabras de la persona, con dos o tres salidas descritas **por lo que le pasa a ella**, y la que se tomará si no contesta. Todo lo que espera respuesta va en la lista numerada: una pregunta suelta en otro párrafo también cuenta, y se pierde. «Lo que tú veas» es una respuesta válida y se sigue. Si la herramienta tiene preguntas con opciones, se usan.

## 3. Lo que ve la persona

Cabe en una pantalla de celular y media: **se escribe para 180 palabras, y 220 es el tope; 320 si entregó archivos**. Al escribirlo sale siempre más largo de lo que parece: **antes de mandarlo se cuenta y se recorta**. Tres líneas en «Tu web va a tener», dos en «Voy a cuidar que», y las salidas de cada pregunta en media línea. Si aun así no cabe, se acorta en este orden: líneas que valdrían para cualquier web, después detalles que se pueden decir al acordar. Nunca se recortan las preguntas ni lo que cuesta. Con este orden:

> **Lo que entendí.** [Para quién es y qué podrá hacer, en una o dos frases. Si una palabra tenía dos sentidos: «tomé “X” como …».]
>
> **Tu web va a tener**
> - [tres líneas, cuatro como mucho; cada una, algo que la persona o su cliente notará **en este negocio**. «Un diseño bonito que se ve bien en el celular» no va: es lo mínimo]
>
> **Voy a cuidar que**
> - [una o dos cosas que no pidió y le harían falta: qué recibe su cliente, qué pasa si algo falla, qué le llega a ella]
>
> **Lo que cuesta tenerla:** [una línea. Por ejemplo: «una dirección propia, como tunegocio.com, se paga cada año; te digo cuánto antes de acordar». Si lo que pide necesita otro servicio de pago, también].
>
> **Qué hago y qué no:** [solo si pide cuentas, pagos o datos delicados (`que-debe-tener.md` §6): qué parte hago yo y qué servicio o persona hace falta aparte].
>
> **Dejo fuera por ahora:** [una línea, con el porqué].
>
> **Necesito saber**
> 1. [pregunta, sus salidas y qué hago si no contestas]
>
> [Qué sigue, en una línea: «Con eso te propongo tres estilos. Cuando elijas uno, te pido lo demás: número, dirección y horarios».]
>
> [La frase para recibir archivos, si no mandó ninguno.]

- **«Voy a cuidar que» es la parte que más vale:** demuestra que se pensó en su caso. Si serviría igual para cualquier negocio, no va.
- **No se le enseñan los diez aspectos**, ni la palabra «aspecto», ni una lista con lo que «no aplica». Esa revisión queda en el plano.
- El criterio de éxito va dentro de «lo que entendí» o al presentar las alternativas, dicho como lo diría ella y en positivo, que se entienda a la primera: «Sabremos que sirve cuando la gente vea tus precios en la página y pida hora directamente». No «funciona si piden sin preguntarte antes cuánto vale»: con dos vueltas en la misma frase hay que leerla dos veces. **Tiene que seguir siendo cierto con la opción por defecto:** no se promete «sin mensajes» y después se propone reservar por mensaje.
- El trabajo que le crea **cada** opción se dice en la opción misma: «tú confirmas cada hora por el chat»; «tú mantienes tu agenda al día ahí». También por dónde: «por WhatsApp», no «por mensaje».
- **Si pide la web para conseguir clientes, se le dice que sola no los trae:** una línea en «Voy a cuidar que», con cómo la van a encontrar en su caso (aparecer en el mapa de su zona, el enlace en sus redes, pasarlo por mensaje). Es lo que más decepciona después.
- **Ningún precio ni «gratis» sin haberlo comprobado ese día.** Sin comprobar se dice «no necesita otro servicio» o «puede tener un pago mensual; te lo confirmo antes».
- Sin preguntas: en lugar de ese bloque va «¿Entendí bien? Con tu sí te propongo tres estilos».
- **Si la web es para otra persona, o quien la va a tener no sabe de computadoras,** se dice en una línea quién la va a cuidar y cómo queda para que no tenga que tocarla («la dejo de forma que él no tenga que hacer nada; si cambia de número, lo cambias tú o me lo pides»). Se le habla a quien pide, y se distingue lo que decide esa persona de lo que hay que preguntarle a la otra.

## 4. Las 3 alternativas, en texto

Cada una cabe en una pantalla de chat (de 150 a 250 palabras: con menos no caben el recorrido y el costo) y se presenta con **el mismo formato**, para poder compararlas. Lo común a las tres se dice una vez, fuera de ellas. Si falta espacio se acorta la redacción, pero **no se quitan** el recorrido, el costo ni «cuándo elegirla»:

| Campo | Qué dice |
|---|---|
| **Nombre e idea central** | Una frase que conecte lo que el negocio hace con una imagen (la metáfora del paso 2 de `SKILL.md`) |
| **Estilo en una línea** | Cómo se siente: «editorial sobria», «cinematográfica», «juguetona y táctil»… |
| **Recorrido** | 5 a 7 partes, contadas como lo que se ve al bajar, y la pregunta del visitante que responde cada una. Por dentro, cada una ya tiene su forma (`layouts.md`, `animaciones-scroll.md`, `efectos.md`); a la persona no se le nombra |
| **Identidad** | Colores **en palabras** y con su uso («blanco porcelana de fondo, rosa frambuesa solo en el botón»), **nunca con código**; la letra, descrita por lo que transmite y con su muestra visual; tono de los textos |
| **Menú** | Qué forma tiene y por qué sale del tema, en palabras («los pisos del ascensor»). Cada alternativa trae una distinta (`navegacion.md` §2b) |
| **Titular y botón de ejemplo** | Escritos de verdad, con el tono propuesto y **pasados por la tabla de señales de `textos.md`** antes de enseñarlos; el botón dice resultado y siguiente paso (`persuasion.md`) |
| **Lo que la distingue** | El objeto que persiste, la apertura, o lo que la hace memorable |
| **Costo y riesgo** | En sus palabras: si abre rápido con mala señal, qué hace falta (fotos, un servicio de pago), cuánto trabajo da mantenerla y qué se podría recortar |
| **Cuándo elegirla / qué descarta** | Una línea cada una |

**Tres estilos realmente distintos.** Se cambian al menos tres de estos cinco ejes entre una alternativa y otra: layout dominante, paleta y contraste, tipografía, movimiento, y presencia de un objeto 3D. Una variante de color de la misma página no cuenta como alternativa. Un reparto que suele funcionar (se adapta al caso):

**Cada alternativa sirve al mismo propósito por un camino distinto**, y dice qué hechos investigados usa. Si una responde a otra lectura del pedido, se advierte.

- **A, la sobria:** editorial, tipografía con carácter, poco movimiento, carga mínima. La más barata y la que mejor posiciona.
- **B, la inmersiva:** un objeto que persiste y escenas fijadas con scroll; apertura con registro elegido. La que más se recuerda y la más cara.
- **C, la distinta:** una forma poco usual para el giro (bento, escenas arrastrables, scroll horizontal acotado, efecto de tinta…), con su motivo escrito. La más arriesgada.

Ninguna alternativa usa un efecto ❌ del catálogo ni rompe una regla de `SKILL.md`. Al final se da **una recomendación con su porqué** («yo elegiría B porque tu acción principal es emocional, pero si el plazo es corto, A»), no una lista de opciones sin criterio.

## 5. Que se entienda sin saber de diseño

**En el idioma de la persona.** Se le contesta en el que escribió, y se escribe **desde** ese idioma, no se traduce: los títulos del primer mensaje, los ejemplos, las propuestas y las láminas cambian a lo que diría alguien de ahí («What I understood», «What it costs to keep», no «Your web will have»). La tabla de abajo está en español; en otro idioma se busca la palabra corriente equivalente. El idioma **de la página** es otra cosa: es el de sus clientes, y si no coincide con el de ella, se confirma.

Quien pide una web no tiene por qué conocer el oficio. **Todo lo que lee la persona pasa por esta tabla**, y también las preguntas:

| No se dice | Se dice |
|---|---|
| landing, one-page | una sola página |
| hero, above the fold | lo primero que se ve |
| CTA | el botón principal |
| responsive, mobile first | se ve bien en el celular |
| SEO, meta, Open Graph | que te encuentren en Google; cómo se ve el enlace cuando lo mandas |
| dominio · hosting, deploy | la dirección de tu web · el lugar donde vive, ponerla en internet |
| backend, API, base de datos | un servicio aparte que guarda los datos |
| wireframe, mockup, layout, grid, bento | cómo se reparte la página, dibujado con palabras |
| scroll, sticky, parallax | al bajar; se queda quieto mientras cambia el texto |
| sans, serif, tipografía, hex, paleta | cómo se siente la letra, con una muestra; los colores por su nombre |
| accesibilidad, WCAG, contraste AA | que cualquiera pueda leerla y usarla |
| LCP, performance, KB | que abra rápido, también con mala señal |
| asset, favicon | tus fotos y tu logo; el dibujito de la pestaña |
| placeholder, «ejemplos marcados» | textos y fotos de relleno, señalados para que los cambies |
| framework, stack, librería, commit | no se menciona |

Si la persona usa una de estas palabras primero, se le puede contestar con ella.

- **Colores:** un nombre que cualquiera imagina y dónde se usa. El código va en el plano y en `tokens.css`. Si dice «elige tú», se elige y se le enseña.
- **Letras con muestra visual:** una imagen con **el mismo titular** en cada candidata, sobre los colores propuestos, para que lo único que cambie sea la letra. Cada una lleva qué transmite, en una frase. Se genera con `node <skill>/scripts/muestra-identidad.mjs <muestra.json> <salida.png>` (ejemplo en `plantillas/muestra-identidad.json`; si cada alternativa tiene sus colores, cada letra lleva su propio `muestra` y `colores`; si la del titular es solo para títulos, `lectura` es la de los párrafos), fuera de la carpeta del proyecto. Las candidatas salen del repertorio (`tipografia.md`).
- **Acabados con lámina:** si hay un objeto realista, se enseñan los materiales con `node <skill>/scripts/muestrario.mjs` (`acabados.md` §4), nombrados en palabras («latón gastado», «lino crudo»).
- **Cuándo se enseña:** junto con las 3 alternativas (una letra por alternativa) o, si ya eligió una, con 2 o 3 candidatas para esa. Si no se puede generar o mostrar una imagen, se compara cada letra con algo conocido («como la de un periódico») y se dice que falta verla.
- **Si rechaza los titulares sin decir por qué,** no se adivina: se ofrecen 3 con enfoques distintos (un dato, una invitación, una promesa que se pueda comprobar) y se le pide elegir uno.

## 6. Textos: de la persona o escritos aquí

**Los textos completos se escriben después del acuerdo (paso 4b de `SKILL.md`); durante el briefing solo se escriben el titular y el botón de ejemplo de cada alternativa.**

- **Si el usuario ya los tiene:** se ordenan por escena, se señala lo que suene artificial o no persuada (`textos.md`) y se propone el cambio; **no se reescribe sin permiso**.
- **Si los escribo yo:** primero se piden los datos reales (§2, al acordar). Se escribe por escena, con estilo de redacción humanizado (`textos.md`, `persuasion.md`), una idea por párrafo, y las palabras clave y las preguntas que haría un cliente incorporadas de forma natural, sin repetirlas a la fuerza (`seo-aeo-geo.md`). Se entregan **en texto, para aprobar**, antes de usarlos en ningún archivo. Toda cifra, reseña, premio o urgencia que no sea real se omite o se marca de ejemplo.

## 7. Qué queda por escrito al cerrar el acuerdo

En la sección 0 del plano (`plantillas/PLANO-web.md`): la alternativa elegida o la mezcla, los cambios pedidos, las respuestas, las suposiciones y **los diez aspectos con su estado**. Es lo que la construcción debe cumplir y lo que se revisa al terminar.

## Fuentes
Etiquetas: [SÓLIDA] documentación oficial; [GUÍA] guía de una organización reconocida; [INFERIDO] criterio de esta skill. Las URL responden (comprobadas el 18-12-2026).
- El filtro de preguntas, los topes (tres y cuatro) y el largo del primer mensaje: criterio de esta skill, no una cifra de estudio [INFERIDO]
- Nielsen Norman Group — «Design Thinking 101» y «Why You Only Need to Test with 5 Users» (iterar sobre alternativas baratas antes de construir): https://www.nngroup.com/articles/design-thinking/ y https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/ [GUÍA]
- Nielsen Norman Group — «Parallel & Iterative Design + Competitive Testing = High Usability» (comparar varias alternativas antes de elegir): https://www.nngroup.com/articles/parallel-and-iterative-design/ [GUÍA]
- Google Search Central — contenido útil, hecho para personas: https://developers.google.com/search/docs/fundamentals/creating-helpful-content [SÓLIDA]
- Persuasión y textos de esta skill: `references/persuasion.md`, `references/textos.md` [INFERIDO]
