# Qué debe tener esta web: diez aspectos antes de proponer

Va **después de entender el pedido** (`entendimiento.md`) y **antes de preguntar o proponer** (`briefing.md`). La persona pide lo que se le ocurre («quiero que reserven»); aquí se encuentra lo que no pidió y va a echar de menos: qué pasa si nadie contesta esa reserva, cómo se ve el enlace cuando lo manda por mensaje, quién cambia los precios en marzo.

**Se recorre siempre, entero y en silencio.** Es trabajo de quien diseña, no un cuestionario. A la persona se le muestra solo el resultado, corto (`briefing.md`, «Lo que ve la persona»). **No se usa en un cambio pequeño** (`SKILL.md`, «De qué tamaño es el pedido»).

## 1. Cómo se decide

Cada aspecto queda en uno de tres estados, y ninguno se deja en blanco:

- **Entra:** esta web lo necesita. Se escribe qué, en concreto, y a quién le sirve.
- **No aplica, por esto:** se descarta con su motivo («una sola página sin formulario: no hay datos que proteger»). Sin motivo, no está descartado: está olvidado.
- **Te pregunto:** solo si pasa el filtro de `briefing.md` §2. Si no lo pasa, se decide y se declara.

**Solo lo que entra se divide en tareas**, y se para de dividir cuando cada una se puede comprobar con un sí o un no. Lo que nadie va a usar no entra, aunque sea buena práctica.

## 2. Los diez aspectos

| Aspecto | La pregunta que responde | Entra siempre | Entra según el caso | Suele preguntarse |
|---|---|---|---|---|
| **1. Propósito** | ¿Qué podrá hacer o decidir quien entra? | Una acción principal y cómo se notará que funcionó | Una segunda acción, más chica, para quien aún duda | Solo si hay dos lecturas que dan páginas distintas |
| **2. Contenido** | ¿Qué necesita saber para dar ese paso? | Qué es, para quién, y las dudas que frenan en ese giro (precio, dónde, cuándo, qué incluye) | Trabajos hechos, equipo, preguntas, catálogo | Datos que solo la persona sabe: al acordar |
| **3. Diseño** | ¿Qué debe sentir y qué se recuerda? | Una idea central, letra, colores, una forma de menú | Un objeto, una escena, una apertura | Nunca «¿qué color quieres?»: se propone |
| **4. Funciones** | ¿Qué debe poder **hacer** la página? | Que la acción principal funcione de punta a punta | Reservar, pagar, buscar, filtrar, otro idioma, registro (§6) | **Cómo se resuelve la acción principal**, si hay varias formas y cambian el costo o el trabajo diario de la persona |
| **5. Cuando algo falla** | ¿Qué ve quien entra si algo sale mal? | Página que no existe; sin JavaScript; imagen que no carga | Formulario, listas vacías, sin horas libres, sin 3D, sin conexión (§3) | Casi nunca: se decide |
| **6. Para todos** | ¿Quién se quedaría fuera? | Celular, conexión lenta, teclado, contraste, movimiento reducido, texto que se puede agrandar | Subtítulos en vídeo, lectura fácil, otro idioma | Solo si el público lo pide (mayores, varios idiomas) |
| **7. Que la encuentren y compartan** | ¿Cómo llega la gente? | Título, descripción, ícono de pestaña, e imagen y texto al compartir (§4) | Ficha en mapas, buscadores, respuestas de los chats de IA (`seo-aeo-geo.md`) | Ciudad o zona: al acordar |
| **8. Seguridad y ley** | ¿Qué datos se piden y qué se promete? | Pedir los mínimos; nada inventado; imágenes y letras con derecho a usarse | Aviso de datos si hay formulario; condiciones si se vende; salud, menores o dinero (§6) | Si va a recoger datos delicados o cobrar |
| **9. Publicación** | ¿Dónde vive y quién la paga? | Dirección, dónde se aloja, cuánto cuesta al año y a nombre de quién (§5) | Mudanza desde una web anterior sin romper sus enlaces | Si ya tiene dirección: al acordar |
| **10. Después** | ¿Quién la cuida y cómo se sabe si sirvió? | Quién cambia los textos y cómo; una forma de saber si funcionó (§7) | Aviso si se cae, copia, calendario de cambios | Quién la va a editar: al acordar |

**Cómo encontrar lo olvidado.** Tres repasos cortos, en este orden:
1. **El camino completo.** Se sigue a una persona concreta desde que oye del negocio hasta después de cumplir la acción: cómo llega, qué duda, qué hace, qué recibe, qué pasa si se arrepiente. Cada paso que no tenga respuesta es algo olvidado. En una reserva: ¿recibe confirmación?, ¿puede cambiarla?, ¿qué pasa si esa hora ya se ocupó?
2. **El otro lado.** Lo mismo con quien atiende: ¿son una o varias personas?, ¿dónde le llega?, ¿cómo entrega lo que vende?, ¿qué hace con eso un sábado a las diez de la noche?, ¿le crea trabajo nuevo?
3. **El peor día.** Una persona con el celular viejo, al sol, con mala señal y apurada.

