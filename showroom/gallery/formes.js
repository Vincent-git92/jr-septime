/* Bijoux et lunettes en volume, dessinés ici. Formes inventées et génériques : ⛔ ne jamais reproduire la pièce d'une vraie marque. Unités : millimètres, ramenés en mètres à la fin. */
import * as THREE from 'three';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), V2 = (x, y) => new THREE.Vector2(x, y), mix = (a, b, t) => a + (b - a) * t, borne = (v, a, b) => Math.min(b, Math.max(a, v)), lisse = t => t * t * (3 - 2 * t);

/* ---------- lumière de studio : ce que le métal et le verre reflètent ---------- */
export function studio(rendu) {
  const s = new THREE.Scene(), pan = (w, h, x, y, z, i, c = [1, 1, 1]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(...c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  const c = document.createElement('canvas'); c.width = 4; c.height = 256; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 256); for (const [p, v] of [[0, '#f1efec'], [.40, '#c9c7c3'], [.50, '#8d8a87'], [.56, '#4b4846'], [.66, '#5d5955'], [1, '#b5ada2']]) g.addColorStop(p, v); x.fillStyle = g; x.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; s.add(new THREE.Mesh(new THREE.SphereGeometry(12, 32, 24), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide })));
  pan(6, 3.4, 0, 5, 1.2, 5.2); pan(1.3, 5, -5, 1.6, 2, 5, [.96, .98, 1]); pan(2.2, 3.6, 5, 1.2, 2.2, 3.2, [1, .95, .88]); pan(.35, 5, 2.2, 1, 6, 5); pan(3, 1.2, -1, 3.4, -5, 3.4); pan(5, .5, 0, -3.6, 3.5, .8, [1, .96, .9]); pan(.5, 4.4, -2.6, .8, 5.4, .015); pan(.7, 4, 3.6, 1, -4.2, .02); pan(4.6, .32, 0, 1.9, 5.6, .03);
  const pm = new THREE.PMREMGenerator(rendu), r = pm.fromScene(s, 0, .1, 40, { size: 512 }).texture; pm.dispose(); return r;
}

/* ---------- matières ---------- */
function ecaille() { // acétate havane : taches brunes noyées dans le miel
  const n = 512, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'); let g = 7; const al = () => (g = (g * 16807) % 2147483647) / 2147483647; x.fillStyle = '#8a4f1f'; x.fillRect(0, 0, n, n);
  const tache = (r, col, a) => { const u = al() * n, v = al() * n, e = .45 + al() * .5, an = al() * PI; for (const du of [-n, 0, n]) for (const dv of [-n, 0, n]) { x.save(); x.translate(u + du, v + dv); x.rotate(an); x.scale(1, e); const q = x.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, col + a); q.addColorStop(.62, col + a); q.addColorStop(1, col + '00'); x.fillStyle = q; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); x.restore(); } };
  for (let i = 0; i < 46; i++) tache(24 + al() * 46, '#c27a2c', '88'); for (let i = 0; i < 70; i++) tache(16 + al() * 44, '#2a1206', 'dd'); for (let i = 0; i < 40; i++) tache(8 + al() * 18, '#130703', 'ff');
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export function matieres(env) {
  const P = p => new THREE.MeshPhysicalMaterial({ envMap: env, ...p }), verni = p => P({ roughness: .22, clearcoat: 1, clearcoatRoughness: .05, ...p }), verre = (c, o, i) => P({ color: c, roughness: .03, metalness: 0, transparent: true, opacity: o, envMapIntensity: i, side: THREE.DoubleSide, depthWrite: false });
  return {
    argent: P({ color: new THREE.Color(.94, .93, .91), metalness: 1, roughness: .13 }), or: P({ color: new THREE.Color(1, .76, .42), metalness: 1, roughness: .14 }), noirMetal: P({ color: 0x141416, metalness: .9, roughness: .34 }),
    perle: P({ color: new THREE.Color(.60, .585, .565), roughness: .30, clearcoat: .55, clearcoatRoughness: .16, iridescence: .5, iridescenceIOR: 1.35, envMapIntensity: .8 }), onyx: verni({ color: 0x060607, roughness: .06 }), emeraude: verni({ color: new THREE.Color(.008, .060, .036), roughness: .05, envMapIntensity: 1.1 }), lune: verni({ color: new THREE.Color(.72, .76, .80), roughness: .16, iridescence: .8, iridescenceIOR: 1.35 }),
    noir: verni({ color: 0x0b0b0c }), havane: verni({ map: ecaille(), color: new THREE.Color(.150, .116, .100) }), givre: verni({ color: new THREE.Color(.125, .135, .150) }), sapin: verni({ color: new THREE.Color(.014, .043, .032) }),
    clair: verre(new THREE.Color(.9, .95, .97), .13, 2.6), gris: verre(new THREE.Color(.018, .02, .023), .86, 1), brun: verre(new THREE.Color(.05, .026, .012), .84, 1), vert: verre(new THREE.Color(.018, .032, .022), .85, 1), plaquette: P({ color: 0xe9e6e0, roughness: .2, transparent: true, opacity: .5 })
  };
}

