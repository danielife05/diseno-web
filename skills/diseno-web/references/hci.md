# HCI aplicado a una web

Aquí cada principio de Interacción Humano-Computador (HCI) se convierte en una decisión de diseño web.

## Cuatro preguntas para los primeros segundos

En **3 a 5 segundos** el visitante decide si confía en la página o se va. [INFERIDO] (NN/g, 2011, halla que los primeros 10 s son los críticos; 3 a 5 s es un criterio propio más exigente). En la portada se comprueban cuatro cosas: que sea simple, accesible, útil y agradable. [INFERIDO]

| Cualidad | Pregunta | Cómo se cumple en la portada |
|---|---|---|
| Simple | ¿Es simple de usar? | Una sola acción principal y una navegación de 4 a 5 enlaces |
| Accesible | ¿Es accesible? | Contraste calculado, foco visible, se lee sin animación |
| Útil | ¿Resuelve lo que necesito? | El titular dice qué es y para quién |
| Agradable | ¿Se ve bien? | La metáfora y la paleta, sin ruido |

**Consecuencia:** ninguna animación ni pantalla de carga puede tapar el titular más de esos segundos.

## Metas de usabilidad y de experiencia

- **Metas de usabilidad:** efectiva, eficiente, segura, útil, fácil de aprender y fácil de recordar.
  - En una web, **eficiente** significa que el contacto y los proyectos se alcanzan desde la navegación sin recorrer la historia.
  - **Fácil de aprender** significa que, si el scroll hace algo raro, se dice junto al cursor.
- **Metas de UX que se buscan:** agradable, motivadora, estéticamente placentera.
- **Metas de UX que se evitan:** frustrante, molesta, aburrida.
  - El scroll secuestrado y las cargas largas producen **frustración**.
  - El molde repetido produce **aburrimiento**: es lo que pasa cuando todas las secciones se ven iguales.

## Efecto estética-usabilidad

Un diseño bonito se **percibe** como más usable aunque no lo sea. Esto explica por qué la inmersión vale la pena, pero también es una trampa: puede esconder problemas reales. Por eso la revisión final mide la usabilidad (teclado, tiempo hasta el contacto, lectura sin movimiento) y no se fía de la impresión.

## Heurísticas de Nielsen (NN/g) convertidas en decisiones

| # | Heurística | En la web |
|---|---|---|
| 1 | Visibilidad del estado | Panel de datos, índice `[2/5]`, sección activa marcada, botones que responden al pasar el mouse, aviso al enviar o guardar («Enviando…»), sin pantalla de espera al entrar |
| 2 | Coincidencia con el mundo real | Una metáfora que venga de lo que se ofrece (VHS para vídeo, órbita para satélites) |
| 3 | Control y libertad | Saltar a cualquier sección, sonido apagado por defecto, scroll sin secuestrar, intro que se puede saltar |
| 4 | Consistencia | El acento significa siempre «acción»; un único texto por intención |
| 5 | Prevención de errores | En formularios, validar antes de enviar; enlaces externos marcados con ↗ |
| 6 | Reconocer antes que recordar | Navegación siempre visible con la sección activa; etiqueta junto al cursor |
| 7 | Flexibilidad | Atajos: el correo se copia con un clic, el CV se descarga directo |
| 8 | Estética y minimalismo | Un acento, pocas piezas por escena, sin decoración genérica |
| 9 | Recuperarse de errores | Página 404 propia que devuelve al inicio; mensajes de formulario en lenguaje humano |
| 10 | Ayuda | Rara vez hace falta en una web de presentación. Si hay una interacción poco común, la etiqueta junto al cursor es la ayuda |

## Leyes de UX

| Ley | Qué dice | En la web |
|---|---|---|
| **Jakob** | La gente espera que tu sitio funcione como los que ya conoce | El nombre lleva al inicio, los enlaces dicen a dónde van y el contacto está a la vista. Las seis referencias lo respetan. **El menú puede tener una forma propia del tema, pero funciona como cualquier otro** (`navegacion.md` §1) |
| **Hick** | Más opciones, más tiempo para decidir | Entre 4 y 5 enlaces de navegación (las seis referencias tienen 4 o 5) y una acción principal |
| **Miller** (aquí, **5±2**) | La memoria de corto plazo tiene un límite | Como máximo 5 a 7 elementos por escena o lista; los servicios se agrupan |
| **Fitts** | El tiempo para alcanzar un objetivo depende de su tamaño y distancia | Botón de contacto grande y siempre a mano, con la forma que pida el giro (la píldora flotante es una más). En móvil, objetivos de 44 px o más |
| **Estética-usabilidad** | Lo bonito parece más usable | Ver la sección de arriba |

## KISS y carga cognitiva

Una fórmula práctica es **Usabilidad = 1 / Complejidad**. Cada efecto gasta parte de la atención del visitante.

- Una escena fijada de más, o tres animaciones a la vez, restan usabilidad aunque luzcan.
- Por eso hay **siete interacciones como máximo, sin mínimo** (`SKILL.md`, paso 5).

## Ciclo de diseño y evaluación

**Prototipo de baja fidelidad antes que de alta.** En la skill eso es el guion de escenas y una captura de la portada antes de construirlo todo.

**Evaluación:**
- Se observa a la persona o a alguien del público objetivo con una tarea concreta, por ejemplo «encuentra cómo contactarlo».
- Se mide el tiempo y si lo logra. El principio es observar lo que hace, no lo que opina.
- Si la tarea falla, se cambia el diseño, no se explica.

## Estándares externos

Estas reglas salen de normas publicadas:

- **WCAG 2.2.** Contraste 4,5:1 para texto y 3:1 para componentes (criterios 1.4.3 y 1.4.11). Movimiento: respetar `prefers-reduced-motion` (relacionado con el criterio 2.3.3, *Animation from Interactions*).
- **44 px de objetivo táctil.** Es la referencia del criterio 2.5.5 de WCAG, nivel AAA. La ley de Fitts por sí sola no fija una medida.
