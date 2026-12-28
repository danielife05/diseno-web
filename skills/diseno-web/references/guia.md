# Guía: lo que no se repite y la revisión final

Se lee después del acuerdo, al empezar el paso 1 (no en el paso 0). Vale para cualquier web: «haz una web», landings, portafolios y webs de proyectos.

Una página no se arma con un molde que se repite en cada sección. Se diseña en este orden:
1. quién la ve;
2. qué debe hacer esa persona;
3. qué personalidad tiene la página.

De ahí salen la paleta y una **forma distinta para cada sección**.

## El contraejemplo: una página real con el molde

Lo de abajo se midió en su hoja de estilos, no es una impresión:

| Qué se ve | Dónde está en el código | Por qué falla |
|---|---|---|
| Todos los títulos de sección iguales: etiqueta en mayúsculas monoespaciada, barrita de color y una línea | `h2`, `h2::before` y `h2::after`: **5 de 5 secciones** | Las secciones dejan de distinguirse. La etiqueta sustituye al título en vez de acompañarlo |
| Cada bloque es una caja con una franja de color a la izquierda | `.card::before`, de 5 px | Es el molde más repetido de las páginas hechas por IA. Mete en una caja cosas que no son objetos aparte |
| Cinco colores de acento (verde, azul, dorado, naranja, violeta) | `--accent` por sección, `.c-*` | Los colores no significan nada, así que ninguno marca lo importante. Parece un arcoíris |
| Mayúsculas espaciadas en monoespaciada en 4 sitios | `.kicker`, `h2`, `.tag`, `.skills dt` | Un recurso que debía ser la excepción se vuelve el tono de toda la página |
| Un solo tipo de sección: lista de tarjetas, una tras otra | `index.html` | Sin ritmo: se ve igual al bajar |
| Fondo azul marino con degradado y la fuente del sistema | `--bg`, `--sans: system-ui` | Es el punto de partida por defecto de las IAs, no una decisión |

## Reglas

Lo que dice «prohibido» se puede romper solo si se dice el motivo en el plan.

1. **Nada de franjas de color a la izquierda**, ni en cajas ni en títulos.
2. **Cajas solo para objetos de verdad independientes.** Por ejemplo, un producto que se compra o una tarjeta que se arrastra. Para agrupar se usan espacio en blanco, una línea fina arriba, el tamaño y el peso de la letra. La jerarquía se hace con tipografía, no con bordes.
3. **Nunca dos secciones seguidas con la misma forma, y al menos la mitad de las secciones son distintas entre sí.** Las formas posibles son:
   - portada tipográfica grande;
   - texto e imagen lado a lado;
   - lista con líneas divisorias;
   - cuadrícula con celdas de tamaños distintos (bento);
   - una cifra o una cita grande a todo el ancho;
   - línea de tiempo;
   - una captura o imagen protagonista;
   - tabla.
   Texto e imagen que solo cambian de lado (zigzag) cuentan como la misma forma: no van dos seguidas.
4. **Etiquetas pequeñas en mayúsculas (eyebrows): como máximo una cada tres secciones.** El título solo basta.
5. **Paleta corta.** Lleva un fondo, un color de texto, un neutro intermedio y **un acento**, dos como máximo. El acento marca la acción principal o lo más importante. Se elige de `paletas.md` antes de escribir código.
6. **Contraste comprobado con cálculo, no a ojo.**
   - Texto normal: ≥ 4,5:1.
   - Texto grande, iconos y bordes de botones o campos: ≥ 3:1.
   (WCAG 2.2, criterios 1.4.3 y 1.4.11.)
7. **Tipografía elegida del repertorio** (`references/tipografia.md`): una familia por defecto, dos como máximo.
   - Una pareja de fuentes con carácter, coherente con la personalidad. No `system-ui` ni Inter por defecto.
   - La monoespaciada solo para código o datos.
   - Un único criterio de esquinas en toda la página: rectas, suaves o píldora.
8. **El modo oscuro no es el punto de partida.** Se usa si la personalidad lo pide, por ejemplo una herramienta técnica o gaming, y se dice por qué.
9. **No se reutiliza la estructura de la web anterior.** Dos webs de la misma persona o del mismo rubro no deben parecer la misma plantilla con otro color.
10. **No hay dos fotos casi iguales en la misma página.** Dos tomas del mismo momento no suman: parecen un descuido o falta de material. Se queda la mejor.
11. **Pocas animaciones y con motivo.** Una sección informativa entra una vez y **se queda quieta**. Ligero y fluido en un celular de gama media y un computador con gráficos integrados.

## Proceso antes de escribir código

1. **Quién y para qué.** Quién entra a la página (un reclutador, un cliente, un profesor) y la **única** acción que debe hacer (escribir, descargar el CV, ver el mapa).
2. **Personalidad en tres adjetivos**, por ejemplo «sobrio, técnico, cálido». De ahí sale el grupo de paleta.
3. **Paleta con roles y contraste**:
   - `--bg`, `--text`, `--muted` y `--accent`;
   - el ratio de contraste de cada par, calculado.
4. **Mapa de secciones**, en una tabla con estas columnas:
   - **Sección**;
   - **Qué decide ahí el visitante**: si no decide nada, la sección sobra;
   - **Forma**: nunca la misma que la anterior.
5. **Una referencia real como punto de partida.** Si hay una web de referencia, se toman la escala de tipos, los espacios y el uso del acento, **no la marca**.
6. **Enseñar antes de terminar.** Se le manda a la persona una captura de la portada y de la parte más difícil (si hay una escena fijada, esa), en escritorio y en móvil, antes de completar el resto. Un estilo que no le gusta se cambia en la primera pantalla, no después de publicar.

## Revisión antes de entregar

Son comprobaciones mecánicas sobre el código y la captura. Si una falla, no se entrega:

- [ ] Franjas laterales: 0. Se busca `border-left`, y también `::before` con un ancho de 3 a 6 px dentro de una caja.
- [ ] Eyebrows ≤ ⌈secciones ÷ 3⌉. Se cuentan los `uppercase` con `letter-spacing` sobre los títulos.
- [ ] Colores de acento ≤ 2. Se cuentan los colores saturados que se usan como decoración.
- [ ] Formas de sección distintas ≥ la mitad de las secciones, y nunca dos iguales seguidas.
- [ ] Contraste de cada par texto/fondo y botón/fondo calculado y anotado.
- [ ] Capturas en escritorio (1366 px) y móvil (375 px) enviadas a la persona.
- [ ] Un solo texto por intención: si el botón dice «Escríbeme», no hay además un «Contacto» y un «Hablemos».

## De dónde sale cada cosa

| Parte | Fuente |
|---|---|
| Umbrales de contraste | W3C, WCAG 2.2: 1.4.3 *Contrast (Minimum)* y 1.4.11 *Non-text Contrast* |
| El resto (reglas, proceso, contraejemplo) | Criterio de esta skill, a partir de páginas reales |
