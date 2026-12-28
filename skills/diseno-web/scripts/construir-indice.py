#!/usr/bin/env python3
"""Genera references/componentes/_INDICE.md a partir de las tablas del catálogo y las valida.

Uso:  python3 scripts/construir-indice.py [--esperados titulos.txt]

Cada archivo de references/componentes/*.md trae UNA tabla con 7 columnas:
  Componente | Función | Qué hace | Cómo se hace sin framework | Costo | Veredicto | Condición o alternativa
El índice agrupa por Función (lo que el visitante necesita) y deja el detalle en cada archivo.
Con --esperados (un nombre por línea) comprueba que no falte ni sobre ningún componente.
Sale con código 1 si hay filas mal formadas, vocabulario fuera de lista o duplicados.
"""
import argparse, re, sys
from collections import Counter, OrderedDict
from pathlib import Path

DIR = Path(__file__).resolve().parent.parent / "references" / "componentes"
FUNCIONES = OrderedDict([
    ("portada", "Atraer en los primeros segundos"),
    ("ambiente", "Fondo y atmósfera"),
    ("texto", "Revelar o enfatizar texto"),
    ("scroll", "Cambiar la dinámica de la página con el scroll"),
    ("explorar", "Carruseles, galerías, comparadores y pestañas"),
    ("jugar", "Descubrir, rascar, clicar, arrastrar, premiar"),
    ("producto", "Mostrar un objeto: mockups, 3D, tarjetas"),
    ("confianza", "Testimonios, logos y prueba social"),
    ("accion", "Botones, formularios y cursor"),
    ("datos", "Visualización: globo, mapa, progreso, línea de tiempo"),
])
COSTOS = {"CSS", "JS corto", "Canvas 2D", "WebGL", "Experimental"}
ICONO = {"✅": "✅", "⚠": "⚠️", "❌": "❌"}

# Las reglas con las que se juzgó cada fila. En los demás archivos se citan como «regla N del catálogo».
REGLAS = [
    "Nada depende de pasar el cursor; en táctil hay otra forma.",
    "Con movimiento reducido hay alternativa y todo se lee.",
    "Nada gira o flota sin fin: 5 s como máximo o con pausa.",
    "El costo se justifica: 3D y postproceso solo para el objeto protagonista.",
    "Sale de la idea de la página; ni cajas iguales, ni cristal o degradado violeta porque sí.",
    "El texto real está en el HTML y se lee desde el principio.",
    "El contraste se mide en el peor cuadro.",
    "Una sola escena de ese tipo y, si se fija, 300 vh como máximo.",
    "La letra gigante, solo en la portada, el momento cumbre y el cierre.",
    "Teclado, foco visible y 44 px.",
    "Nada experimental como base.",
    "Datos, citas y logos reales y con permiso, o marcados «de ejemplo».",
    "El sonido empieza apagado.",
]


def veredicto(v):
    for k, ic in ICONO.items():
        if v.startswith(k):
            return ic
    return None


def leer():
    filas, errores = [], []
    for f in sorted(DIR.glob("*.md")):
        if f.name.startswith("_"):
            continue
        for n, linea in enumerate(f.read_text(encoding="utf-8").splitlines(), 1):
            if not linea.startswith("|") or re.match(r"^\|\s*(Componente|-+)", linea):
                continue
            c = [x.strip() for x in linea.strip().strip("|").split("|")]
            if len(c) != 7:
                errores.append(f"{f.name}:{n} fila con {len(c)} columnas (deben ser 7)")
                continue
            nombre, fun, que, como, costo, ver, cond = c
            ic = veredicto(ver)
            if fun not in FUNCIONES:
                errores.append(f"{f.name}:{n} {nombre}: función «{fun}» fuera del vocabulario")
            if costo not in COSTOS:
                errores.append(f"{f.name}:{n} {nombre}: costo «{costo}» fuera del vocabulario")
            if not ic:
                errores.append(f"{f.name}:{n} {nombre}: veredicto «{ver}» no es ✅, ⚠️ ni ❌")
            if not cond or not que or not como:
                errores.append(f"{f.name}:{n} {nombre}: hay celdas vacías")
            filas.append(dict(nombre=nombre, fun=fun, que=que, costo=costo, ver=ic, cond=cond, archivo=f.name))
    return filas, errores


