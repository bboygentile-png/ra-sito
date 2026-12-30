/* Popup all'uscita · pagina di vendita «Lo Specchio» (test dal 30/12/2026, ordine di Marco).
   Chi sta per andarsene vede una sola volta l'offerta a 19 € invece di 27 €, con il codice SPECCHIO19 già nel link della cassa.
   Quando scatta: computer = il mouse esce dall'alto della pagina; telefono = dopo aver letto un po' risale veloce verso l'inizio,
   oppure esce dall'app e torna. Mai nei primi 8 secondi, mai a chi ha già premuto un pulsante per comprare, una volta sola per visitatore. */
(function () {
  var CHIAVE = 'ra_uscita_libro_v1', CODICE = 'SPECCHIO19';
  var CASSA = 'https://www.realityarchitecture.it/lo-specchio-acquista';
  function leggi(k) { try { return localStorage.getItem(k) } catch (e) { try { return sessionStorage.getItem(k) } catch (x) { return null } } }
  function scrivi(k, v) { try { localStorage.setItem(k, v) } catch (e) { try { sessionStorage.setItem(k, v) } catch (x) {} } }
  if (leggi(CHIAVE)) return;

  var inizio = Date.now(), visto = false;
  var tocco = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);

  // chi preme un pulsante della cassa non vede mai il popup
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href*="lo-specchio-acquista"]') : null;
    if (a && !a.hasAttribute('data-ra-uscita')) scrivi(CHIAVE, 'cassa');
  }, true);

  function linkCassa() {
    var p = new URLSearchParams(location.search), q = new URLSearchParams();
    p.forEach(function (v, k) { if (/^utm_|^fbclid$|^da$|^v$/.test(k)) q.set(k, v) });
    q.set('codice', CODICE); q.set('popup', 'uscita');
    return CASSA + '?' + q.toString();
  }

  function traccia(nome) {
    try { if (window.fbq) window.fbq('trackCustom', nome) } catch (e) {}
    try { if (window.raPunto) window.raPunto(nome) } catch (e) {}
  }

  function mostra() {
    if (visto || leggi(CHIAVE) || Date.now() - inizio < 8000) return;
    visto = true; scrivi(CHIAVE, 'visto'); traccia('PopupUscitaVisto');

    var css = document.createElement('style');
    css.textContent =
      '.rau-sf,.rau-sf *{box-sizing:border-box}.rau-sf{position:fixed;inset:0;z-index:2147483647;background:rgba(20,10,30,.62);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;animation:rauIn .25s ease}' +
      '@keyframes rauIn{from{opacity:0}to{opacity:1}}' +
      '.rau-box{position:relative;width:min(440px,100%);max-height:92vh;overflow:auto;background:linear-gradient(180deg,#2A1543,#3B1F5C);color:#fff;border:2px solid #C9973F;border-radius:22px;padding:30px 22px 20px;text-align:center;font-family:Poppins,Arial,sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.45)}' +
      '.rau-x{position:absolute;top:8px;right:12px;background:none;border:0;color:#CBBBDD;font-size:26px;line-height:1;cursor:pointer;padding:6px}' +
      '.rau-occ{display:inline-block;font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#E3B574;margin:0 0 10px}' +
      '.rau-box h2{font:700 25px/1.25 Lora,Georgia,serif;margin:0 0 12px;color:#fff}' +
      '.rau-box p{font-size:16px;line-height:1.55;margin:0 0 14px;color:#EDE4F5}' +
      '.rau-prezzo{margin:6px 0 16px;font-family:Lora,Georgia,serif}' +
      '.rau-prezzo s{color:#CBBBDD;font-size:22px;margin-right:10px}' +
      '.rau-prezzo b{color:#E3B574;font-size:46px;font-weight:700}' +
      '.rau-lista{list-style:none;padding:0;margin:0 0 18px;text-align:left;font-size:15px;line-height:1.5}' +
      '.rau-lista li{padding:5px 0 5px 26px;position:relative;color:#EDE4F5}' +
      '.rau-lista li:before{content:"✓";position:absolute;left:4px;color:#E3B574;font-weight:700}' +
      '.rau-cta{display:block;width:100%;border:0;border-radius:14px;padding:16px 14px;background:linear-gradient(90deg,#A8762D,#E3B574,#A8762D);color:#1D1A17;font:800 17px/1.2 Montserrat,Poppins,Arial,sans-serif;text-decoration:none;cursor:pointer;box-shadow:0 6px 20px rgba(201,151,63,.35)}' +
      '.rau-no{display:block;width:100%;margin-top:10px;background:none;border:0;color:rgba(255,255,255,.6);font-size:14px;cursor:pointer;padding:8px}' +
      '.rau-box p.rau-pic{font-size:13px;color:#CBBBDD;margin:12px 0 0}';
    document.head.appendChild(css);

    var sf = document.createElement('div');
    sf.className = 'rau-sf'; sf.setAttribute('role', 'dialog'); sf.setAttribute('aria-modal', 'true');
    sf.innerHTML =
      '<div class="rau-box">' +
        '<button class="rau-x" aria-label="Chiudi">×</button>' +
        '<div class="rau-passo1">' +
          '<span class="rau-occ">Prima di andare</span>' +
          '<h2>Aspetta un attimo: ho una cosa per te</h2>' +
          '<p>Se sei arrivato fin qui, una parte di te ha sentito che qui dentro c’è qualcosa che ti riguarda. Non voglio che sia il prezzo a fermarti.</p>' +
          '<button class="rau-cta rau-vedi">Fammi vedere</button>' +
          '<button class="rau-no">No grazie, vado</button>' +
        '</div>' +
        '<div class="rau-passo2" style="display:none">' +
          '<span class="rau-occ">Solo qui, una volta</span>' +
          '<h2>Lo Specchio a 19 € invece di 27 €</h2>' +
          '<div class="rau-prezzo"><s>27 €</s><b>19 €</b></div>' +
          '<ul class="rau-lista">' +
            '<li>Il libro completo, subito nella tua area: lo inizi stasera</li>' +
            '<li>Vedi il punto preciso in cui ti fermi, proprio quando le cose iniziano ad andare bene</li>' +
            '<li>I bonus che trovi nella pagina, tutti inclusi</li>' +
            '<li>Garanzia 30 giorni: se non ti serve, ti restituisco tutto</li>' +
          '</ul>' +
          '<a class="rau-cta rau-vai" data-ra-uscita="1" href="#">Sì, lo voglio a 19 €</a>' +
          '<button class="rau-no">No grazie, preferisco pagarlo 27 € un’altra volta</button>' +
          '<p class="rau-pic">Lo sconto è già nel link: lo vedi applicato nella cassa.</p>' +
        '</div>' +
      '</div>';
    document.body.appendChild(sf);

    var vai = sf.querySelector('.rau-vai'); vai.href = linkCassa();
    function chiudi() { if (sf.parentNode) sf.parentNode.removeChild(sf); document.removeEventListener('keydown', esc) }
    function esc(e) { if (e.key === 'Escape') { traccia('PopupUscitaChiuso'); chiudi() } }
    document.addEventListener('keydown', esc);
    sf.addEventListener('click', function (e) { if (e.target === sf) { traccia('PopupUscitaChiuso'); chiudi() } });
    sf.querySelector('.rau-x').onclick = function () { traccia('PopupUscitaChiuso'); chiudi() };
    Array.prototype.forEach.call(sf.querySelectorAll('.rau-no'), function (b) { b.onclick = function () { traccia('PopupUscitaNo'); chiudi() } });
    sf.querySelector('.rau-vedi').onclick = function () {
      traccia('PopupUscitaOfferta');
      sf.querySelector('.rau-passo1').style.display = 'none';
      sf.querySelector('.rau-passo2').style.display = 'block';
    };
    vai.addEventListener('click', function () { scrivi(CHIAVE, 'cassa19'); traccia('PopupUscitaCassa') });
  }

  // computer: il mouse esce dal bordo alto
  document.addEventListener('mouseout', function (e) {
    if (!tocco && e.clientY <= 0 && !e.relatedTarget) mostra();
  });

  // telefono: dopo aver letto almeno 600 px, risale veloce verso l'inizio
  var ultimoY = window.scrollY || 0, risalita = 0, letto = ultimoY >= 600;
  window.addEventListener('scroll', function () {
    var y = window.scrollY || 0;
    if (y > ultimoY) { if (y >= 600) letto = true; risalita = 0 } else risalita += ultimoY - y;
    if (tocco && letto && y <= 150 && risalita >= 250) mostra();
    ultimoY = y;
  }, { passive: true });

  // telefono: esce dall'app o cambia scheda e torna dopo almeno 1,5 secondi
  var nascosto = null;
  document.addEventListener('visibilitychange', function () {
    if (!tocco) return;
    if (document.visibilityState === 'hidden') nascosto = Date.now();
    else if (nascosto !== null) { var d = Date.now() - nascosto; nascosto = null; if (d >= 1500) mostra() }
  });

  // prova manuale: aggiungi #prova-uscita all'indirizzo
  if (location.hash === '#prova-uscita') { inizio = 0; setTimeout(mostra, 300) }
})();
