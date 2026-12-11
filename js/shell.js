/* ==========================================================================
   Kostanay BIL — Shared Site Shell
   Renders Sticky Header, KZ/RU/EN Switcher, Welcome Bar, Google/Student Auth
   Modal, Ctrl+K Quick Jump Palette, Footer & Toast across all 5 pages.
   ========================================================================== */
(function () {
  'use strict';

  const KBIL = (window.KBIL = window.KBIL || {});
  let toastTimer = null;

  KBIL.toast = function (msg) {
    let el = document.getElementById('kbil-toast');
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
      { id: 'home', href: 'index.html', key: 'nav_home' },
      { id: 'academics', href: 'academics.html', key: 'nav_academics' },
      { id: 'admissions', href: 'admissions.html', key: 'nav_admissions' },
      { id: 'hub', href: 'hub.html', key: 'nav_hub', pill: 'BilimOS' },
      { id: 'campus', href: 'campus.html', key: 'nav_campus' }
    ];
  }

  function quickSearchIndex() {
    return [
      { title: 'Главная · Костанай БИЛ', sub: 'Живой таймер звонков и календарь событий BIL Platform', href: 'index.html', tag: 'Page' },
      { title: 'Кабинет ученика · BilimOS Web', sub: 'Расписание на сегодня и неделю, оценки BilimClass и калькулятор', href: 'hub.html', tag: 'BilimOS' },
      { title: 'Калькулятор ФО / БЖБ / ТЖБ', sub: 'Расчёт четвертной оценки (25% + 25% + 50%) и балла до «5»', href: 'hub.html#grades-section', tag: 'Tool' },
      { title: 'Личные результаты БТС, ҚБО, PET и TSS', sub: 'Коэффициенты 20/40/40 и 30/35/35, уровни A2–B2', href: 'hub.html#tab-exams', tag: 'Exams' },
      { title: 'Официальный график экзаменов БИЛ', sub: 'Таблица ҚБО-1..3, БТС-1..4, PET и TSS (данные bil.org.kz)', href: 'academics.html#exam-registry', tag: 'Registry' },
      { title: 'Поступление в 7 класс · Пробный тест', sub: '4 этапа отбора на bilemtihan.kz и интерактивный мини-тест', href: 'admissions.html#mini-quiz', tag: 'Admissions' },
      { title: 'Контакты и адрес в Костанае', sub: 'пр. Кобыланды батыра, 31 · +7 (7142) 55-04-11', href: 'campus.html#contacts', tag: 'Campus' }
    ];
  }

  function renderTopShell() {
    const mount = document.getElementById('site-shell-top');
    if (!mount) return;
    const pageId = document.body.getAttribute('data-page') || 'home';
    const user = KBIL.auth.getUser();
    const lang = KBIL.getLang();

    const navHtml = navItems().map(function (it) {
      const cls = 'nav-link' + (it.id === pageId ? ' active' : '');
      const pill = it.pill ? '<span class="nav-hub-pill">' + it.pill + '</span>' : '';
      return '<a class="' + cls + '" href="' + it.href + '"><span data-i18n="' + it.key + '">' + KBIL.esc(KBIL.t(it.key)) + '</span>' + pill + '</a>';
    }).join('');

    const welcomeHtml = user
      ? ('<span><span data-i18n="welcome_user_prefix">' + KBIL.esc(KBIL.t('welcome_user_prefix')) + '</span> <strong>' +
         KBIL.esc(user.name) + '</strong> · Қостанай БИЛ | ' + user.gradeNum + KBIL.esc(user.gradeLetter) +
         ' (' + (user.group === 'kaz' ? 'Қаз' : 'Рус') + ')</span>' +
         '<a href="hub.html" style="font-weight:700;color:var(--pastel-sky-ink)" data-i18n="welcome_open_hub">' + KBIL.esc(KBIL.t('welcome_open_hub')) + '</a>')
      : ('<span data-i18n="welcome_guest">' + KBIL.esc(KBIL.t('welcome_guest')) + '</span>' +
         '<button type="button" id="welcome-login-trigger" style="border:0;background:none;padding:0;font-weight:700;color:var(--pastel-sky-ink);text-decoration:underline">' +
         (lang === 'kz' ? 'Профильге кіру / Google →' : lang === 'en' ? 'Sign in / Google →' : 'Войти / Google аккаунт →') + '</button>');

    const authBtnHtml = user
      ? ('<button type="button" class="profile-btn" id="hdr-auth-btn" aria-label="Student profile">' +
         '<span class="avatar-circle">' + KBIL.esc(user.initials) + '</span>' +
         '<span>' + KBIL.esc(user.name.split(' ')[0]) + ' · ' + user.gradeNum + KBIL.esc(user.gradeLetter) + '</span>' +
         '</button>')
      : ('<button type="button" class="btn btn-primary btn-sm" id="hdr-auth-btn">' +
         KBIL.ICONS.user + '<span data-i18n="btn_signin">' + KBIL.esc(KBIL.t('btn_signin')) + '</span>' +
         '</button>');

    mount.innerHTML =
      '<div class="welcome-bar no-print">' +
        '<div class="container welcome-bar-inner" id="welcome-bar-content">' + welcomeHtml + '</div>' +
      '</div>' +
      '<header class="site-header">' +
        '<div class="container header-inner">' +
          '<a class="brand-link" href="index.html">' +
            '<img class="brand-crest" src="assets/images/bil-crest.svg" width="42" height="42" alt="Kostanay BIL Crest">' +
            '<span class="brand-title">' +
              '<strong data-i18n="brand_name">' + KBIL.esc(KBIL.t('brand_name')) + '</strong>' +
              '<span data-i18n="brand_sub">' + KBIL.esc(KBIL.t('brand_sub')) + '</span>' +
            '</span>' +
          '</a>' +
          '<nav class="main-nav" aria-label="Primary">' + navHtml + '</nav>' +
          '<div class="header-actions">' +
            '<button type="button" class="icon-btn hdr-desktop-only" id="hdr-search-btn" title="Ctrl+K" aria-label="Quick search">' + KBIL.ICONS.search + '</button>' +
            '<div class="lang-switch hdr-desktop-only" role="group" aria-label="Language switcher">' +
              '<button type="button" class="lang-btn' + (lang === 'kz' ? ' active' : '') + '" data-lang-btn="kz">KZ</button>' +
              '<button type="button" class="lang-btn' + (lang === 'ru' ? ' active' : '') + '" data-lang-btn="ru">RU</button>' +
              '<button type="button" class="lang-btn' + (lang === 'en' ? ' active' : '') + '" data-lang-btn="en">EN</button>' +
            '</div>' +
            authBtnHtml +
            '<button type="button" class="mobile-menu-btn" id="hdr-mobile-btn" aria-label="Toggle menu" aria-expanded="false">' + KBIL.ICONS.menu + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="mobile-drawer" id="mobile-drawer">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:10px;margin-bottom:8px;border-bottom:1px solid var(--border)">' +
            '<div class="lang-switch" role="group" aria-label="Mobile language switcher">' +
              '<button type="button" class="lang-btn' + (lang === 'kz' ? ' active' : '') + '" data-lang-btn="kz">KZ</button>' +
              '<button type="button" class="lang-btn' + (lang === 'ru' ? ' active' : '') + '" data-lang-btn="ru">RU</button>' +
              '<button type="button" class="lang-btn' + (lang === 'en' ? ' active' : '') + '" data-lang-btn="en">EN</button>' +
            '</div>' +
            '<button type="button" class="btn btn-outline btn-sm" id="mob-search-btn">' + KBIL.ICONS.search + '<span>Поиск</span></button>' +
          '</div>' +
          '<nav class="mobile-drawer-nav" aria-label="Mobile">' + navHtml + '</nav>' +
        '</div>' +
      '</header>';

    mount.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      b.addEventListener('click', function () {
        KBIL.setLang(b.getAttribute('data-lang-btn'));
      });
    });

    const authBtn = document.getElementById('hdr-auth-btn');
    if (authBtn) authBtn.addEventListener('click', KBIL.openAuthModal);
    const wTrig = document.getElementById('welcome-login-trigger');
    if (wTrig) wTrig.addEventListener('click', KBIL.openAuthModal);

    const searchBtn = document.getElementById('hdr-search-btn');
    if (searchBtn) searchBtn.addEventListener('click', KBIL.openSearchModal);
    const mobSearchBtn = document.getElementById('mob-search-btn');
    if (mobSearchBtn) mobSearchBtn.addEventListener('click', KBIL.openSearchModal);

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

    mount.innerHTML =
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div class="footer-col">' +
              '<div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">' +
                '<img src="assets/images/bil-crest.svg" width="36" height="36" alt="BIL">' +
                '<strong style="font-family:var(--font-display);color:var(--ink-strong)">Қостанай БИЛ</strong>' +
              '</div>' +
              '<p style="font-size:0.86rem;color:var(--ink-muted)" data-i18n="ft_about">' + KBIL.esc(KBIL.t('ft_about')) + '</p>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4 data-i18n="ft_nav">' + KBIL.esc(KBIL.t('ft_nav')) + '</h4>' +
              '<ul class="footer-links">' +
                '<li><a href="index.html" data-i18n="nav_home">' + KBIL.esc(KBIL.t('nav_home')) + '</a></li>' +
                '<li><a href="academics.html" data-i18n="nav_academics">' + KBIL.esc(KBIL.t('nav_academics')) + '</a></li>' +
                '<li><a href="admissions.html" data-i18n="nav_admissions">' + KBIL.esc(KBIL.t('nav_admissions')) + '</a></li>' +
                '<li><a href="hub.html" data-i18n="nav_hub">' + KBIL.esc(KBIL.t('nav_hub')) + '</a></li>' +
                '<li><a href="campus.html" data-i18n="nav_campus">' + KBIL.esc(KBIL.t('nav_campus')) + '</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4 data-i18n="ft_portals">' + KBIL.esc(KBIL.t('ft_portals')) + '</h4>' +
              '<ul class="footer-links">' +
                '<li><a href="https://bil.org.kz" target="_blank" rel="noopener">BIL Platform (bil.org.kz)</a></li>' +
                '<li><a href="https://kostanaybilim.edupage.org" target="_blank" rel="noopener">EduPage Костанай БИЛ</a></li>' +
                '<li><a href="https://www.bilimclass.kz" target="_blank" rel="noopener">BilimClass (bilimclass.kz)</a></li>' +
                '<li><a href="https://bilemtihan.kz" target="_blank" rel="noopener">BIL Emtihan (Поступление)</a></li>' +
                '<li><a href="https://bil.edu.kz" target="_blank" rel="noopener">Фонд «Білім-Инновация»</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4 data-i18n="ft_contacts">' + KBIL.esc(KBIL.t('ft_contacts')) + '</h4>' +
              '<ul class="footer-links">' +
                '<li data-i18n="ft_addr">' + KBIL.esc(KBIL.t('ft_addr')) + '</li>' +
                '<li><a href="tel:+77142550411" class="mono">+7 (7142) 55-04-11</a></li>' +
                '<li><a href="mailto:kostanaybil@mail.kz" class="mono">kostanaybil@mail.kz</a></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>© 2026 Қостанай «Білім-Инновация» лицей-интернаты · BilimOS Web Module Integrated</span>' +
            '<span class="mono">KZ · RU · EN</span>' +
          '</div>' +
        '</div>' +
      '</footer>' +

      /* Auth & Google Sign-In Modal */
      '<div class="modal-backdrop" id="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">' +
        '<div class="modal-card" id="auth-modal-body"></div>' +
      '</div>' +

      /* Ctrl+K Quick Jump Command Palette */
      '<div class="modal-backdrop" id="search-modal" role="dialog" aria-modal="true" aria-label="Quick search">' +
        '<div class="modal-card">' +
          '<div class="modal-head">' +
            '<div>' +
              '<span class="kicker">QUICK JUMP · CTRL+K</span>' +
              '<h3 style="margin-top:4px">Быстрый переход по порталу</h3>' +
            '</div>' +
            '<button type="button" class="icon-btn" id="search-modal-close" aria-label="Close">' + KBIL.ICONS.close + '</button>' +
          '</div>' +
          '<input type="search" class="input" id="cmd-search-inp" placeholder="Например: БТС, калькулятор, расписание, 7 класс...">' +
          '<div id="cmd-search-results" style="display:flex;flex-direction:column;gap:8px;margin-top:14px"></div>' +
        '</div>' +
      '</div>' +

      '<div class="site-toast" id="kbil-toast" role="status" aria-live="polite"></div>';

    /* Close modals on backdrop click */
    ['auth-modal', 'search-modal'].forEach(function (id) {
      const bd = document.getElementById(id);
      if (!bd) return;
      bd.addEventListener('click', function (e) {
        if (e.target === bd) bd.classList.remove('open');
      });
    });

    const sClose = document.getElementById('search-modal-close');
    if (sClose) sClose.addEventListener('click', function () {
      document.getElementById('search-modal').classList.remove('open');
    });

    const sInp = document.getElementById('cmd-search-inp');
    if (sInp) {
      sInp.addEventListener('input', function () {
        renderSearchResults(sInp.value);
      });
    }
  }

  function renderSearchResults(query) {
    const box = document.getElementById('cmd-search-results');
    if (!box) return;
    const q = String(query || '').trim().toLowerCase();
    const list = quickSearchIndex().filter(function (it) {
      return !q || it.title.toLowerCase().includes(q) || it.sub.toLowerCase().includes(q) || it.tag.toLowerCase().includes(q);
    });
    box.innerHTML = list.map(function (it) {
      return '<a href="' + it.href + '" class="event-row" style="text-decoration:none;justify-content:space-between">' +
        '<div><strong style="display:block;color:var(--ink-strong);font-size:0.9rem">' + KBIL.esc(it.title) + '</strong>' +
        '<span style="font-size:0.78rem;color:var(--ink-muted)">' + KBIL.esc(it.sub) + '</span></div>' +
        '<span class="badge badge-sky">' + KBIL.esc(it.tag) + '</span>' +
      '</a>';
    }).join('') || '<div class="muted" style="padding:12px;text-align:center;font-size:0.88rem">Ничего не найдено</div>';
  }

  KBIL.openSearchModal = function () {
    const m = document.getElementById('search-modal');
    const inp = document.getElementById('cmd-search-inp');
    if (!m || !inp) return;
    inp.value = '';
    renderSearchResults('');
    m.classList.add('open');
    setTimeout(function () { inp.focus(); }, 40);
  };

  KBIL.openAuthModal = function () {
    const modal = document.getElementById('auth-modal');
    const body = document.getElementById('auth-modal-body');
    if (!modal || !body) return;
    const user = KBIL.auth.getUser();

    body.innerHTML =
      '<div class="modal-head">' +
        '<div>' +
          '<span class="kicker">KOSTANAY BIL · BIL PLATFORM ID</span>' +
          '<h3 id="auth-modal-title" style="margin-top:4px">' + (user ? 'Профиль ученика' : 'Добро пожаловать в Костанай БИЛ') + '</h3>' +
        '</div>' +
        '<button type="button" class="icon-btn" id="auth-close-btn" aria-label="Close">' + KBIL.ICONS.close + '</button>' +
      '</div>' +

      (user ? (
        '<div class="panel-subtle" style="margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">' +
          '<div style="display:flex;align-items:center;gap:12px">' +
            '<span class="avatar-circle" style="width:44px;height:44px;font-size:0.95rem">' + KBIL.esc(user.initials) + '</span>' +
            '<div>' +
              '<strong style="display:block;color:var(--ink-strong)">' + KBIL.esc(user.name) + '</strong>' +
              '<span style="font-size:0.8rem;color:var(--ink-muted)">Қостанай БИЛ · ' + user.gradeNum + KBIL.esc(user.gradeLetter) + ' · ' + (user.group === 'kaz' ? 'Қазақ тобы' : 'Русская группа') + (user.email ? ' · ' + KBIL.esc(user.email) : '') + '</span>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;gap:8px">' +
            '<a href="hub.html" class="btn btn-primary btn-sm">Мой кабинет</a>' +
            '<button type="button" class="btn btn-outline btn-sm" id="auth-logout-btn">' + KBIL.ICONS.logout + '<span>Выйти</span></button>' +
          '</div>' +
        '</div>'
      ) : '') +

      '<button type="button" class="btn btn-google" id="btn-google-signin">' +
        KBIL.ICONS.google +
        '<span>Войти через Google (@bil.edu.kz / Gmail)</span>' +
      '</button>' +

      '<div id="google-chooser-box" style="display:none;margin-top:12px;padding:12px;border-radius:var(--rad-md);background:var(--bg-subtle);border:1px solid var(--border)">' +
        '<div style="font-size:0.8rem;font-weight:700;color:var(--ink-strong);margin-bottom:6px">Выбери аккаунт Google (или введи свой):</div>' +
        '<div class="google-acc-list">' +
          '<button type="button" class="google-acc-btn" data-sample-login="amir-9a">' +
            '<span class="avatar-circle">АД</span>' +
            '<div><strong style="display:block;font-size:0.88rem;color:var(--ink-strong)">Амир Дулатұлы</strong><span class="mono" style="font-size:0.75rem;color:var(--ink-muted)">amir.dulatuly@bil.edu.kz · 9А (Рус)</span></div>' +
          '</button>' +
          '<button type="button" class="google-acc-btn" data-sample-login="aisulu-7b">' +
            '<span class="avatar-circle" style="background:var(--pastel-mint-bg);border-color:var(--pastel-mint-bd);color:var(--pastel-mint-ink)">АН</span>' +
            '<div><strong style="display:block;font-size:0.88rem;color:var(--ink-strong)">Айсұлу Нұрланқызы</strong><span class="mono" style="font-size:0.75rem;color:var(--ink-muted)">aisulu.nurlan@bil.edu.kz · 7Б (Қаз)</span></div>' +
          '</button>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:1fr auto;gap:8px;margin-top:10px">' +
          '<input type="email" id="google-custom-email" class="input" placeholder="Твой email (напр. name@gmail.com)">' +
          '<button type="button" class="btn btn-primary btn-sm" id="google-custom-go">Войти</button>' +
        '</div>' +
      '</div>' +

      '<div class="divider-or">или вход ученика БИЛ</div>' +

      '<form id="bil-student-form" style="display:flex;flex-direction:column;gap:12px">' +
        '<div class="field">' +
          '<label for="auth-name-inp">Имя и фамилия</label>' +
          '<input id="auth-name-inp" class="input" required placeholder="Например: Амир Дулатұлы" value="' + KBIL.esc(user ? user.name : '') + '">' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:10px">' +
          '<div class="field">' +
            '<label for="auth-grade-sel">Класс</label>' +
            '<select id="auth-grade-sel" class="select">' +
              [7, 8, 9, 10, 11].map(function (g) {
                return '<option value="' + g + '"' + ((user ? user.gradeNum : 9) === g ? ' selected' : '') + '>' + g + ' класс</option>';
              }).join('') +
            '</select>' +
          '</div>' +
          '<div class="field">' +
            '<label for="auth-let-sel">Литера</label>' +
            '<select id="auth-let-sel" class="select">' +
              ['А', 'Б', 'В', 'Г'].map(function (l) {
                return '<option value="' + l + '"' + ((user ? user.gradeLetter : 'А') === l ? ' selected' : '') + '>' + l + '</option>';
              }).join('') +
            '</select>' +
          '</div>' +
          '<div class="field">' +
            '<label for="auth-grp-sel">Отделение</label>' +
            '<select id="auth-grp-sel" class="select">' +
              '<option value="rus"' + ((user && user.group === 'kaz') ? '' : ' selected') + '>Русская группа</option>' +
              '<option value="kaz"' + ((user && user.group === 'kaz') ? ' selected' : '') + '>Қазақ тобы</option>' +
            '</select>' +
          '</div>' +
        '</div>' +
        '<button type="submit" class="btn btn-navy" style="width:100%;margin-top:4px">Сохранить и открыть личный профиль</button>' +
      '</form>';

    modal.classList.add('open');

    document.getElementById('auth-close-btn').onclick = function () {
      modal.classList.remove('open');
    };

    const loBtn = document.getElementById('auth-logout-btn');
    if (loBtn) {
      loBtn.onclick = function () {
        KBIL.auth.logout();
        modal.classList.remove('open');
        KBIL.toast('Вы вышли из профиля');
      };
    }

    document.getElementById('btn-google-signin').onclick = function () {
      if (KBIL.CONFIG.googleClientId && window.google && window.google.accounts && window.google.accounts.id) {
        window.google.accounts.id.prompt();
        return;
      }
      const box = document.getElementById('google-chooser-box');
      box.style.display = box.style.display === 'none' ? 'block' : 'none';
    };

    body.querySelectorAll('[data-sample-login]').forEach(function (btn) {
      btn.onclick = function () {
        const u = KBIL.auth.loginSample(btn.getAttribute('data-sample-login'));
        modal.classList.remove('open');
        KBIL.toast('Вход выполнен через Google: ' + u.name);
      };
    });

    document.getElementById('google-custom-go').onclick = function () {
      const em = document.getElementById('google-custom-email').value.trim();
      if (!em || !em.includes('@')) {
        KBIL.toast('Укажи корректный адрес Google / @bil.edu.kz');
        return;
      }
      const rawName = document.getElementById('auth-name-inp').value.trim() || em.split('@')[0].replace(/[._]/g, ' ');
      const gNum = Number(document.getElementById('auth-grade-sel').value) || 9;
      const grp = document.getElementById('auth-grp-sel').value;
      const u = KBIL.auth.loginGoogleEmail(rawName, em, gNum, grp);
      modal.classList.remove('open');
      KBIL.toast('Вход через Google: ' + u.name);
    };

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
        group: grp,
        provider: 'bil'
      });
      modal.classList.remove('open');
      KBIL.toast('Добро пожаловать, ' + u.name + '!');
    };
  };

  function bindGlobalKeys() {
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        KBIL.openSearchModal();
      } else if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach(function (m) {
          m.classList.remove('open');
        });
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderTopShell();
    renderBottomShell();
    KBIL.applyI18n();
    bindGlobalKeys();

    window.addEventListener('kbil:authchange', function () {
      renderTopShell();
      KBIL.applyI18n();
    });
    window.addEventListener('kbil:langchange', function () {
      renderTopShell();
      KBIL.applyI18n();
    });
  });
})();
