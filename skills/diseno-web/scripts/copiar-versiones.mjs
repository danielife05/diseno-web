// Después de `vite build`, copia las versiones anteriores (versiones/vN/, ya construidas con --base=/versiones/vN/)
// a dist/versiones/, para abrirlas junto a la versión actual:
//   /                 → versión actual
//   /versiones/v1/    → versión 1
import { cpSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const raiz = fileURLToPath(new URL('..', import.meta.url));
const origen = `${raiz}versiones`;
if (!existsSync(origen)) console.log('Sin versiones anteriores que copiar.');
else { cpSync(origen, `${raiz}dist/versiones`, { recursive: true }); console.log('Versiones anteriores copiadas a dist/versiones/.'); }
