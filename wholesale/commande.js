/* Page Wholesale : on prend une pièce, on tape les tailles, la commande se remplit. Les choix passent dans la galerie (même mémoire du navigateur). Rien n'est envoyé. */
import { PIECES, SAISON } from '/showroom/gallery/pieces.js';
const fr = document.documentElement.lang === 'fr', n = fr ? 1 : 0, CLE = 'jrs-galerie-demo', IMG = '/showroom/gallery/pieces/', $ = s => document.querySelector(s);
const T = fr ? { gros: 'prix boutique', pub: 'prix public', piece: 'pièce', pieces: 'pièces', plus: 'Une pièce de plus, taille', moins: 'Une pièce de moins, taille', vide: 'Rien pour l’instant.', livre: 'Livraison le', coloris: 'Coloris', tailles: 'Tailles', unique: 'Taille unique' }
  : { gros: 'wholesale', pub: 'retail', piece: 'piece', pieces: 'pieces', plus: 'One more, size', moins: 'One less, size', vide: 'Nothing yet.', livre: 'Delivery', coloris: 'Colour', tailles: 'Sizes', unique: 'One size' };
const euro = v => new Intl.NumberFormat(fr ? 'fr-FR' : 'en-GB', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(v).replace(/\u202f/g, '\u00a0'), nb = v => `${v} ${v > 1 ? T.pieces : T.piece}`, taille = s => (s === 'One size' ? T.unique : s);
const jour = d => new Date(d + 'T12:00').toLocaleDateString(fr ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const lire = () => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch { return {}; } };
const juste = q => Object.fromEntries(Object.entries(q || {}).filter(([k, v]) => { const [r, c, s] = k.split('|'), p = PIECES.find(x => x.ref === r); return p?.coloris[c] && p.tailles[s] && Number.isInteger(v) && v > 0 && v < 1000; }));
const m0 = lire(), l0 = Array.isArray(m0.liv) && m0.liv[0]; let q = juste(l0?.q), date = /^\d{4}-\d\d-\d\d$/.test(l0?.date) ? l0.date : SAISON.premiere;
if (!Object.keys(q).length) q = { 'CO-01|0|0': 4, 'CO-01|0|1': 8, 'KN-02|0|1': 10, 'KN-02|0|2': 12, 'SH-03|0|1': 12 };  // une commande d'exemple, pour que le bon ne soit jamais vide à l'arrivée
let ref = 'KN-02', col = 0;
const garder = () => { try { const m = lire(), liv = Array.isArray(m.liv) && m.liv.length ? m.liv : [{}]; liv[0] = { ...liv[0], date, q }; localStorage.setItem(CLE, JSON.stringify({ ...m, liv, langue: fr ? 'fr' : 'en' })); } catch { /* navigation privée */ } };
const sombre = h => [1, 3, 5].reduce((a, i, j) => a + parseInt(h.slice(i, i + 2), 16) * [.3, .59, .11][j], 0) < 90;
const photo = (p, c) => `<span class="vet"><img src="${IMG}${p.img}.webp" alt="">${c ? `<b${sombre(p.coloris[c][2]) ? ' class="fonce"' : ''} style="background:${p.coloris[c][2]};-webkit-mask-image:url(${IMG}${p.img}.webp);mask-image:url(${IMG}${p.img}.webp)"></b>` : ''}</span>`;
const P = () => PIECES.find(p => p.ref === ref);

function piece() {
  const p = P(); $('#pose').innerHTML = photo(p, col); $('#pose').setAttribute('aria-label', `${p.nom[n]}, ${p.coloris[col][n]}`);
  $('#choix').innerHTML = `<h3>${p.nom[n]}</h3><p>${euro(p.prix)} ${T.gros}, ${euro(p.public)} ${T.pub}<br>${p.compo[n]}</p>
    <div class="cols" role="group" aria-label="${T.coloris}">${p.coloris.map((c, i) => `<button type="button" data-col="${i}" aria-pressed="${i === col}"><i style="background:${c[2]}"></i>${c[n]}</button>`).join('')}</div>
    <div class="tails" role="group" aria-label="${T.tailles}">${p.tailles.map((s, i) => { const k = `${p.ref}|${col}|${i}`; return `<div><span>${taille(s)}</span><button type="button" data-k="${k}" data-d="1" aria-label="${T.plus} ${taille(s)}">+</button><output>${q[k] || 0}</output><button type="button" data-k="${k}" data-d="-1" aria-label="${T.moins} ${taille(s)}" ${q[k] ? '' : 'disabled'}>−</button></div>`; }).join('')}</div>`;
  document.querySelectorAll('#portant button').forEach(b => b.setAttribute('aria-pressed', b.dataset.ref === ref));
}
function bon() {
  const L = []; for (const p of PIECES) p.coloris.forEach((c, i) => { const t = p.tailles.map((s, j) => [taille(s), q[`${p.ref}|${i}|${j}`] || 0]).filter(x => x[1]); if (t.length) L.push([p, i, t, t.reduce((a, x) => a + x[1], 0)]); });
  const tot = L.reduce((a, [p, , , k]) => [a[0] + k, a[1] + k * p.prix], [0, 0]);
  $('#lignes').innerHTML = L.length ? L.map(([p, i, t, k]) => `<li>${photo(p, i)}<div><strong>${p.nom[n]}</strong><span>${p.ref}, ${p.coloris[i][n]}</span></div><p>${t.map(([s, v]) => `<span>${s} <b>${v}</b></span>`).join('')}</p><em>${euro(k * p.prix)}</em></li>`).join('') : `<li class="rien">${T.vide}</li>`;
  $('#somme').innerHTML = `<span>${nb(tot[0])}</span><span>${euro(tot[1])}</span>`; $('#livre').textContent = `${T.livre} ${jour(date)}`;
}
$('#portant').innerHTML = PIECES.map(p => `<li><button type="button" data-ref="${p.ref}">${photo(p, 0)}<span>${p.nom[n]}</span></button></li>`).join('');
piece(); bon();
document.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.teinte) return teinte(b);
  if (d.ref) { ref = d.ref; col = 0; piece(); }
  else if (d.col) { col = +d.col; piece(); $(`[data-col="${col}"]`).focus(); }
  else if (d.k) { const v = Math.max(0, Math.min(999, (q[d.k] || 0) + +d.d)); if (v) q[d.k] = v; else delete q[d.k]; piece(); bon(); garder(); const f = $(`[data-k="${d.k}"][data-d="${d.d}"]`); (f.disabled ? $(`[data-k="${d.k}"][data-d="1"]`) : f).focus({ preventScroll: true }); }
});
$('#versbon')?.addEventListener('click', garder);

/* la couleur du rideau */
function teinte(b) {
  const pic = $('.demo picture'), petit = matchMedia('(max-width:760px)').matches, f = `/img/wholesale/${petit ? 'demo-m' : 'demo'}-${b.dataset.teinte}.webp`, i = new Image();
  document.querySelectorAll('[data-teinte]').forEach(x => x.setAttribute('aria-pressed', x === b));
  document.querySelectorAll('[data-demo]').forEach(a => { const u = new URL(a.href); b.dataset.hexa ? u.searchParams.set('wall', b.dataset.hexa) : u.searchParams.delete('wall'); a.href = u.pathname + u.search; });
  i.className = 'fondu'; i.alt = ''; i.onload = () => { if (b.getAttribute('aria-pressed') !== 'true') return; pic.after(i); i.getBoundingClientRect(); i.classList.add('la'); setTimeout(() => { pic.querySelector('source').srcset = `/img/wholesale/demo-m-${b.dataset.teinte}.webp`; const g = pic.querySelector('img'); g.src = `/img/wholesale/demo-${b.dataset.teinte}.webp`; (g.decode ? g.decode() : Promise.resolve()).catch(() => {}).then(() => i.remove()); }, 480); }; i.src = f;
}
