/* Sacs : au mur, sur une seule longue tablette d'acier, la lumière dessous. Rien à ouvrir, on prend la pièce. */
import * as THREE from 'three';
import { modeleSac, matieresSac } from './formes-sacs.js';
import { modeleSoulier, matieresSoulier } from './formes-souliers.js';
import { bloc, enMetres } from './noble.js';
/* Souliers et sneakers : un mur, chaque pied sur sa petite tablette d'acier. Une colonne par modèle, une ligne par coloris ; au téléphone, l'inverse. */
function murDeSouliers({ pieces, G, pose, noble, envS, places, z0 }) {
  const M = matieresSoulier(envS), T = { l: .225, h: .007, p: .125 }, z = z0 + T.p / 2 + .004, tab = [];
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; { const x = c.getContext('2d'); x.filter = 'blur(13px)'; x.fillStyle = 'rgba(0,0,0,.50)'; x.fillRect(44, 22, 168, 34); } const ombre = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false });
  const tablette = enMetres(bloc(T.l, T.h, T.p, .004, 0, -T.h / 2, 0, 0, .0014)), voile = new THREE.PlaneGeometry(.40, .20);
  pieces.forEach((p, k) => p.coloris.forEach((_, c) => { const m = modeleSoulier(p, c, M), t = new THREE.Group(); pose(tablette, noble.brosse, t); const o1 = pose(voile, ombre, t, [false, false]); o1.position.set(0, -.052, -T.p / 2 - .002); o1.renderOrder = 2; G.add(t); G.add(m); const q0 = new THREE.Quaternion();
    const b = new THREE.Mesh(new THREE.BoxGeometry(.36, m.userData.demi[1] * 2 + .05, .16), new THREE.MeshBasicMaterial({ visible: false })); G.add(b); const o = { p, c, i: 0, k, m, G, base: m.position.clone(), q0, zone: b, t: 0, leve: 0, ry: 0, rx: 0, vy: 0, air: false }; b.userData.o = o; places.push(o); tab.push([o, t]); }));
  let sens = null;
  return { get large() { return sens ? 1.12 : 2.56; }, haut: 1.0, zMur: z0 + T.p, mur: true, disposer(etroit) { if (etroit === sens) return; sens = etroit;
    for (const [o, t] of tab) { const [x, y] = etroit ? [(o.c - 1) * .385, 1.42 - o.k * .245] : [(o.k - 2.5) * .432, 1.29 - o.c * .345]; t.position.set(x, y, z); o.base.set(x, y - o.m.userData.bas + .0004, z + .012); o.zone.position.set(x, y + o.m.userData.demi[1], z); if (o.t === 0) o.m.position.copy(o.base); } } };
}
export function dresser(X) {
  if (X.rayon.tous) return murDeSouliers(X); const { rayon, pieces, G, pose, noble, envS, places, z0 } = X;
  const mats = matieresSac(envS), mur = rayon.etal === 'mur', T = { l: 3.56, le: 1.14, h: .022, p: .27 };
  const ombre = (l, p) => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d'); x.filter = 'blur(12px)'; x.fillStyle = 'rgba(0,0,0,.42)'; x.fillRect(26, 26, 204, 76); const o = pose(new THREE.PlaneGeometry(l * 1.25, p * 1.7).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }), G, [false, false]); o.renderOrder = 3; return o; };
  const halo = () => { const c = document.createElement('canvas'); c.width = 512; c.height = 128; const x = c.getContext('2d'), d = x.createImageData(512, 128); for (let j = 0; j < 128; j++) for (let i = 0; i < 512; i++) { const u = Math.min(i, 511 - i) / 46, v = j / 127, a = Math.min(1, u) ** 1.6 * ((1 - v) ** 2.6 * .9 + .34 * Math.exp(-v * 16)), q = (j * 512 + i) * 4; d.data[q] = 255; d.data[q + 1] = 253; d.data[q + 2] = 250; d.data[q + 3] = a * 255; } x.putImageData(d, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .42 }); };
  const P = [], tablettes = [];
  if (mur) { const m = halo(), bande = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.49, 1.47) }); // une tablette sur un écran large, trois au téléphone
    [T.l, T.le, T.le, T.le].forEach(l => { const t = new THREE.Group(); pose(enMetres(bloc(l, T.h, T.p, .003, 0, -T.h / 2, 0, 0, .0016)), noble.brosse, t); pose(new THREE.BoxGeometry(l - .06, .003, .010), bande, t, [false, false]).position.set(0, -T.h - .001, -T.p / 2 + .03); const h = pose(new THREE.PlaneGeometry(l, .52), m, t, [false, false]); h.position.set(0, -T.h - .26, -T.p / 2 + .004); h.renderOrder = 2; G.add(t); tablettes.push(t); });
    pieces.forEach((_, i) => P.push([0, 0, 0, [.26, .12, -.10, .06, -.16, -.20][i] ?? 0]));
  } else { const L = 2.70, zc = z0 + .64; pose(enMetres(bloc(L, .12, .92, .010, 0, .06, zc)), noble.pierre); pose(enMetres(bloc(.64, .30, .46, .008, .02, .27, zc - .14)), noble.pierre); pose(enMetres(bloc(.42, .56, .42, .008, 1.05, .40, zc - .16)), noble.brosse); ombre(L, .92).position.set(0, .004, zc);
    P.push([-.98, .12, zc - .10, .30], [-.50, .12, zc + .08, .16], [.02, .42, zc - .12, -.12], [.58, .12, zc + .10, -.20], [1.05, .68, zc - .16, -.30]); }
  pieces.forEach((p, k) => p.coloris.forEach((_, c) => { const m = modeleSac(p, c, mats), [x, y, z, ry] = P[k], d = m.userData, q0 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)); d.plier?.(1); m.position.set(x, y - d.bas + .0005, z); m.quaternion.copy(q0); G.add(m);
    const b = new THREE.Mesh(new THREE.BoxGeometry(d.demi[0] * 2.1, d.demi[1] * 2.04, Math.max(.16, d.prof * 2)), new THREE.MeshBasicMaterial({ visible: false })); b.position.copy(m.position); b.quaternion.copy(q0); G.add(b); const o = { p, c, i: 0, k, m, G, base: m.position.clone(), q0, zone: b, t: 0, leve: 0, ry: 0, rx: 0, vy: 0, air: false }; b.userData.o = o; m.visible = c === 0; places.push(o); }));
  let sens = null; // une ligne sur un écran large, deux colonnes au téléphone
  return { get large() { return mur ? (sens ? 1.14 : 3.46) : rayon.large; }, haut: mur ? 1.12 : .75, zMur: mur ? z0 + T.p : z0 + 1.10, mur, disposer(etroit) { if (!mur || etroit === sens) return; sens = etroit; const O = [1, 0, 4, 2, 3, 5], z = z0 + T.p / 2 + .002, Y = [1.24, .73, .25];
    tablettes.forEach((t, k) => { t.visible = etroit ? k > 0 : k === 0; t.position.set(0, etroit && k ? Y[k - 1] : 1.0, z); });
    for (const o of places) { const r = O.indexOf(o.k), [x, y] = etroit ? [(r % 2 - .5) * .56, Y[r >> 1]] : [(o.k - 2.5) * .585, 1.0]; o.base.set(x, y - o.m.userData.bas + .0005, z + .008); o.zone.position.copy(o.base); if (o.t === 0) o.m.position.copy(o.base); } } };
}
