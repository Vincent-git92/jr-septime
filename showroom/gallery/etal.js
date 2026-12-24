/* Sacs : sur une table de présentation, plateau de marbre vert sapin et lames d'acier noirci, les grands au second rang sur des cales. Rien à ouvrir, on prend la pièce. */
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
/* Le marbre vert sapin de la table : une dalle dessinée par outils/marbre.py (3,2 m sur 1,6 m, raccordée sur ses bords), aucune photo. */
const IMG = {};
export async function chargerEtal() {
  if (IMG.marbre) return; const i = await new Promise((ok, non) => { const i = new Image(); i.onload = () => ok(i); i.onerror = non; i.src = 'decors/marbre-vert.webp'; });
  const t = new THREE.Texture(i); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / 3.2, 1 / 1.6); t.offset.set(.46, .30); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; IMG.marbre = t;
}
export function dresser(X) {
  if (X.rayon.tous) return murDeSouliers(X); const { rayon, pieces, G, pose, noble, envS, places, z0, eclaire } = X;
  const mats = matieresSac(envS), mur = rayon.etal === 'mur', RET = .04, EP = .05;
  // Une table de présentation, comme dans un showroom : plateau de marbre sur deux lames d'acier noirci, trois cales pour monter les grands sacs au second rang.
  // Un plan par forme d'écran. table : [largeur, profondeur, hauteur] ; cales : [matière, largeur, hauteur, profondeur, x, z depuis le milieu] ; postes : [x, z, cale ou -1] dans l'ordre des pièces
  const PLANS = [{ large: 2.66, haut: 1.0, table: [2.52, .68, .84], lames: [-1.02, 1.02], cales: [['marbre', .48, .12, .30, -.86, -.16], ['marbre', .40, .30, .28, -.05, -.17], ['marbre', .44, .20, .28, .72, -.16]], postes: [[-.86, -.16, 0], [-.42, .17, -1], [-.05, -.17, 1], [.36, .17, -1], [.72, -.16, 2], [1.03, .18, -1]] },
    { large: 1.18, haut: .90, plein: true, table: [1.14, .68, .38], lames: [], cales: [['marbre', 1.06, .84, .21, 0, -.215], ['marbre', 1.06, .42, .21, 0, -.005]], postes: [[.27, -.215, 0], [-.27, -.005, 1], [.27, -.005, 1], [-.27, .21, -1], [-.27, -.215, 0], [.27, .21, -1]] }]; // le sac vert en haut, devant le mur clair, jamais devant le marbre
  const ombre = (l, p) => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d'); x.filter = 'blur(12px)'; x.fillStyle = 'rgba(0,0,0,.42)'; x.fillRect(26, 26, 204, 76); const o = pose(new THREE.PlaneGeometry(l * 1.25, p * 1.7).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }), G, [false, false]); o.renderOrder = 3; return o; };
  const P = [], meubles = [], taches = []; let tache = null;
  if (mur) {
    const noirci = eclaire({ color: new THREE.Color(.030, .031, .034), metalness: 1, roughness: .40 }), mati = { marbre: eclaire({ map: IMG.marbre, roughness: .18, envMapIntensity: .8 }), brosse: noble.brosse, acier: noble.acier, noirci };
    const peint = (f, o = {}) => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; f(c.getContext('2d')); return new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, ...o }); };
    const voile = { sol: peint(x => { const g = x.createRadialGradient(128, 128, 6, 128, 128, 126); g.addColorStop(0, 'rgba(0,0,0,.40)'); g.addColorStop(.55, 'rgba(0,0,0,.20)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.scale(1, .5); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }),
      mur: peint(x => { const g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, 'rgba(0,0,0,.50)'); g.addColorStop(.14, 'rgba(0,0,0,.30)'); g.addColorStop(.5, 'rgba(0,0,0,.10)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 128); const h = x.createLinearGradient(0, 0, 256, 0); h.addColorStop(0, 'rgba(0,0,0,0)'); h.addColorStop(.07, '#000'); h.addColorStop(.93, '#000'); h.addColorStop(1, 'rgba(0,0,0,0)'); x.globalCompositeOperation = 'destination-in'; x.fillStyle = h; x.fillRect(0, 0, 256, 128); }) };
    const monter = q => { const g = new THREE.Group(), [L, Pf, H] = q.table, zc = z0 + RET + Pf / 2;
      if (!q.plein) pose(enMetres(bloc(L, EP, Pf, .004, 0, H - EP / 2, zc, 0, .003)), mati.marbre, g);
      if (q.plein) { pose(enMetres(bloc(L, H - .03, Pf, .004, 0, .03 + (H - .03) / 2, zc, 0, .003)), mati.marbre, g); pose(new THREE.BoxGeometry(L - .07, .03, Pf - .06).translate(0, .015, zc - .005), new THREE.MeshBasicMaterial({ color: 0x0b0b0c }), g, [false, false]); }
      const t = .030, zp = Pf / 2 - .07, tube = (l, h, p, x, y, z) => pose(new THREE.BoxGeometry(l, h, p).translate(x, y, zc + z), noirci, g); // piètement traîneau : deux cadres en tube, une traverse
      if (!q.plein) { for (const x of q.lames) { for (const s of [-1, 1]) tube(t, H - EP, t, x, (H - EP) / 2, s * zp); tube(t, t, 2 * zp + t, x, t / 2, 0); tube(t, t, 2 * zp + t, x, H - EP - t / 2, 0); } tube(q.lames[1] - q.lames[0], t, t, 0, H - EP - t / 2, -zp); }
      for (const [m, l, h, p, x, z] of q.cales) pose(enMetres(bloc(l, h, p, .004, x, H + h / 2, zc + z, 0, .003)), mati[m], g);
      // l'ombre que la table porte : au sol, et sur le mur juste sous le plateau (le soleil de la salle est peint, il ne la ferait pas)
      const sol = pose(new THREE.PlaneGeometry(L * 1.10, Pf * 2.1).rotateX(-Math.PI / 2).translate(0, .003, zc + .04), voile.sol, g, [false, false]); sol.renderOrder = 3; const fond = pose(new THREE.PlaneGeometry(L * 1.05, .62).translate(0, H - .31, z0 + .018), voile.mur, g, [false, false]); fond.renderOrder = 2;
      G.add(g); return g; };
    PLANS.forEach(q => meubles.push(monter(q)));
    const c = document.createElement('canvas'); c.width = c.height = 128; { const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(.55, 'rgba(0,0,0,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); } tache = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false });
    pieces.forEach((_, i) => P.push([0, 0, 0, [.26, -.14, .12, -.10, .18, -.30][i] ?? 0]));
  } else { const L = 2.70, zc = z0 + .64; pose(enMetres(bloc(L, .12, .92, .010, 0, .06, zc)), noble.pierre); pose(enMetres(bloc(.64, .30, .46, .008, .02, .27, zc - .14)), noble.pierre); pose(enMetres(bloc(.42, .56, .42, .008, 1.05, .40, zc - .16)), noble.brosse); ombre(L, .92).position.set(0, .004, zc);
    P.push([-.98, .12, zc - .10, .30], [-.50, .12, zc + .08, .16], [.02, .42, zc - .12, -.12], [.58, .12, zc + .10, -.20], [1.05, .68, zc - .16, -.30]); }
  pieces.forEach((p, k) => p.coloris.forEach((_, c) => { const m = modeleSac(p, c, mats), [x, y, z, ry] = P[k], d = m.userData, q0 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)); d.plier?.(1); m.position.set(x, y - d.bas + .0005, z); m.quaternion.copy(q0); G.add(m);
    const b = new THREE.Mesh(new THREE.BoxGeometry(d.demi[0] * 2.1, d.demi[1] * 2.04, Math.max(.16, d.prof * 2)), new THREE.MeshBasicMaterial({ visible: false })); b.position.copy(m.position); b.quaternion.copy(q0); G.add(b); const o = { p, c, i: 0, k, m, G, base: m.position.clone(), q0, zone: b, t: 0, leve: 0, ry: 0, rx: 0, vy: 0, air: false }; b.userData.o = o; m.visible = c === 0; places.push(o);
    if (mur && c === 0) { const t = pose(new THREE.PlaneGeometry(d.demi[0] * 2.5, Math.max(.15, d.prof * 4.4)).rotateX(-Math.PI / 2), tache, G, [false, false]); t.renderOrder = 2; taches[k] = t; } }));
  let sens = null; const plan = () => PLANS[sens ? 1 : 0];
  return { get large() { return mur ? plan().large : rayon.large; }, get haut() { return mur ? plan().haut : .75; }, get zMur() { return mur ? z0 + RET + plan().table[1] : z0 + 1.10; }, mur, disposer(etroit) { if (!mur || etroit === sens) return; sens = etroit; const q = plan(), [, Pf, H] = q.table, zc = z0 + RET + Pf / 2;
    meubles.forEach((g, i) => { g.visible = i === (etroit ? 1 : 0); });
    for (const o of places) { const [x, z, n] = q.postes[o.k], y = H + (n < 0 ? 0 : q.cales[n][2]); o.base.set(x, y - o.m.userData.bas + .0005, zc + z); o.zone.position.copy(o.base); if (o.t === 0) o.m.position.copy(o.base); if (o.c === 0) taches[o.k].position.set(x, y + .0012, zc + z); } } };
}
