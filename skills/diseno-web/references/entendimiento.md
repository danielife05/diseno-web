# Entendimiento: qué quiere decir el pedido, antes de proponer nada

Se usa **primero, antes del briefing**. El cliente describe la web con sus palabras, y esas palabras significan cosas distintas según su giro y para qué quiere la página. Aquí se averigua cuál es, se investiga el tema y se escribe en qué se notará que la página cumplió. De aquí se pasa a qué debe tener la web (`que-debe-tener.md`) y después al briefing (`briefing.md`).

**En proporción:** cambiar un color o un texto no pasa por aquí. Un pedido claro se resuelve en cinco líneas. Uno ambiguo, o de un tema que no se domina, lleva todo el módulo.

## 1. El proceso completo, en seis fases

Es CRISP-DM, el método de los proyectos de datos, llevado a una página web. Lo que se toma de él es el orden (primero el propósito, después el material, al final la forma) y que **se puede volver atrás**: si al investigar o al evaluar aparece algo que contradice el propósito, se regresa y se corrige ahí, no se tapa con diseño.

| Fase de CRISP-DM | En una web | Qué sale | Se termina cuando… | Vuelve a |
|---|---|---|---|---|
| **1. Entender el negocio** | Leer el pedido: giro, visitante, propósito y qué quiso decir con cada palabra (§2) | Lectura del pedido y criterio de éxito | Se puede decir para qué existe la página sin nombrar ningún efecto | — |
| **2. Entender los datos** | Investigar el tema, reunir lo que hay (textos, fotos, cifras) y lo que falta (§3) | Hechos con fuente, material disponible, huecos | Cada escena posible tiene algo cierto que mostrar | 1, si el tema cambia el propósito |
| **3. Preparar los datos** | Acordar la alternativa (`briefing.md`); reunir los datos reales y los textos que ya existan, elegir y limpiar imágenes, revisar derechos | Acuerdo, plano, datos y activos listos | Nada de lo que se va a construir depende de un dato por confirmar | 2, si falta material |
| **4. Modelar** | Guion, identidad, textos, objeto y construcción (pasos 1 a 6 de `SKILL.md`) | Portada y una escena; luego la página | Se ve y funciona en celular y computador | 3, si una escena no tiene contenido |
| **5. Evaluar** | Comprobar contra el **propósito**, además de la técnica (§4) | Lista de lo que cumple y lo que no | El criterio de éxito de la fase 1 se comprobó | 1, si no cumple; 4, si es de ejecución |
| **6. Desplegar** | Entregar, versionar y anotar lo aprendido (`SKILL.md` §6b y «Al terminar») | Versión, guía para editar, siguiente mejora | Otra persona puede abrirla y cambiarla | 1, con cada ronda nueva |

## 2. Leer el pedido

### 2a. Separar lo que dijo de lo que se supone
Se copia el pedido literal y se marca en él:
- **La cosa:** de qué trata (un edificio, un teléfono, una misión).
- **Los verbos:** qué debe poder hacer quien entra (ver, elegir, comparar, reservar). Son lo que más se pasa por alto y lo que más cambia la página.
- **Los adjetivos:** cómo debe sentirse (minimalista, futurista, inmersiva).
- **Lo que no dijo:** quién entra, qué decide y qué pasa después.

### 2b. Encontrar el propósito
Una página existe para que alguien, al salir, **sepa, sienta o haga** algo que antes no. Se escribe en una frase: «Para que **[visitante]** pueda **[decidir o hacer]**, porque hoy **[lo que se lo impide]**». Si la frase solo dice «para que se vea bonita» o «para mostrar X», todavía no es el propósito: se pregunta para qué quiere mostrarlo.

El giro orienta esa frase, no la decide:

| Giro o fin | Qué decide quien entra | «Interactivo» suele querer decir | Lo que no puede faltar |
|---|---|---|---|
| Vender un producto | Si es para mí y si vale lo que cuesta | Verlo por todos lados, compararlo, configurarlo | Precio o cómo saberlo, razones comprobables |
| Vender o alquilar espacios | Si viviría o trabajaría ahí | Recorrer, elegir unidad, ver medidas y disponibilidad | Metros, planos, ubicación, visita |
| Hospedaje y restaurantes | Si quiero ir y cuándo | Ver el lugar por dentro, elegir habitación o mesa | Fechas, reserva, qué incluye |
| Servicios profesionales | Si confío en ellos | Entender el proceso, ver casos parecidos al mío | Quiénes son, trabajos reales, contacto |
| Portafolio o estudio | Si los contrato | Explorar una obra a fondo | Autoría, proceso, decisiones |
| Enseñar o divulgar | Qué entendí que antes no | Mover algo y ver la consecuencia | Datos con fuente, orden, escala |
| Contar una historia o una causa | Si me importa y qué hago con eso | Avanzar, elegir, ponerse en el lugar de otro | Verdad, un momento que se recuerde, un siguiente paso |
| Herramienta interna | Qué hago ahora | Filtrar, consultar, corregir | Rapidez, estado claro, nada de adorno |
| Personal, prueba o demostración | Si la idea funciona | Lo que se quiera probar | Decir que es demostración |

