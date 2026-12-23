/* Les matières des présentoirs : pierre grise, noyer fumé, cuir, acier. Dessinées ici, aucune photo. Ni beige ni jaune (Vincent, 23/12/2026). */
import * as THREE from 'three';
const alea = g => () => ((g = Math.imul(g ^ g >>> 15, 1 | g), g = g + Math.imul(g ^ g >>> 7, 61 | g) ^ g, (g ^ g >>> 14) >>> 0) / 4294967296);
const bruit = (n, r) => { const a = Array.from({ length: n }, r); return t => { t = (t % 1 + 1) % 1 * n; const i = t | 0, f = t - i, s = f * f * (3 - 2 * f); return a[i] * (1 - s) + a[(i + 1) % n] * s; }; };
const toile = (n, f) => { const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), d = x.createImageData(n, n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const [r, g, b] = f(i / n, j / n), p = (j * n + i) * 4; d.data[p] = r; d.data[p + 1] = g; d.data[p + 2] = b; d.data[p + 3] = 255; } x.putImageData(d, 0, 0); return [c, x]; };
const texture = (c, k = 1) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.setScalar(k); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
export function nobles(eclaire, clair = false) { // clair : garniture gris perle (lunettes), sinon vert sapin (bijoux)
  const r = alea(71), w1 = bruit(5, r), w2 = bruit(9, r), b1 = bruit(7, r), b2 = bruit(23, r), b3 = bruit(61, r), b4 = bruit(190, r), l1 = bruit(4, r);
  // pierre : des lits horizontaux un peu ondulés, quelques petits creux allongés
  const [cp, xp] = toile(1024, (u, v) => { const y = v + (w1(u) - .5) * .035 + (w2(u) - .5) * .012, k = (b1(y) - .5) * 13 + (b2(y) - .5) * 11 + (b3(y) - .5) * 8 + (b4(y) - .5) * 6 + (l1(u) - .5) * 7 + (r() - .5) * 11; return [188 + k, 190 + k, 193 + k]; });
  for (let i = 0; i < 420; i++) { const x = r() * 1024, y = r() * 1024, l = 2 + r() ** 3 * 22, h = .8 + r() * 1.9; xp.fillStyle = `rgba(${84 + r() * 26 | 0},${86 + r() * 26 | 0},${90 + r() * 26 | 0},${.22 + r() * .34})`; xp.beginPath(); xp.ellipse(x, y, l, h, (r() - .5) * .12, 0, 7); xp.fill(); }
  // noyer : fil vertical, veines sombres espacées, pores courts
  const f1 = bruit(11, r), f2 = bruit(37, r), f3 = bruit(140, r), f4 = bruit(3, r), f5 = bruit(6, r), [cn, xn] = toile(1024, (u, v) => { const x = u + (f4(v) - .5) * .05 + (f5(v) - .5) * .018, k = (f1(x) - .5) * 34 + (f2(x) - .5) * 26 + (f3(x) - .5) * 16 + (r() - .5) * 5; return [57 + k * .62, 46 + k * .52, 40 + k * .46]; });
  for (let i = 0; i < 2600; i++) { xn.fillStyle = `rgba(16,12,10,${.10 + r() * .24})`; xn.fillRect(r() * 1024, r() * 1024, 1, 6 + r() * 26); }
  const [cc] = toile(512, () => { const v = 236 + (r() - .5) * 26 - (r() < .05 ? 18 : 0); return [v, v, v]; });
  return {
    pierre: eclaire({ color: new THREE.Color(.92, .92, .92), roughness: .72, map: texture(cp, 1 / .85) }), noyer: eclaire({ color: new THREE.Color(.90, .90, .90), roughness: .36, map: texture(cn, 1 / .55) }),
    cuir: eclaire({ color: clair ? new THREE.Color(.185, .193, .205) : new THREE.Color(.0155, .046, .033), roughness: .66, map: texture(cc, 1 / .05) }), ecrin: eclaire({ color: clair ? new THREE.Color(.035, .036, .038) : new THREE.Color(.0075, .0195, .0145), roughness: .74, map: texture(cc, 1 / .06) }), acier: eclaire({ color: new THREE.Color(.78, .785, .79), metalness: 1, roughness: .24 }), brosse: eclaire({ color: new THREE.Color(.66, .665, .672), metalness: 1, roughness: .40 }) };
}
/* une texture en vraies dimensions, quelle que soit la forme : on projette selon la face */
export const enMetres = (g, tourne) => { const q = g.index ? g.toNonIndexed() : g, p = q.attributes.position, n = q.attributes.normal, uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.abs(n.getX(i)), b = Math.abs(n.getY(i)), c = Math.abs(n.getZ(i)); let u, v; if (b > a && b > c) { u = x; v = z; } else if (a > c) { u = z + .31; v = y; } else { u = x; v = y; } uv[i * 2] = tourne ? v : u; uv[i * 2 + 1] = tourne ? u : v; } q.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return q; };
/* un bloc aux angles adoucis vus de dessus, face avant lisse ou cannelée */
export const bloc = (l, h, p, r, x, y, z, flute = 0, biseau = .003) => { const s = new THREE.Shape(), a = l / 2 - r, b = p / 2 - r; s.moveTo(a + r, b); s.absarc(a, b, r, 0, Math.PI / 2); s.absarc(-a, b, r, Math.PI / 2, Math.PI); s.absarc(-a, -b, r, Math.PI, 1.5 * Math.PI);
  if (flute) { const n = Math.round(2 * a / flute), k = 9; for (let i = 0; i < n * k; i++) { const t = i / k; s.lineTo(-a + 2 * a * t / n, -b - r - Math.abs(Math.sin(t * Math.PI)) * flute * .30 + flute * .02); } } s.absarc(a, -b, r, 1.5 * Math.PI, 2 * Math.PI);
  return new THREE.ExtrudeGeometry(s, { depth: h - 2 * biseau, bevelEnabled: biseau > 0, bevelThickness: biseau, bevelSize: biseau, bevelOffset: -biseau, bevelSegments: 3, curveSegments: 12 }).rotateX(Math.PI / 2).rotateY(flute ? Math.PI : 0).translate(x, y + h / 2 - biseau, z); };