## 3. Cuando algo falla: qué ve la persona

Todo mensaje de error dice **qué pasó, si se perdió algo y qué hacer ahora**, con otra salida (un teléfono, un mensaje). Sin códigos ni culpas. En un formulario, además, señala el campo con texto, no solo con color, y propone cómo arreglarlo [SÓLIDA: WCAG 3.3.1 y 3.3.3].

| Situación | Qué ve | Ejemplo |
|---|---|---|
| **Un campo mal escrito** | El aviso junto al campo, y lo que ya escribió sigue ahí | «A este correo le falta la @. Ejemplo: ana@correo.com» |
| **El envío no llegó** | Que no se envió, que sus datos siguen y otra vía | «No se pudo enviar. No perdiste nada: intenta otra vez o escríbenos por WhatsApp.» |
| **Se envió** | Que llegó, qué pasa ahora y cuándo | «Recibimos tu pedido de cita para el jueves a las 4. Te confirmamos hoy por mensaje.» |
| **Doble toque en «Enviar»** | El botón cambia a «Enviando…» y no se manda dos veces | — |
| **Ya no hay esa hora o ese producto** | Lo más parecido que sí hay | «Esa hora ya se ocupó. Quedan 3:00 y 5:30.» |
| **Lista vacía o búsqueda sin resultados** | Por qué está vacía y qué hacer | «Todavía no hay fechas de enero. Déjanos tu número y te avisamos.» |
| **Página que no existe** | Que ese enlace ya no está, y a dónde ir. El servidor responde con el código 404 de verdad, no como si todo estuviera bien | «Esta página ya no existe. Quizá buscas: Servicios · Reservar» |
| **Sin conexión** | Lo ya cargado se sigue leyendo; el envío avisa y no borra | «No tienes señal. Guardamos lo que escribiste.» (solo si de verdad se guarda) |
| **Carga lenta** | Primero el texto y el espacio de cada imagen. Nada de pantalla de espera | — |
| **Imagen o vídeo que no carga** | Su descripción sobre un fondo del color de la página, sin hueco roto | — |
| **Equipo sin 3D** | La foto fija del objeto y todo el texto | — |
| **Un servicio de otro se cae** (mapa, agenda, pago) | La información sin él: dirección escrita, teléfono | «La agenda no responde. Reserva al 09…» |

Se construyen **solo los que esta web puede sufrir**, y cada uno se provoca una vez antes de entregar: se corta la red, se escribe mal, se abre una dirección inventada.

## 4. Que la encuentren y compartan

Van siempre, porque la mayoría de los enlaces de un negocio pequeño se mandan por mensaje [INFERIDO]:
- **Título y descripción** propios de cada página: qué es, para quién y dónde.
- **Ícono de la pestaña:** cuadrado, reconocible a 16 px; en SVG y además en PNG de 48 px o más, que es lo que acepta el buscador de Google [SÓLIDA].
- **Al compartir:** `og:title`, `og:type`, `og:image` y `og:url` son obligatorias en el estándar [SÓLIDA]; se añade `og:description`. La imagen, de 1200 × 630 px, se diseña para verse **chica**: el nombre y una sola cosa, con letra grande. La dirección de la imagen va completa (`https://…`).
- `scripts/verificar.mjs` revisa que existan y carguen. Cómo se ve en cada aplicación se mira mandándose el enlace a uno mismo, ya publicada.

Lo demás de buscadores y chats de IA está en `seo-aeo-geo.md`.

## 5. Publicación, dicha en simple

La persona suele creer que «hacer la web» incluye que ya esté en internet y que no cuesta nada más. Que tenerla tiene un costo se dice **en el primer mensaje**, en una línea; el detalle, al acordar:

| Pieza | Cómo se le explica | Qué se decide |
|---|---|---|
| **Dirección** (dominio) | «El nombre que la gente escribe, como minegocio.com. No se compra para siempre: se renueva» | Si ya tiene una. Si no, 2 o 3 nombres; **ella** la registra, con su cuenta y su correo |
| **Dónde vive** (alojamiento) | «El lugar que la muestra a quien entra» | Una página sin registro ni pagos es un sitio estático: a veces cabe en un plan gratuito; se leen sus condiciones de uso comercial antes de prometerlo |
| **Costo** | «Esto se paga al año, esto al mes, esto nada» | **Ningún precio de memoria:** se abre la página del proveedor ese día y se escribe precio, moneda, si sube al renovar y la fecha. Si no se pudo abrir, se dice «por confirmar» |
| **Formulario** | «Una página sola no manda correos: necesita un servicio que los reciba» | Cuál, qué límite gratuito tiene, dónde guarda los datos y a qué correo llega |
| **De quién es** | «Las cuentas quedan a tu nombre» | Nada a nombre de quien la construye |