def corto(t, n=64):
    t = re.sub(r"\s+", " ", t).strip()
    return t if len(t) <= n else t[: n - 1].rsplit(" ", 1)[0] + "…"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--esperados")
    a = ap.parse_args()
    filas, errores = leer()
    dup = [n for n, k in Counter(f["nombre"] for f in filas).items() if k > 1]
    errores += [f"duplicado: {n}" for n in dup]
    if a.esperados:
        esp = {x.strip() for x in Path(a.esperados).read_text(encoding="utf-8").splitlines() if x.strip()}
        got = {f["nombre"] for f in filas}
        errores += [f"falta en el catálogo: {n}" for n in sorted(esp - got)]
        errores += [f"no está en la fuente: {n}" for n in sorted(got - esp)]
    tot = Counter(f["ver"] for f in filas)
    out = ["# Catálogo de componentes — índice por función", "",
           f"{len(filas)} componentes de **Inspira UI** (MIT; ver `NOTICE.md`) traducidos a técnicas sin framework y juzgados con las reglas de esta skill: "
           f"✅ {tot['✅']} · ⚠️ {tot['⚠️']} · ❌ {tot['❌']}. No se copia código: cada fila dice qué hace el efecto, cómo se logra y qué condición exige.", "",
           "## Las 13 reglas del catálogo", "",
           *[f"{i}. {r}" for i, r in enumerate(REGLAS, 1)], "",
           "**Cómo se usa.** En el guion (paso 3) y en las interacciones (paso 5), se busca por la **función** que la escena necesita, no por el nombre. "
           "✅ se puede usar; ⚠️ solo si se cumple su condición (se anota en el plano); ❌ no se usa (rompe una regla). El detalle de cada fila y las recetas están en el archivo indicado.", "",
           "**Además de este catálogo:** parallax, reveal de texto, pinned scroll, expand y scroll horizontal están en `references/animaciones-scroll.md`; gooey blob, cursor swarm, ink fill y cartas arrastrables en `references/efectos.md`; los layouts (bento, split screen, masonry, hero full bleed, editorial asimétrico) en `references/layouts.md`.", "",
           "**Lo que este catálogo no cubre** (revisado con los 155 títulos): escenas fijadas con progreso, scroll horizontal, vídeo o cuadros movidos por el scroll, parallax por scroll (el único parallax, Parallax Float, reacciona al cursor) y juegos propiamente dichos (solo hay un Tetris decorativo y «rascar para revelar»). Esas formas están en `references/interacciones.md` §A y §B, y el objeto 3D que persiste en `references/objetos-3d.md`. Para «juegos» y «cambiar la dinámica con el scroll», este catálogo es un complemento, no la fuente principal.", "",
           "**Atajos:** carruseles y galerías → `explorar` · juegos y descubrimiento → `jugar` · cambiar la dinámica con el scroll → `scroll` · inmersión con elementos dinámicos → `portada` y `ambiente` · mostrar un producto → `producto`.", ""]
    for fun, desc in FUNCIONES.items():
        g = [f for f in filas if f["fun"] == fun]
        if not g:
            continue
        out += [f"## {fun} — {desc} ({len(g)})", ""]
        for ic in ("✅", "⚠️"):
            for f in sorted((x for x in g if x["ver"] == ic), key=lambda x: x["nombre"].lower()):
                out.append(f"- {ic} **{f['nombre']}** · {f['costo']} — {corto(f['que'])} → `{f['archivo']}`")
        no = sorted(x["nombre"] for x in g if x["ver"] == "❌")
        if no:
            out.append(f"- ❌ No se usan: {', '.join(no)}")
        out.append("")
    out += ["## Archivos", ""]
    for arch, k in sorted(Counter(f["archivo"] for f in filas).items()):
        out.append(f"- `{arch}` — {k} componentes")
    (DIR / "_INDICE.md").write_text("\n".join(out) + "\n", encoding="utf-8")
    print(f"{len(filas)} filas · ✅ {tot['✅']} ⚠️ {tot['⚠️']} ❌ {tot['❌']} · índice escrito en {DIR/'_INDICE.md'}")
    for e in errores:
        print("ERROR:", e)
    sys.exit(1 if errores else 0)


if __name__ == "__main__":
    main()
