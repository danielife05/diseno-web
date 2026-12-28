"""Blender sin interfaz: genera un modelo, lo exporta a glTF binario y renderiza el póster con la cámara de la web.

Uso:
  blender -b --factory-startup -P blender/generar.py -- --salida DIR [opciones]

Opciones (todas con valor por defecto):
  --modelo pieza|esfera|anillo   forma paramétrica de partida (se cambia o se sustituye por un modelo propio)
  --color RRGGBB                 color base del material
  --res N                        lado del póster en píxeles (1024)
  --muestras N                   muestras de Cycles en CPU (64)
  --compresion none|meshopt|draco   compresión de la malla en el .glb (none)
  --camara RUTA                  JSON de cámara compartido con la web (blender/camara.json)

Salidas en DIR:
  modelo.glb   malla(s) en coordenadas de three.js (y arriba), sin conversión de ejes
  poster.png   RGBA con fondo transparente, con la misma cámara, inclinación y luz que la web
  resumen.json triángulos, bytes y parámetros (para anotar el peso medido)

Convención de ejes: se modela en coordenadas de three.js (y arriba) y se exporta con export_yup=False, así la
malla llega a three.js sin convertir. Para el render, todo cuelga de un vacío girado +90° en X (y arriba → z arriba
de Blender) y la cámara mira desde -Y, que equivale a la cámara de three.js en +Z.
"""
import argparse
import json
import math
import sys
from pathlib import Path

import bmesh
import bpy
from mathutils import Vector

AQUI = Path(__file__).resolve().parent


def argumentos():
    resto = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    ap = argparse.ArgumentParser(prog="generar.py")
    ap.add_argument("--salida", required=True)
    ap.add_argument("--modelo", default="pieza", choices=["pieza", "esfera", "anillo"])
    ap.add_argument("--color", default="3a6ea5")
    ap.add_argument("--res", type=int, default=1024)
    ap.add_argument("--muestras", type=int, default=64)
    ap.add_argument("--compresion", default="none", choices=["none", "meshopt", "draco"])
    ap.add_argument("--camara", default=str(AQUI / "camara.json"))
    return ap.parse_args(resto)


def srgb_a_lineal(c):
    c /= 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def material(hexcolor, rugosidad=0.45):
    m = bpy.data.materials.new("base")
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    v = int(hexcolor, 16)
    r, g, b = (v >> 16) & 255, (v >> 8) & 255, v & 255
    bsdf.inputs["Base Color"].default_value = (srgb_a_lineal(r), srgb_a_lineal(g), srgb_a_lineal(b), 1)
    bsdf.inputs["Roughness"].default_value = rugosidad
    return m


def malla(modelo):
    """Devuelve una malla suave. Los bordes biselados atrapan la luz: es lo que separa un modelo 'real' de uno plano."""
    bm = bmesh.new()
    if modelo == "pieza":
        bmesh.ops.create_cube(bm, size=2.0)
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=0.14, segments=4, profile=0.5, affect="EDGES", clamp_overlap=True)
    elif modelo == "esfera":
        bmesh.ops.create_uvsphere(bm, u_segments=48, v_segments=24, radius=1.2)
    else:  # anillo (toro) construido a mano para no depender de operadores de interfaz
        mayor, menor, n, m = 1.1, 0.42, 48, 24
        verts = [[bm.verts.new(((mayor + menor * math.cos(b)) * math.cos(a), menor * math.sin(b), (mayor + menor * math.cos(b)) * math.sin(a)))
                  for b in (2 * math.pi * j / m for j in range(m))] for a in (2 * math.pi * i / n for i in range(n))]
        for i in range(n):
            for j in range(m):
                bm.faces.new((verts[i][j], verts[(i + 1) % n][j], verts[(i + 1) % n][(j + 1) % m], verts[i][(j + 1) % m]))
        bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    me = bpy.data.meshes.new(modelo)
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    me.set_sharp_from_angle(angle=math.radians(35))
    return me


