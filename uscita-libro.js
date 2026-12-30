/* Popup all'uscita · pagina di vendita «Lo Specchio» (test dal 30/12/2026, ordine di Marco).
   30/12 sera (Marco): si apre con un pacco regalo animato e dice subito il guadagno: «Il tuo regalo: Lo Specchio a 19 € invece di 27 €».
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
    visto = true; scrivi(CHIAVE, 'visto'); traccia('PopupUscitaVisto'); traccia('PopupUscitaOfferta');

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
      '.rau-pacco{position:relative;width:120px;height:112px;margin:-4px auto 10px}' +
      '.rau-scatola{position:absolute;left:12px;right:12px;bottom:0;height:66px;border-radius:6px;background:linear-gradient(180deg,#E9B44C,#C9973F);box-shadow:0 8px 18px rgba(0,0,0,.35)}' +
      '.rau-scatola i,.rau-coperchio i{position:absolute;left:50%;top:0;bottom:0;width:18px;margin-left:-9px;background:#7A2E8E}' +
      '.rau-coperchio{position:absolute;left:4px;right:4px;top:28px;height:24px;border-radius:6px;background:linear-gradient(180deg,#F5CF7A,#E3B574);box-shadow:0 3px 6px rgba(0,0,0,.25);z-index:2;transform-origin:50% 100%;animation:rauApri 1.6s ease .4s both}' +
      '.rau-fiocco{position:absolute;left:50%;top:6px;width:44px;height:26px;margin-left:-22px;z-index:3;animation:rauFiocco 1.6s ease .4s both}' +
      '.rau-fiocco:before,.rau-fiocco:after{content:"";position:absolute;top:0;width:22px;height:22px;border:6px solid #7A2E8E;border-radius:50% 50% 0 50%}' +
      '.rau-fiocco:before{left:0;transform:rotate(-20deg)}.rau-fiocco:after{right:0;border-radius:50% 50% 50% 0;transform:rotate(20deg)}' +
      '.rau-luce{position:absolute;left:50%;top:40px;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:#FFF3C4;box-shadow:0 0 30px 18px rgba(255,220,120,.75);opacity:0;animation:rauLuce 1.6s ease .4s both;z-index:1}' +
      '@keyframes rauApri{0%,30%{transform:none}10%{transform:rotate(-6deg)}20%{transform:rotate(6deg)}60%,100%{transform:translateY(-26px) rotate(-14deg)}}' +
      '@keyframes rauFiocco{0%,30%{transform:none}60%,100%{transform:translateY(-26px) rotate(-14deg)}}' +
      '@keyframes rauLuce{0%,40%{opacity:0}70%,100%{opacity:1}}' +
      '.rau-oro{color:#E3B574}.rau-box p.rau-risp{display:inline-block;background:#E8F7EC;color:#1D6B36;border-radius:20px;padding:5px 14px;font-weight:800;font-size:15px;margin:-6px 0 14px}' +
      '@media (prefers-reduced-motion:reduce){.rau-coperchio,.rau-fiocco,.rau-luce{animation:none}}' +
      '.rau-box p.rau-pic{font-size:13px;color:#CBBBDD;margin:12px 0 0}';
    document.head.appendChild(css);

    var sf = document.createElement('div');
    sf.className = 'rau-sf'; sf.setAttribute('role', 'dialog'); sf.setAttribute('aria-modal', 'true');
    sf.innerHTML =
      '<div class="rau-box">' +
        '<button class="rau-x" aria-label="Chiudi">×</button>' +
        '<div class="rau-pacco" aria-hidden="true"><div class="rau-coperchio"><i></i></div><div class="rau-scatola"><i></i></div><span class="rau-fiocco"></span><span class="rau-luce"></span></div>' +
        '<span class="rau-occ">Prima di andare, un regalo per te</span>' +
        '<h2>Il tuo regalo: <span class="rau-oro">Lo Specchio a 19&nbsp;€</span> invece di 27&nbsp;€</h2>' +
        '<div class="rau-prezzo"><s>27 €</s><b>19 €</b></div>' +
        '<p class="rau-risp">🎁 Ti regalo 8 €</p>' +
        '<ul class="rau-lista">' +
          '<li>Il libro completo, subito nella tua area: lo inizi stasera</li>' +
          '<li>Vedi il punto preciso in cui ti fermi, proprio quando le cose iniziano ad andare bene</li>' +
          '<li>I bonus che trovi nella pagina, tutti inclusi</li>' +
          '<li>Garanzia 30 giorni: se non ti serve, ti restituisco tutto</li>' +
        '</ul>' +
        '<a class="rau-cta rau-vai" data-ra-uscita="1" href="#">Sì, lo voglio a 19 €</a>' +
        '<button class="rau-no">No grazie, rinuncio al regalo e lo pagherò 27 € un’altra volta</button>' +
        '<p class="rau-pic">Il regalo è già nel link: in cassa vedi 19 € invece di 27 €.</p>' +
      '</div>';
    document.body.appendChild(sf);

    var vai = sf.querySelector('.rau-vai'); vai.href = linkCassa();
    function chiudi() { if (sf.parentNode) sf.parentNode.removeChild(sf); document.removeEventListener('keydown', esc) }
    function esc(e) { if (e.key === 'Escape') { traccia('PopupUscitaChiuso'); chiudi() } }
    document.addEventListener('keydown', esc);
    sf.addEventListener('click', function (e) { if (e.target === sf) { traccia('PopupUscitaChiuso'); chiudi() } });
    sf.querySelector('.rau-x').onclick = function () { traccia('PopupUscitaChiuso'); chiudi() };
    Array.prototype.forEach.call(sf.querySelectorAll('.rau-no'), function (b) { b.onclick = function () { traccia('PopupUscitaNo'); chiudi() } });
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
