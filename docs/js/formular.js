/* Formulář „Poslat vlastní fotografie“ – odeslání přes FormSubmit (formsubmit.co).
   Kontroluje povinná pole a fotografii (1 obrázek, max. 5 MB), posílá hodnotu
   checkboxu newsletteru (Ano/Ne) a po odeslání zobrazí poděkování (?odeslano=1). */
(function () {
  var MAX = 5 * 1024 * 1024;
  var form = document.getElementById('form_1');
  if (!form) return;

  var file = form.querySelector('#field-fotografie');
  var news = form.querySelector('#field-newsletter');
  var newsValue = form.querySelector('input[data-newsletter-value]');
  var next = form.querySelector('input[name="_next"]');
  var button = form.querySelector('button[type="submit"]');

  function message(text, ok) {
    var box = document.createElement('div');
    box.className = 'form-result' + (ok ? ' form-result--ok' : '');
    box.setAttribute('role', 'status');
    box.innerHTML = text;
    return box;
  }

  // Po návratu z FormSubmit: poděkování místo formuláře
  if (/[?&]odeslano=1/.test(location.search)) {
    form.parentNode.replaceChild(message(
      '<p><strong>Děkujeme, odesláno.</strong></p>' +
      '<p>Vaše fotografie a údaje jsme přijali. Pokud budeme potřebovat doplnit informace, ozveme se na uvedený e-mail.</p>', true), form);
    return;
  }

  // Kam se má FormSubmit vrátit (stejná stránka, funguje na github.io i na vlastní doméně)
  if (next) next.value = location.href.split(/[?#]/)[0] + '?odeslano=1';

  function checkFile() {
    var f = file && file.files && file.files[0];
    var msg = '';
    if (f) {
      var isImage = /^image\//.test(f.type) || /\.(jpe?g|png|gif|webp|heic|heif)$/i.test(f.name);
      if (!isImage) msg = 'Vyberte prosím obrázek (JPG, PNG, HEIC…).';
      else if (f.size > MAX) msg = 'Fotografie má ' + (f.size / 1048576).toFixed(1).replace('.', ',') +
        ' MB, maximum je 5 MB. Vyberte prosím menší soubor.';
    }
    file.setCustomValidity(msg);
    return !msg;
  }
  if (file) file.addEventListener('change', function () { checkFile(); if (!file.validity.valid) file.reportValidity(); });

  // Zachytit odeslání dřív než skript šablony (běží ve fázi capture na window)
  window.addEventListener('submit', function (e) {
    if (e.target !== form) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (file) checkFile();
    if (!form.reportValidity()) return;

    var subscribed = news && news.checked ? 'Ano' : 'Ne';
    if (newsValue) newsValue.value = subscribed;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'formular_odeslan', formular: 'poslat-fotografie', newsletter: subscribed });

    if (button) {
      button.disabled = true;
      var label = button.querySelector('.btn__label');
      if (label) label.textContent = 'Odesílám…';
    }
    HTMLFormElement.prototype.submit.call(form);
  }, true);

  // Návrat tlačítkem Zpět (bfcache): tlačítko znovu aktivní
  window.addEventListener('pageshow', function () {
    if (!button) return;
    button.disabled = false;
    var label = button.querySelector('.btn__label');
    if (label) label.textContent = 'Odeslat';
  });
})();