/* ---------- surfaces ---------- */
// chemin(t) rend { p, n, b } ; section(t, a) rend [vers n, vers b]. Sommets partagés : le reflet glisse sans couture.
export function balai(chemin, section, nT, nS, ferme) {
  const P = [], I = [], T = ferme ? nT : nT + 1; for (let i = 0; i < T; i++) { const t = ferme ? i / nT : (1 - Math.cos(i / nT * PI)) / 2, c = chemin(t); for (let j = 0; j < nS; j++) { const [u, v] = section(t, j / nS * 2 * PI); P.push(c.p.x + c.n.x * u + c.b.x * v, c.p.y + c.n.y * u + c.b.y * v, c.p.z + c.n.z * u + c.b.z * v); } }
  for (let i = 0; i < nT; i++) for (let j = 0; j < nS; j++) { const a = i * nS + j, b = i * nS + (j + 1) % nS, c = ((i + 1) % T) * nS + j, d = ((i + 1) % T) * nS + (j + 1) % nS; I.push(a, b, c, b, d, c); }
  if (!ferme) for (const [i, s] of [[0, 1], [nT, -1]]) { const c = chemin(i / nT).p, k = P.length / 3; P.push(c.x, c.y, c.z); for (let j = 0; j < nS; j++) { const a = i * nS + j, b = i * nS + (j + 1) % nS; s > 0 ? I.push(k, b, a) : I.push(k, a, b); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return droit(g);
}
// garde les faces vers l'extérieur, quel que soit le sens du chemin
export function droit(g) { const p = g.attributes.position, i = g.index; let v = 0; const a = V(), b = V(), c = V(); for (let k = 0; k < i.count; k += 3) { a.fromBufferAttribute(p, i.getX(k)); b.fromBufferAttribute(p, i.getX(k + 1)); c.fromBufferAttribute(p, i.getX(k + 2)); v += a.dot(b.cross(c)); } if (v < 0) { for (let k = 0; k < i.count; k += 3) { const x = i.getX(k); i.setX(k, i.getX(k + 1)); i.setX(k + 1, x); } g.computeVertexNormals(); } return g; }
export const fil = (f, r, nT, nS, ferme) => { const e = 1e-3, R = typeof r === 'function' ? r : () => r, bout = t => (ferme ? 1 : Math.sqrt(borne(1 - (Math.max(0, 1 - Math.min(t, 1 - t) / .012)) ** 2, .0004, 1)));
  const dir = t => f(ferme ? (t + e) % 1 : Math.min(1, t + e)).clone().sub(f(ferme ? (t - e + 1) % 1 : Math.max(0, t - e))).normalize(), max = [0, 0, 0]; for (let i = 0; i <= 40; i++) dir(i / 40).toArray().forEach((x, k) => { max[k] = Math.max(max[k], Math.abs(x)); }); const axe = [2, 0, 1].reduce((m, k) => (max[k] < max[m] - .02 ? k : m), 2), a = V(+(axe === 0), +(axe === 1), +(axe === 2)); // un seul repère pour tout le fil : aucun raccord visible
  const c = t => { const p = f(t), d = dir(t), n = a.clone().addScaledVector(d, -a.dot(d)).normalize(); return { p, n, b: d.clone().cross(n) }; };
  return balai(c, (t, a) => [R(t) * bout(t) * Math.cos(a), R(t) * bout(t) * Math.sin(a)], nT, nS, ferme); };
const cercle = (R, ry = R) => t => { const a = t * 2 * PI + PI / 2; return { p: V(R * Math.cos(a), ry * Math.sin(a), 0), n: V(Math.cos(a), Math.sin(a), 0), b: V(0, 0, 1) }; };
export const boule = (r, x = 0, y = 0, z = 0, e = [1, 1, 1]) => new THREE.SphereGeometry(r, 40, 28).scale(...e).translate(x, y, z), tour = (pts, n = 48) => new THREE.LatheGeometry(pts.map(p => V2(...p)), n);
const haut = t => Math.min(t, 1 - t) * 2; // 0 en haut de l'anneau, 1 en bas
const cloche = (t, l) => Math.exp(-((haut(t) / l) ** 2)), sup = (a, k) => [Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** k, Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** k];

/* ---------- bijoux : chaque forme rend [géométrie, matière] ---------- */
const DOIGT = 8.8, ovale = (a, b) => t => { const q = t * 2 * PI + PI / 2; return V(a * Math.cos(q), b * Math.sin(q), 0); };
const paire = (l, dx) => [-dx, dx].flatMap(x => l.map(([g, m]) => [g.clone().rotateY(x < 0 ? .18 : -.18).translate(x, 0, 0), m]));
const crochet = y => fil(t => { if (t < .2) return V(0, y - .6 + t / .2 * 4.2, 0); const a = (t - .2) / .8 * 1.16 * PI; return V(0, y + 3.6 + 4.3 * Math.sin(a), -4.3 + 4.3 * Math.cos(a)); }, .45, 60, 10, false);
function long(f, n) { const P = []; let L = [0]; for (let i = 0; i <= n; i++) { P.push(f(i / n)); if (i) L.push(L[i - 1] + P[i].distanceTo(P[i - 1])); } return { total: L[n], t: s => { let i = 1; while (i < n && L[i] < s) i++; return (i - 1 + (s - L[i - 1]) / (L[i] - L[i - 1])) / n; } }; }
// Les volumes fondus sont sculptés d'avance par outils/bijoux.mjs (bijoux/formes.bin) ; ici, on les assemble. Matières : m le métal, n le second métal, s la pierre, p la perle.
let VOL = null; const LUS = {};
export async function lireVolumes(dossier) {
  if (LUS[dossier]) return LUS[dossier]; const [J, t] = await Promise.all([fetch(dossier + '/formes.json').then(r => r.json()), fetch(dossier + '/formes.bin').then(r => new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())]), B = new Uint8Array(t), O = {};
  const lire = (o, n, k, signe) => { const d = signe ? new Int16Array(n) : new Uint16Array(n); for (let i = 0; i < n; i++) { const z = B[o + i] | B[o + n + i] << 8; d[i] = (i >= k ? d[i - k] : 0) + (z & 1 ? ~(z >> 1) : z >> 1); } return d; };
  for (const [nom, l] of Object.entries(J)) O[nom] = l.map(r => { const n = r.nv * 3, P = lire(r.o, n, 3, true), N = lire(r.o + n * 2, n, 3, true), I = lire(r.o + n * 4, r.ni, 1, false), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(P, v => v / 32767 * r.m), 3)); g.setAttribute('normal', new THREE.BufferAttribute(Float32Array.from(N, v => v / 32767), 3)); g.setIndex(new THREE.BufferAttribute(I, 1)); if (r.a) { const o = r.o + n * 4 + r.ni * 2, c = new Uint8Array(n); for (let v = 0; v < r.nv; v++) c[v * 3] = c[v * 3 + 1] = c[v * 3 + 2] = B[o + v]; g.setAttribute('color', new THREE.BufferAttribute(c, 3, true)); } return [r.mat, g]; }); return (LUS[dossier] = O);
}
export const chargerBijoux = async () => { VOL = await lireVolumes('bijoux'); };
const vol = (nom, k, f = g => g) => VOL[nom].map(([q, g]) => [f(g.clone()), k[q] || k.m]);
const miroir = g => { g.scale(-1, 1, 1); const i = g.index, n = g.attributes.normal; for (let q = 0; q < i.count; q += 3) { const a = i.getX(q); i.setX(q, i.getX(q + 1)); i.setX(q + 1, a); } n.needsUpdate = true; return g; };
const lier = (f, n, pose) => { const L = long(f, 800), pas = L.total / n, l = [], z = V(0, 0, 1); for (let i = 0; i < n; i++) { const t = L.t((i + .5) * pas), p = f(t), d = f((t + .001) % 1).sub(f((t + .999) % 1)).normalize(), q = new THREE.Matrix4().makeBasis(d, z.clone().cross(d), z).setPosition(p); l.push(...pose(i, q, p, d)); } return l; };
const BIJOUX = {
  liquide: k => vol('liquide', k), duo: k => vol('duo', k), sceau: k => vol('sceau', k), ressort: k => vol('ressort', k),
  cuffs: k => [...vol('cuff', k, g => g.rotateY(.62).translate(-9, 0, 0)), ...vol('cuff2', k, g => g.rotateY(.62).translate(9.5, -1, 0))],
  houle: k => [...vol('houle', k, g => g.rotateY(.18).translate(-15, 0, 0)), ...vol('houle', k, g => miroir(g).rotateY(-.18).translate(15, 0, 0))],
  coulee: k => [...vol('coulee', k, g => g.rotateY(.35).translate(-11, 0, 0)), ...vol('coulee', k, g => miroir(g).rotateY(-.35).translate(11, 0, 0))],
  manchette: k => vol('manchette', k),
  chaine: k => lier(ovale(30.5, 26), 13, (i, q) => { const e = i % 2, g = VOL[e ? 'maillonbrut' : 'maillon'][0][1].clone(); return [[g.scale(e ? .74 : .72, e ? .74 : .74, .78).rotateX(e ? 1.02 : -.50).applyMatrix4(q), e ? k.n : k.m]]; }),
  charms: k => { const f = ovale(27, 22.5), n = 34, L = long(f, 800), pas = L.total / n, m = fil(t => { const a = t * 2 * PI, c = Math.cos(a), s = Math.sin(a); return V((pas * .5 + .95) * Math.sign(c) * Math.abs(c) ** .7, 2.5 * Math.sign(s) * Math.abs(s) ** .7, 0); }, .82, 44, 12, true), l = lier(f, n, (i, q) => [[m.clone().rotateX(i % 2 ? 1.05 : -.52).applyMatrix4(q), k.m]]);
    const pend = [['piece', -2.72, 1], ['perleb', -2.24, 1.04], ['cadenas', -1.80, 1.06], ['galet', -1.32, 1.02], ['coeur', -.88, 1.12], ['perleb', -.42, .82]]; for (const [nom, a, e] of pend) { const p = V(27 * Math.cos(a), 22.5 * Math.sin(a), 0), d = V(Math.cos(a) * .62, Math.sin(a) * .62 - .38, 0).normalize(), r = Math.atan2(d.x, -d.y); l.push(...vol(nom, k, g => g.scale(e, e, e).translate(0, -2.1, 0).rotateZ(r).translate(p.x, p.y, nom === 'piece' ? 1.2 : .6))); }
    l.push([fil(t => { const a = t * 2 * PI; return V(3.4 * Math.cos(a), 22.5 + 1.2 + 3.4 * Math.sin(a), 0); }, .8, 60, 14, true), k.m], [balai(t => ({ p: V(mix(-6.4, 6.4, t), 22.5 + 5.4, 0), n: V(0, 1, 0), b: V(0, 0, 1) }), (t, a) => { const q = 1.05 * Math.sqrt(borne(1 - (2 * t - 1) ** 10, .001, 1)); return [q * Math.cos(a), q * Math.sin(a)]; }, 40, 20, false), k.m]); return l; }
};
/* ---------- lunettes ---------- */
const verreForme = { // demi-largeur, demi-hauteur, arrondi, retouche (angle, x, y)
  panto: [23.5, 21.5, 2.15, (x, y) => [x * (1 + .055 * (y / 21)), y]], carre: [25.5, 19.5, 3.4, (x, y) => [x * (1 + .06 * (y / 19)), y]], rond: [22.5, 22, 2, (x, y) => [x, y]], pilote: [27, 23, 2.35, (x, y, s) => [x * (1 + .13 * (y / 23)) + s * -.06 * (y - 23), y * (y < 0 ? 1 + .05 * s * x / 27 : .93)]],
  bandeau: [27.5, 17.5, 4.2, (x, y, s) => [x * (1 + .05 * (y / 17)), y + s * x * .03]], ovale: [26, 16.5, 2.3, (x, y, s) => [x, y + s * x * .06]]
};
const contour = (nom, cx, s, n = 128) => { const [a, b, k, f] = verreForme[nom]; return Array.from({ length: n }, (_, i) => { const t = i / n * 2 * PI, c = Math.cos(t), q = Math.sin(t), x = a * Math.sign(c) * Math.abs(c) ** (2 / k), y = b * Math.sign(q) * Math.abs(q) ** (2 / k), r = f(x * 1, y, 1); return V2(s * (cx + r[0]), r[1]); }); };
const reech = (p, n) => { const L = [0]; for (let i = 0; i < p.length; i++) L.push(L[i] + p[i].distanceTo(p[(i + 1) % p.length])); const T = L.at(-1), o = []; let j = 0; for (let i = 0; i < n; i++) { const s = i / n * T; while (L[j + 1] < s) j++; o.push(p[j].clone().lerp(p[(j + 1) % p.length], (s - L[j]) / (L[j + 1] - L[j] || 1))); } return o; };
const poli = (p, k) => { for (let r = 0; r < k; r++) p = p.map((q, i) => q.clone().multiplyScalar(.5).addScaledVector(p[(i + 1) % p.length], .25).addScaledVector(p.at(i - 1), .25)); return p; };
const aire = p => p.reduce((a, q, i) => { const r = p[(i + 1) % p.length]; return a + q.x * r.y - r.x * q.y; }, 0) / 2;
const dseg = (x, y, a, b) => { const dx = b.x - a.x, dy = b.y - a.y, t = borne(((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(x - a.x - t * dx, y - a.y - t * dy); };
const dpoly = (x, y, p) => { let d = 1e9, dans = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[i], b = p[j]; d = Math.min(d, dseg(x, y, a, b)); if (a.y > y !== b.y > y && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x) dans = !dans; } return dans ? -d : d; };
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k / 4; };
// contour extérieur de la face : cercles, pont et tenons fondus ensemble, puis suivi de la ligne zéro
function silhouette(d, W, H) {
  const h = .8, nx = Math.ceil(2 * W / h), ny = Math.ceil(2 * H / h), F = new Float32Array((nx + 1) * (ny + 1)); for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) F[j * (nx + 1) + i] = d(-W + i * h, -H + j * h);
  const S = new Map(), f = (i, j) => F[j * (nx + 1) + i], pt = (i, j, c) => { const [a, b, u, v] = [[i, j, i + 1, j], [i + 1, j, i + 1, j + 1], [i, j + 1, i + 1, j + 1], [i, j, i, j + 1]][c], A = f(a, b), B = f(u, v), t = A / (A - B); return { k: `${a},${b},${u},${v}`, p: V2(-W + (a + (u - a) * t) * h, -H + (b + (v - b) * t) * h) }; };
  const cas = { 1: [[3, 0]], 2: [[0, 1]], 3: [[3, 1]], 4: [[1, 2]], 5: [[3, 2], [1, 0]], 6: [[0, 2]], 7: [[3, 2]], 8: [[2, 3]], 9: [[2, 0]], 10: [[0, 3], [2, 1]], 11: [[2, 1]], 12: [[1, 3]], 13: [[1, 0]], 14: [[0, 3]] };
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const n = (f(i, j) < 0) + 2 * (f(i + 1, j) < 0) + 4 * (f(i + 1, j + 1) < 0) + 8 * (f(i, j + 1) < 0); for (const [a, b] of cas[n] || []) { const A = pt(i, j, a), B = pt(i, j, b); S.set(A.k, { p: A.p, s: B.k }); } }
  let mieux = []; const vu = new Set(); for (const k0 of S.keys()) { if (vu.has(k0)) continue; const l = []; let k = k0; while (S.has(k) && !vu.has(k)) { vu.add(k); l.push(S.get(k).p); k = S.get(k).s; } if (l.length > mieux.length) mieux = l; } return poli(reech(mieux, 460), 3);
}
// plaque à bords arrondis : une ligne extérieure, des trous
export function plaque(ext, trous, T, r, k = 7) {
  const P = [], N = [], I = [], lignes = [aire(ext) > 0 ? ext : ext.slice().reverse(), ...trous.map(t => (aire(t) < 0 ? t : t.slice().reverse()))], prof = []; for (let i = 0; i <= k; i++) { const a = -PI / 2 + i / k * PI / 2; prof.push([r * (1 - Math.cos(a)), -T / 2 + r + r * Math.sin(a), Math.cos(a), Math.sin(a)]); } for (let i = 0; i <= k; i++) { const a = i / k * PI / 2; prof.push([r * (1 - Math.cos(a)), T / 2 - r + r * Math.sin(a), Math.cos(a), Math.sin(a)]); }
  const bords = lignes.map(l => { const m = l.length, no = l.map((_, i) => { const a = l.at(i - 1), b = l[(i + 1) % m]; return V2(b.y - a.y, a.x - b.x).normalize(); }), d = P.length / 3; for (const [o, z, c, s] of prof) l.forEach((q, i) => { P.push(q.x - no[i].x * o, q.y - no[i].y * o, z); N.push(no[i].x * c, no[i].y * c, s); }); for (let j = 0; j < prof.length - 1; j++) for (let i = 0; i < m; i++) { const a = d + j * m + i, b = d + j * m + (i + 1) % m; I.push(a, b, a + m, b, b + m, a + m); } return l.map((q, i) => V2(q.x - no[i].x * r, q.y - no[i].y * r)); });
  const tri = THREE.ShapeUtils.triangulateShape(bords[0], bords.slice(1)), plats = bords.flat(); for (const s of [1, -1]) { const d = P.length / 3; for (const q of plats) { P.push(q.x, q.y, s * T / 2); N.push(0, 0, s); } for (const [a, b, c] of tri) s > 0 ? I.push(d + a, d + b, d + c) : I.push(d + a, d + c, d + b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
}
const COURBE = 430, courber = g => { const p = g.attributes.position, n = g.attributes.normal, v = V(); for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, p.getZ(i) - x * x / 2 / COURBE); v.set(n.getX(i) + n.getZ(i) * x / COURBE, n.getY(i), n.getZ(i)).normalize(); n.setXYZ(i, v.x, v.y, v.z); } return g; };
const uvPos = g => { const p = g.attributes.position, u = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { u[i * 2] = p.getX(i) / 74 + .13; u[i * 2 + 1] = (p.getY(i) + p.getZ(i)) / 74 + .31; } g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); return g; };
const verreG = l => { const c = l.reduce((a, q) => a.add(q), V2(0, 0)).divideScalar(l.length), P = [c.x, c.y, 1.5], I = [], R = 8, m = l.length, sens = aire(l) > 0; for (let r = 1; r <= R; r++) for (const q of l) P.push(mix(c.x, q.x, r / R), mix(c.y, q.y, r / R), 1.5 * (1 - (r / R) ** 2)); for (let i = 0; i < m; i++) { const j = (i + 1) % m; I.push(0, 1 + i, 1 + j); for (let r = 0; r < R - 1; r++) { const a = 1 + r * m + i, b = 1 + r * m + j; I.push(a, a + m, b, b, a + m, b + m); } } if (!sens) for (let k = 0; k < I.length; k += 3) [I[k], I[k + 1]] = [I[k + 1], I[k]]; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return courber(g); };
const branche = (l0, h, e, bout) => { const L = 142, coude = .70, f = t => { const s = t * L, c = coude * L; if (s < c) return V(0, 0, -s); const u = (s - c) / (L - c), a = u * .72; return V(-1.2 * u * u, -(L - c) * (1 - Math.cos(a)) / .72 * 1.25, -c - (L - c) * Math.sin(a) / .72); }; return balai(t => { const d = f(Math.min(1, t + .004)).sub(f(Math.max(0, t - .004))).normalize(), n = V(1, 0, 0), b = d.clone().cross(n).normalize(); return { p: f(t), n, b }; }, (t, a) => { const [c, s] = sup(a, .5), fin = Math.sqrt(borne(1 - Math.max(0, (t - .965) / .035) ** 2, .003, 1)); return [e(t) / 2 * c * Math.max(.4, fin), h(t) / 2 * s * fin]; }, 90, 28, false); };
function lunettes(p, c, M) {
  const [mon, ver] = p.mat[c], n = p.forme, metal = p.metal, a = verreForme[n][0], pont = p.pont, cx = pont / 2 + a, gR = new THREE.Group(), face = new THREE.Group(), add = (g, m, o = face) => { const x = new THREE.Mesh(g, M[m]); o.add(x); return x; }; let hx, hy, hz;
  const L1 = contour(n, cx, 1), L2 = contour(n, cx, -1);
  if (metal) { hy = p.tenon; const bord = Math.max(...L1.filter(q => Math.abs(q.y - hy) < 2).map(q => q.x)); hx = bord + 4.6;
    for (const l of [L1, L2]) { const c3 = new THREE.CatmullRomCurve3(l.map(q => V(q.x, q.y, -q.x * q.x / 2 / COURBE)), true, 'centripetal'); add(fil(t => c3.getPoint(t % 1), .95, 200, 14, true), mon); }
    const xi = y => Math.min(...L1.filter(q => Math.abs(q.y - y) < 2).map(q => q.x)), arc = (y, m) => { const x = xi(y); add(fil(t => V(mix(-x, x, t), y + m * Math.sin(t * PI), .5 * Math.sin(t * PI)), 1.05, 40, 14, false), mon); }; arc(p.arc[0], 2.6); if (p.arc[1]) arc(p.arc[1], .6);
    for (const s of [-1, 1]) { hz = -hx * hx / 2 / COURBE; const z1 = hz - 3; add(fil(t => { const u = lisse(t); return V(s * mix(bord - .3, hx, Math.min(1, u * 1.5)), hy, mix(hz + .6, z1, lisse(borne(u * 1.7 - .7, 0, 1)))); }, 1.15, 40, 14, false), mon);
      const xn = xi(-5); add(fil(t => V(s * mix(xn + .4, xn - 2.4, Math.sin(t * PI / 2)), mix(-4, -7, t), -5.5 * Math.sin(t * PI * .62)), .5, 24, 8, false), mon); add(boule(1, 0, 0, 0, [1.3, 4.6, 2.7]).rotateZ(-s * .24).rotateY(s * .7).translate(s * (xn - 3), -8, -5.4), 'plaquette'); }
  } else { hy = p.tenon; const jante = p.jante, bord = Math.max(...L1.filter(q => Math.abs(q.y - hy) < 2.5).map(q => q.x)); hx = bord + jante + 2.6; const A = L1.filter((_, i) => i % 2 === 0), seg = (x, y, x0, y0, x1, y1, r) => dseg(x, y, V2(x0, y0), V2(x1, y1)) - r;
    const d = (x, y) => { const X = Math.abs(x); let v = dpoly(X, y, A) - jante * (1 + .22 * borne(y / 20, -1, 1)); v = smin(v, seg(X, y, 0, p.arc[0], pont / 2 + 1, p.arc[0] - 1, 3.1), 7); return smin(v, seg(X, y, bord, hy, hx, hy, 3.5), 5); };
    const ext = silhouette(d, hx + 9, verreForme[n][1] + jante + 6); add(uvPos(courber(plaque(ext, [reech(L1, 180), reech(L2, 180)], 4.2, 1.35))), mon); hz = -hx * hx / 2 / COURBE;
    for (const s of [-1, 1]) add(boule(1, 0, 0, 0, [2.0, 5.2, 3]).rotateZ(-s * .3).rotateY(s * .55).translate(s * (pont / 2 - 2.6 + 1.2), -6.4, -2.6), mon); // plaquettes dans la masse
    for (const s of [-1, 1]) for (const u of [-1.1, 1.1]) add(boule(.62, s * (hx - 3.2 + 0), hy + u * 1.3, hz + 2.15 + (hx * hx - (hx - 3.2) ** 2) / 2 / COURBE, [1, 1, .35]), 'argent'); }
  for (const l of [L1, L2]) { const v = add(verreG(l.map((q, i) => { const o = l.at(i - 1), r = l[(i + 1) % l.length], w = V2(r.y - o.y, o.x - r.x).normalize().multiplyScalar(aire(l) > 0 ? .35 : -.35); return q.clone().add(w); })), ver); v.renderOrder = 3; v.userData.verre = true; }
  const bras = []; for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(s * (hx - (metal ? 0 : 2.2)), hy, hz - (metal ? 3 : 2)); if (metal) { add(branche(0, t => mix(2.4, 1.9, t), () => 1.25), mon, g); const e = branche(0, t => t < .66 ? .3 : mix(2.2, 5.4, lisse(borne((t - .66) / .3, 0, 1))), t => t < .66 ? .2 : mix(1.6, 2.7, lisse(borne((t - .66) / .12, 0, 1)))); add(uvPos(e), p.embout[c], g); } else add(uvPos(branche(0, t => mix(7, 4.4, lisse(borne(t / .45, 0, 1))) + 2.4 * lisse(borne((t - .72) / .28, 0, 1)), t => mix(3.6, 2.9, t))), mon, g); g.userData.s = s; face.add(g); bras.push(g); }
  gR.add(face); const plier = f => bras.forEach(b => { const s = b.userData.s; b.rotation.y = s * f * (s > 0 ? 1.52 : 1.60); b.position.z = hz - (metal ? 3 : 2) - (s < 0 ? 4.4 * f : 0); }); plier(1); gR.userData = { plier, demi: [hx + 2, verreForme[n][1] + 5] }; return gR;
}
/* Un modèle : groupe centré, en mètres. dims : demi-largeur et demi-hauteur utiles pour le cadrage. */
export function modele(p, c, M) {
  const g = new THREE.Group(); let int;
  if (p.lunettes) { int = lunettes(p, c, M); } else { int = new THREE.Group(); const [m, n, x] = p.mat[c]; for (const [geo, ma] of BIJOUX[p.forme]({ m: M[m], n: M[n || m], s: M[x], p: M.perle })) int.add(new THREE.Mesh(geo, ma)); }
  const b = new THREE.Box3().setFromObject(int), m = b.getCenter(V()), t = b.getSize(V()); int.position.sub(p.lunettes ? V(0, 0, 0) : m); g.add(int); g.scale.setScalar(.001); g.traverse(o => { if (o.isMesh) { o.castShadow = !o.userData.verre; o.receiveShadow = false; } });
  g.userData = { plier: int.userData.plier, demi: (int.userData.demi || [t.x / 2, t.y / 2]).map(v => v * .001), prof: t.z * .0005, bas: (b.min.y - m.y) * .001 }; return g;
}
