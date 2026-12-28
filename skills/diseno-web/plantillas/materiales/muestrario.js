// Lámina con todos los acabados, para comprobarlos y para que el usuario elija mirando. La dibuja scripts/muestrario.mjs
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ACABADOS, material } from './materiales.js';

const CON_TILDE = { laton_viejo: 'latón gastado', marmol: 'mármol', hormigon: 'hormigón', ceramica: 'cerámica', plastico: 'plástico', nacar: 'nácar', pintura_auto: 'pintura de auto', vidrio_ventana: 'vidrio de ventana' };
const pedidos = globalThis.__ACABADOS__?.length ? globalThis.__ACABADOS__ : Object.keys(ACABADOS);
const col = Math.min(6, pedidos.length), fil = Math.ceil(pedidos.length / col), W = 230, H = 236;
document.body.style.cssText = `margin:0;width:${col * W}px;background:#e9e7e3;font:600 17px "Open Sans","Noto Sans",sans-serif;color:#1c1d1f`;
const r = new THREE.WebGLRenderer({ antialias: true }); r.setPixelRatio(1.5); r.setSize(col * W, fil * H);
r.toneMapping = THREE.NeutralToneMapping; r.shadowMap.enabled = true; r.setScissorTest(true); document.body.append(r.domElement);
const entorno = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.03).texture, sol = new THREE.Vector3(-3, 5, -1.5);
const tiempos = {};
pedidos.forEach((pedido, i) => {
  const [n, color] = pedido.split(':'); // «terciopelo:#7a2433» pide el acabado en ese color
  const t0 = performance.now(), e = new THREE.Scene(); e.background = new THREE.Color('#8f8b85'); e.environment = entorno; e.environmentIntensity = 0.42;
  const c = new THREE.PerspectiveCamera(24, W / H, 0.1, 400); c.position.set(0, 2.5, 7.6); c.lookAt(0, 0.62, 0);
  const luz = new THREE.DirectionalLight('#fff1dd', 1.9); luz.position.copy(sol); luz.castShadow = true; luz.shadow.radius = 6; luz.shadow.mapSize.set(1024, 1024);
  const frente = new THREE.DirectionalLight('#dfe9ff', 0.3); frente.position.set(4, 3, 5); e.add(luz, frente);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: '#a9a49c', roughness: 1 })); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true;
  const fondo = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.14, 0.05), new THREE.MeshStandardMaterial({ color: '#b04a35' })); fondo.position.set(0, 0.55, -1.15); // lo que se debe ver a través del vidrio
  const m = material(n, { sol, color });
  const bola = new THREE.Mesh(new RoundedBoxGeometry(1.32, 1.32, 1.32, 24, 0.66), m); bola.position.set(-0.42, 0.66, 0.1);
  const caja = new THREE.Mesh(new RoundedBoxGeometry(0.86, 0.86, 0.86, 4, 0.07), m); caja.position.set(0.74, 0.43, 0.15); caja.rotation.y = -0.5;
  for (const o of [bola, caja]) { o.castShadow = o.receiveShadow = true; }
  e.add(suelo, fondo, bola, caja);
  const x = (i % col) * W, y = (fil - 1 - Math.floor(i / col)) * H; r.setViewport(x, y, W, H); r.setScissor(x, y, W, H); r.render(e, c); tiempos[n] = Math.round(performance.now() - t0);
  const p = document.createElement('div'); p.textContent = CON_TILDE[n] ?? n.replaceAll('_', ' '); p.style.cssText = `position:absolute;left:${x + 16}px;top:${Math.floor(i / col) * H + H - 34}px`; document.body.append(p);
});
globalThis.__LISTO__ = { t0: 0, tiempos, alto: fil * H, ancho: col * W, errores: r.info.programs.filter((p) => p.diagnostics && !p.diagnostics.runnable).length };
