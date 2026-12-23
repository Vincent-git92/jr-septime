// Lumière d'un décor : tirage de rayons, 4 rebonds, une carte par paroi. node outils/lumiere.mjs <décor>   (depuis galerie/, environ une minute)
// Sortie : lumiere/<décor>.json et lumiere/<décor>.bin (RGB, racine carrée).
import { writeFileSync, mkdirSync } from 'node:fs'; import { PLANS } from '../plans.js';
const NOM = process.argv[2], plan = PLANS[NOM], OUT = new URL('../lumiere/', import.meta.url).pathname; mkdirSync(OUT, { recursive: true });
const { S, FEN, bande, ouvert } = plan, FENTE = plan.fente || [0, -99], { ciel: CIEL, jour: JOUR, soleil: SOLEIL } = plan.lampe;
const dl = Math.hypot(...plan.soleil), D = plan.soleil.map(v => v / dl);
const RZ = -1.5, B = [];  // obstacles : vêtements sur le portant, chaussures au sol
let x = -2.62; for (const [l, h] of [[.60, 1.08], [.56, .68], [.57, .70], [.585, .80], [.70, .72], [.37, 1.06], [.383, .95]]) { B.push([x, 1.74 - h, RZ - .05, x + l, 1.74, RZ + .06, .22]); x += l + .16; }
B.push([1.24, 0, -1.56, 1.56, .11, -1.28, .02], ...plan.boites);
const A = plan.lampe;
const P = { sol: [100, 118], plaf: [50, 59], fond: [100, 44], avant: [50, 22], gauche: [118, 44], droite: [118, 44] };
const L = {}; for (const k in P) L[k] = new Float32Array(P[k][0] * P[k][1] * 3);
const pt = (k, u, v) => k === 'sol' ? [-S.x + u * 2 * S.x, 0, S.z0 + v * (S.z1 - S.z0)] : k === 'plaf' ? [-S.x + u * 2 * S.x, S.h, S.z0 + v * (S.z1 - S.z0)] : k === 'fond' ? [-S.x + u * 2 * S.x, v * S.h, S.z0] : k === 'avant' ? [-S.x + u * 2 * S.x, v * S.h, S.z1] : k === 'gauche' ? [-S.x, v * S.h, S.z0 + u * (S.z1 - S.z0)] : [S.x, v * S.h, S.z0 + u * (S.z1 - S.z0)];
const N = { sol: [0, 1, 0], plaf: [0, -1, 0], fond: [0, 0, 1], avant: [0, 0, -1], gauche: [1, 0, 0], droite: [-1, 0, 0] };
const boite = (o, d, tm) => { let r = null; for (const b of B) { let t0 = 1e-4, t1 = tm, ax = 0, ok = true; for (let i = 0; i < 3; i++) { const inv = 1 / d[i]; let a = (b[i] - o[i]) * inv, c = (b[i + 3] - o[i]) * inv; if (a > c) { const q = a; a = c; c = q; } if (a > t0) { t0 = a; ax = i; } if (c < t1) t1 = c; if (t0 > t1) { ok = false; break; } } if (ok && t0 > 1e-3) { tm = t0; r = [t0, ax, b[6]]; } } return r; };
const soleil = (p, n) => { const c = -(n[0] * D[0] + n[1] * D[1] + n[2] * D[2]); if (c <= 0) return 0; const tx = (p[0] + S.x) / D[0], y = p[1] - D[1] * tx, z = p[2] - D[2] * tx; let t = tx; if (ouvert) { if (y < S.h || p[2] - D[2] * (S.h - p[1]) / -D[1] > S.z1) return 0; t = (S.h - p[1]) / -D[1]; } else if (!FEN.some(f => z > f[0] && z < f[1] && y > f[2] && y < f[3])) return 0; return boite([p[0] + n[0] * .004, p[1] + n[1] * .004, p[2] + n[2] * .004], [-D[0], -D[1], -D[2]], t) ? 0 : c; };
const lire = (k, u, v, o) => { const [w, h] = P[k], a = L[k]; let fx = u * w - .5, fy = v * h - .5; const x0 = Math.max(0, Math.min(w - 1, Math.floor(fx))), y0 = Math.max(0, Math.min(h - 1, Math.floor(fy))), x1 = Math.min(w - 1, x0 + 1), y1 = Math.min(h - 1, y0 + 1); fx = Math.max(0, Math.min(1, fx - x0)); fy = Math.max(0, Math.min(1, fy - y0)); for (let c = 0; c < 3; c++) o[c] = (a[(y0 * w + x0) * 3 + c] * (1 - fx) + a[(y0 * w + x1) * 3 + c] * fx) * (1 - fy) + (a[(y1 * w + x0) * 3 + c] * (1 - fx) + a[(y1 * w + x1) * 3 + c] * fx) * fy; };
const tmp = [0, 0, 0];
function luminance(o, d, sortie) {
  const tx = d[0] > 0 ? (S.x - o[0]) / d[0] : (-S.x - o[0]) / d[0], ty = d[1] > 0 ? (S.h - o[1]) / d[1] : -o[1] / d[1], tz = d[2] > 0 ? (S.z1 - o[2]) / d[2] : (S.z0 - o[2]) / d[2];
  let t = Math.min(tx, ty, tz), k = t === tx ? (d[0] > 0 ? 'droite' : 'gauche') : t === ty ? (d[1] > 0 ? 'plaf' : 'sol') : (d[2] > 0 ? 'avant' : 'fond'); const b = boite(o, d, t);
  if (b) { const p = [o[0] + d[0] * b[0], o[1] + d[1] * b[0], o[2] + d[2] * b[0]], n = [0, 0, 0]; n[b[1]] = d[b[1]] > 0 ? -1 : 1; const s = soleil(p, n); for (let c = 0; c < 3; c++) sortie[c] = b[2] * (SOLEIL[c] * s / Math.PI + (NOM === 'galerie' ? .55 : ambiance)); return; }
  const p = [o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t];
  if (k === 'gauche' && FEN.some(f => p[2] > f[0] && p[2] < f[1] && p[1] > f[2] && p[1] < f[3])) { sortie[0] = CIEL[0]; sortie[1] = CIEL[1]; sortie[2] = CIEL[2]; return; }
  if (k === 'plaf' && ouvert) { const h = Math.max(0, d[1]); for (let c = 0; c < 3; c++) sortie[c] = CIEL[c] * (1.25 - .45 * h); return; }
  if (k === 'plaf' && bande && p[2] > bande[2] && p[2] < bande[3] && p[0] > bande[0] && p[0] < bande[1]) { sortie[0] = bande[4][0]; sortie[1] = bande[4][1]; sortie[2] = bande[4][2]; return; }
  if (k === 'plaf' && p[2] < FENTE[1]) { sortie[0] = JOUR[0]; sortie[1] = JOUR[1]; sortie[2] = JOUR[2]; return; }
  const u = k === 'gauche' || k === 'droite' ? (p[2] - S.z0) / (S.z1 - S.z0) : (p[0] + S.x) / (2 * S.x), v = k === 'sol' || k === 'plaf' ? (p[2] - S.z0) / (S.z1 - S.z0) : p[1] / S.h;
  lire(k, u, v, tmp); const s = soleil(p, N[k]), a = k === 'sol' ? A.sol : k === 'plaf' ? A.plaf : A[k] || A.mur; for (let c = 0; c < 3; c++) sortie[c] = a[c] * (tmp[c] + SOLEIL[c] * s / Math.PI);
}
const R = bande ? [400, 900, 1600, 3600] : [256, 400, 900, 1600]; const o3 = [0, 0, 0]; let ambiance = .4;
for (let it = 0; it < 4; it++) { const M = {}; for (const k in P) { const [w, h] = P[k], a = new Float32Array(w * h * 3), n = N[k], q = Math.round(Math.sqrt(R[it])); const t1 = n[0] ? [0, 1, 0] : [1, 0, 0], t2 = [n[1] * t1[2] - n[2] * t1[1], n[2] * t1[0] - n[0] * t1[2], n[0] * t1[1] - n[1] * t1[0]];
    for (let y = 0; y < h; y++) for (let xx = 0; xx < w; xx++) { const p = pt(k, (xx + .5) / w, (y + .5) / h).map((v, i) => v + n[i] * .004); let r = 0, g = 0, b = 0; for (let i = 0; i < q; i++) for (let j = 0; j < q; j++) { const e = (i + Math.random()) / q, f = 2 * Math.PI * (j + Math.random()) / q, sr = Math.sqrt(e), cz = Math.sqrt(1 - e), cx = sr * Math.cos(f), cy = sr * Math.sin(f); const d = [t1[0] * cx + t2[0] * cy + n[0] * cz, t1[1] * cx + t2[1] * cy + n[1] * cz, t1[2] * cx + t2[2] * cy + n[2] * cz]; for (let z = 0; z < 3; z++) if (Math.abs(d[z]) < 1e-7) d[z] = 1e-7; luminance(p, d, o3); r += Math.min(o3[0], 32); g += Math.min(o3[1], 32); b += Math.min(o3[2], 32); } const m = q * q, id = (y * w + xx) * 3; a[id] = r / m; a[id + 1] = g / m; a[id + 2] = b / m; } M[k] = a; } Object.assign(L, M); let s = 0, q = 0; for (const k in L) { for (const v of L[k]) s += v; q += L[k].length; } ambiance = s / q; }
let max = 0; for (const k in L) { const [w, h] = P[k], a = L[k], b = a.slice(); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let c = 0; c < 3; c++) { let s = 0, q = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const X = x + i, Y = y + j; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const g = (i ? 1 : 2) * (j ? 1 : 2); s += b[(Y * w + X) * 3 + c] * g; q += g; } a[(y * w + x) * 3 + c] = s / q; } for (const v of a) max = Math.max(max, v); }
const m = {}; const buf = []; let off = 0; for (const k in L) { m[k] = [...P[k], off]; const u = Uint8Array.from(L[k], v => Math.round(Math.sqrt(v / max) * 255)); buf.push(u); off += u.length; }
writeFileSync(OUT + NOM + '.bin', Buffer.concat(buf)); writeFileSync(OUT + NOM + '.json', JSON.stringify({ max: +max.toFixed(4), cartes: m }));
const moy = k => { const a = L[k]; let s = 0; for (const v of a) s += v; return (s / a.length).toFixed(2); }; console.log(NOM, 'max', max.toFixed(2), Object.keys(L).map(k => k + ' ' + moy(k)).join(', '));
