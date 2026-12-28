# diseno-web

*[Read this in English](README.en.md)*

Una skill para Claude Code que diseña y construye páginas web con carácter propio. Le cuentas qué necesitas con tus palabras; ella pregunta lo justo, te propone tres caminos distintos en lenguaje simple y **no construye nada hasta que elijas uno**.

> **Es una beta (0.9.0).** Funciona, pero se ha probado poco: solo en Linux y con Claude Sonnet 5.6. Lee [«Qué está probado y qué no»](#qué-está-probado-y-qué-no) antes de confiarle algo importante.

## Un ejemplo

Se le pidió la página de una peluquería inventada, «Tijera Azul», donde se pide hora por WhatsApp. Esto construyó, sin retoques a mano:

![La página en un celular, en seis momentos](docs/ejemplo/celular.jpg)

![La misma página en un computador](docs/ejemplo/computador.jpg)

Con el acuerdo ya dado, tardó 14 minutos. Es su segundo intento: el primero reveló dos fallos y se corrigió la skill, no la página.

## Para quién es

Para quien necesita una web y no sabe de diseño ni de programación: una peluquería, un taller, un portafolio. También para quien programa y quiere un punto de partida con criterio.

## Qué hace

- **Entiende antes de proponer.** Piensa en lo que se suele olvidar: qué ve tu cliente si algo falla, cómo se ve el enlace al compartirlo, cuánto cuesta tenerla.
- **Usa lo que ya tienes.** Le das tu logo, fotos o textos; los revisa sin cambiar los originales y te dice cuáles sirven.
- **Propone tres ideas** que se diferencian en más que el color, con su costo y su riesgo.
- **Construye y mide:** que el texto se lea, que funcione en el celular, con teclado y sin animaciones.

## Instalar

Necesitas [Claude Code](https://code.claude.com/docs/es/setup) con tu cuenta. Abre una terminal (en Windows, PowerShell; en Mac, Terminal), pega cada línea y pulsa Enter:

```bash
claude plugin marketplace add danielife05/diseno-web
```

```bash
claude plugin install diseno-web@diseno-web
```

Abre Claude Code en una carpeta vacía y pide, por ejemplo:

> hola, tengo una peluquería y quiero una página para que la gente reserve. algo bonito

Si no la usa sola, empieza tu mensaje con `/diseno-web:diseno-web`.

**Actualizar:**

```bash
claude plugin marketplace update diseno-web
```

```bash
claude plugin update diseno-web@diseno-web
```

**Quitar:**

```bash
claude plugin uninstall diseno-web@diseno-web
```

Si guardaste tus gustos en `~/.config/diseno-web/preferencias.md`, ese archivo se queda: es tuyo. Bórralo a mano si no lo quieres.

## Qué más ayuda tener

Nada de esto es obligatorio. Si falta, la skill sigue y te dice qué no pudo hacer.

| Programa | Para qué |
|---|---|
| Git | Guardar cada versión de tu página, para poder volver |
| Node 22 o más, y Chrome, Chromium o Edge | Medir la página y sacar capturas |
| Blender | Crear objetos 3D a medida |
| ffmpeg | Un vídeo que avanza al bajar la página |

## Cuánto gasta

Con un plan de Claude no pagas aparte: sale de tu límite de uso. Esto midieron las pruebas; el valor en dólares es lo que costaría pagando por uso, para que compares:

| Qué | Tiempo | Equivale a |
|---|---|---|
| El primer mensaje | de 15 a 50 segundos | 0,30 a 0,70 $ |
| Una página completa, ya acordada | de 10 a 14 minutos | 1,20 a 1,90 $ |

Cada ronda de cambios suma. Una página con un objeto 3D gastará más; eso no se midió.

## Qué está probado y qué no

| | |
|---|---|
| **Probado** | En un Linux (Fedora) con Chrome, Claude Code 2.1.289 y Claude Sonnet 5.6, con instalaciones limpias: el primer mensaje de cuatro pedidos (una peluquería, un taller que trae sus fotos, un paseo de perros en inglés y un técnico a domicilio), las tres propuestas de uno, una página completa construida dos veces, y los comandos de instalar, actualizar y quitar. **No salió bien a la primera:** hubo que corregir la skill y repetir, y cada caso se corrió pocas veces |
| **Sin probar** | Mac y Windows de verdad (solo se simuló dónde está el navegador), otros modelos, celulares reales, lectores de pantalla y claude.ai. Todavía no la han usado personas ajenas al proyecto |

## Qué no hace

- **No promete** más ventas, visitas ni un puesto en Google. Eso no lo mide.
- **No hace la parte de atrás** de una web con cuentas o pagos: hace las pantallas y te dice qué servicio necesitas.
- **No publica la página** ni compra el dominio por ti; te explica qué hace falta y qué cuesta averiguar.
- **No inventa** reseñas, cifras ni clientes, y no usa fotos o marcas de otros sin permiso. Lo que es de relleno lo marca «de ejemplo».
- **No reemplaza a un abogado** si recoges datos personales o cobras.

## Seguridad

La skill son instrucciones de texto y unos guiones que Claude corre en tu equipo cuando hacen falta. Ninguno instala nada ni manda tus archivos a otro sitio. **Uno solo pide algo a internet por su cuenta**, para mostrarte cómo se ven las letras (Google Fonts o Fontshare), y avisa antes. Los que miden abren tu página en Chrome, y ella pide lo que tenga de internet. Qué ejecuta, escribe y borra cada uno está en [esta tabla](skills/diseno-web/scripts/README.md#qué-hace-cada-uno-en-tu-equipo).

Claude Code te pide permiso antes de correr comandos o cambiar archivos. Léelo antes de aceptar.

## Si algo sale mal

- **La terminal dice que no conoce `claude`:** falta instalar Claude Code, o cerrar y abrir la terminal.
- **No aparece al pedir una web:** cierra y abre Claude Code; revisa con `claude plugin list`.
- **Dice que falta un navegador:** instala Chrome. Sin él también construye, pero no mide.
- **El resultado no te gusta:** dilo con tus palabras («muy serio», «no se lee el menú»). Con Git instalado, guarda cada versión para poder volver.
- **Falló de verdad:** abre un reporte en la pestaña *Issues*. Quita antes datos personales y claves.

## Licencia

[MIT](LICENSE). Lo que viene de otros está en [NOTICE.md](skills/diseno-web/NOTICE.md). Cambios de cada versión: [CHANGELOG.md](CHANGELOG.md).