def exportar(ob, ruta, compresion):
    for o in bpy.context.scene.objects:
        o.select_set(o is ob)
    bpy.context.view_layer.objects.active = ob
    bpy.ops.export_scene.gltf(
        filepath=str(ruta), export_format="GLB", use_selection=True, export_yup=False, export_apply=True,
        export_materials="EXPORT", export_cameras=False, export_lights=False,
        export_draco_mesh_compression_enable=(compresion == "draco"),
        export_meshopt_compression_enable=(compresion == "meshopt"),
    )


def escena_y_render(ob, cam, a, ruta_png):
    sc = bpy.context.scene
    raiz = bpy.data.objects.new("raiz", None)  # y arriba (three.js) → z arriba (Blender)
    sc.collection.objects.link(raiz)
    raiz.rotation_euler = (math.pi / 2, 0, 0)
    ob.parent = raiz
    # three.js 'XYZ' (el orden por defecto) equivale a 'ZYX' en Blender: comprobado numéricamente con mathutils.
    ob.rotation_mode = "ZYX"
    ob.rotation_euler = (cam["inclinacion"]["x"], cam["inclinacion"]["y"], 0)

    camd = bpy.data.cameras.new("cam")
    camd.sensor_fit = "VERTICAL"
    camd.angle_y = math.radians(cam["fov"])
    co = bpy.data.objects.new("cam", camd)
    sc.collection.objects.link(co)
    co.location = (0, -cam["distancia"], 0)
    co.rotation_euler = (math.pi / 2, 0, 0)
    sc.camera = co

    luz = cam["luz"]
    sol = bpy.data.objects.new("sol", bpy.data.lights.new("sol", "SUN"))
    sc.collection.objects.link(sol)
    sol.data.energy = luz["direccional"]["intensidad"]
    x, y, z = luz["direccional"]["posicion"]            # posición en coordenadas de three.js
    sol.location = (x, -z, y)                            # → coordenadas de Blender (z arriba)
    sol.rotation_euler = Vector((-x, z, -y)).to_track_quat("-Z", "Y").to_euler()   # el sol apunta de su posición al origen
    mundo = bpy.data.worlds.new("mundo")
    mundo.use_nodes = True
    mundo.node_tree.nodes["Background"].inputs["Color"].default_value = (1, 1, 1, 1)
    mundo.node_tree.nodes["Background"].inputs["Strength"].default_value = luz["ambiente"]
    sc.world = mundo

    try:  # three.js dibuja en sRGB sin mapeo tonal: «Standard», no AgX (el valor por defecto de Blender 4 y 5)
        sc.view_settings.view_transform = "Standard"
    except TypeError:
        print("AVISO: no se pudo fijar view_transform=Standard; el color del póster puede diferir del 3D")
    sc.render.engine = "CYCLES"
    sc.cycles.device = "CPU"
    sc.cycles.samples = a.muestras
    sc.cycles.use_denoising = False
    sc.render.resolution_x = sc.render.resolution_y = a.res
    sc.render.film_transparent = True
    sc.render.image_settings.file_format = "PNG"
    sc.render.image_settings.color_mode = "RGBA"
    sc.render.filepath = str(ruta_png)
    bpy.ops.render.render(write_still=True)


def main():
    a = argumentos()
    salida = Path(a.salida).resolve()
    salida.mkdir(parents=True, exist_ok=True)
    cam = json.loads(Path(a.camara).read_text())
    bpy.ops.wm.read_factory_settings(use_empty=True)

    me = malla(a.modelo)
    ob = bpy.data.objects.new(a.modelo, me)
    bpy.context.scene.collection.objects.link(ob)
    ob.data.materials.append(material(a.color))

    glb = salida / "modelo.glb"
    exportar(ob, glb, a.compresion)
    escena_y_render(ob, cam, a, salida / "poster.png")

    resumen = {
        "modelo": a.modelo, "compresion": a.compresion, "triangulos": sum(len(p.vertices) - 2 for p in me.polygons),
        "bytes_glb": glb.stat().st_size, "res_poster": a.res, "muestras": a.muestras, "camara": cam,
    }
    (salida / "resumen.json").write_text(json.dumps(resumen, indent=2, ensure_ascii=False))
    print("RESUMEN", json.dumps({k: resumen[k] for k in ("modelo", "triangulos", "bytes_glb", "res_poster")}))


main()