### 2c. Buscar las palabras con más de un sentido
Por cada palabra del pedido: **¿podría otra persona del mismo giro entender algo distinto?** Si es así, se escriben las lecturas (de dos a cuatro) y a qué página lleva cada una. Las que más confunden:

| Palabra | Puede querer decir | Lo que las separa |
|---|---|---|
| «Interactiva» | Se mueve al bajar · se toca y responde · se configura · se juega | ¿Quien entra cambia algo, o solo avanza? |
| «Minimalista» | Poco texto · pocos colores · mucho espacio · carga ligera | ¿Qué se quita primero si sobra: texto, color o movimiento? |
| «Futurista» | Ciencia ficción con pantallas y neón · limpia como un laboratorio · tecnología real de hoy | Un ejemplo que sí y uno que no |
| «Moderna», «elegante», «premium» | Casi cualquier cosa | Una web que le guste y otra que no, con el motivo |
| «Inmersiva» | Pantalla completa · 3D · sonido · historia que atrapa | ¿Qué debería recordar al cerrarla? |
| «Explicar» | Convencer · enseñar a alguien que no sabe · documentar para quien ya sabe | ¿Quién la lee y qué sabe ya? |
| «Ver la arquitectura» | Fachada y espacios · planos y cortes · estructura y materiales · historia del edificio · **arquitectura de software** | El giro casi siempre lo dice; si no, se pregunta |
| «Como la de [marca]» | Su estilo · su orden · un efecto concreto | ¿Qué parte exacta? |
| Términos que son dos cosas | «Marca de agua»: embotellada o sello sobre una imagen. «Campaña», «plataforma», «catálogo» | Se pregunta siempre |

### 2d. Decidir si se pregunta o se asume
1. ¿Las lecturas llevan a **páginas distintas**? Si no, no se pregunta.
2. Si llevan a páginas distintas, ¿el giro, el resto del pedido o una conversación anterior ya lo resuelven? Entonces se asume la más probable y **se declara**.
3. Si no se resuelve, se hace **la pregunta que las separa**: una sola decisión, con las opciones descritas por su resultado y la más probable propuesta. «¿Quieres que la gente **escoja un departamento** (con precios y medidas) o que **entienda cómo está construido** (cortes, materiales)? Por lo que cuentas, supongo lo primero».

Cuentan dentro del tope de `briefing.md` §2 (tres preguntas antes de proponer, de cualquier tipo). Preguntar de más también es un error: cansa y traslada al cliente un trabajo que es de quien diseña. No se pregunta por gustos sueltos («¿qué color quieres?»), por lo que ya dijo, ni por lo que se puede investigar.

### 2e. Ejemplo: «una web de un edificio, que se interactúe y se pueda ver la arquitectura»

| Si quien lo pide es… | Lo que busca | La página que le sirve |
|---|---|---|
| Una inmobiliaria | Que elijan un departamento | El edificio con sus unidades: tocar una muestra planta, metros, precio y disponibilidad; termina en agendar visita |
| Un estudio de arquitectura | Que lo contraten por esa obra | La obra a fondo: del volumen al detalle, cortes, materiales, decisiones y autoría; termina en escribir al estudio |
| Un hotel | Que reserven | El edificio que se abre por pisos y muestra qué hay adentro; termina en reservar |
| Un museo o un municipio | Que entiendan y visiten | El edificio a través del tiempo: qué cambió, quién lo hizo; termina en horarios y visita |
| Una facultad o alguien que estudia | Entender cómo se sostiene | Capas que se separan: estructura, instalaciones, piel; se quita una y se ve qué pasa |
| Una empresa de tecnología | Quizá no es un edificio | «Arquitectura» puede ser la de su sistema: se pregunta antes de nada |

El mismo pedido da seis páginas distintas. El dibujo del edificio es lo de menos: lo que cambia es **qué se puede tocar y en qué termina**. Si no se sabe quién lo pide, la pregunta que separa es «¿para quién es y qué quieres que haga esa persona después de verlo?».

### 2f. Lo que se le muestra a la persona
Nada todavía. Con la lectura hecha se investiga (§3), se recorren los diez aspectos (`que-debe-tener.md`) y sale **un solo mensaje**, con la forma de `briefing.md` §3.

## 3. Investigar el tema

Una página sobre algo que no se conoce sale genérica: adjetivos en lugar de hechos. Por eso, **si el tema tiene hechos que comprobar o convenciones propias**, se investiga antes de proponer.

**Quién lo hace.** Si la herramienta permite subagentes, uno o varios **investigadores en paralelo** (en Claude Code, el agente `investigador` si existe, o uno general con búsqueda web), para que las páginas leídas no llenen la conversación. Si no los permite, lo hace la misma sesión, con las mismas preguntas. Sin acceso a internet, se dice, y los datos quedan como «por confirmar»: no se escriben de memoria.

**Qué se le encarga.** Preguntas cerradas, no «investiga sobre X». Las que apliquen de estas cuatro:

