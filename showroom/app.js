/* Showroom JR SEPTIME, maquette. Tout reste dans le navigateur : rien n'est envoyé. */
(() => {
  const T = {
    en: {
      titre: 'Showroom', code: 'Access code', entrer: 'Enter', faux: 'This code is not valid.', aide: 'Private access, for stores.', essai: 'Demo code: DEMO',
      stock: 'Reorder', aw27: 'AW27', stockInfo: 'In stock. Ships this week.', aw27Info: 'Pre-order. Orders until 26 February 2027. Delivery July and August 2027.',
      gros: 'Wholesale', public: 'Retail', reste: 'left', rupture: 'Sold out', qte: 'Quantity', unique: 'One size',
      total: 'Your order', pieces: 'pieces', piece: 'piece', ht: 'excl. VAT', valeur: 'Retail value', vide: 'Nothing here yet. Type a quantity under a product.', min: 'Minimum order', manque: 'to go', commander: 'Review the order', vider: 'Clear',
      verif: 'Review the order', bon: 'Your order reference', date: 'Wanted from', note: 'Note for the brand', annuler: 'Back', envoyer: 'Send to the brand', livraison: 'Delivery',
      envoye: 'Order sent.', envoyeTexte: 'has it now, with your address and every line. The brand invoices and ships.', recoit: 'What the brand receives', csv: 'Download for Excel', imprimer: 'Print', retour: 'Back to the products', suivre: 'See my orders',
      commandes: 'Orders', recommencer: 'Order again', aucune: 'No order yet.', repris: 'Quantities copied. Check and send.', reprisPartiel: 'Quantities copied, within the stock left.',
      s0: 'Sent to the brand', s1: 'Confirmed', s2: 'Shipped', confirmer: 'Confirm', expedier: 'Mark as shipped',
      vueBoutique: 'Store', vueMarque: 'Brand', vueAgence: 'JR SEPTIME', voir: 'View as', demo: 'Demo. Fictional products, nothing is sent.',
      recues: 'Orders received', recuesTexte: 'Every order arrives here, ready to invoice and ship.', encours: 'Orders in progress', caTexte: 'All brands, all stores, on one page.', caTotal: 'Total ordered', nb: 'Orders', panier: 'Average order', boutique: 'Store', marque: 'Brand', type: 'Type', statut: 'Status', montant: 'Amount', quitter: 'Leave', reset: 'Restart', sku: 'SKU', nbP: 'Pieces', dp: ':', total2: 'Total', ref: 'Order', couleur: 'Colour', taille: 'Size', produit: 'Product', prixU: 'Unit', jour: 'Date'
    },
    fr: {
      titre: 'Showroom', code: "Code d'accès", entrer: 'Entrer', faux: "Ce code n'est pas valable.", aide: 'Accès privé, réservé aux boutiques.', essai: 'Code de démonstration : DEMO',
      stock: 'Réassort', aw27: 'AH27', stockInfo: 'En stock. Expédié cette semaine.', aw27Info: "Précommande. Commandes jusqu'au 26 février 2027. Livraison en juillet et août 2027.",
      gros: 'Prix boutique', public: 'Prix public', reste: 'restants', rupture: 'Épuisé', qte: 'Quantité', unique: 'Taille unique',
      total: 'Votre commande', pieces: 'pièces', piece: 'pièce', ht: 'HT', valeur: 'Valeur en prix public', vide: 'Encore vide. Tapez une quantité sous un produit.', min: 'Minimum de commande', manque: 'encore', commander: 'Relire la commande', vider: 'Vider',
      verif: 'Relire la commande', bon: 'Votre numéro de bon', date: 'À livrer à partir du', note: 'Mot pour la marque', annuler: 'Retour', envoyer: 'Envoyer à la marque', livraison: 'Livraison',
      envoye: 'Commande envoyée.', envoyeTexte: "l'a reçue, avec votre adresse et chaque ligne. La marque facture et expédie.", recoit: 'Ce que reçoit la marque', csv: 'Télécharger pour Excel', imprimer: 'Imprimer', retour: 'Retour aux produits', suivre: 'Voir mes commandes',
      commandes: 'Commandes', recommencer: 'Recommander', aucune: 'Pas encore de commande.', repris: 'Quantités recopiées. Relisez et envoyez.', reprisPartiel: 'Quantités recopiées, dans la limite du stock.',
      s0: 'Envoyée à la marque', s1: 'Confirmée', s2: 'Expédiée', confirmer: 'Confirmer', expedier: 'Marquer expédiée',
      vueBoutique: 'Boutique', vueMarque: 'Marque', vueAgence: 'JR SEPTIME', voir: 'Voir comme', demo: "Démonstration. Produits inventés, rien n'est envoyé.",
      recues: 'Commandes reçues', recuesTexte: 'Chaque commande arrive ici, prête à facturer et à expédier.', encours: 'Commandes en cours', caTexte: 'Toutes les marques, toutes les boutiques, sur une page.', caTotal: 'Total commandé', nb: 'Commandes', panier: 'Commande moyenne', boutique: 'Boutique', marque: 'Marque', type: 'Type', statut: 'Statut', montant: 'Montant', quitter: 'Quitter', reset: 'Relancer', sku: 'Réf.', nbP: 'Pièces', dp: '\u00a0:', total2: 'Total', ref: 'Commande', couleur: 'Coloris', taille: 'Taille', produit: 'Produit', prixU: 'Prix', jour: 'Date'
    }
  };
  const url = new URLSearchParams(location.search);
  const MARQUE = (url.get('brand') || 'Your Brand').trim().slice(0, 40) || 'Your Brand';
  const CLE = 'jrs-showroom-demo';
  const lire = () => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch { return {}; } };
  const memo = lire();
  const e = {
    langue: url.get('lang') === 'fr' ? 'fr' : url.get('lang') === 'en' ? 'en' : memo.langue || 'en',
    ouvert: !!memo.ouvert, vue: 'boutique', page: 'produits', mode: 'stock',
    panier: memo.panier || { stock: {}, aw27: {} }, commandes: memo.commandes || exemples(), derniere: null, message: ''
  };
  const garder = () => { try { localStorage.setItem(CLE, JSON.stringify({ langue: e.langue, ouvert: e.ouvert, panier: e.panier, commandes: e.commandes })); } catch { /* navigation privée : la démo marche sans mémoire */ } };
  const t = k => T[e.langue][k];
  const h = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const euro = (n, d = 0) => new Intl.NumberFormat(e.langue === 'fr' ? 'fr-FR' : 'en-IE', { style: 'currency', currency: 'EUR', minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
  const jour = d => new Intl.DateTimeFormat(e.langue === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(d));
  const nomP = p => p.nom[e.langue === 'fr' ? 1 : 0];
  const taille = x => (x === 'One size' ? t('unique') : x);
  const cle = (ref, c, s) => `${ref}|${c}|${s}`;
  const produit = ref => DEMO.produits.find(p => p.ref === ref);

  function exemples() {
    const f = (n, jours, boutique, mode, statut, lignes) => ({ n, date: Date.now() - jours * 864e5, boutique, mode, statut, lignes, bon: '', note: '', adresse: '', exemple: true });
    return [
      f('JS-1003', 3, 'Example Store, Lyon', 'stock', 1, [['SN-07', 0, 2, 4], ['SN-07', 0, 3, 4], ['CP-08', 0, 0, 10]]),
      f('JS-1002', 9, 'Example Store, Antwerp', 'aw27', 1, [['BP-01', 1, 1, 12], ['JK-06', 1, 1, 6], ['JK-06', 1, 2, 6], ['WA-05', 0, 0, 5]]),
      f('JS-1001', 16, 'Example Store, Bordeaux', 'stock', 2, [['TB-02', 0, 0, 12], ['CB-03', 1, 0, 6]])
    ];
  }
  const montant = c => c.lignes.reduce((a, [r, , , q]) => a + produit(r).prix * q, 0);
  const nombre = c => c.lignes.reduce((a, l) => a + l[3], 0);
  // Le stock baisse avec chaque réassort passé dans la démo (les exemples sont déjà déduits).
  const reste = (p, c, s) => p.coloris[c][2][s] - e.commandes.filter(o => o.mode === 'stock' && !o.exemple).flatMap(o => o.lignes).filter(l => l[0] === p.ref && l[1] === c && l[2] === s).reduce((a, l) => a + l[3], 0);
  const lignes = mode => Object.entries(e.panier[mode]).filter(([, q]) => q > 0).map(([k, q]) => { const [r, c, s] = k.split('|'); return [r, +c, +s, q]; }).filter(([r, c, s]) => produit(r)?.coloris[c]?.[2][s] !== undefined);
  const somme = mode => { const l = lignes(mode); return { l, q: l.reduce((a, x) => a + x[3], 0), ht: l.reduce((a, x) => a + produit(x[0]).prix * x[3], 0), pub: l.reduce((a, x) => a + produit(x[0]).public * x[3], 0) }; };

  const app = document.getElementById('app');
  const dire = m => { document.getElementById('annonce').textContent = m; };

  /* ---------- vues ---------- */
  const entete = () => `<header>${e.ouvert && e.vue === 'boutique' ? '<button class="marque-jr" data-page="produits">JR SEPTIME</button>' : '<strong class="marque-jr">JR SEPTIME</strong>'}<nav>
    ${e.ouvert && e.vue === 'boutique' ? `<button class="nom-m" data-page="produits" ${e.page === 'produits' ? 'aria-current="page"' : ''}>${h(MARQUE)}</button><button data-page="commandes" ${e.page === 'commandes' ? 'aria-current="page"' : ''}>${t('commandes')}</button>` : ''}
    <button data-langue="${e.langue === 'fr' ? 'en' : 'fr'}" lang="${e.langue === 'fr' ? 'en' : 'fr'}">${e.langue === 'fr' ? 'EN' : 'FR'}</button>
    ${e.ouvert ? `<button data-quitter>${t('quitter')}</button>` : ''}</nav></header>`;

  const porte = () => `${entete()}<main class="porte"><h1>${t('titre')}</h1><form id="porte" novalidate>
    <label for="code">${t('code')}</label><div class="rang"><input id="code" name="code" autocomplete="off" autocapitalize="characters" spellcheck="false" ${e.message ? 'aria-invalid="true" aria-describedby="err"' : ''}><button class="plein">${t('entrer')}</button></div>
    ${e.message ? `<p id="err" class="erreur" role="alert">${h(e.message)}</p>` : ''}<p class="gris">${t('aide')}<br>${t('essai')}</p></form><p class="gris"><a href="${e.langue === 'fr' ? '/fr/mentions-legales/' : '/legal/'}">${e.langue === 'fr' ? 'Mentions légales' : 'Legal notice'}</a>. <a href="${e.langue === 'fr' ? '/fr/cookies/' : '/cookies/'}">${e.langue === 'fr' ? 'Vie privée' : 'Privacy'}</a>.</p></main>`;

  const carte = p => `<article class="carte" aria-labelledby="n-${p.ref}"><img src="img/${p.img}.webp" alt="${h(nomP(p))}, ${h(p.coloris[0][0])}" width="880" height="1100" loading="lazy">
    <div class="tete"><h3 id="n-${p.ref}">${h(nomP(p))}</h3><span class="gris">${p.ref}</span></div>
    <p class="prix"><strong>${euro(p.prix)}</strong> <span class="gris">${t('gros')} ${t('ht')}</span><span class="gris droite">${t('public')} ${euro(p.public)}</span></p>
    <div class="grille" style="--c:${p.tailles.length}"><span></span>${p.tailles.map(s => `<span class="entete-t">${h(taille(s))}</span>`).join('')}
    ${p.coloris.map(([nom, hex], c) => `<span class="couleur"><i style="background:${hex}"></i>${h(nom)}</span>${p.tailles.map((s, i) => champ(p, c, i, nom, s)).join('')}`).join('')}</div></article>`;
  const champ = (p, c, i, nom, s) => {
    const r = e.mode === 'stock' ? reste(p, c, i) : null, k = cle(p.ref, c, i), q = e.panier[e.mode][k] || '';
    if (r !== null && r <= 0) return `<span class="case vide"><span>${t('rupture')}</span></span>`;
    return `<span class="case"><input type="text" inputmode="numeric" pattern="[0-9]*" maxlength="3" data-k="${k}" ${r !== null ? `data-max="${r}"` : ''} value="${q}" placeholder="0" aria-label="${h(nomP(p))}, ${h(nom)}, ${h(taille(s))}, ${t('qte')}">${r !== null ? `<small>${r} ${t('reste')}</small>` : ''}</span>`;
  };

  const resume = () => {
    const s = somme(e.mode), mini = DEMO.minimum[e.mode], ok = s.ht >= mini;
    return `<h2>${t('total')}</h2>${s.l.length ? `<ul class="lignes">${s.l.map(([r, c, i, q]) => { const p = produit(r); return `<li><span>${q} × ${h(nomP(p))}<small>${h(p.coloris[c][0])}, ${h(taille(p.tailles[i]))}</small></span><span>${euro(p.prix * q)}</span></li>`; }).join('')}</ul>` : `<p class="gris vide-p">${t('vide')}</p>`}
      <dl><div><dt>${s.q} ${s.q === 1 ? t('piece') : t('pieces')}</dt><dd><strong>${euro(s.ht)}</strong> <span class="gris">${t('ht')}</span></dd></div><div class="gris"><dt>${t('valeur')}</dt><dd>${euro(s.pub)}</dd></div></dl>
      <div class="jauge" aria-hidden="true"><i style="transform:scaleX(${Math.min(1, s.ht / mini)})"></i></div><p class="gris petit">${t('min')} ${euro(mini)}${ok || !s.q ? '' : `, ${t('manque')} ${euro(mini - s.ht)}`}</p>
      <button class="plein large" data-verif ${ok ? '' : 'disabled'}>${t('commander')}</button>${s.q ? `<button class="lien" data-vider>${t('vider')}</button>` : ''}`;
  };

  const produits = () => `<main class="salle"><div class="titre"><h1>${h(MARQUE)}</h1><div class="onglets" role="group">${['stock', 'aw27'].map(m => `<button data-mode="${m}" aria-pressed="${e.mode === m}">${t(m)}</button>`).join('')}</div><p class="gris">${t(e.mode + 'Info')}</p></div>
    <div class="deux"><section class="cartes" aria-label="${h(MARQUE)}">${DEMO.produits.map(carte).join('')}</section><aside id="resume" aria-label="${t('total')}">${resume()}</aside></div></main>`;

  const tableau = c => `<table><thead><tr><th>${t('sku')}</th><th>${t('produit')}</th><th class="large-e">${t('couleur')}</th><th class="large-e">${t('taille')}</th><th class="n">${t('qte')}</th><th class="n large-e">${t('prixU')}</th><th class="n">Total</th></tr></thead><tbody>${c.lignes.map(([r, k, s, q]) => { const p = produit(r); return `<tr><td>${r}</td><td>${h(nomP(p))}<small class="etroit">${h(p.coloris[k][0])}, ${h(taille(p.tailles[s]))}</small></td><td class="large-e">${h(p.coloris[k][0])}</td><td class="large-e">${h(taille(p.tailles[s]))}</td><td class="n">${q}</td><td class="n large-e">${euro(p.prix)}</td><td class="n">${euro(p.prix * q)}</td></tr>`; }).join('')}</tbody><tfoot><tr><td colspan="2">${t('total2')} ${t('ht')}</td><td class="large-e"></td><td class="large-e"></td><td class="n">${nombre(c)}</td><td class="large-e"></td><td class="n">${euro(montant(c))}</td></tr></tfoot></table>`;

  const bon = c => `<div class="bon"><div class="bon-tete"><div><strong>${h(c.n)}</strong><br>${jour(c.date)}<br>${t(c.mode)}</div><div><span class="gris">${t('livraison')}</span><br>${h(c.boutique)}${c.adresse ? `<br>${h(c.adresse)}` : ''}${c.voulu ? `<br>${t('date')} ${jour(c.voulu + 'T12:00')}` : ''}</div><div>${c.bon ? `<span class="gris">${t('bon')}</span><br>${h(c.bon)}` : ''}</div></div>
    <div class="defile">${tableau(c)}</div>${c.note ? `<p><span class="gris">${t('note')}</span><br>${h(c.note)}</p>` : ''}</div>`;

  const envoyee = c => `<main class="page"><h1 tabindex="-1" id="fin">${t('envoye')}</h1><p class="grand">${h(MARQUE)} ${t('envoyeTexte')}</p><div class="actions"><button class="plein" data-csv="${c.n}">${t('csv')}</button><button class="contour" data-imprimer>${t('imprimer')}</button><button class="lien" data-page="commandes">${t('suivre')}</button><button class="lien" data-page="produits">${t('retour')}</button></div><h2>${t('recoit')}</h2>${bon(c)}</main>`;

  const pastille = c => `<span class="etat e${c.statut}">${t('s' + c.statut)}</span>`;
  const miennes = () => { const l = e.commandes.filter(c => !c.exemple); return `<main class="page"><h1>${t('commandes')}</h1>${l.length ? l.map(c => `<details class="cde" ${c === l[0] ? 'open' : ''}><summary><strong>${h(c.n)}</strong><span>${jour(c.date)}</span><span>${nombre(c)} ${t('pieces')}</span><span>${euro(montant(c))}</span>${pastille(c)}</summary>${bon(c)}<div class="actions"><button class="plein" data-encore="${c.n}">${t('recommencer')}</button><button class="contour" data-csv="${c.n}">${t('csv')}</button></div></details>`).join('') : `<p class="grand gris">${t('aucune')}</p><button class="plein" data-page="produits">${t('retour')}</button>`}</main>`; };

  const coteMarque = () => `<main class="page"><h1>${t('recues')}</h1><p class="grand">${t('recuesTexte')}</p>${e.commandes.map((c, i) => `<details class="cde" ${i === 0 ? 'open' : ''}><summary><strong>${h(c.n)}</strong><span>${h(c.boutique)}</span><span>${t(c.mode)}</span><span>${euro(montant(c))}</span>${pastille(c)}</summary>${bon(c)}<div class="actions">${c.statut === 0 ? `<button class="plein" data-statut="${c.n}">${t('confirmer')}</button>` : c.statut === 1 ? `<button class="plein" data-statut="${c.n}">${t('expedier')}</button>` : ''}<button class="contour" data-csv="${c.n}">${t('csv')}</button></div></details>`).join('')}</main>`;

  const agence = () => { const tot = e.commandes.reduce((a, c) => a + montant(c), 0); return `<main class="page"><h1>${t('encours')}</h1><p class="grand">${t('caTexte')}</p><dl class="chiffres"><div><dt>${t('caTotal')}</dt><dd>${euro(tot)}</dd></div><div><dt>${t('nb')}</dt><dd>${e.commandes.length}</dd></div><div><dt>${t('panier')}</dt><dd>${euro(tot / e.commandes.length)}</dd></div></dl>
    <div class="defile"><table><thead><tr><th>${t('ref')}</th><th>${t('jour')}</th><th>${t('marque')}</th><th>${t('boutique')}</th><th>${t('type')}</th><th class="n">${t('nbP')}</th><th class="n">${t('montant')} ${t('ht')}</th><th>${t('statut')}</th></tr></thead><tbody>${e.commandes.map(c => `<tr><td>${h(c.n)}</td><td>${jour(c.date)}</td><td>${h(MARQUE)}</td><td>${h(c.boutique)}</td><td>${t(c.mode)}</td><td class="n">${nombre(c)}</td><td class="n">${euro(montant(c))}</td><td>${pastille(c)}</td></tr>`).join('')}</tbody></table></div></main>`; };

  const barre = () => `<div class="demo"><span>${t('demo')}</span><div role="group" aria-label="${t('voir')}"><span class="v">${t('voir')}</span>${[['boutique', 'vueBoutique'], ['marque', 'vueMarque'], ['agence', 'vueAgence']].map(([v, k]) => `<button data-vue="${v}" aria-pressed="${e.vue === v}">${t(k)}</button>`).join('')}</div><button class="lien" data-reset>${t('reset')}</button></div>`;

  const dialogue = () => { const s = somme(e.mode), b = DEMO.boutique; return `<dialog id="dlg" aria-labelledby="dt"><form id="envoi"><h2 id="dt">${t('verif')}</h2><p>${s.q} ${s.q === 1 ? t('piece') : t('pieces')}, <strong>${euro(s.ht)}</strong> ${t('ht')}, ${t(e.mode)}</p><p class="gris">${t('livraison')}${t('dp')} ${h(b.nom)}, ${h(b.adresse)}</p>
    <label for="f-bon">${t('bon')}</label><input id="f-bon" name="bon" maxlength="40" autocomplete="off"><label for="f-date">${t('date')}</label><input id="f-date" name="voulu" type="date"><label for="f-note">${t('note')}</label><textarea id="f-note" name="note" rows="3" maxlength="400"></textarea>
    <div class="actions"><button class="plein">${t('envoyer')}</button><button type="button" class="lien" data-fermer>${t('annuler')}</button></div></form></dialog>`; };

  function rendre(haut = true) {
    document.documentElement.lang = e.langue; document.title = `${e.ouvert ? MARQUE + ', ' : ''}JR SEPTIME showroom`;
    const corps = e.vue === 'marque' ? coteMarque() : e.vue === 'agence' ? agence() : e.derniere ? envoyee(e.derniere) : e.page === 'commandes' ? miennes() : produits();
    const s = e.ouvert && e.vue === 'boutique' && !e.derniere && e.page === 'produits';
    app.innerHTML = e.ouvert ? entete() + corps + (s ? `<div class="bas" id="bas">${bas()}</div>` : '') + barre() : porte();
    if (haut) window.scrollTo(0, 0); garder();
  }
  const bas = () => { const s = somme(e.mode); return `<span><strong>${euro(s.ht)}</strong> ${s.q} ${s.q === 1 ? t('piece') : t('pieces')}</span><button class="plein" data-resume>${t('total')}</button>`; };
  const actualiser = () => { document.getElementById('resume').innerHTML = resume(); document.getElementById('bas').innerHTML = bas(); garder(); };

  /* ---------- actions ---------- */
  function csv(n) {
    const c = e.commandes.find(x => x.n === n); if (!c) return;
    // Un texte qui commence par = + - @ serait exécuté par Excel : on le neutralise.
    const v = x => { let s = String(x ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
    const l = [['Order', 'Date', 'Brand', 'Store', 'Address', 'Store reference', 'Type', 'SKU', 'Product', 'Colour', 'Size', 'Quantity', 'Unit price', 'Total', 'Note'], ...c.lignes.map(([r, k, s, q]) => { const p = produit(r); return [c.n, new Date(c.date).toISOString().slice(0, 10), MARQUE, c.boutique, c.adresse, c.bon, c.mode === 'stock' ? 'Reorder' : 'AW27', r, p.nom[0], p.coloris[k][0], p.tailles[s], q, p.prix, p.prix * q, c.note]; })];
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + l.map(x => x.map(v).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' })); a.download = `${c.n}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  app.addEventListener('submit', ev => {
    ev.preventDefault();
    if (ev.target.id === 'porte') {
      if (ev.target.code.value.trim().toUpperCase() === DEMO.code) { e.ouvert = true; e.message = ''; rendre(); } else { e.message = t('faux'); rendre(); document.getElementById('code').focus(); }
    } else if (ev.target.id === 'envoi') {
      const d = new FormData(ev.target), l = lignes(e.mode); if (!l.length) return;
      const n = 'JS-' + (Math.max(...e.commandes.map(c => +c.n.slice(3))) + 1);
      const c = { n, date: Date.now(), boutique: DEMO.boutique.nom, adresse: DEMO.boutique.adresse, mode: e.mode, statut: 0, lignes: l, bon: d.get('bon').trim(), voulu: d.get('voulu'), note: d.get('note').trim() };
      e.commandes.unshift(c); e.panier[e.mode] = {}; e.derniere = c; document.getElementById('dlg').close(); rendre(); document.getElementById('fin').focus(); dire(`${t('envoye')} ${n}`);
    }
  });
  app.addEventListener('input', ev => {
    const i = ev.target; if (!i.dataset.k) return;
    let q = parseInt(i.value.replace(/\D/g, ''), 10) || 0; const max = i.dataset.max ? +i.dataset.max : 999;
    if (q > max) { q = max; dire(`${max} ${t('reste')}`); }
    i.value = q || ''; if (q) e.panier[e.mode][i.dataset.k] = q; else delete e.panier[e.mode][i.dataset.k]; actualiser();
  });
  app.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.page) { e.page = d.page; e.derniere = null; rendre(); }
    else if (d.mode) { e.mode = d.mode; rendre(false); app.querySelector(`[data-mode="${d.mode}"]`).focus(); }
    else if (d.langue) { e.langue = d.langue; e.message = ''; rendre(false); }
    else if (d.vue) { e.vue = d.vue; e.derniere = null; rendre(); }
    else if ('quitter' in d) { e.ouvert = false; e.vue = 'boutique'; e.page = 'produits'; e.derniere = null; rendre(); }
    else if ('verif' in d) { document.getElementById('dlg')?.remove(); app.insertAdjacentHTML('beforeend', dialogue()); document.getElementById('dlg').showModal(); }
    else if ('fermer' in d) document.getElementById('dlg').close();
    else if ('vider' in d) { e.panier[e.mode] = {}; rendre(false); }
    else if ('resume' in d) document.getElementById('resume').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    else if (d.csv) csv(d.csv);
    else if ('imprimer' in d) print();
    else if (d.statut) { const c = e.commandes.find(x => x.n === d.statut); c.statut++; rendre(false); dire(`${c.n} : ${t('s' + c.statut)}`); }
    else if (d.encore) {
      const c = e.commandes.find(x => x.n === d.encore); let coupe = false; e.mode = c.mode; e.panier[c.mode] = {};
      c.lignes.forEach(([r, k, s, q]) => { const m = c.mode === 'stock' ? Math.max(0, reste(produit(r), k, s)) : 999; if (q > m) coupe = true; if (Math.min(q, m)) e.panier[c.mode][cle(r, k, s)] = Math.min(q, m); });
      e.page = 'produits'; rendre(); dire(t(coupe ? 'reprisPartiel' : 'repris'));
    }
    else if ('reset' in d) { try { localStorage.removeItem(CLE); } catch { /* rien à effacer */ } e.commandes = exemples(); e.panier = { stock: {}, aw27: {} }; e.vue = 'boutique'; e.page = 'produits'; e.mode = 'stock'; e.derniere = null; rendre(); }
  });
  rendre();
})();
