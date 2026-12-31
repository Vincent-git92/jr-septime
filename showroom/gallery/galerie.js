/* Galerie : fiche de chaque pièce, bon de commande, livraisons échelonnées. Tout reste dans le navigateur, rien n'est envoyé. */
import { PIECES as VETEMENTS, SAISON, BOUTIQUE } from './pieces.js';
import { RAYONS } from './rayons.js';
import { MORCEAUX } from './musique.js';
import { TP, nav, corps, pret } from './parcours.js';

const T = {
  en: { son: 'Music', sonOui: 'Play music', sonNon: 'Stop the music', reglages: 'Make it yours', regT: 'Make it yours', regP: 'Your name, your room. The clothes stay on the rail.', nomM: 'Your brand', lieu: 'Room', lieux: { pierre: 'Stone', galerie: 'Gallery', loft: 'Loft', haussmann: 'Haussmann', patio: 'Courtyard' }, lien: 'Copy the link for a store', lienB: 'Copy the link', parler: 'Talk about it', lienOui: 'Link copied', lienNon: 'Copy this link:', regF: 'Close', avec: 'Worn with', selection: 'Your selection', bref: 'Order', feuille: 'Order sheet', liste: 'List', salle: 'Gallery', retour: 'Back to the rail', prec: 'Previous', suiv: 'Next', gros: 'wholesale', public: 'retail', compo: 'Composition', matiere: 'Look at the fabric', cuir: 'Look at the leather', recul: 'Step back', echant: 'Send me a swatch', echantOui: 'Swatch added', livrer: 'Deliver on', livraison: 'Delivery', ajouter: 'Add a delivery', retirer: 'Remove this delivery', piece: 'piece', pieces: 'pieces', unique: 'One size', vide: 'Nothing here yet. Take a piece off the rail and type your quantities.', ref: 'Ref.', produit: 'Piece', couleur: 'Colour', tailles: 'Sizes', prix: 'Wholesale', total: 'Total', ht: 'excl. VAT', deplacer: 'Move to', bon: 'Your order reference', note: 'Note for the brand', csv: 'Download for Excel', imprimer: 'Print', fermer: 'Back to the showroom', boutique: 'Store', saison: 'Season', cloture: 'Orders until', fenetre: 'Delivery between', et: 'and', min: 'Minimum order', manque: 'to go', atteint: 'reached', valeur: 'Retail value', echantillons: 'Swatches to send', invite: 'Pick a piece.', inviteT: 'Tap a piece.', demo: 'Demo. Fictional pieces and prices.', charge: 'Opening the showroom', parL: 'All together', echec: 'The gallery needs a recent browser. Here is the list.', sel: 'Colour shown', une: 'One delivery, or several: each has its own date and its own pieces.', vider: 'Clear the sheet', q: 'quantity', livN: 'Which delivery', lampe: 'Move the light over it.' , lampeT: 'Slide to move over it.' },
  fr: { son: 'Musique', sonOui: 'Mettre la musique', sonNon: 'Couper la musique', reglages: 'À votre image', regT: 'À votre image', regP: 'Votre nom, votre lieu. Les pièces restent sur le portant.', nomM: 'Votre marque', lieu: 'Lieu', lieux: { pierre: 'Pierre', galerie: 'Galerie', loft: 'Loft', haussmann: 'Haussmann', patio: 'Cour' }, lien: 'Copier le lien pour une boutique', lienB: 'Copier le lien', parler: 'En parler', lienOui: 'Lien copié', lienNon: 'Lien à copier :', regF: 'Fermer', avec: 'Se porte avec', selection: 'Votre sélection', bref: 'Commande', feuille: 'Bon de commande', liste: 'Liste', salle: 'Galerie', retour: 'Retour au portant', prec: 'Précédent', suiv: 'Suivant', gros: 'prix boutique', public: 'prix public', compo: 'Composition', matiere: 'Regarder la matière', cuir: 'Regarder le cuir', recul: 'Reculer', echant: 'Recevoir un échantillon', echantOui: 'Échantillon ajouté', livrer: 'Livrer le', livraison: 'Livraison', ajouter: 'Ajouter une livraison', retirer: 'Retirer cette livraison', piece: 'pièce', pieces: 'pièces', unique: 'Taille unique', vide: 'Encore vide. Sortez une pièce du portant et tapez vos quantités.', ref: 'Réf.', produit: 'Pièce', couleur: 'Coloris', tailles: 'Tailles', prix: 'Prix boutique', total: 'Total', ht: 'HT', deplacer: 'Passer en', bon: 'Votre numéro de bon', note: 'Mot pour la marque', csv: 'Télécharger pour Excel', imprimer: 'Imprimer', fermer: 'Retour au showroom', boutique: 'Boutique', saison: 'Saison', cloture: "Commandes jusqu'au", fenetre: 'Livraison entre le', et: 'et le', min: 'Minimum de commande', manque: 'encore', atteint: 'atteint', valeur: 'Valeur en prix public', echantillons: 'Échantillons à envoyer', invite: 'Choisissez une pièce.', inviteT: 'Touchez une pièce.', demo: 'Démonstration. Pièces et prix inventés.', charge: 'Ouverture du showroom', parL: 'En tout', echec: 'La galerie demande un navigateur récent. Voici la liste.', sel: 'Coloris affiché', une: 'Une livraison ou plusieurs : chacune a sa date et ses pièces.', vider: 'Vider le bon', q: 'quantité', livN: 'Dans quelle livraison', lampe: 'Passez la lumière dessus.', lampeT: 'Glissez pour vous déplacer dessus.' }
};
// ce que vend la marque : vêtements par défaut, ou ?range=jewellery, ?range=eyewear
const url = new URLSearchParams(location.search), RAYON = Object.hasOwn(RAYONS, url.get('range') || '') ? url.get('range') : null, R = RAYONS[RAYON], PIECES = R ? R.pieces : VETEMENTS;
const ET = R?.etal, PIED = RAYON === 'footwear', TX = ET ? { en: { retour: PIED ? 'Back to the wall' : 'Back to the room', matiere: 'Look closer', regP: 'Your name, your room. The pieces stay where they are.', avec: PIED ? 'Also on the wall' : 'Also in the room', vide: 'Nothing here yet. Take a piece and type your quantities.', invite: PIED ? 'Take a shoe.' : 'Take a piece.', inviteT: PIED ? 'Tap a shoe.' : 'Tap a piece.', lampe: 'Drag to turn it.', lampeT: 'Slide to turn it.', echant: 'Send me a sample', echantOui: 'Sample added', echantillons: 'Samples to send' }, fr: { retour: PIED ? 'Retour au mur' : 'Retour à la salle', matiere: 'Regarder de près', regP: 'Votre nom, votre lieu. Les pièces restent en place.', avec: PIED ? 'Aussi sur le mur' : 'Aussi dans la salle', vide: 'Encore vide. Prenez une pièce et tapez vos quantités.', invite: PIED ? 'Prenez une chaussure.' : 'Prenez une pièce.', inviteT: PIED ? 'Touchez une chaussure.' : 'Touchez une pièce.', lampe: 'Faites-la tourner avec la souris.', lampeT: 'Glissez pour la faire tourner.', echant: 'Recevoir un échantillon', echantOui: 'Échantillon ajouté', echantillons: 'Échantillons à envoyer' } } : R && { en: { retour: 'Back to the drawer', matiere: 'Look closer', regP: 'Your name, your room. Pull a drawer to see the pieces.', avec: RAYON === 'eyewear' ? 'Also in the drawers' : 'Goes with', vide: 'Nothing here yet. Take a piece out of a drawer and type your quantities.', invite: 'Pull a drawer.', inviteT: 'Tap a drawer.', prendre: 'Take a piece.', prendreT: 'Tap a piece.', pousser: innerWidth < 761 ? 'Close' : 'Close the drawer', lampe: 'Drag to turn it.', lampeT: 'Slide to turn it.', echant: 'Send me a sample', echantOui: 'Sample added', echantillons: 'Samples to send' }, fr: { retour: 'Retour au tiroir', matiere: 'Regarder de près', regP: 'Votre nom, votre lieu. Tirez un tiroir pour voir les pièces.', avec: RAYON === 'eyewear' ? 'Aussi dans les tiroirs' : 'Va avec', vide: 'Encore vide. Prenez une pièce dans un tiroir et tapez vos quantités.', invite: 'Tirez un tiroir.', inviteT: 'Touchez un tiroir.', prendre: 'Prenez une pièce.', prendreT: 'Touchez une pièce.', pousser: innerWidth < 761 ? 'Fermer' : 'Fermer le tiroir', lampe: 'Faites-la tourner avec la souris.', lampeT: 'Glissez pour la faire tourner.', echant: 'Recevoir un échantillon', echantOui: 'Échantillon ajouté', echantillons: 'Échantillons à envoyer' } };
const propre = (s, n) => (s || '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, n), hexa = s => (/^[0-9a-f]{6}$/i.test(s || '') ? '#' + s : null);
let MARQUE = propre(url.get('brand'), 28) || 'Your Brand'; const LIEUX = ['loft', 'haussmann', 'pierre', 'patio', 'galerie'], BOUTIQUE_SEULE = url.get('view') === 'store', CLE = 'jrs-galerie-demo' + (R ? '-' + RAYON : '');
const $ = s => document.querySelector(s), h = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lire = () => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch { return {}; } }, memo = lire();
const style = { lieu: LIEUX.includes(url.get('room')) ? url.get('room') : 'loft', mur: hexa(url.get('wall')), encre: hexa(url.get('ink')) };
const dateOk = d => /^\d{4}-\d\d-\d\d$/.test(d) && d >= SAISON.debut && d <= SAISON.fin;
const e = { langue: ['fr', 'en'].includes(url.get('lang')) ? url.get('lang') : memo.langue || 'en', liv: [], act: 0, echant: new Set((memo.echant || []).filter(r => PIECES.some(p => p.ref === r))), bon: propre(memo.bon, 40), note: propre(memo.note, 400), choix: null, col: {}, vue: 'salle', tir: null };
e.cde = { etape: 0, vu: 0, adr: propre(memo.adr, 200) || BOUTIQUE.adresse, heures: propre(memo.heures, 80), tout: memo.tout === 'un' ? 'un' : 'fur', nom: '', role: '', ok: false, quand: null, mode: 'debit', mandat: false };
for (const l of (Array.isArray(memo.liv) ? memo.liv : []).slice(0, SAISON.livraisons)) if (l && dateOk(l.date)) e.liv.push({ date: l.date, q: Object.fromEntries(Object.entries(l.q || {}).filter(([k, n]) => { const [r, c, s] = k.split('|'), p = PIECES.find(x => x.ref === r); return p?.coloris[c] && p.tailles[s] && Number.isInteger(n) && n > 0 && n < 1000; })) });
if (!e.liv.length) e.liv.push({ date: SAISON.premiere, q: {} });
// image d'une pièce : une photo par coloris pour les bijoux et les lunettes, une photo teintée pour les vêtements
const photo = (p, k = 0) => `pieces/${p.img}${p.vol ? '-' + k : ''}.webp`, vig = (p, k) => `<span><img src="${photo(p, k)}" alt="">${k && !p.vol ? `<b style="background:${p.coloris[k][2]};-webkit-mask-image:url(${photo(p)});mask-image:url(${photo(p)})"></b>` : ''}</span>`;
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify({ langue: e.langue, liv: e.liv, echant: [...e.echant], bon: e.bon, note: e.note, adr: e.cde.adr, heures: e.cde.heures, tout: e.cde.tout })); } catch { /* navigation privée */ } };