| Encargo | Preguntas | Qué decide después |
|---|---|---|
| **Hechos del tema** | Qué es cierto hoy, con fecha; qué está prometido y qué está comprobado; qué se discute | Los textos y las escenas (cada una sale de un hecho) |
| **El giro** | Qué espera ver quien entra a páginas así; qué dudas tiene antes de decidir | El contenido obligatorio y el botón principal |
| **Lo que ya existe** | De 3 a 6 páginas parecidas: qué hacen bien y qué se volvió lugar común | Lo que se evita y en qué se distingue |
| **Derechos y material** | Qué imágenes, mapas, marcas o datos se pueden usar, y con qué crédito | Si se modela, se dibuja o se usa una foto |

A cada encargo se le da: la fecha de hoy, para qué es, las preguntas numeradas, qué fuentes valen (primarias, vigentes), el largo máximo y el formato (**dato · valor · fuente · qué tan firme es**). Y se le pide que diga lo que no pudo comprobar.

**Qué se hace con lo que trae.** Cada hallazgo se anota junto a **la decisión que cambia**; el que no cambia ninguna se descarta. Lo comprobado, lo anunciado y lo discutido se escriben distinto en la página. Si un hecho contradice el pedido o el propósito, se vuelve a la fase 1 y se le dice al cliente. Una vuelta de investigación basta para proponer; una segunda, solo para un hueco concreto.

## 4. Evaluar contra el propósito

La revisión técnica (`SKILL.md` §7) dice si la página está bien hecha. Esta dice si **sirve**:

- **Criterio de éxito:** se escribe en la fase 1 y es algo que se puede observar: «quien la recorre puede decir por qué hay que esperar 26 meses para viajar», no «que guste».
- **Prueba de los cinco segundos:** a alguien que no conoce el proyecto (una persona; si no hay, un agente sin contexto que solo ve la captura) se le muestra la portada y se le pregunta: ¿qué es esto?, ¿para quién?, ¿qué harías ahora? Las respuestas se comparan con el propósito. Un agente sirve de aviso temprano, no reemplaza a una persona, y se dice cuál se usó.
- **Prueba de los verbos:** cada verbo del pedido (§2a) se puede hacer de verdad en la página, también en el celular.
- **Prueba de quitar:** por cada escena, si se quita, ¿se pierde algo del propósito? Si no, sobra.

Lo que falla aquí no se arregla con más efectos: se vuelve a la fase que lo causó.

## 5. Por qué existe este módulo
- Un cliente pidió «una marca de agua» y se construyó una web de agua embotellada sin preguntarle cuál de los dos sentidos era.
- Un pedido de hotel salió bien porque traía los verbos escritos («ver la información de cada piso», «que se abra», «reservar»). Cuando faltan, hay que encontrarlos.

## 6. Fuentes
Etiquetas: [SÓLIDA] documento original o estudio; [GUÍA] organización reconocida; [INFERIDO] criterio de esta skill. Consultadas el 25-12-2026.
- CRISP-DM 1.0 (Chapman et al., 2000), págs. 9-18 y 26-30: fases, salidas, criterios de éxito del negocio y vueltas atrás. https://public.dhe.ibm.com/software/analytics/spss/documentation/modeler/14.2/es/CRISP-DM.pdf [SÓLIDA]. Es un método para minería de datos: llevarlo a una web es una adaptación [INFERIDO].
- Escribir al menos dos lecturas de cada frase, porque quien lee cree que la primera es la única: Gause y Weinberg, visto en las diapositivas de D. Berry (Waterloo, 2007). https://www.student.cs.uwaterloo.ca/%7Ese463/pdfSlides/Ambiguity.pdf [GUÍA]
- Convertir la solución pedida en el problema que resuelve («un mapa interactivo» → «cómo encontrar el centro más cercano»): GOV.UK, fase de discovery. https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works [GUÍA]
- Qué progreso busca quien entra y en qué circunstancia (Jobs To Be Done): https://christenseninstitute.org/theory/jobs-to-be-done/ [GUÍA]
- Preguntas que guían, hipotéticas o dobles: NN/g. https://www.nngroup.com/articles/leading-questions/ y https://www.nngroup.com/articles/interview-questions-mistakes/ [GUÍA]. Proponer una respuesta por defecto (§2d) guía un poco: por eso se deja siempre lugar a «otra cosa».
- Los modelos reconocen la ambigüedad si se les pide buscarla, pero por defecto responden directo: https://arxiv.org/abs/2605.25284. Separar la detección de lo que falta de la ejecución mejoró los resultados y preguntó menos en tareas simples: https://arxiv.org/abs/2603.26233. Con preguntas aclaratorias la gente quedó más satisfecha, pero revisó menos y aceptó más errores: https://arxiv.org/abs/2611.01087. Preprints, leídos solo en su resumen [GUÍA]. Por eso las respuestas del cliente **no sustituyen** la evaluación del §4.
- Las tablas de giros y de palabras: [INFERIDO]; no se encontró una cifra respaldada.
