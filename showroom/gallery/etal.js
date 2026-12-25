/* Sacs : suspendus. Chaque sac pend à un câble d'acier très fin, à sa hauteur et à sa distance du mur, loin des autres. Aucun meuble : rien à ouvrir, on prend la pièce. */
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
/* Les sacs suspendus (25/12/2026). Vincent a refusé la table de marbre : « on dirait une présentation du marché », « ça fait vraiment cheap ». Le parti pris vient des boutiques
   présentées comme des galeries : peu d'objets, beaucoup de vide, la lumière fait le travail. Version d'avant : sauvegardes/avant-sacs-suspendus-2026-12-25/. */
export async function chargerEtal() { /* plus rien à charger depuis que la table de marbre est partie ; gardé parce que vitrine.js l'attend */ }
export function dresser(X) {
  if (X.rayon.tous) return murDeSouliers(X); const { pieces, G, pose, envS, places, z0, eclaire } = X;
  const mats = matieresSac(envS), cable = eclaire({ color: new THREE.Color(.030, .031, .034), metalness: 1, roughness: .40 }), HAUT = 6.5;
  // Un plan par forme d'écran. postes : [x, hauteur du milieu du sac, distance au mur, tour sur lui-même], dans l'ordre des pièces ; fond : distance au mur du sac le plus avancé
  // lampe, vise : où se tient la lampe et ce qu'elle regarde [x, hauteur, distance au mur]. Le soleil porte l'ombre des sacs qu'il touche, la lampe celle des autres, sur le mur.
  // Au téléphone : deux lignes de trois sacs, chaque ligne à la même distance du mur pour que ses trois câbles n'en fassent qu'un ; le nom, plus petit, tient entre les deux.
  const PLANS = [{ large: 3.7, haut: 1.20, fond: 1.25, nom: .22, lampe: [0, 3.4, 3.4], vise: [.75, 1.15, .3], postes: [[-1.66, .98, 1.15, .30], [-1.04, 1.50, .35, -.16], [-.56, 1.08, .95, .12], [.58, 1.42, .60, -.22], [1.10, .98, .75, .20], [1.68, 1.52, .55, -.30]] },
    { large: 1.3, haut: 1.05, fond: .95, nom: .40, lampe: [-.3, 3.2, 3.0], vise: [0, 1.0, .3], postes: [[-.34, .56, .75, .22], [-.34, 1.58, .75, -.16], [-.34, 1.08, .75, .12], [.34, 1.16, .75, -.20], [.34, .68, .75, .18], [.34, 1.62, .75, -.26]] }];
  const fil = new THREE.CylinderGeometry(.0016, .0016, 1, 8).translate(0, .5, 0), anneau = new THREE.TorusGeometry(.011, .0017, 8, 28), pendus = [];
  pieces.forEach((p, k) => { p.coloris.forEach((_, c) => { const m = modeleSac(p, c, mats), d = m.userData, q0 = new THREE.Quaternion(); G.add(m);
      const b = new THREE.Mesh(new THREE.BoxGeometry(d.demi[0] * 2.1, d.demi[1] * 2.04, Math.max(.16, d.prof * 2)), new THREE.MeshBasicMaterial({ visible: false })); G.add(b); const o = { p, c, i: 0, k, m, G, base: m.position.clone(), q0, zone: b, t: 0, leve: 0, ry: 0, rx: 0, vy: 0, air: false }; b.userData.o = o; m.visible = c === 0; places.push(o); });
    pendus[k] = [pose(fil, cable, G, [false, false]), pose(anneau, cable, G, [false, false])]; });  // un câble et son anneau par sac : ils restent en place quand on prend la pièce
  let sens = null; const plan = () => PLANS[sens ? 1 : 0];
  return { get large() { return plan().large; }, get haut() { return plan().haut; }, get zMur() { return z0 + plan().fond; }, mur: true, faisceau: .62, eclat: 1.4, get nom() { return plan().nom; }, get lampe() { return plan().lampe; }, get vise() { return plan().vise; }, disposer(etroit) { if (etroit === sens) return; sens = etroit; const q = plan();
    for (const o of places) { const [x, y, dz, ry] = q.postes[o.k], yh = y + o.m.userData.demi[1]; o.base.set(x, y, z0 + dz); o.q0.setFromEuler(new THREE.Euler(0, ry, 0)); o.zone.position.copy(o.base); o.zone.quaternion.copy(o.q0); if (o.t === 0) { o.m.position.copy(o.base); o.m.quaternion.copy(o.q0); }
      if (o.c === 0) { const [f, a] = pendus[o.k]; f.position.set(x, yh, z0 + dz); f.scale.set(1, HAUT - yh, 1); a.position.set(x, yh - .009, z0 + dz); a.rotation.y = ry + Math.PI / 2; } } } };
}
