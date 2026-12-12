/* ==========================================================================
   Kostanay BIL — Campus Contacts Controller (campus.html)
   Copy-address and copy-phone helpers with localized toast feedback.
   ========================================================================== */
(function () {
  'use strict';

  const KBIL = (window.KBIL = window.KBIL || {});

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (e) { /* ignore */ }
  }

  document.addEventListener('DOMContentLoaded', function () {
    const copyAddrBtn = document.getElementById('btn-copy-address');
    if (copyAddrBtn) {
      copyAddrBtn.addEventListener('click', function () {
        const lang = KBIL.getLang ? KBIL.getLang() : 'ru';
        const addr = lang === 'kz'
          ? 'Қостанай қ., Қобыланды батыр даңғылы, 31 — Қостанай «Білім-Инновация» лицей-интернаты'
          : lang === 'en'
            ? '31 Kobylandy Batyr Ave, Kostanay — Kostanay Bilim-Innovation Boarding Lyceum'
            : 'г. Костанай, пр. Кобыланды батыра, 31 — Лицей-интернат «Білім-Инновация»';

        copyText(addr);

        const toastMsg = lang === 'kz'
          ? 'Мекенжай көшірілді'
          : lang === 'en'
            ? 'Address copied to clipboard'
            : 'Адрес скопирован в буфер обмена';

        if (KBIL.toast) KBIL.toast(toastMsg);
      });
    }

    const copyPhoneBtn = document.getElementById('btn-copy-phone');
    if (copyPhoneBtn) {
      copyPhoneBtn.addEventListener('click', function () {
        const lang = KBIL.getLang ? KBIL.getLang() : 'ru';
        const phone = (KBIL.CONFIG && KBIL.CONFIG.phone) || '+7 (7142) 55-04-11';

        copyText(phone);

        const toastMsg = lang === 'kz'
          ? 'Телефон нөмірі көшірілді'
          : lang === 'en'
            ? 'Phone number copied'
            : 'Телефон скопирован в буфер обмена';

        if (KBIL.toast) KBIL.toast(toastMsg);
      });
    }

    const copyEmailBtn = document.getElementById('btn-copy-email');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', function () {
        const lang = KBIL.getLang ? KBIL.getLang() : 'ru';
        const email = (KBIL.CONFIG && KBIL.CONFIG.email) || 'kostanaybil@mail.kz';

        copyText(email);

        const toastMsg = lang === 'kz'
          ? 'Пошта көшірілді'
          : lang === 'en'
            ? 'Email copied'
            : 'Почта скопирована в буфер обмена';

        if (KBIL.toast) KBIL.toast(toastMsg);
      });
    }
  });
})();
