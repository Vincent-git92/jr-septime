/* La salle : un décor (decors.js), le soleil en direct, le portant, les pièces en volume à partir de leur photo. */
import * as THREE from 'three';
import { construire, PLANS } from './decors.js';

const S = PLANS.galerie.S, UN = [1, 1, 1], RAIL = { y: 1.86, z: -1.5 }, MILIEU = -.265, SCENE = new THREE.Vector3(0, 1.98, 1.5);
const lisse = t => t * t * (3 - 2 * t), borne = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const vers = (a, b, l, dt) => b + (a - b) * Math.exp(-l * dt);

const top = n => { try { performance.mark('g-' + n); } catch { /* sans importance */ } };
// l'image s'allège si l'ordinateur peine, puis retente la pleine finesse quand il souffle, deux fois au plus
export const doseur = (max, min) => { let lents = 0, bons = 0, essais = 0; return (dt, f, rendu, cadrer) => { let n = f; if (dt > .022 && dt < .4) { bons = 0; if (++lents > 24 && f > min) { n = Math.max(min, f - .3); lents = -30; } } else { lents = Math.max(Math.min(lents + 1, 0), lents - .5); if (f < max && essais < 2 && ++bons > 700) { n = max; bons = 0; essais++; lents = -30; } } if (n !== f) { rendu.setPixelRatio(n); cadrer(); } return n; }; };
// une image complète avant d'ouvrir, même ce qui est hors du champ : tout est déjà sur la carte graphique au premier mouvement
export const chauffer = (rendu, scene, cam) => { const t = []; scene.traverse(o => { if (o.isMesh && o.frustumCulled) { o.frustumCulled = false; t.push(o); } }); rendu.render(scene, cam); for (const o of t) o.frustumCulled = true; };
export async function creerSalle({ toile, decor, marque, mur, encre, pieces, reduit, surChoix, surSurvol, surZoom, zone, rayon, langue, surTiroir }) {
  const petit = matchMedia('(pointer: coarse)').matches;
  const rendu = new THREE.WebGLRenderer({ canvas: toile, antialias: true, powerPreference: 'high-performance' });
  rendu.toneMapping = THREE.NeutralToneMapping; rendu.toneMappingExposure = 1.0;
  rendu.shadowMap.enabled = true; rendu.shadowMap.type = THREE.PCFShadowMap; rendu.shadowMap.autoUpdate = false;
  let finesse = Math.min(devicePixelRatio, petit ? 1.75 : 2); rendu.setPixelRatio(finesse); const doser = doseur(finesse, Math.min(finesse, petit ? 1 : 1.25));
  const scene = new THREE.Scene(); scene.background = new THREE.Color(.9, .92, .95);
  const cam = new THREE.PerspectiveCamera(38, 1, .01, 40);
  const aniso = Math.min(8, rendu.capabilities.getMaxAnisotropy());

  const image = u => new Promise((ok, non) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => non(new Error(u)); i.src = u; });
  const texture = async (u, srgb = true) => { const t = new THREE.Texture(await image(u)); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; t.needsUpdate = true; return t; };
  const carreau = t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const json = u => fetch(u).then(r => { if (!r.ok) throw new Error(u); return r.json(); });

  const mes = await json('mesures.json');
  // enduit : une variation très faible, pour que les murs ne soient pas lisses comme du plastique
  const platre = amp => { const n = 256, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), d = x.createImageData(n, n), g = r => { const a = Array.from({ length: r * r }, Math.random); return (u, v) => { u *= r; v *= r; const i = u | 0, j = v | 0, f = lisse(u - i), h = lisse(v - j), q = (m, o) => a[(o % r) * r + m % r]; return mix(mix(q(i, j), q(i + 1, j), f), mix(q(i, j + 1), q(i + 1, j + 1), f), h); }; }, o = [[4, .5], [11, .3], [37, .2], [96, .25]].map(([r, k]) => [g(r), k]);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { let v = 0; for (const [f, k] of o) v += f(i / n, j / n) * k; v = 246 + (v - .62) * amp; const p = (j * n + i) * 4; d.data[p] = d.data[p + 1] = d.data[p + 2] = v; d.data[p + 3] = 255; } x.putImageData(d, 0, 0);
    const t = carreau(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t; }, enduit = platre(16), lisseMur = platre(5);
  const poser = (g, m, ombre = [false, true]) => { const o = new THREE.Mesh(g, m); o.castShadow = ombre[0]; o.receiveShadow = ombre[1]; scene.add(o); return o; };
  const V = (x, y, z) => new THREE.Vector3(x, y, z), aEclairer = new Set(), outils = { rendu, texture, carreau, enduit, lisseMur, json, petit };

  /* ---------- soleil, portant : ils restent, le décor change autour. Les chaussures vont au sol, sous le portant : jamais sur un socle ---------- */
  const soleil = new THREE.DirectionalLight(new THREE.Color(1, .985, .962), 17); soleil.target.position.set(-1, 1, 0); scene.add(soleil, soleil.target);
  soleil.castShadow = true; soleil.shadow.mapSize.set(petit ? 2048 : 4096, petit ? 2048 : 4096); Object.assign(soleil.shadow.camera, { left: -9, right: 9, top: 8.5, bottom: -7, near: 1, far: 26 }); soleil.shadow.bias = -.0004; soleil.shadow.normalBias = .012; soleil.shadow.radius = 2.2;
  const acier = new THREE.MeshStandardMaterial({ color: 0x1b1b1c, metalness: .85, roughness: .38 }); aEclairer.add(acier);
  const tube = (a, b, r) => { const v = new THREE.Vector3().subVectors(b, a), g = new THREE.CylinderGeometry(r, r, v.length(), 20); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().normalize())); g.translate(...a.clone().add(b).multiplyScalar(.5).toArray()); return poser(g, acier, [true, false]); }, g0 = -2.95, g1 = 2.42;
  const barreP = tube(V(g0 - .1, RAIL.y, RAIL.z), V(g1 + .1, RAIL.y, RAIL.z), .0125), pieds = [g0, g1].flatMap(x => [tube(V(x, 0, RAIL.z), V(x, RAIL.y, RAIL.z), .0125), tube(V(x, .012, RAIL.z - .28), V(x, .012, RAIL.z + .28), .0125)]), tiges = [g0, g1].map(x => tube(V(x, RAIL.y, RAIL.z), V(x, 6, RAIL.z), .0055));  // sur pieds, ou suspendu au plafond

  /* ---------- décor ---------- */
  let D = null, nom = null, env = null, envMur = null, largeurNom = 1, hautNom = null, passage = 0; const objets = [], clair = c => c.r * .2126 + c.g * .7152 + c.b * .0722;
  // deux reflets : le vrai pour le décor, un neutre pour les vêtements, qui gardent leur couleur exacte devant un mur bleu ou rouge
  const reflets = () => { const vu = [...objets.map(o => o.groupe), D.miroir, ...(nom ? [nom] : [])], av = vu.map(o => o.visible), pm = new THREE.PMREMGenerator(rendu), prendre = () => pm.fromScene(scene, .015, .05, 30, { position: V(0, 1.35, .6) }); vu.forEach(o => { o.visible = false; }); rendu.shadowMap.needsUpdate = true;
    const vrai = prendre(), gris = D.neutre || new THREE.Color(.8, .79, .77), garde = D.murs.map(m => m.color.clone()); D.murs.forEach(m => m.color.copy(gris).multiplyScalar(m.userData.k || 1)); const ms = D.sol.material, cs = ms.color.clone(); if (D.solGris) ms.color.copy(D.solGris); const neutre = prendre(); ms.color.copy(cs); D.murs.forEach((m, a) => m.color.copy(garde[a])); pm.dispose(); vu.forEach((o, a) => { o.visible = av[a]; });
    env?.dispose(); envMur?.dispose(); env = neutre; envMur = vrai; for (const m of aEclairer) { m.envMap = env.texture; m.needsUpdate = true; } for (const m of D.aEnv) { m.envMap = envMur.texture; m.needsUpdate = true; } };
  await document.fonts.load('600 100px "Instrument Sans"');
  const lettres = async () => {
    const c = document.createElement('canvas'), W = petit ? 2048 : 4096, H = W * .3125, x = c.getContext('2d'), u = W / 4096; c.width = W; c.height = H; let t = 1040 * u; const pol = () => { x.font = `600 ${t}px "Instrument Sans", Helvetica, sans-serif`; if ('letterSpacing' in x) x.letterSpacing = `${-t * .052}px`; }; pol(); while (x.measureText(marque).width > W - 80 * u && t > 80 * u) { t -= 12 * u; pol(); }
    x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = '#fff'; x.fillText(marque, W / 2 - t * .026, H * .72); const p = D.nomEn;
    x.globalCompositeOperation = 'destination-over'; x.fillStyle = '#000'; x.fillRect(0, 0, W, H); if (p.peint) { const i = await image(p.peint), l = W * p.tuile[0] / 7.2, h = l * i.height / i.width; x.globalCompositeOperation = 'multiply'; for (let a = 0; a < W; a += l) for (let b = 0; b < H; b += h) x.drawImage(i, a, b, l + 1, h + 1); }
    const m = new THREE.CanvasTexture(c); m.anisotropy = aniso; if (nom) { nom.material.alphaMap?.dispose(); nom.material.dispose(); nom.geometry.dispose(); scene.remove(nom); }
    nom = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshStandardMaterial({ alphaMap: m, transparent: true, depthWrite: false, roughness: 1, lightMap: D.cartes.fond, lightMapIntensity: Math.PI })); nom.receiveShadow = true; nom.renderOrder = 1; nom.userData.ratio = H / W; scene.add(nom); placer();
  };
  const placer = () => { if (!nom) return; const l = 7.2 * Math.min(D.nomEn.k, largeurNom); nom.geometry.dispose(); nom.geometry = D.uvLum(new THREE.PlaneGeometry(l, l * nom.userData.ratio).translate(rayon ? 0 : MILIEU, hautNom ?? D.nomEn.y, S.z0 + .012), 'fond'); };
  const couleurs = () => { const c = mur ? new THREE.Color(mur) : D.defaut; for (const m of D.murs) m.color.copy(c).multiplyScalar(m.userData.k || 1); if (!D.fond) scene.background.copy(c).multiplyScalar(.42); nom.material.color.set(encre || (!D.encreFixe && clair(c) < .22 ? '#f4f1ea' : '#101010')); };
  const poserDecor = async n => {
    const jeton = ++passage, nv = await construire(n, outils); if (jeton !== passage) { nv.jeter(); return false; }
    if (D) { scene.remove(D.groupe); D.jeter(); } D = nv; scene.add(D.groupe); scene.background = D.fond || new THREE.Color();
    for (const o of pieds) o.visible = !D.suspendu; for (const o of tiges) o.visible = !!D.suspendu; acier.color.set(D.barre.color); acier.metalness = D.barre.metalness; acier.roughness = D.barre.roughness; soleil.intensity = D.plan.force; soleil.color.setRGB(...(D.plan.teinte || [1, .985, .962])); soleil.position.set(...D.plan.soleil).normalize().multiplyScalar(-14).add(V(-1, 1, 0)); rendu.toneMappingExposure = D.pose;
    await lettres(); couleurs(); reflets(); return true;
  };
  await poserDecor(decor); top('decor');
  // bijoux ou lunettes : la table à tiroirs prend la place du portant, dans le même lieu
  if (rayon) { scene.remove(barreP, ...pieds, ...tiges); const { creerVitrine } = await import('./vitrine.js'); return creerVitrine({ doser, chauffer, rayon, langue, pieces, toile, rendu, scene, cam, soleil, acier, aEclairer, objets, petit, reduit, zone, surChoix, surSurvol, surZoom, surTiroir, reflets, poserDecor, lettres, couleurs, S, decor: () => D, env: () => env, largeur: (x, y) => { largeurNom = x; hautNom = y; placer(); }, regler: x => { if ('mur' in x) mur = x.mur; if ('encre' in x) encre = x.encre; if ('marque' in x) marque = x.marque; } }); }

  /* ---------- pièces ---------- */
  const lire = async u => { const i = await image(u), c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0); return { w: i.width, h: i.height, d: x.getImageData(0, 0, i.width, i.height).data }; };
  // une étoffe sombre demande plus de lumière qu'une claire pour rester lisible à l'écran
  const regle = (l, cuir) => (cuir ? [.95, 2.6] : l < .06 ? [1.6, 4.6] : l < .3 ? [1.35, 2.2] : [1.12, 1.35]);
  const lum = c => c[0] * .2126 + c[1] * .7152 + c[2] * .0722;
  const crochet = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, -.17, -.006), V(0, -.075, 0), V(0, -.035, .012), V(0, -.004, .021), V(0, .018, .006), V(0, .012, -.015), V(0, -.008, -.02)]), 40, .0022, 8);
  let px = -2.62; const rien = new THREE.MeshBasicMaterial();
  // les deux moitiés se touchent au bord, et l'envers du tissu se voit de l'intérieur : de profil, plus de fente entre le devant et le dos
  async function piece(p, i) {
    const [t, h, mat, td] = await Promise.all([texture(`pieces/${p.img}.webp`), lire(`pieces/${p.img}-h.png`), texture(`matieres/${p.img}.webp`), p.dos ? texture(`pieces/${p.img}-dos.webp`).catch(() => null) : null]); carreau(mat); const M = mes[p.img], l = p.m * M.w / M.h, y0 = p.socle ? p.m : -.115;
    const fx = p.socle ? 120 : petit ? 80 : 104, fy = Math.round(fx * p.m / l * (p.socle ? 1.2 : .8)), H = (u, v) => { const x = borne(u * h.w - .5, 0, h.w - 1.001), y = borne(v * h.h - .5, 0, h.h - 1.001), a = x | 0, b = y | 0, f = x - a, g = y - b, q = (m, n) => h.d[(n * h.w + m) * 4]; return (q(a, b) * (1 - f) * (1 - g) + q(a + 1, b) * f * (1 - g) + q(a, b + 1) * (1 - f) * g + q(a + 1, b + 1) * f * g) / 255; };
    const face = (s, nx = fx, ny = fy) => { const P = [], U = [], I = [], haut = []; for (let b = 0; b <= ny; b++) for (let a = 0; a <= nx; a++) { const u = a / nx, v = b / ny, e = H(u, v) ** 1.45; haut.push(e); P.push((u - .5) * l, y0 - v * p.m, s * (.0006 + Math.max(0, e - .02) * p.prof * (s > 0 ? 1 : .8))); U.push(u, 1 - v); }
      for (let b = 0; b < ny; b++) for (let a = 0; a < nx; a++) { const k = b * (nx + 1) + a, n = k + nx + 1; if (haut[k] + haut[k + 1] + haut[n] + haut[n + 1] < .001) continue; s > 0 ? I.push(k, n, k + 1, n, n + 1, k + 1) : I.push(k, k + 1, n, n, k + 1, n + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; };
    const commun = { uDet: { value: mat }, uDetMoy: { value: new THREE.Vector3(...M.d) }, uTuile: { value: p.tuile }, uGrain: { value: p.grain }, uTemps: { value: 0 }, uPhase: { value: i * 1.7 }, uElan: { value: new THREE.Vector2() }, uHaut: { value: y0 }, uLong: { value: p.m }, uVent: { value: p.socle || reduit ? 0 : 1 }, uTeinte: { value: new THREE.Color() }, uT: { value: 0 }, uGamma: { value: 1 }, uMoy: { value: new THREE.Vector3(...M.m) } };
    const lm = lum(M.m), sombre = lm < .06, [eclat, lampe0] = regle(lm, p.cuir);
    const matiere = dos => { const m = new THREE.MeshPhysicalMaterial({ map: dos && td || t, alphaTest: .5, alphaToCoverage: true, side: THREE.DoubleSide, shadowSide: THREE.BackSide, roughness: p.cuir ? .42 : .92, sheen: p.cuir ? 0 : sombre ? .16 : .12, sheenRoughness: .55, sheenColor: new THREE.Color(.9, .9, .92), envMap: env.texture, envMapIntensity: eclat }); aEclairer.add(m);
      m.onBeforeCompile = s => { Object.assign(s.uniforms, commun);
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTemps,uPhase,uHaut,uLong,uVent,uTuile; uniform vec2 uElan; varying vec2 vDet; varying vec3 vTx,vTy;').replace('#include <begin_vertex>', `vec3 transformed = position; float bas = clamp((uHaut - position.y) / uLong, 0., 1.); bas *= bas;
          transformed.z += bas * (sin(uTemps * .8 + uPhase + position.x * 4.) * .0045 * uVent + uElan.y); transformed.x += bas * (sin(uTemps * .6 + uPhase * 1.7 + position.y * 2.) * .003 * uVent + uElan.x);
          vDet = position.xy / uTuile; vTx = normalMatrix * vec3(1.,0.,0.); vTy = normalMatrix * vec3(0.,1.,0.);`);
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uDet; uniform vec3 uDetMoy,uTeinte,uMoy; uniform float uGrain,uT,uGamma; varying vec2 vDet; varying vec3 vTx,vTy; const vec3 LU = vec3(.2126,.7152,.0722);')
          .replace('#include <map_fragment>', `vec4 ph = texture2D(map, vMapUv); vec3 base = ph.rgb, det = texture2D(uDet, vDet).rgb / uDetMoy, fp = vec3(max(length(dFdx(vDet)), length(dFdy(vDet)))); det = mix(vec3(1.), det, 1. - smoothstep(.010, .030, fp.x)); float cl = clamp(dot(base, LU) / dot(uMoy, LU), .02, 6.);
            base = mix(base, uTeinte * pow(cl, uGamma), uT); det = mix(det, vec3(pow(max(dot(det, LU), .02), uGamma)), uT); diffuseColor.rgb *= base * det; diffuseColor.a *= ph.a;`)
          .replace('#include <normal_fragment_maps>', `{ const float e = 1. / 700.; float a = dot(texture2D(uDet, vDet).rgb / uDetMoy, LU), b = dot(texture2D(uDet, vDet + vec2(e, 0.)).rgb / uDetMoy, LU), c = dot(texture2D(uDet, vDet + vec2(0., e)).rgb / uDetMoy, LU); vec2 g = clamp(vec2(b - a, c - a), -.8, .8); normal = normalize(normal - uGrain * 1.7 * (1. - smoothstep(.010, .034, fp.x)) * (g.x * vTx + g.y * vTy)); }`); };
      m.customProgramCacheKey = () => 'vetement'; return m; };
    const groupe = new THREE.Group(), mats = [matiere(0), matiere(1)], corps = [new THREE.Mesh(face(1), mats[0]), new THREE.Mesh(face(-1), mats[1])]; corps.forEach(o => { o.castShadow = o.receiveShadow = true; groupe.add(o); });
    // ce que vise la souris : le même volume en vingt fois plus simple, jamais dessiné
    const cibles = [1, -1].map(q => { const o = new THREE.Mesh(face(q, 22, Math.round(22 * p.m / l)), rien); o.visible = false; o.userData.i = i; groupe.add(o); return o; });
    if (!p.socle) { const c = new THREE.Mesh(crochet, acier); c.castShadow = true; groupe.add(c); if (p.pince || p.barre) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.0055, .0055, l + .05, 12).rotateZ(Math.PI / 2).translate(0, -.108, 0), acier); groupe.add(b); if (p.pince) for (const s of [-1, 1]) groupe.add(new THREE.Mesh(new THREE.BoxGeometry(.028, .05, .03).translate(s * l * .3, -.124, p.prof * .3), acier)); } }
    return { p, i, l, groupe, corps, cibles, mats, commun, eclat, lampe: lampe0, lm, h: H, centre: V(0, p.socle ? p.m / 2 : y0 - p.m / 2, 0) };
  }
  // la deuxième chaussure reste au sol quand on prend la première, avec l'ombre de la paire
  const paire = o => { const g = new THREE.Group(); o.corps.forEach(c => { const m = new THREE.Mesh(c.geometry, c.material); m.castShadow = m.receiveShadow = true; g.add(m); }); g.position.set(o.base.x + .075, .003, o.base.z - .135); g.rotation.y = o.rot - .10; scene.add(g); objets.fixes = [g];
    const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d'); x.filter = 'blur(11px)'; x.fillStyle = 'rgba(0,0,0,.62)'; x.beginPath(); x.ellipse(128, 64, 88, 26, 0, 0, 7); x.fill(); const t = new THREE.CanvasTexture(c); for (const q of [o, { base: g.position, rot: g.rotation.y }]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(o.l * 1.42, .22).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, opacity: .8 })); m.position.set(q.base.x, .0035, q.base.z); m.rotation.y = q.rot; m.renderOrder = 3; scene.add(m); if (q === o) o.ombre = m; } };
  const pret = await Promise.all(pieces.map(piece));
  pret.forEach(o => { if (o.p.socle) { o.base = V(1.33, .003, RAIL.z + .17); o.rot = -.30; paire(o); } else { o.base = V(px + o.l / 2, RAIL.y, RAIL.z); o.rot = [.34, .28, .3, .24, .3, .36, .3][o.i] ?? .3; px += o.l + .16; } o.t = 0; o.but = 0; o.avance = 0; o.ry = 0; o.vy = 0; o.rx = 0; o.groupe.position.copy(o.base); o.groupe.rotation.y = o.rot; scene.add(o.groupe); objets.push(o); });

  top('pieces'); reflets();
  /* ---------- lampe d'inspection ---------- */
  const lampe = new THREE.PointLight(0xfffcf8, 0, 0, 2); scene.add(lampe);

  /* ---------- déplacements ---------- */
  const haut = innerHeight > innerWidth, z0 = haut ? 7.1 : reduit ? 5.6 : 5.2, x0 = MILIEU;
  const v = { x: x0, z: haut ? 7.3 : 7.1, lacet: 0, tangage: 0 }, b = { x: x0, z: z0, z0, lacet: 0, tangage: 0 }, ray = new THREE.Raycaster(), pt = new THREE.Vector2(), souris = { x: 0, y: 0, la: false, t: 0 };
  let choix = null, k = 0, zoom = 0, zoomBut = 0, survol = null, l0 = 1, h0 = 1, marche = {}, arret = false; const F = V(0, 0, 0), Fb = V(0, 0, 0);
  const cadrer = () => { l0 = toile.clientWidth || 1; h0 = toile.clientHeight || 1; rendu.setSize(l0, h0, false); cam.aspect = l0 / h0; const lv = 2 * (b.z0 - S.z0) * Math.tan(THREE.MathUtils.degToRad(fovSalle()) / 2) * cam.aspect; largeurNom = Math.min(1, lv * .94 / 7.2); placer(); D.miroir.userData.fait = false; D.miroir.getRenderTarget().setSize(Math.round(Math.min(900, l0 * .6)), Math.round(Math.min(900, l0 * .6) / cam.aspect)); };
  const fovSalle = () => borne(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(D.champ) / 2) / cam.aspect) * 180 / Math.PI, 38, 66);
  const viser = (x, y, quoi) => { pt.set(x / l0 * 2 - 1, 1 - y / h0 * 2); ray.setFromCamera(pt, cam); return ray.intersectObjects(quoi, false)[0]; };
  const tout = objets.flatMap(o => o.cibles);
  const surPiece = (x, y) => { const c = viser(x, y, choix ? choix.cibles : tout); return c && c.uv && c.object.userData.i !== undefined && choisiAlpha(objets[c.object.userData.i], c.uv) ? { o: objets[c.object.userData.i], c } : null; };
  const choisiAlpha = (o, uv) => o.h(uv.x, 1 - uv.y) > .02;
  let place = null; const libre = () => { if (place) return place; const z = zone(); return place = { cx: (z.x0 + z.x1) / 2, cy: (z.y0 + z.y1) / 2, l: Math.max(80, z.x1 - z.x0), h: Math.max(80, z.y1 - z.y0) }; };  // mesurée une fois par image

  let ptr = new Map(), depart = null, ecart = 0;
  toile.addEventListener('pointerdown', e => { toile.setPointerCapture(e.pointerId); ptr.set(e.pointerId, { x: e.offsetX, y: e.offsetY }); depart = { x: e.offsetX, y: e.offsetY, bouge: false }; ecart = 0; toile.classList.add('tient'); });
  toile.addEventListener('pointermove', e => {
    souris.x = e.offsetX; souris.y = e.offsetY; souris.la = e.pointerType === 'mouse' || ptr.size > 0; souris.t = performance.now();
    const a = ptr.get(e.pointerId); if (!a) { if (!choix) { const s = surPiece(e.offsetX, e.offsetY)?.o || null; if (s !== survol) { survol = s; surSurvol(s?.p || null); toile.classList.toggle('vise', !!s); } } return; }
    const dx = e.offsetX - a.x, dy = e.offsetY - a.y; a.x = e.offsetX; a.y = e.offsetY; if (depart && Math.hypot(e.offsetX - depart.x, e.offsetY - depart.y) > 6) depart.bouge = true;
    if (ptr.size === 2) { const [p, q] = [...ptr.values()], d = Math.hypot(p.x - q.x, p.y - q.y); if (ecart && choix) { zoomer((d - ecart) * .0042, (p.x + q.x) / 2, (p.y + q.y) / 2); } else if (ecart) avancer((d - ecart) * .02); ecart = d; return; }
    if (!depart?.bouge) return;
    if (choix) { if (zoom > .42) { const m = distance() * Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2) * 2 / h0; glisser(-dx * m * (Math.cos(choix.ry) < 0 ? -1 : 1), dy * m); } else { dernierGeste = performance.now(); choix.vy = dx * .007; choix.ry += dx * .007; choix.rx = borne(choix.rx + dy * .0022, -.22, .22); } }
    else { b.lacet = borne(b.lacet + dx * .0022, -1.35, 1.35); b.tangage = borne(b.tangage + dy * .0016, -.32, .3); }
  });
  let dernierGeste = 0; const lacher = e => { const a = ptr.get(e.pointerId); ptr.delete(e.pointerId); ecart = 0; if (choix && performance.now() - dernierGeste > 90) choix.vy = 0;  // lâchée après une pause, la pièce reste où on la laisse
    if (!ptr.size) toile.classList.remove('tient'); if (!a || e.type !== 'pointerup' || !depart || depart.bouge) return; depart = null;
    const s = surPiece(e.offsetX, e.offsetY);
    if (choix) { if (s) { if (zoomBut > .4) zoomBut = 0; else { viserMatiere(s.c); zoomBut = .8; } surZoom(zoomBut > .4); } else surChoix(null); return; }
    if (s) return surChoix(s.o.p); const c = viser(e.offsetX, e.offsetY, [D.sol]); if (c) { b.x = borne(c.point.x, -3.9, 3.9); b.z = borne(c.point.z + 1.6, .6, 7.1); } };
  toile.addEventListener('pointerup', lacher); toile.addEventListener('pointercancel', lacher);
  toile.addEventListener('pointerleave', e => { if (!ptr.size && survol) { survol = null; surSurvol(null); toile.classList.remove('vise'); } if (e.pointerType === 'mouse') souris.la = false; });
  toile.addEventListener('wheel', e => { e.preventDefault(); const d = -e.deltaY * (e.deltaMode ? 20 : 1) * (e.ctrlKey ? 5 : 1); choix ? zoomer(d * .0011, e.offsetX, e.offsetY) : avancer(d * .0045); }, { passive: false });
  const avancer = m => { b.x = borne(b.x - Math.sin(b.lacet) * m, -3.9, 3.9); b.z = borne(b.z - Math.cos(b.lacet) * m, .6, 7.1); };
  const viserMatiere = c => { const o = choix, q = c.uv; Fb.set((q.x - .5) * o.l, o.centre.y + o.p.m / 2 - (1 - q.y) * o.p.m, 0); };
  const glisser = (x, y) => { const o = choix, n = V(borne(Fb.x + x, -o.l / 2, o.l / 2), borne(Fb.y + y, o.centre.y - o.p.m / 2, o.centre.y + o.p.m / 2), 0); if (o.h(n.x / o.l + .5, (o.centre.y + o.p.m / 2 - n.y) / o.p.m) > .12) Fb.copy(n); };
  const zoomer = (d, x, y) => { if (d > 0 && zoomBut < .75) { const s = surPiece(x, y); if (s) viserMatiere(s.c); } const av = zoomBut > .4; zoomBut = borne(zoomBut + d, 0, 1); if (av !== zoomBut > .4) surZoom(zoomBut > .4); };
  const loin = () => { const o = choix || dernier, z = libre(), t = Math.tan(THREE.MathUtils.degToRad(38) / 2) * 2; return Math.max(o.p.m * 1.22 / (t * z.h / h0), o.l * 1.3 / (t * z.l / h0)); }, distance = () => Math.exp(mix(Math.log(loin()), Math.log(.085), zoom));
  let dernier = objets[0]; const voile = document.createElement('canvas'); voile.id = 'voile'; voile.setAttribute('aria-hidden', 'true');

  /* ---------- image par image ---------- */
  const pc = V(), pp = V(), cible = V(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), eu = new THREE.Euler(0, 0, 0, 'YXZ'), mr = new THREE.Matrix4(); let ox = 0, oy = 0, large = 1, av = performance.now() , dx = 0, dy = 0, bouge = 3, tourne = 0, vuF = 0; const vuP = V(), vuQ = new THREE.Quaternion();
  function image1(tps) {
    requestAnimationFrame(image1); if (arret || document.hidden) { av = tps; return; }
    const brutDt = (tps - av) / 1000, dt = Math.min(.05, brutDt); av = tps; place = null; const s = tps / 1000;
    // moins de 45 images par seconde pendant une demi-seconde : on allège un peu la finesse, la fluidité d'abord
    finesse = doser(brutDt, finesse, rendu, cadrer);
    if (!choix) { const m = marche; if (m.ArrowUp || m.ArrowDown) avancer((m.ArrowUp ? 1 : -1) * dt * 2.2); if (m.ArrowLeft || m.ArrowRight) b.lacet = borne(b.lacet + (m.ArrowLeft ? 1 : -1) * dt * 1.1, -1.35, 1.35); }
    const vif = reduit ? 60 : 3.6; for (const q in v) v[q] = vers(v[q], b[q], reduit ? 60 : q === 'x' || q === 'z' ? 2.4 : 7, dt);
    k = vers(k, choix ? 1 : 0, vif, dt); if (k < .0005) k = 0; zoom = vers(zoom, zoomBut, reduit ? 60 : 4.5, dt);
    let actif = false;
    for (const o of objets) {
      const vise = o === choix ? 1 : 0; o.t = reduit ? vise : borne(o.t + (vise ? dt / 1.35 : -dt / 1.0), 0, 1); o.avance = vers(o.avance, !choix && o === survol ? 1 : 0, 9, dt);
      if (o !== choix && o.t > 0) { o.ry = vers(o.ry, Math.round(o.ry / 6.28319) * 6.28319, 6, dt); o.rx = vers(o.rx, 0, 6, dt); }
      if (o === choix) { if (!ptr.size) { o.ry += o.vy; o.vy *= Math.exp(-4 * dt); } if (zoom > .3) { o.ry = vers(o.ry, Math.round(o.ry / Math.PI) * Math.PI, 5, dt); o.rx = vers(o.rx, 0, 5, dt); o.vy = 0; } }
      const e = lisse(o.t), leve = Math.sin(Math.min(1, o.t * 1.6) * Math.PI) * .07 * (o.p.socle ? 2 : 1), av2 = o.groupe.position.x, az = o.groupe.position.z, but = o.p.socle ? V(SCENE.x, 1.3, SCENE.z) : SCENE;
      o.groupe.position.lerpVectors(o.base, but, e); o.groupe.position.y += leve; if (!o.p.socle) o.groupe.position.z += o.avance * .1 * (1 - e);
      const tour = reduit ? 0 : lisse(borne((o.t - .12) / .88, 0, 1)) * (vise ? 6.28319 : 0); o.groupe.rotation.set(o.rx * e, mix(o.rot * (1 - o.avance * .55), 0, e) + o.ry + (o.t < 1 ? tour : 0), 0);
      const vx = (o.groupe.position.x - av2) / Math.max(dt, .004), vz = (o.groupe.position.z - az) / Math.max(dt, .004), el = o.commun.uElan.value; if (!o.p.socle && !reduit) { el.x = vers(el.x, borne(-vx * .03, -.09, .09), 5, dt); el.y = vers(el.y, borne(-vz * .03, -.1, .1), 5, dt); }
      if (o.ombre) o.ombre.material.opacity = .8 * (1 - lisse(borne(o.t * 5, 0, 1))); o.commun.uTemps.value = s; if (o.t > 0 && o.t < 1 || o.avance > .01 && o.avance < .99 || Math.abs(o.vy) > .0004 || o === choix && ptr.size) actif = true;
      const loupe = o === choix || o === dernier ? lisse(borne((zoom - .35) / .4, 0, 1)) * k : 0; const te = D.plan.etoffe || UN; o.mats.forEach(m => { m.color.setRGB(mix(te[0], 1, loupe), mix(te[1], 1, loupe), mix(te[2], 1, loupe)); m.envMapIntensity = (D.plan.eclat || 1) * o.eclat * mix(mix(1, 1.18, e), o.eclat > 1.5 ? .5 : .62, loupe); });
    }
    if (actif) bouge = 3; if (bouge > 0) { rendu.shadowMap.needsUpdate = true; bouge--; }

    // caméra : promenade d'un côté, face à la pièce de l'autre
    pc.set(v.x, 1.58, v.z); qa.setFromEuler(eu.set(v.tangage + .035, v.lacet, 0));
    const o = choix || dernier, d = distance(), z = libre(), proche = lisse(borne(zoom * 1.8, 0, 1));
    F.lerp(Fb, 1 - Math.exp(-9 * dt)); const fx = F.x * (Math.cos(o.ry) < 0 && zoom > .3 ? 1 : 1), surf = o.h(borne(F.x / o.l + .5, 0, 1), borne((o.centre.y + o.p.m / 2 - F.y) / o.p.m, 0, 1)) ** 1.45 * o.p.prof;
    cible.set(mix(0, fx * Math.cos(o.ry), proche), mix(o.centre.y, F.y, proche), surf * proche).add(o.p.socle ? pp.set(SCENE.x, 1.3, SCENE.z) : SCENE);
    pp.set(cible.x, cible.y, cible.z + d); mr.lookAt(pp, cible, cam.up); qb.setFromRotationMatrix(mr);
    const kk = lisse(k); cam.position.lerpVectors(pc, pp, kk); cam.quaternion.slerpQuaternions(qa, qb, kk); cam.fov = mix(fovSalle() * large, 38, kk);
    const entier = z.l > l0 * .95 && z.h > h0 * .95; ox = vers(ox, entier ? 0 : l0 / 2 - z.cx, reduit ? 60 : 5, dt); oy = vers(oy, entier ? h0 * .032 : h0 / 2 - z.cy, reduit ? 60 : 5, dt); large = vers(large, entier || haut ? 1 : 1.16, reduit ? 60 : 5, dt);
    dx = mix(ox, l0 / 2 - z.cx, kk); dy = mix(oy, h0 / 2 - z.cy, kk); cam.setViewOffset(l0, h0, dx, dy, l0, h0);
    // la lampe suit la souris et rase la matière : le relief apparaît
    const lo = lisse(borne((zoom - .35) / .4, 0, 1)) * k; if (lo > .01) { const r = d * .55, auto = !souris.la || tps - souris.t > 2600, mx = auto ? Math.cos(s * .7) * .8 : borne((souris.x - z.cx) / (z.l / 2), -1.2, 1.2), my = auto ? Math.sin(s * .9) * .55 : borne((z.cy - souris.y) / (z.h / 2), -1.2, 1.2), hh = d * .2 + .012; lampe.position.set(cible.x + mx * r, cible.y + my * r * .8, cible.z + hh); lampe.intensity = 5.2 * o.lampe * (r * r * .35 + hh * hh) * lo; } else lampe.intensity = 0;
    D.miroir.visible = zoom < .55 || k < .5;
    // le reflet au sol : à chaque image quand on se déplace, une fois sur trois quand seuls les tissus respirent
    const fixe = cam.position.distanceToSquared(vuP) < 1e-9 && Math.abs(1 - Math.abs(cam.quaternion.dot(vuQ))) < 1e-10 && cam.fov === vuF; vuP.copy(cam.position); vuQ.copy(cam.quaternion); vuF = cam.fov; tourne = fixe && !actif ? (tourne + 1) % 3 : 0; D.miroir.userData.pause = tourne > 0; rendu.render(scene, cam);
  }
  addEventListener('resize', cadrer); cadrer(); await rendu.compileAsync(scene, cam).catch(() => {}); rendu.shadowMap.needsUpdate = true; chauffer(rendu, scene, cam); top('pret'); requestAnimationFrame(t => { av = t; image1(t); });
  const touche = (e, x) => { if (/^Arrow/.test(e.key) && !e.target.closest?.('input,select,textarea,aside,#feuille,#index')) { marche[e.key] = x; if (x) e.preventDefault(); } }; addEventListener('keydown', e => touche(e, true)); addEventListener('keyup', e => touche(e, false)); addEventListener('blur', () => { marche = {}; });

  return {
    choisir(ref) { const o = objets.find(x => x.p.ref === ref) || null; if (o === choix) return; if (survol) { survol = null; surSurvol(null); } toile.classList.remove('vise'); zoomBut = 0; choix = o; if (o) { dernier = o; o.ry = o.vy = o.rx = 0; Fb.copy(o.centre); if (!o.p.socle) Fb.set(o.p.img === 'trouser' ? -o.l * .24 : o.l * .16, o.centre.y + o.p.m * .16, 0); F.copy(Fb); if (reduit) zoom = 0; } bouge = 3; },
    matiere(oui) { zoomBut = oui ? .84 : 0; }, teinter(ref, n) { const o = objets.find(x => x.p.ref === ref), c = o.p.coloris[n][2], u = o.commun; u.uT.value = n ? 1 : 0; u.uTeinte.value.set(c); const a = lum(mes[o.p.img].m), e = u.uTeinte.value, le = lum([e.r, e.g, e.b]); u.uGamma.value = n && le > a * 4 ? .3 : n && le < a / 4 ? 1.5 : 1; [o.eclat, o.lampe] = regle(n ? le : o.lm, o.p.cuir); },
    ecran(ref) { const o = objets.find(x => x.p.ref === ref), q = o.groupe.localToWorld(V(0, o.p.socle ? -.06 : o.centre.y - o.p.m / 2 - .07, 0)).project(cam); return { x: (q.x + 1) / 2 * l0, y: (1 - q.y) / 2 * h0 }; },
    // changer de décor sans rien perdre : l'image d'avant reste en place, puis s'efface sur la nouvelle
    async decor(n) { if (n === D.nom) return; voile.width = toile.width; voile.height = toile.height; rendu.render(scene, cam); voile.getContext('2d').drawImage(toile, 0, 0); voile.style.transition = 'none'; voile.style.opacity = 1; if (!voile.parentNode) toile.after(voile);
      try { if (!await poserDecor(n)) return; } catch (x) { voile.style.opacity = 0; throw x; } cadrer(); await rendu.compileAsync(scene, cam).catch(() => {}); bouge = 3; await new Promise(f => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(f)))); voile.style.transition = reduit ? 'none' : 'opacity .9s cubic-bezier(.4,0,.2,1)'; voile.style.opacity = 0; },
    async habiller(x) { const nv = 'marque' in x && x.marque !== marque; if ('mur' in x) mur = x.mur; if ('encre' in x) encre = x.encre; if (nv) { marque = x.marque; await lettres(); } couleurs(); reflets(); bouge = 3; },
    get nomDecor() { return D.nom; }, pause(x) { arret = x; }, cadrer, essai: { rendu, scene, cam, v, b, get zoom() { return zoom; }, set zoom(x) { zoomBut = zoom = x; }, get k() { return k; } }
  };
}
