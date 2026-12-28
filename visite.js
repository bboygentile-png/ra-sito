/* Contatore visite SENZA cookie (Marco 28/12: capire se non converte il messaggio o la pagina).
   Manda al nostro motore (Google Apps Script) solo: evento, pagina, parametro ?da=, dominio da cui arriva, tipo di dispositivo.
   Niente cookie, niente localStorage, niente identificativi: due visite della stessa persona non si possono collegare.
   Eventi: «visita» all'apertura, «clic_checkout» sul pulsante verso /ordine-dal-vivo. ?prova=1 segna la riga come prova. */
(function () {
  try {
    var q = new URLSearchParams(location.search), prova = q.has('prova');
    if (navigator.webdriver && !prova) return; // robot e browser automatici
    var U = 'https://script.google.com/macros/s/AKfycbw80gn86fgdLIo72Vv143xT3Tz_SL9NsSXYHbPsD95k80aR1SaiJlmG23uf8Uf_KcschQ/exec';
    var r = '';
    try { if (document.referrer) { var h = new URL(document.referrer).hostname.replace(/^www\./, ''); if (h !== location.hostname.replace(/^www\./, '')) r = h; } } catch (e) {}
    var ua = navigator.userAgent || '';
    var dv = /iPad|Tablet/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua)) ? 'tablet' : /Mobi|iPhone|Android/i.test(ua) ? 'mobile' : 'desktop';
    var da = q.get('da') || q.get('utm_source') || '';
    var manda = function (ev) {
      var b = JSON.stringify({a: 'visita', ev: ev, p: location.pathname, da: da, r: r, dv: dv, t: prova ? 1 : 0});
      try { if (navigator.sendBeacon && navigator.sendBeacon(U, new Blob([b], {type: 'text/plain'}))) return; } catch (e) {}
      try { fetch(U, {method: 'POST', body: b, mode: 'no-cors', keepalive: true}); } catch (e) {}
    };
    manda('visita');
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest && e.target.closest('a[href*="ordine-dal-vivo"]');
      if (a) manda('clic_checkout');
    }, true);
  } catch (e) {}
})();