**Que los mensajes lleguen de verdad.** Un formulario que «funciona» y cae en no deseados es una venta perdida que nadie nota. Antes de entregar se manda uno real y **la persona confirma que lo vio en su bandeja**. Si los correos salen desde su propia dirección, el dominio lleva SPF o DKIM: Gmail lo exige a cualquiera que le envíe [SÓLIDA]. Y hay siempre una segunda vía: teléfono o mensaje.

**Reservas y pedidos por WhatsApp.** Un enlace `https://wa.me/<número en formato internacional>?text=<mensaje>` abre el chat con el texto ya escrito [SÓLIDA]. No reserva nada solo: alguien tiene que contestar, y así se dice en la página.

**Si ya tenía una web:** se listan sus direcciones y cada una lleva a su equivalente nueva, para que no mueran los enlaces que la gente guardó.

**La skill no publica por su cuenta.** Deja todo listo, explica los pasos y publica solo si la persona lo pide.

## 6. Registro, pagos y datos delicados: hasta dónde llega esta skill

Esta skill **diseña y construye lo que se ve**. Se dice al principio, no cuando ya está hecho:

| Si la web lleva… | Lo que sí hace | Lo que no hace, y qué necesita |
|---|---|---|
| **Cuentas con contraseña** | Las pantallas (entrar, crear cuenta, recuperar, errores), con datos de ejemplo | No inventa su propio sistema de contraseñas. Hace falta un servicio de identidad conocido y alguien que lo mantenga |
| **Pagos** | El camino hasta pagar, el precio completo a la vista, lo que se ve si el pago falla | No toca números de tarjeta. El cobro ocurre en la página de un proveedor de pagos, con la cuenta del negocio |
| **Datos de salud, de menores o documentos de identidad** | Dice que es un caso delicado y propone no pedirlos en la web. A veces no se ve venir: una rutina de ejercicios, una dieta o el motivo de una cita ya pueden decir algo de la salud de alguien | Revisión de una persona que conozca la ley de ese país, antes de publicar |
| **Datos de otras personas guardados en una lista** | Pide los mínimos y muestra el aviso | Quién responde por ellos, dónde se guardan y cuándo se borran: lo decide el negocio |

Se pregunta **una** cosa que suele ahorrar todo esto: «¿para qué necesitan cuenta?». Muchas webs que piden registro solo necesitan un formulario o un enlace.

La ley es la del país del negocio **y** la de donde está su público. Se busca la norma vigente en su fuente oficial, se cita, y se dice que no reemplaza a un abogado (`persuasion.md` §5).

## 7. Después: que sirva y que alguien la cuide

**Quién la va a tocar se resuelve antes de proponer, aunque no se pregunte.** Si el dueño no sabe de computadoras o no tiene tiempo, la web se hace para que no haya nada que mantener: sin agenda que actualizar, sin precios que caducan, sin formularios que alguien deba revisar.

- **Quién la edita.** Si es alguien que no programa, lo que cambia seguido (precios, horarios, fotos) queda en un solo archivo y con una guía de una página (`plantillas/EDITAR.md`). Si va a cambiar cada semana, se dice que conviene un gestor de contenido, con lo que cuesta.
- **Cómo se sabe si sirvió.** Primero, lo que ya se puede contar sin seguir a nadie: mensajes, citas o ventas por semana, y preguntar «¿cómo nos encontraste?». Si hace falta medir visitas, se usa algo sin cookies ni perfil de la persona y se dice en el aviso. Nada se instala sin avisar.
- **Una fecha.** Se propone mirarla de nuevo al mes: qué preguntan todavía por mensaje es lo que la página no está respondiendo.

## Fuentes
Etiquetas: [SÓLIDA] documento original; [INFERIDO] criterio de esta skill. Abiertas el 28-12-2026.
- Errores de formulario, WCAG 2.2: https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html (nivel A) y https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html (nivel AA) [SÓLIDA]
- Propiedades obligatorias al compartir: https://ogp.me/ · tamaño de la imagen: https://developers.facebook.com/docs/sharing/webmasters/images/ [SÓLIDA]
- Ícono en el buscador: https://developers.google.com/search/docs/appearance/favicon-in-search [SÓLIDA]. No garantiza que aparezca.
- Página inexistente que responde como si existiera («soft 404»): https://developers.google.com/search/docs/crawling-indexing/http-network-errors [SÓLIDA]
- SPF o DKIM para todo remitente: https://support.google.com/a/answer/81126 [SÓLIDA]
- Enlace de chat con mensaje escrito: https://faq.whatsapp.com/5913398998672934 [SÓLIDA]
- Registro de dominios por periodos renovables: https://www.icann.org/resources/pages/faqs-84-2012-02-25-en (leído en resumen) [SÓLIDA]
- Los diez aspectos, los tres repasos y los ejemplos de mensajes: [INFERIDO].
