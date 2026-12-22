// Mesure d'audience JR SEPTIME. Rien n'est chargé chez Google avant l'accord du visiteur.
(function () {
  var ID = 'G-N272MGBLVB', CLE = 'jrs_cookies', SIX_MOIS = 15778800000;
  var fr = document.documentElement.lang === 'fr';
  function lire() { try { var v = JSON.parse(localStorage.getItem(CLE)); return v && Date.now() - v.t < SIX_MOIS ? v.c : null; } catch (e) { return null; } }
  function noter(c) { try { localStorage.setItem(CLE, JSON.stringify({ c: c, t: Date.now() })); } catch (e) {} }
  // Tes propres visites : ouvrir une fois jr-septime.com/?interne=1 sur chaque appareil pour ne plus les compter.
  var interne = false;
  try { if (/[?&]interne=1/.test(location.search)) localStorage.setItem('jrs_interne', '1'); interne = localStorage.getItem('jrs_interne') === '1'; } catch (e) {}
  if (!/(^|\.)jr-septime\.com$/.test(location.hostname)) interne = true;
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  var charge = false;
  function mesurer() {
    if (charge || interne) return; charge = true;
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    gtag('js', new Date());
    gtag('config', ID, { cookie_expires: 33696000, allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; document.head.appendChild(s);
  }
  function effacer() {
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^_ga/.test(n)) ['', '; domain=.jr-septime.com', '; domain=jr-septime.com'].forEach(function (d) { document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d; });
    });
  }
  function choisir(c) { var avant = lire(); noter(c); bandeau.hidden = true; if (c === 'oui') mesurer(); else { effacer(); if (avant === 'oui') location.reload(); } }
  var bandeau = document.createElement('section');
  bandeau.className = 'bandeau'; bandeau.hidden = true; bandeau.setAttribute('aria-label', 'Cookies');
  bandeau.innerHTML = '<p>' + (fr ? 'Un cookie de mesure montre quelles pages sont lues. Vous décidez.' : 'One measurement cookie shows which pages are read. Your call.') + ' <a href="/cookies/">' + (fr ? 'En savoir plus' : 'Read more') + '</a></p><div><button type="button" data-c="non">' + (fr ? 'Refuser' : 'Decline') + '</button><button type="button" data-c="oui">' + (fr ? 'Accepter' : 'Accept') + '</button></div>';
  bandeau.addEventListener('click', function (e) { var c = e.target.getAttribute && e.target.getAttribute('data-c'); if (c) choisir(c); });
  document.body.appendChild(bandeau);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a'); if (!a) return;
    if (a.hasAttribute('data-cookies')) { e.preventDefault(); bandeau.hidden = false; bandeau.querySelector('button').focus(); return; }
    if (!charge) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('mailto:') === 0) gtag('event', 'contact_mail', { page: location.pathname });
    if (h.indexOf('tel:') === 0) gtag('event', 'contact_tel', { page: location.pathname });
    if (h.indexOf('https://wa.me/') === 0) gtag('event', 'contact_whatsapp', { page: location.pathname });
    if (h.indexOf('/showroom/') === 0) gtag('event', 'demo_showroom', { page: location.pathname });
    if (h.indexOf('instagram.com') > 0) gtag('event', 'vers_instagram', { page: location.pathname });
  });
  var c = lire(); if (c === 'oui') mesurer(); else if (c === null) bandeau.hidden = false;
})();
