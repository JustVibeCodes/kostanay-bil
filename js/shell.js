/* ==========================================================================
   Kostanay BIL — Shared Site Shell
   Renders Sticky Header, Theme Toggle (Desktop & Mobile), KZ/RU/EN Switcher,
   Local Student Profile Modal, 3-Column Footer & Toast across all 4 pages.
   ========================================================================== */
(function () {
  'use strict';

  const KBIL = (window.KBIL = window.KBIL || {});
  let toastTimer = null;

  const UI_COPY = {
    ru: {
      themeToDark: 'Включить тёмную тему',
      themeToLight: 'Включить светлую тему',
      themeShortDark: 'Тёмная',
      themeShortLight: 'Светлая',
      profileBtn: 'Профиль',
      modalKicker: 'ЛОКАЛЬНЫЙ ПРОФИЛЬ УЧЕНИКА',
      modalTitle: 'Профиль ученика',
      modalNote: 'Данные сохраняются только в вашем браузере для личного расписания, калькулятора оценок и весов ҚБО (7 кл. или 8–11 кл.). Это не вход в BilimClass или bil.org.kz.',
      openHub: 'Открыть дневник',
      logout: 'Сбросить',
      logoutToast: 'Профиль очищен',
      savedToast: 'Профиль сохранён: ',
      lblName: 'Имя и фамилия',
      phName: 'Например: Амир Дулатұлы',
      lblGrade: 'Класс',
      gradeSuffix: ' класс',
      lblLetter: 'Литера',
      lblGroup: 'Отделение',
      grpRus: 'Русская группа',
      grpKaz: 'Қазақ тобы',
      saveBtn: 'Сохранить профиль',
      portalsLabel: 'Официальные порталы для входа:',
      openBilimClass: 'Открыть bilimclass.kz',
      openBilOrg: 'Открыть bil.org.kz',
      closeLabel: 'Закрыть',
      menuLabel: 'Меню'
    },
    kz: {
      themeToDark: 'Қараңғы режимді қосу',
      themeToLight: 'Жарық режимді қосу',
      themeShortDark: 'Қараңғы',
      themeShortLight: 'Жарық',
      profileBtn: 'Профиль',
      modalKicker: 'ОҚУШЫНЫҢ ЖЕРГІЛІКТІ ПРОФИЛІ',
      modalTitle: 'Оқушы профилі',
      modalNote: 'Деректер тек браузеріңізде сабақ кестесі, баға калькуляторы және ҚБО салмақтары (7 немесе 8–11 сынып) үшін сақталады. Бұл BilimClass немесе bil.org.kz жүйесіне кіру емес.',
      openHub: 'Күнделікті ашу',
      logout: 'Тазарту',
      logoutToast: 'Профиль тазартылды',
      savedToast: 'Профиль сақталды: ',
      lblName: 'Аты-жөні',
      phName: 'Мысалы: Әмір Дулатұлы',
      lblGrade: 'Сынып',
      gradeSuffix: '-сынып',
      lblLetter: 'Литера',
      lblGroup: 'Бөлім',
      grpRus: 'Орыс тобы',
      grpKaz: 'Қазақ тобы',
      saveBtn: 'Профильді сақтау',
      portalsLabel: 'Ресми порталдарға өту:',
      openBilimClass: 'bilimclass.kz ашу',
      openBilOrg: 'bil.org.kz ашу',
      closeLabel: 'Жабу',
      menuLabel: 'Мәзір'
    },
    en: {
      themeToDark: 'Switch to dark theme',
      themeToLight: 'Switch to light theme',
      themeShortDark: 'Dark',
      themeShortLight: 'Light',
      profileBtn: 'Profile',
      modalKicker: 'LOCAL STUDENT PROFILE',
      modalTitle: 'Student Profile',
      modalNote: 'Saved locally in your browser for your timetable, grade calculator, and KBO grade weights (Grade 7 vs 8–11). This does not sign in to BilimClass or bil.org.kz.',
      openHub: 'Open Diary',
      logout: 'Clear',
      logoutToast: 'Profile cleared',
      savedToast: 'Profile saved: ',
      lblName: 'Full name',
      phName: 'e.g. Amir Dulatuly',
      lblGrade: 'Grade',
      gradeSuffix: '',
      lblLetter: 'Section',
      lblGroup: 'Track',
      grpRus: 'Russian track',
      grpKaz: 'Kazakh track',
      saveBtn: 'Save profile',
      portalsLabel: 'Official portals:',
      openBilimClass: 'Open bilimclass.kz',
      openBilOrg: 'Open bil.org.kz',
      closeLabel: 'Close',
      menuLabel: 'Menu'
    }
  };

  function ui() {
    const lang = (typeof KBIL.getLang === 'function') ? KBIL.getLang() : 'ru';
    return UI_COPY[lang] || UI_COPY.ru;
  }

  function safeT(key, fallback) {
    if (typeof KBIL.t === 'function') {
      const val = KBIL.t(key, fallback);
      if (val && val !== key) return val;
    }
    return fallback || key;
  }

  function currentTheme() {
    return (KBIL.theme && typeof KBIL.theme.get === 'function') ? KBIL.theme.get() : 'light';
  }

  function syncThemeButtons(theme) {
    const copy = ui();
    const isDark = theme === 'dark';
    const lbl = isDark ? copy.themeToLight : copy.themeToDark;
    const icon = isDark ? KBIL.ICONS.sun : KBIL.ICONS.moon;

    const btn = document.getElementById('hdr-theme-btn');
    if (btn) {
      btn.innerHTML = icon;
      btn.setAttribute('aria-label', lbl);
      btn.setAttribute('title', lbl);
      btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    }

    const mobBtn = document.getElementById('mob-theme-btn');
    if (mobBtn) {
      mobBtn.innerHTML = icon + '<span>' + KBIL.esc(isDark ? copy.themeShortLight : copy.themeShortDark) + '</span>';
      mobBtn.setAttribute('aria-label', lbl);
      mobBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    }
  }

  KBIL.toast = function (msg) {
    const el = document.getElementById('kbil-toast');
    if (!el) return;
    el.innerHTML = KBIL.ICONS.check + '<span>' + KBIL.esc(msg) + '</span>';
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('show');
    }, 2800);
  };

  function navItems() {
    return [
      { id: 'home', href: 'index.html', key: 'nav_home', fallback: 'Главная' },
      { id: 'hub', href: 'hub.html', key: 'nav_hub', fallback: 'Дневник и оценки' },
      { id: 'academics', href: 'academics.html', key: 'nav_academics', fallback: 'Экзамены' },
      { id: 'campus', href: 'campus.html', key: 'nav_campus', fallback: 'О лицее' }
    ];
  }

  function renderTopShell() {
    const mount = document.getElementById('site-shell-top');
    if (!mount) return;
    const pageId = document.body.getAttribute('data-page') || 'home';
    const user = KBIL.auth.getUser();
    const lang = (typeof KBIL.getLang === 'function') ? KBIL.getLang() : 'ru';
    const theme = currentTheme();
    const isDark = theme === 'dark';
    const copy = ui();

    const navHtml = navItems().map(function (it) {
      const cls = 'nav-link' + (it.id === pageId ? ' active' : '');
      return '<a class="' + cls + '" href="' + it.href + '"><span data-i18n="' + it.key + '">' + KBIL.esc(safeT(it.key, it.fallback)) + '</span></a>';
    }).join('');

    const authBtnHtml = user
      ? ('<button type="button" class="profile-btn" id="hdr-auth-btn" aria-label="' + KBIL.esc(copy.modalTitle) + '">' +
         '<span class="avatar-circle">' + KBIL.esc(user.initials) + '</span>' +
         '<span>' + KBIL.esc(user.name.split(' ')[0]) + ' · ' + user.gradeNum + KBIL.esc(user.gradeLetter) + '</span>' +
         '</button>')
      : ('<button type="button" class="btn btn-outline btn-sm" id="hdr-auth-btn">' +
         KBIL.ICONS.user + '<span data-i18n="btn_signin">' + KBIL.esc(safeT('btn_signin', copy.profileBtn)) + '</span>' +
         '</button>');

    const themeLabel = isDark ? copy.themeToLight : copy.themeToDark;
    const themeIcon = isDark ? KBIL.ICONS.sun : KBIL.ICONS.moon;
    const mobThemeText = isDark ? copy.themeShortLight : copy.themeShortDark;

    mount.innerHTML =
      '<header class="site-header">' +
        '<div class="container header-inner">' +
          '<a class="brand-link" href="index.html">' +
            '<img class="brand-crest" src="assets/images/bil-crest.svg" width="42" height="42" alt="Kostanay BIL">' +
            '<span class="brand-title">' +
              '<strong data-i18n="brand_name">' + KBIL.esc(safeT('brand_name', 'Қостанай БИЛ')) + '</strong>' +
              '<span data-i18n="brand_sub">' + KBIL.esc(safeT('brand_sub', 'Лицей-интернат «Білім-Инновация»')) + '</span>' +
            '</span>' +
          '</a>' +
          '<nav class="main-nav" aria-label="Primary">' + navHtml + '</nav>' +
          '<div class="header-actions">' +
            '<button type="button" class="icon-btn theme-toggle-btn" id="hdr-theme-btn" title="' + KBIL.esc(themeLabel) + '" aria-label="' + KBIL.esc(themeLabel) + '" aria-pressed="' + (isDark ? 'true' : 'false') + '">' + themeIcon + '</button>' +
            '<div class="lang-switch hdr-desktop-only" role="group" aria-label="Language switcher">' +
              '<button type="button" class="lang-btn' + (lang === 'kz' ? ' active' : '') + '" data-lang-btn="kz">KZ</button>' +
              '<button type="button" class="lang-btn' + (lang === 'ru' ? ' active' : '') + '" data-lang-btn="ru">RU</button>' +
              '<button type="button" class="lang-btn' + (lang === 'en' ? ' active' : '') + '" data-lang-btn="en">EN</button>' +
            '</div>' +
            authBtnHtml +
            '<button type="button" class="mobile-menu-btn" id="hdr-mobile-btn" aria-label="' + KBIL.esc(copy.menuLabel) + '" aria-expanded="false">' + KBIL.ICONS.menu + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="mobile-drawer" id="mobile-drawer">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding-bottom:10px;margin-bottom:8px;border-bottom:1px solid var(--border)">' +
            '<div class="lang-switch" role="group" aria-label="Mobile language switcher">' +
              '<button type="button" class="lang-btn' + (lang === 'kz' ? ' active' : '') + '" data-lang-btn="kz">KZ</button>' +
              '<button type="button" class="lang-btn' + (lang === 'ru' ? ' active' : '') + '" data-lang-btn="ru">RU</button>' +
              '<button type="button" class="lang-btn' + (lang === 'en' ? ' active' : '') + '" data-lang-btn="en">EN</button>' +
            '</div>' +
            '<button type="button" class="btn btn-outline btn-sm" id="mob-theme-btn" aria-label="' + KBIL.esc(themeLabel) + '" aria-pressed="' + (isDark ? 'true' : 'false') + '">' +
              themeIcon + '<span>' + KBIL.esc(mobThemeText) + '</span>' +
            '</button>' +
          '</div>' +
          '<nav class="mobile-drawer-nav" aria-label="Mobile">' + navHtml + '</nav>' +
        '</div>' +
      '</header>';

    mount.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      b.addEventListener('click', function () {
        KBIL.setLang(b.getAttribute('data-lang-btn'));
      });
    });

    const onThemeToggle = function () {
      if (KBIL.theme && typeof KBIL.theme.toggle === 'function') {
        KBIL.theme.toggle();
      }
    };

    const themeBtn = document.getElementById('hdr-theme-btn');
    if (themeBtn) themeBtn.addEventListener('click', onThemeToggle);

    const mobThemeBtn = document.getElementById('mob-theme-btn');
    if (mobThemeBtn) mobThemeBtn.addEventListener('click', onThemeToggle);

    const authBtn = document.getElementById('hdr-auth-btn');
    if (authBtn) authBtn.addEventListener('click', KBIL.openAuthModal);

    const mobBtn = document.getElementById('hdr-mobile-btn');
    const drawer = document.getElementById('mobile-drawer');
    if (mobBtn && drawer) {
      mobBtn.addEventListener('click', function () {
        const open = drawer.classList.toggle('open');
        mobBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        mobBtn.innerHTML = open ? KBIL.ICONS.close : KBIL.ICONS.menu;
      });
    }
  }

  function renderBottomShell() {
    const mount = document.getElementById('site-shell-bottom');
    if (!mount) return;

    const footerNavHtml = navItems().map(function (it) {
      return '<li><a href="' + it.href + '" data-i18n="' + it.key + '">' + KBIL.esc(safeT(it.key, it.fallback)) + '</a></li>';
    }).join('');

    mount.innerHTML =
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="footer-grid footer-grid-3">' +
            '<div class="footer-col">' +
              '<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">' +
                '<img src="assets/images/bil-crest.svg" width="34" height="34" alt="BIL">' +
                '<strong style="font-family:var(--font-display);color:var(--ink-strong)" data-i18n="brand_name">' + KBIL.esc(safeT('brand_name', 'Қостанай БИЛ')) + '</strong>' +
              '</div>' +
              '<p style="font-size:0.86rem;color:var(--ink-muted);margin-bottom:12px" data-i18n="ft_about">' + KBIL.esc(safeT('ft_about', 'КГУ «Лицей-интернат «БІЛІМ-ИННОВАЦИЯ» для одарённых детей» Костанайской области.')) + '</p>' +
              '<ul class="footer-links">' +
                '<li data-i18n="ft_addr">' + KBIL.esc(safeT('ft_addr', 'г. Костанай, пр. Кобыланды батыра, 31')) + '</li>' +
                '<li><a href="tel:+77142550411" class="mono">+7 (7142) 55-04-11</a> · <a href="mailto:kostanaybil@mail.kz" class="mono">kostanaybil@mail.kz</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4 data-i18n="ft_nav">' + KBIL.esc(safeT('ft_nav', 'Разделы')) + '</h4>' +
              '<ul class="footer-links">' + footerNavHtml + '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4 data-i18n="ft_portals">' + KBIL.esc(safeT('ft_portals', 'Платформы БИЛ')) + '</h4>' +
              '<ul class="footer-links">' +
                '<li><a href="https://bil.org.kz" target="_blank" rel="noopener">bil.org.kz (BIL Platform)</a></li>' +
                '<li><a href="https://kostanaybilim.edupage.org" target="_blank" rel="noopener">kostanaybilim.edupage.org</a></li>' +
                '<li><a href="https://www.bilimclass.kz" target="_blank" rel="noopener">bilimclass.kz (BilimClass)</a></li>' +
                '<li><a href="https://bil.edu.kz" target="_blank" rel="noopener">bil.edu.kz</a></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>© 2026 Қостанай «Білім-Инновация» лицей-интернаты</span>' +
            '<span class="mono">KZ · RU · EN</span>' +
          '</div>' +
        '</div>' +
      '</footer>' +

      '<div class="modal-backdrop" id="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">' +
        '<div class="modal-card" id="auth-modal-body"></div>' +
      '</div>' +

      '<div class="site-toast" id="kbil-toast" role="status" aria-live="polite"></div>';

    const bd = document.getElementById('auth-modal');
    if (bd) {
      bd.addEventListener('click', function (e) {
        if (e.target === bd) bd.classList.remove('open');
      });
    }
  }

  KBIL.openAuthModal = function () {
    const modal = document.getElementById('auth-modal');
    const body = document.getElementById('auth-modal-body');
    if (!modal || !body) return;
    const user = KBIL.auth.getUser();
    const copy = ui();

    body.innerHTML =
      '<div class="modal-head">' +
        '<div>' +
          '<span class="kicker">' + KBIL.esc(copy.modalKicker) + '</span>' +
          '<h3 id="auth-modal-title" style="margin-top:4px">' + KBIL.esc(copy.modalTitle) + '</h3>' +
        '</div>' +
        '<button type="button" class="icon-btn" id="auth-close-btn" aria-label="' + KBIL.esc(copy.closeLabel) + '">' + KBIL.ICONS.close + '</button>' +
      '</div>' +

      '<p style="font-size:0.84rem;color:var(--ink-muted);margin-bottom:16px">' + KBIL.esc(copy.modalNote) + '</p>' +

      (user ? (
        '<div class="panel-subtle" style="margin-bottom:16px;padding:14px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">' +
          '<div style="display:flex;align-items:center;gap:12px">' +
            '<span class="avatar-circle" style="width:42px;height:42px;font-size:0.9rem">' + KBIL.esc(user.initials) + '</span>' +
            '<div>' +
              '<strong style="display:block;color:var(--ink-strong)">' + KBIL.esc(user.name) + '</strong>' +
              '<span style="font-size:0.8rem;color:var(--ink-muted)">' + user.gradeNum + KBIL.esc(user.gradeLetter) + ' · ' + KBIL.esc(user.group === 'kaz' ? copy.grpKaz : copy.grpRus) + '</span>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;gap:8px">' +
            '<a href="hub.html" class="btn btn-primary btn-sm">' + KBIL.esc(copy.openHub) + '</a>' +
            '<button type="button" class="btn btn-outline btn-sm" id="auth-logout-btn">' + KBIL.ICONS.logout + '<span>' + KBIL.esc(copy.logout) + '</span></button>' +
          '</div>' +
        '</div>'
      ) : '') +

      '<form id="bil-student-form" style="display:flex;flex-direction:column;gap:12px">' +
        '<div class="field">' +
          '<label for="auth-name-inp">' + KBIL.esc(copy.lblName) + '</label>' +
          '<input id="auth-name-inp" class="input" required placeholder="' + KBIL.esc(copy.phName) + '" value="' + KBIL.esc(user ? user.name : '') + '">' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:10px">' +
          '<div class="field">' +
            '<label for="auth-grade-sel">' + KBIL.esc(copy.lblGrade) + '</label>' +
            '<select id="auth-grade-sel" class="select">' +
              [7, 8, 9, 10, 11].map(function (g) {
                return '<option value="' + g + '"' + ((user ? user.gradeNum : 9) === g ? ' selected' : '') + '>' + g + KBIL.esc(copy.gradeSuffix) + '</option>';
              }).join('') +
            '</select>' +
          '</div>' +
          '<div class="field">' +
            '<label for="auth-let-sel">' + KBIL.esc(copy.lblLetter) + '</label>' +
            '<select id="auth-let-sel" class="select">' +
              ['А', 'Б', 'В', 'Г'].map(function (l) {
                return '<option value="' + l + '"' + ((user ? user.gradeLetter : 'А') === l ? ' selected' : '') + '>' + l + '</option>';
              }).join('') +
            '</select>' +
          '</div>' +
          '<div class="field">' +
            '<label for="auth-grp-sel">' + KBIL.esc(copy.lblGroup) + '</label>' +
            '<select id="auth-grp-sel" class="select">' +
              '<option value="rus"' + ((user && user.group === 'kaz') ? '' : ' selected') + '>' + KBIL.esc(copy.grpRus) + '</option>' +
              '<option value="kaz"' + ((user && user.group === 'kaz') ? ' selected' : '') + '>' + KBIL.esc(copy.grpKaz) + '</option>' +
            '</select>' +
          '</div>' +
        '</div>' +
        '<button type="submit" class="btn btn-primary" style="width:100%;margin-top:4px">' + KBIL.esc(copy.saveBtn) + '</button>' +
      '</form>' +

      '<div style="margin-top:16px">' +
        '<div style="font-size:0.78rem;font-weight:600;color:var(--ink-muted)">' + KBIL.esc(copy.portalsLabel) + '</div>' +
        '<div class="portal-links-row" style="margin-top:8px;padding-top:10px">' +
          '<a href="https://www.bilimclass.kz" target="_blank" rel="noopener" class="btn btn-outline btn-sm">' + KBIL.ICONS.external + '<span>' + KBIL.esc(copy.openBilimClass) + '</span></a>' +
          '<a href="https://bil.org.kz" target="_blank" rel="noopener" class="btn btn-outline btn-sm">' + KBIL.ICONS.external + '<span>' + KBIL.esc(copy.openBilOrg) + '</span></a>' +
        '</div>' +
      '</div>';

    modal.classList.add('open');

    document.getElementById('auth-close-btn').onclick = function () {
      modal.classList.remove('open');
    };

    const loBtn = document.getElementById('auth-logout-btn');
    if (loBtn) {
      loBtn.onclick = function () {
        KBIL.auth.logout();
        modal.classList.remove('open');
        KBIL.toast(copy.logoutToast);
      };
    }

    document.getElementById('bil-student-form').onsubmit = function (e) {
      e.preventDefault();
      const nm = document.getElementById('auth-name-inp').value.trim();
      if (!nm) return;
      const gNum = Number(document.getElementById('auth-grade-sel').value) || 9;
      const gLet = document.getElementById('auth-let-sel').value || 'А';
      const grp = document.getElementById('auth-grp-sel').value || 'rus';
      const slug = 'bil-' + nm.toLowerCase().replace(/[^a-zа-яёәіңғүұқөһ0-9]+/gi, '_') + '_' + gNum + gLet;
      const u = KBIL.auth.setUser({
        id: slug,
        name: nm,
        gradeNum: gNum,
        gradeLetter: gLet,
        group: grp
      });
      modal.classList.remove('open');
      KBIL.toast(copy.savedToast + u.name);
    };
  };

  function bindGlobalKeys() {
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach(function (m) {
          m.classList.remove('open');
        });
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (KBIL.theme && typeof KBIL.theme.init === 'function') KBIL.theme.init();
    renderTopShell();
    renderBottomShell();
    if (typeof KBIL.applyI18n === 'function') KBIL.applyI18n();
    bindGlobalKeys();

    window.addEventListener('kbil:themechange', function (e) {
      const next = (e && e.detail && e.detail.theme) ? e.detail.theme : currentTheme();
      syncThemeButtons(next);
    });
    window.addEventListener('kbil:authchange', function () {
      renderTopShell();
      if (typeof KBIL.applyI18n === 'function') KBIL.applyI18n();
    });
    window.addEventListener('kbil:langchange', function () {
      renderTopShell();
      if (typeof KBIL.applyI18n === 'function') KBIL.applyI18n();
      const modal = document.getElementById('auth-modal');
      if (modal && modal.classList.contains('open')) KBIL.openAuthModal();
    });
  });
})();
