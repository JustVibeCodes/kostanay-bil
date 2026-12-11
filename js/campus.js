/* ==========================================================================
   Kostanay BIL — Campus Contacts & Parent Inquiry Controller (campus.html)
   ========================================================================== */
(function () {
  'use strict';

  const KBIL = (window.KBIL = window.KBIL || {});

  document.addEventListener('DOMContentLoaded', function () {
    const copyBtn = document.getElementById('btn-copy-address');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        const addr = 'г. Костанай, пр. Кобыланды батыра, 31 — Лицей-интернат «Білім-Инновация»';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(addr).catch(function () {});
        }
        KBIL.toast('Адрес скопирован в буфер обмена');
      });
    }

    const form = document.getElementById('campus-inquiry-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const nm = document.getElementById('inq-name').value.trim();
        const ph = document.getElementById('inq-contact').value.trim();
        const msg = document.getElementById('inq-msg').value.trim();
        if (!nm || !ph || !msg) {
          KBIL.toast('Пожалуйста, заполни все поля обращения');
          return;
        }
        const saved = KBIL.storage.get('kbil_inquiries_v1', []);
        saved.unshift({ name: nm, contact: ph, msg: msg, at: new Date().toISOString() });
        KBIL.storage.set('kbil_inquiries_v1', saved.slice(0, 20));
        form.reset();
        const okBox = document.getElementById('inq-success-note');
        if (okBox) okBox.style.display = 'block';
        KBIL.toast('Обращение сохранено! Приёмная свяжется с вами.');
      });
    }
  });
})();