const t = k => (R && TX[e.langue][k]) ?? T[e.langue][k], fr = () => e.langue === 'fr', n = () => (fr() ? 1 : 0), P = r => PIECES.find(p => p.ref === r), doigt = matchMedia('(pointer: coarse)').matches, reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
const euro = x => new Intl.NumberFormat(fr() ? 'fr-FR' : 'en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(x);
const jour = (d, court) => new Intl.DateTimeFormat(fr() ? 'fr-FR' : 'en-GB', court ? { day: 'numeric', month: 'long' } : { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(d + 'T12:00')).replace(/^1 /, fr() ? '1er ' : '1 ');
const taille = s => (s === 'One size' ? t('unique') : s), nb = q => `${q} ${q === 1 ? t('piece') : t('pieces')}`;
const compte = (l, filtre = () => true) => Object.entries(l.q).reduce((a, [k, q]) => { const r = k.split('|')[0]; if (filtre(r)) { a.q += q; a.ht += q * P(r).prix; a.pub += q * P(r).public; } return a; }, { q: 0, ht: 0, pub: 0 });
const somme = f => e.liv.map(l => compte(l, f)).reduce((a, b) => ({ q: a.q + b.q, ht: a.ht + b.ht, pub: a.pub + b.pub }), { q: 0, ht: 0, pub: 0 });
const dire = m => { $('#annonce').textContent = m; };
let salle = null;

/* ---------- musique : jamais sans un clic, un morceau à la fois, rien ne se charge avant ---------- */
let air = null, joue = false, piste = 0, rates = 0;
const bouton = () => { const b = $('[data-son]'); if (!b) return; b.setAttribute('aria-pressed', joue); b.setAttribute('aria-label', t(joue ? 'sonNon' : 'sonOui')); b.title = joue ? `${MORCEAUX[piste].titre}, ${MORCEAUX[piste].artiste}` : t('sonOui'); };
function monter() { clearInterval(air.fondu); air.volume = 0; air.fondu = setInterval(() => { air.volume = Math.min(.5, air.volume + .025); if (air.volume >= .5) clearInterval(air.fondu); }, 60); }
function lancer() { const m = new URL(`musique/${MORCEAUX[piste].f}`, location.href).href; if (air.src !== m) air.src = m; monter(); air.play().then(() => { rates = 0; }, x => { if (x.name === 'NotAllowedError') { joue = false; bouton(); } }); }
function suivant() { piste = (piste + 1) % MORCEAUX.length; if (joue) { lancer(); bouton(); } }
function musique() {
  if (!air) { air = new Audio(); air.preload = 'none'; air.addEventListener('ended', suivant); air.addEventListener('error', () => { if (!joue) return; if (++rates < MORCEAUX.length) suivant(); else { joue = false; rates = 0; bouton(); } }); }
  joue = !joue; if (joue) lancer(); else { clearInterval(air.fondu); air.pause(); } bouton();
}
document.addEventListener('visibilitychange', () => { if (air && joue) document.hidden ? air.pause() : air.play().catch(() => { joue = false; bouton(); }); });

/* ---------- barre et index ---------- */
// la phrase du bas guide : prendre une pièce, atteindre le minimum, ouvrir le bon
const inviter = () => { const s = somme(), x = TP[e.langue]; $('#invite').innerHTML = `<b>${!s.q ? (R && e.tir !== null ? t(doigt ? 'prendreT' : 'prendre') : t(doigt ? 'inviteT' : 'invite')) : s.ht < SAISON.minimum ? `${euro(SAISON.minimum - s.ht)} ${x.plus}` : x.atteint}</b> ${t('demo')}`; };
function barre() {
  document.documentElement.lang = e.langue; document.title = `${MARQUE}, showroom`;
  $('#titre').textContent = `${MARQUE}, showroom`; const q = somme().q;
  $('#barre').innerHTML = `${salle && !BOUTIQUE_SEULE && e.vue !== 'liste' ? `<button data-reglages aria-expanded="${!$('#reglages').hidden}" aria-controls="reglages"><span class="long">${t('reglages')}</span><span class="bref">${t('lieu')}</span></button>` : ''}${salle ? `<button data-vue>${e.vue === 'liste' ? t('salle') : t('liste')}</button>` : ''}${MORCEAUX.length ? `<button data-son class="son"><i aria-hidden="true"><s></s><s></s><s></s></i><span class="long">${t('son')}</span></button>` : ''}<button data-langue lang="${fr() ? 'en' : 'fr'}">${fr() ? 'EN' : 'FR'}</button><button data-feuille class="plein"><span class="long">${t('feuille')}</span><span class="bref">${t('bref')}</span>${q ? ` <b>${q}</b>` : ''}</button>`;
  bouton(); const T1 = R && !ET && e.tir === null; $('#index').innerHTML = T1 ? R.tiroirs.map((d, i) => `<button data-tir="${i}">${h(d.nom[n()])}</button>`).join('') : (R && !ET ? R.tiroirs[e.tir].pieces.map(f => PIECES.find(p => p.img === R.prefixe + f)) : PIECES).map(p => `<button data-ref="${p.ref}" ${e.choix === p.ref ? 'aria-current="true"' : ''}>${h(p.nom[n()])}</button>`).join('') + (R && !ET ? `<button data-tir="" class="lien">${t('pousser')}</button>` : ''); $('#index').setAttribute('aria-label', MARQUE);
  inviter(); salle?.langue?.(n());
  $('#liste').innerHTML = `<h2>${h(MARQUE)}</h2><p class="intro">${t('demo')}</p><div class="cartes">${PIECES.map(p => `<button data-ref="${p.ref}"><span class="im"><img src="${photo(p)}" alt="" loading="lazy" style="height:${p.vol ? 62 : p.socle ? 26 : Math.round(p.m / 1.08 * 100)}%"></span><strong>${h(p.nom[n()])}</strong><span>${p.ref}, ${euro(p.prix)}</span><span>${h(p.compo[n()])}</span></button>`).join('')}</div>`;
}

/* ---------- fiche d'une pièce ---------- */
const grille = p => `<div class="grille" style="--c:${p.tailles.length}"><span></span>${p.tailles.map(s => `<span class="tt">${h(taille(s))}</span>`).join('')}${p.coloris.map((c, i) => `<button class="col" data-col="${i}" aria-pressed="${(e.col[p.ref] || 0) === i}"><i style="background:${c[2]}"></i>${h(c[n()])}</button>${p.tailles.map((s, j) => { const k = `${p.ref}|${i}|${j}`; return champ(k, e.act, `${c[n()]}, ${taille(s)}, ${t('q')}`); }).join('')}`).join('')}</div>`;
const champ = (k, l, nom) => `<input type="text" inputmode="numeric" maxlength="3" data-k="${k}" data-l="${l}" value="${e.liv[l].q[k] || ''}" placeholder="0" aria-label="${h(nom)}" autocomplete="off">`;
const onglets = () => `<div class="livs" role="group" aria-label="${t('livN')}">${e.liv.map((l, i) => `<button data-liv="${i}" aria-pressed="${i === e.act}">${t('livraison')} ${i + 1}, ${jour(l.date, true)}</button>`).join('')}${e.liv.length < SAISON.livraisons ? `<button data-plus class="lien">${t('ajouter')}</button>` : ''}</div>`;
const mat = p => (p?.cuir ? t('cuir') : t('matiere'));
const pied = p => { const m = somme(r => r === p.ref); return `<p><strong>${nb(m.q)}, ${euro(m.ht)}</strong></p><button class="plein" data-feuille>${t('feuille')}</button>`; };
function fiche() {
  const p = P(e.choix), f = $('#fiche'); if (!p) { f.hidden = true; return; } const haut = f.hidden ? 0 : f.querySelector('.corps')?.scrollTop || 0; f.hidden = false; f.setAttribute('aria-label', p.nom[n()]);
  f.innerHTML = `<div class="tetef"><button data-fermer class="lien">${t('retour')}</button><span><button data-pas="-1" class="lien">${t('prec')}</button><button data-pas="1" class="lien">${t('suiv')}</button></span></div>
    <div class="corps"><h2 tabindex="-1">${h(p.nom[n()])}</h2><p class="sousnom">${p.ref}, ${SAISON[e.langue]}</p><p class="prix"><strong>${euro(p.prix)}</strong> ${t('gros')} ${t('ht')}, ${euro(p.public)} ${t('public')}</p>
    <h3>${t('compo')}</h3><p class="compo">${h(p.compo[n()])}</p><p>${h(p.detail[n()])}</p><p class="toucher">${h(p.main[n()])}</p>
    <div class="deuxb">${salle && e.vue === 'salle' ? `<button class="plein" data-matiere aria-pressed="false">${mat(p)}</button>` : ''}<button class="contour" data-echant aria-pressed="${e.echant.has(p.ref)}">${e.echant.has(p.ref) ? t('echantOui') : t('echant')}</button></div>
    <h3>${t('livrer')}</h3>${onglets()}<label class="dl"><span class="cache">${t('livrer')}</span><input type="date" data-date="${e.act}" value="${e.liv[e.act].date}" min="${SAISON.debut}" max="${SAISON.fin}"></label>
    ${grille(p)}
    <h3>${t('avec')}</h3><div class="avec">${p.avec.map(i => { const o = PIECES.find(x => x.img === i); return `<button data-ref="${o.ref}"><span><img src="${photo(o)}" alt="" loading="lazy"></span>${h(o.nom[n()])}</button>`; }).join('')}</div></div><div class="piedf" id="pied">${pied(p)}</div>`; f.querySelector('.corps').scrollTop = haut;
}
const matiereVue = oui => { const b = $('[data-matiere]'); if (b) { b.textContent = oui ? t('recul') : mat(P(e.choix)); b.setAttribute('aria-pressed', oui); } document.body.classList.toggle('loupe', oui); $('#lampe').textContent = oui ? (doigt ? t('lampeT') : t('lampe')) : ''; };
function choisir(ref, foyer = true) {
  if (ref && !$('#reglages').hidden) { $('#reglages').hidden = true; document.body.classList.remove('regle'); $('[data-reglages]')?.setAttribute('aria-expanded', false); }
  const avant = e.choix; e.choix = ref; if (!ref) inviter(); document.body.classList.toggle('prise', !!ref); matiereVue(false); fiche(); salle?.choisir(ref, e.col[ref] || 0); if (ref && salle) salle.teinter(ref, e.col[ref] || 0);
  document.querySelectorAll('#index [data-ref]').forEach(b => b.toggleAttribute('aria-current', b.dataset.ref === ref)); $('#etiquette').textContent = '';
  if (ref) { if (foyer) $('#fiche h2').focus({ preventScroll: true }); dire(P(ref).nom[n()]); } else if (avant) (e.vue === 'liste' ? $(`#liste [data-ref="${avant}"]`) : $(`#index [data-ref="${avant}"]`))?.focus({ preventScroll: true });
}

// tiroirs : déjà = la salle l'a ouvert elle-même (pièce choisie dans la liste ou par « Suivant »)
function tiroir(i, deja) { if (!R || ET) return; e.tir = i; if (!deja) salle?.ouvrir(i); document.body.classList.toggle('tire', i !== null); barre(); if (i !== null && !deja) { dire(R.tiroirs[i].nom[n()]); } }

/* ---------- mentions légales : obligatoires sur toutes les pages du site ---------- */
const droits = () => fr() ? '<p class="droits"><a href="/fr/mentions-legales/">Mentions légales</a> <a href="/fr/cookies/">Vie privée</a></p>' : '<p class="droits"><a href="/legal/">Legal notice</a> <a href="/cookies/">Privacy</a></p>';
/* ---------- à l'image de la marque ---------- */
const adresse = boutique => { const u = new URL(location.pathname, location.origin), p = u.searchParams; p.set('brand', MARQUE); p.set('room', style.lieu); if (R) p.set('range', RAYON); if (style.mur) p.set('wall', style.mur.slice(1)); if (style.encre) p.set('ink', style.encre.slice(1)); p.set('lang', e.langue); if (boutique) p.set('view', 'store'); return u; };
// la porte vers JR SEPTIME (31/12/2026) : un mail déjà rempli, avec le nom de la marque et le lien de sa pièce. Jamais dans le lien envoyé à une boutique.
const MAIL = 'contact@jr-septime.com', ecrire = () => { const m = MARQUE === 'Your Brand' ? '' : MARQUE, q = encodeURIComponent; return `mailto:${MAIL}?subject=${q('Showroom' + (m && ', ' + m))}&body=${q((fr() ? ['La marque : ' + m, 'Sa pièce : ' + adresse().href, 'Un bon jour pour quinze minutes en visio : '] : ['The brand: ' + m, 'The room: ' + adresse().href, 'A good day for fifteen minutes on video: ']).join('\r\n\r\n'))}`; };
const parler = c => BOUTIQUE_SEULE ? '' : `<a class="${c}" data-parler href="${h(ecrire())}">${t('parler')}</a>`;
function reglages() {
  const r = $('#reglages'); r.setAttribute('aria-label', t('regT'));
  r.innerHTML = `<div class="tetef"><h2 tabindex="-1">${t('regT')}</h2><button data-regferme class="lien">${t('regF')}</button></div><p>${t('regP')}</p>
    <label for="r-nom">${t('nomM')}</label><input id="r-nom" maxlength="28" value="${h(MARQUE)}" autocomplete="off" spellcheck="false">
    <h3>${fr() ? 'Vos pièces' : 'Your pieces'}</h3><div class="rayons">${[['', 'Clothes', 'Vêtements'], ['footwear', 'Footwear', 'Footwear'], ['jewellery', 'Jewellery', 'Bijoux'], ['eyewear', 'Eyewear', 'Lunettes'], ['bags', 'Bags', 'Sacs']].map(x => `<button data-range="${x[0]}" aria-pressed="${x[0] === (RAYON || '')}">${x[1 + n()]}</button>`).join('')}</div>
    <h3>${t('lieu')}</h3><div class="lieux">${LIEUX.filter(l => l !== 'galerie' || style.lieu === l).map(l => `<button data-lieu="${l}" aria-pressed="${l === style.lieu}"><img src="decors/vignette-${l}.webp" alt="" width="240" height="150">${t('lieux')[l]}</button>`).join('')}</div>
    <div class="piedr"><div class="paire">${parler('plein')}<button class="contour" data-copier aria-label="${t('lien')}">${t('lienB')}</button></div><p id="lien" role="status"></p>${droits()}</div>`;
}
const memoriser = () => { history.replaceState(null, '', adresse()); };
async function changer(x) {
  Object.assign(style, x); memoriser(); document.querySelectorAll('[data-lieu]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lieu === style.lieu));
  try { if ('lieu' in x) { document.body.dataset.lieu = style.lieu; await salle.decor(style.lieu); } if ('mur' in x || 'encre' in x) await salle.habiller({ mur: style.mur, encre: style.encre }); } catch (y) { console.error(y); }
}
function ouvrirReglages(oui) { const r = $('#reglages'); if (oui) { if (e.choix) choisir(null); reglages(); } r.hidden = !oui; document.body.classList.toggle('regle', oui); $('[data-reglages]')?.setAttribute('aria-expanded', oui); (oui ? r.querySelector('h2') : $('[data-reglages]'))?.focus({ preventScroll: true }); }

/* ---------- bon de commande ---------- */
const lignes = l => { const m = new Map(); for (const [k] of Object.entries(l.q)) { const [r, c] = k.split('|'); m.set(`${r}|${c}`, [P(r), +c]); } return [...m.values()].sort((a, b) => PIECES.indexOf(a[0]) - PIECES.indexOf(b[0]) || a[1] - b[1]); };
const planche = () => { const m = new Map(); for (const l of e.liv) for (const [p, k] of lignes(l)) m.set(`${p.ref}|${k}`, [p, k]); return m.size ? `<div class="planche" role="img" aria-label="${t('selection')}: ${h([...m.values()].map(([p, k]) => `${p.nom[n()]}, ${p.coloris[k][n()]}`).join('. '))}">${[...m.values()].map(([p, k]) => `<span class="vig" style="--h:${p.vol ? .42 : p.socle ? .16 : p.m / 1.08}">${vig(p, k)}</span>`).join('')}</div>` : ''; };
function feuille() {
  const s = somme(), ok = s.ht >= SAISON.minimum, f = $('#feuille'), c = e.cde, x = TP[e.langue]; if (!ok) c.etape = c.vu = 0;
  if (c.etape) { const [titre, intro, dedans] = corps(c, { x, h, marque: MARQUE, boutique: BOUTIQUE.nom, euro, jour, liv: e.liv, compte, nb, date: heure });
    f.innerHTML = `<div class="ftete"><button class="lien" data-ferme>${t('fermer')}</button><span><button class="lien" data-csv><span class="long">${t('csv')}</span><span class="bref">Excel</span></button><button class="lien" data-imprimer>${t('imprimer')}</button></span></div>${c.etape < 4 ? nav(c, x, ok) : ''}<h2 tabindex="-1">${titre}</h2><p class="intro">${intro}</p><div class="fin pas"><div class="pasc">${dedans}</div><div class="tot" id="tot">${total(s, ok)}</div></div>${droits()}`; return; }
  f.innerHTML = `<div class="ftete"><button class="lien" data-ferme>${t('fermer')}</button><span><button class="lien" data-csv ${s.q ? '' : 'disabled'}><span class="long">${t('csv')}</span><span class="bref">Excel</span></button><button class="lien" data-imprimer>${t('imprimer')}</button></span></div>${nav(c, x, ok)}
    <h2 tabindex="-1">${h(MARQUE)}</h2><p class="intro">${t('feuille')}, ${SAISON[e.langue]}. ${t('cloture')} ${jour(SAISON.cloture)}. ${t('fenetre')} ${jour(SAISON.debut, true)} ${t('et')} ${jour(SAISON.fin)}.</p>
    <p class="adr"><strong>${h(BOUTIQUE.nom)}</strong><br>${h(BOUTIQUE.adresse)}</p>
    ${planche()}
    ${e.liv.map((l, i) => { const c = compte(l), li = lignes(l); return `<section class="liv" aria-label="${t('livraison')} ${i + 1}"><div class="livt"><h3>${t('livraison')} ${i + 1}</h3><label><span class="cache">${t('livrer')}</span><input type="date" data-date="${i}" value="${l.date}" min="${SAISON.debut}" max="${SAISON.fin}"></label><p id="lt${i}">${nb(c.q)}, ${euro(c.ht)}</p>${e.liv.length > 1 ? `<button class="lien" data-moins="${i}">${t('retirer')}</button>` : ''}</div>
      ${li.length ? `<div class="lgs">${li.map(([p, k]) => { const q = p.tailles.map((_, j) => l.q[`${p.ref}|${k}|${j}`] || 0), n1 = q.reduce((a, b) => a + b, 0); return `<div class="lg"><span class="vig">${vig(p, k)}</span><div class="lgn"><strong>${h(p.nom[n()])}</strong><span class="cl">${p.ref}, ${h(p.coloris[k][n()])} <i style="background:${p.coloris[k][2]}"></i></span><span>${h(p.compo[n()])}</span></div>
        <div class="tls">${p.tailles.map((sz, j) => `<label>${h(taille(sz))}${champ(`${p.ref}|${k}|${j}`, i, `${p.nom[n()]}, ${p.coloris[k][n()]}, ${taille(sz)}, ${t('q')}`)}</label>`).join('')}</div>
        <div class="lgp"><span>${euro(p.prix)} ${t('gros')}</span><strong data-som="${i}|${p.ref}|${k}">${nb(n1)}, ${euro(n1 * p.prix)}</strong>${e.liv.length > 1 ? `<label class="mv"><span class="cache">${t('deplacer')}</span><select data-mv="${i}|${p.ref}|${k}">${e.liv.map((x, y) => `<option value="${y}" ${y === i ? 'selected' : ''}>${t('livraison')} ${y + 1}, ${jour(x.date, true)}</option>`).join('')}</select></label>` : ''}</div></div>`; }).join('')}</div>` : `<p class="rien">${t('vide')}</p>`}</section>`; }).join('')}
    ${e.liv.length < SAISON.livraisons ? `<p class="ajl"><button class="contour" data-plus>${t('ajouter')}</button> <span>${t('une')}</span></p>` : ''}
    ${e.echant.size ? `<h3>${t('echantillons')}</h3><p class="ech">${[...e.echant].map(r => `${h(P(r).nom[n()])}, ${h(P(r).compo[n()])}`).join('<br>')}</p>` : ''}
    <div class="fin"><div><label for="f-bon">${t('bon')}</label><input id="f-bon" maxlength="40" value="${h(e.bon)}" autocomplete="off"><label for="f-note">${t('note')}</label><textarea id="f-note" rows="3" maxlength="400">${h(e.note)}</textarea></div>
    <div class="tot" id="tot">${total(s, ok)}</div></div>${droits()}`;
}
const heure = d => `${TP[e.langue].le} ${new Intl.DateTimeFormat(fr() ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(d)} ${TP[e.langue].a} ${new Intl.DateTimeFormat(fr() ? 'fr-FR' : 'en-GB', { hour: '2-digit', minute: '2-digit' }).format(d)}`;
const total = (s, ok = s.ht >= SAISON.minimum) => { const c = e.cde, x = TP[e.langue], k = c.etape; return `<p class="gros">${euro(s.ht)} <span>${t('ht')}</span></p><p>${nb(s.q)}. ${t('valeur')} ${euro(s.pub)}.</p>${k ? '' : `<p>${t('min')} ${euro(SAISON.minimum)}, ${ok ? t('atteint') : `${t('manque')} ${euro(SAISON.minimum - s.ht)}`}.</p>`}<div class="suite">${k < 4 ? `<button class="plein" data-suite ${pret(c, ok) ? '' : 'disabled'}>${x.suite[k]}</button>` : `<button class="plein" data-ferme>${t('fermer')}</button>${parler('lien')}`}${k && k < 4 ? `<button class="lien" data-etape="${k - 1}">${x.avant}</button>` : ''}</div>${s.q && !k ? `<button class="lien" data-vider>${t('vider')}</button>` : ''}`; };
const pas = k => { const c = e.cde; c.etape = k; c.vu = Math.max(c.vu, Math.min(k, 3)); feuille(); $('#feuille').scrollTop = 0; $('#feuille h2').focus({ preventScroll: true }); dire($('#feuille h2').textContent); };
// une quantité ou une date qui change remet l'accord à zéro : on n'accepte que ce qu'on a sous les yeux
const reprendre = () => { Object.assign(e.cde, { ok: false, quand: null, etape: 0, vu: 0 }); };
function ouvrirFeuille(oui) { const f = $('#feuille'); f.hidden = !oui; document.body.classList.toggle('papier', oui); for (const s of ['header', '#toile', '#index', '#fiche', '#liste', '#reglages']) $(s).inert = oui; salle?.pause(oui || e.vue === 'liste'); if (oui) { if (e.cde.etape > 3) reprendre(); feuille(); f.scrollTop = 0; f.querySelector('h2').focus({ preventScroll: true }); } else { barre(); fiche(); $('[data-feuille]')?.focus({ preventScroll: true }); } }
function csv() {
  const v = x => { let s = String(x ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; }, L = [['Brand', 'Season', 'Store', 'Address', 'Store reference', 'Delivery', 'Wanted on', 'Ref', 'Piece', 'Colour', 'Composition', 'Size', 'Quantity', 'Wholesale', 'Total', 'Note']];
  e.liv.forEach((l, i) => lignes(l).forEach(([p, k]) => p.tailles.forEach((s, j) => { const q = l.q[`${p.ref}|${k}|${j}`]; if (q) L.push([MARQUE, SAISON.en, BOUTIQUE.nom, BOUTIQUE.adresse, e.bon, i + 1, l.date, p.ref, p.nom[0], p.coloris[k][0], p.compo[0], s, q, p.prix, q * p.prix, e.note]); })));
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + L.map(x => x.map(v).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' })); a.download = `order-${MARQUE.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/* ---------- gestes ---------- */
const plusMois = d => { const x = new Date(d + 'T12:00'); x.setMonth(x.getMonth() + 1); const s = x.toISOString().slice(0, 10); return s > SAISON.fin ? SAISON.fin : s; };
const partout = () => { garder(); if (salle && !BOUTIQUE_SEULE) memoriser(); if (!$('#reglages').hidden) reglages(); barre(); if (!$('#feuille').hidden) feuille(); fiche(); };
document.addEventListener('click', ev => {
  const m = ev.target.closest('[data-parler]'); if (m) { m.href = ecrire(); if ($('#reglages').contains(m)) $('#lien').textContent = MAIL; return; } // l'adresse s'affiche aussi, si l'ordinateur n'ouvre aucun mail
  const b = ev.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.lieu) changer({ lieu: d.lieu }); else if ('range' in d) { if (d.range !== (RAYON || '')) { const u = adresse(); d.range ? u.searchParams.set('range', d.range) : u.searchParams.delete('range'); location.assign(u); } } else if ('reglages' in d) ouvrirReglages($('#reglages').hidden); else if ('regferme' in d) ouvrirReglages(false);
  else if ('copier' in d) { const a = adresse(true).href; (navigator.clipboard ? navigator.clipboard.writeText(a) : Promise.reject()).then(() => { $('#lien').textContent = t('lienOui'); }, () => { $('#lien').textContent = `${t('lienNon')} ${a}`; }); }
  else if ('tir' in d) tiroir(d.tir === '' ? null : +d.tir); else if (d.ref) choisir(d.ref); else if ('fermer' in d) choisir(null); else if (d.pas) { const i = PIECES.findIndex(p => p.ref === e.choix); choisir(PIECES[(i + +d.pas + PIECES.length) % PIECES.length].ref, false); $(`[data-pas="${d.pas}"]`).focus(); }
  else if ('son' in d) musique();
  else if ('langue' in d) { e.langue = fr() ? 'en' : 'fr'; partout(); $('[data-langue]')?.focus(); }
  else if ('feuille' in d) ouvrirFeuille(true); else if ('ferme' in d) ouvrirFeuille(false);
  else if ('vue' in d) { vue(e.vue === 'liste' ? 'salle' : 'liste'); $('[data-vue]').focus(); }
  else if (d.liv) { e.act = +d.liv; fiche(); $(`[data-liv="${e.act}"]`).focus(); }
  else if ('plus' in d) { e.liv.push({ date: plusMois(e.liv.at(-1).date), q: {} }); e.act = e.liv.length - 1; reprendre(); partout(); ($('#feuille').hidden ? $(`[data-liv="${e.act}"]`) : $(`#feuille [data-date="${e.act}"]`))?.focus(); }
  else if (d.moins) { const l = e.liv.splice(+d.moins, 1)[0], c = e.liv[Math.max(0, +d.moins - 1)]; for (const [k, q] of Object.entries(l.q)) c.q[k] = Math.min(999, (c.q[k] || 0) + q); e.act = 0; reprendre(); partout(); $('#feuille h2').focus(); }
  else if (d.col) { e.col[e.choix] = +d.col; salle?.teinter(e.choix, +d.col); document.querySelectorAll('[data-col]').forEach(x => x.setAttribute('aria-pressed', x === b)); }
  else if ('matiere' in d) { const oui = b.getAttribute('aria-pressed') !== 'true'; salle.matiere(oui); matiereVue(oui); }
  else if ('echant' in d) { e.echant.has(e.choix) ? e.echant.delete(e.choix) : e.echant.add(e.choix); garder(); const o = e.echant.has(e.choix); b.textContent = o ? t('echantOui') : t('echant'); b.setAttribute('aria-pressed', o); }
  else if ('csv' in d) csv(); else if ('imprimer' in d) print(); else if ('suite' in d) pas(e.cde.etape + 1); else if (d.etape) pas(+d.etape); else if ('mandat' in d) { e.cde.mandat = true; feuille(); $('[data-mandat]').focus(); }
  else if ('vider' in d) { e.liv = [{ date: SAISON.premiere, q: {} }]; e.act = 0; reprendre(); e.echant.clear(); partout(); $('#feuille h2').focus(); }
});
document.addEventListener('input', ev => {
  const i = ev.target; 
  if (i.id === 'r-nom') { clearTimeout(changer.n); changer.n = setTimeout(() => { MARQUE = propre(i.value, 28) || 'Your Brand'; memoriser(); barre(); salle.habiller({ marque: MARQUE }); }, 140); return; }
  if (i.id === 'f-bon') { e.bon = i.value; return garder(); } if (i.id === 'f-note') { e.note = i.value; return garder(); }
  const pc = { 'p-adr': 'adr', 'p-heures': 'heures', 'p-nom': 'nom', 'p-role': 'role' }[i.id]; if (pc) { e.cde[pc] = i.value; if (pc === 'nom' && e.cde.ok) $('#p-fait').textContent = i.value.trim() ? TP[e.langue].fait(i.value, heure(e.cde.quand)) : ''; $('[data-suite]').disabled = !pret(e.cde, true); return garder(); } if (!i.dataset.k) return;
  const q = parseInt(i.value.replace(/\D/g, ''), 10) || 0, l = +i.dataset.l; i.value = q || ''; if (q) e.liv[l].q[i.dataset.k] = q; else delete e.liv[l].q[i.dataset.k]; reprendre(); garder();
  if ($('#feuille').hidden) { $('#pied').innerHTML = pied(P(e.choix)); const b = $('#barre [data-feuille]'), s = somme().q; b.innerHTML = `<span class="long">${t('feuille')}</span><span class="bref">${t('bref')}</span>${s ? ` <b>${s}</b>` : ''}`; }
  else { const c = compte(e.liv[l]), [r, k] = i.dataset.k.split('|'), p = P(r), m = p.tailles.reduce((a, _, j) => a + (e.liv[l].q[`${r}|${k}|${j}`] || 0), 0); $(`#lt${l}`).textContent = `${nb(c.q)}, ${euro(c.ht)}`; $(`[data-som="${l}|${r}|${k}"]`).textContent = `${nb(m)}, ${euro(m * p.prix)}`; $('#tot').innerHTML = total(somme()); }
});
document.addEventListener('change', ev => {
  const i = ev.target, c = e.cde; if (i.id === 'p-ok') { c.ok = i.checked; c.quand = i.checked ? new Date() : null; $('#p-fait').textContent = c.ok && c.nom.trim() ? TP[e.langue].fait(c.nom, heure(c.quand)) : ''; $('[data-suite]').disabled = !pret(c, true); }
  else if (i.name === 'p-tout') { c.tout = i.value; garder(); } else if (i.name === 'p-mode') { c.mode = i.value; feuille(); $(`[name=p-mode][value=${c.mode}]`).focus(); }
  else if (i.dataset.date) { if (dateOk(i.value)) { e.liv[+i.dataset.date].date = i.value; reprendre(); } partout(); }
  else if (i.dataset.mv) { const [a, r, k] = i.dataset.mv.split('|'), A = e.liv[a].q, B = e.liv[+i.value].q; for (const c of Object.keys(A)) if (c.startsWith(`${r}|${k}|`)) { B[c] = Math.min(999, (B[c] || 0) + A[c]); delete A[c]; } reprendre(); partout(); }
});
document.addEventListener('keydown', ev => { if (ev.key !== 'Escape') return; if (!$('#feuille').hidden) (e.cde.etape && e.cde.etape < 4 ? pas(e.cde.etape - 1) : ouvrirFeuille(false)); else if (!$('#reglages').hidden) ouvrirReglages(false); else if (document.body.classList.contains('loupe')) { salle.matiere(false); matiereVue(false); } else if (e.choix) choisir(null); else if (e.tir !== null) tiroir(null); });
function vue(x) { if (!$('#reglages').hidden) ouvrirReglages(false); e.vue = x; document.body.classList.toggle('enliste', x === 'liste'); $('#liste').hidden = x !== 'liste'; if (e.choix) choisir(null); salle?.pause(x === 'liste'); barre(); }

/* ---------- ouverture ---------- */
const zone = () => { const r0 = $('#reglages'), f = $('#fiche'), W = innerWidth, H = innerHeight; if (!r0.hidden) { const r = r0.getBoundingClientRect(); return W <= 760 ? { x0: 0, x1: W, y0: 56, y1: Math.max(180, r.top) } : { x0: r.right, x1: W, y0: 0, y1: H }; } if (f.hidden) return { x0: 0, x1: W, y0: 0, y1: H }; const r = f.getBoundingClientRect(); return r.width > W * .8 ? { x0: 0, x1: W, y0: 56, y1: r.top } : { x0: 0, x1: r.left, y0: 60, y1: H - 24 }; };
$('#charge').textContent = t('charge'); document.body.dataset.lieu = style.lieu; barre();
try {
  if (!document.createElement('canvas').getContext('webgl2')) throw new Error('webgl2');
  const { creerSalle } = await import('./salle.js');
  salle = await creerSalle({ toile: $('#toile'), decor: style.lieu, marque: MARQUE, mur: style.mur, encre: style.encre, pieces: PIECES, rayon: R, langue: n(), surTiroir: tiroir, reduit, zone, surChoix: (p, c) => { if (p && c !== undefined) e.col[p.ref] = c; choisir(p?.ref || null); }, surZoom: matiereVue, surSurvol: (p, c) => { const b = $('#etiquette'); b.textContent = p ? p.nom[n()] + (c === undefined ? '' : `, ${p.coloris[c][n()]}`) : ''; if (p) { const q = salle.ecran(p.ref); b.style.transform = `translate(-50%,0) translate(${q.x}px,${q.y}px)`; } } });
  window.galerie = salle; barre(); document.body.classList.add('prete');
} catch (x) { console.error(x); vue('liste'); $('#liste .intro').textContent = `${t('echec')} ${t('demo')}`; document.body.classList.add('prete'); }
if (url.has('sheet') && somme().q) ouvrirFeuille(true);  // la page Wholesale ouvre directement le bon commencé là-bas
