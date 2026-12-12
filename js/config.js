/* ==========================================================================
   Kostanay BIL — Global Config, Safe Storage, Theme & Time Utilities
   Works seamlessly on file:///, localhost, and GitHub Pages.
   ========================================================================== */
(function () {
  'use strict';

  const KBIL = (window.KBIL = window.KBIL || {});
  const memStore = {};
  const THEME_KEY = 'kbil_theme';

  KBIL.storage = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        if (raw === null || raw === undefined) {
          return Object.prototype.hasOwnProperty.call(memStore, key) ? memStore[key] : fallback;
        }
        return JSON.parse(raw);
      } catch (e) {
        return Object.prototype.hasOwnProperty.call(memStore, key) ? memStore[key] : fallback;
      }
    },
    set(key, value) {
      memStore[key] = value;
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) { /* fallback in memory */ }
    },
    del(key) {
      delete memStore[key];
      try {
        localStorage.removeItem(key);
      } catch (e) { /* ignore */ }
    }
  };

  KBIL.esc = function (str) {
    return String(str ?? '').replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  };

  KBIL.CONFIG = {
    schoolCode: 'KOSTANAY-BIL',
    phone: '+7 (7142) 55-04-11',
    email: 'kostanaybil@mail.kz',
    portals: {
      bilOrg: 'https://bil.org.kz',
      edupage: 'https://kostanaybilim.edupage.org',
      bilimclass: 'https://www.bilimclass.kz',
      bilEdu: 'https://bil.edu.kz'
    },
    shifts: {
      s1_830: {
        label: { kz: '08:30 қоңырау кестесі', ru: 'Смена 08:30', en: '08:30 Bell Schedule' },
        bells: ['08:30', '09:20', '10:15', '11:10', '12:05', '13:00', '13:55', '14:45'],
        dur: 45
      }
    }
  };

  /* Theme Helper (Light / Dark) */
  function readSavedTheme() {
    try {
      const raw = localStorage.getItem(THEME_KEY);
      if (raw === 'dark' || raw === 'light') return raw;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed === 'dark' || parsed === 'light') return parsed;
      }
    } catch (e) { /* ignore */ }
    if (memStore[THEME_KEY] === 'dark' || memStore[THEME_KEY] === 'light') {
      return memStore[THEME_KEY];
    }
    return null;
  }

  KBIL.theme = {
    get() {
      const saved = readSavedTheme();
      if (saved) return saved;
      try {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
          return 'dark';
        }
      } catch (e) { /* ignore */ }
      return 'light';
    },

    set(mode) {
      const next = mode === 'dark' ? 'dark' : 'light';
      memStore[THEME_KEY] = next;
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) { /* ignore */ }
      document.documentElement.setAttribute('data-theme', next);
      window.dispatchEvent(new CustomEvent('kbil:themechange', { detail: { theme: next } }));
      return next;
    },

    toggle() {
      return KBIL.theme.set(KBIL.theme.get() === 'dark' ? 'light' : 'dark');
    },

    init() {
      const current = KBIL.theme.get();
      document.documentElement.setAttribute('data-theme', current);
      return current;
    }
  };

  /* Convenience aliases */
  KBIL.getTheme = KBIL.theme.get;
  KBIL.setTheme = KBIL.theme.set;
  KBIL.toggleTheme = KBIL.theme.toggle;

  KBIL.theme.init();

  KBIL.parseHM = function (val) {
    const m = String(val || '').match(/(\d{1,2}):(\d{2})/);
    if (!m) return '';
    const h = Number(m[1]);
    const n = Number(m[2]);
    if (h > 23 || n > 59) return '';
    return String(h).padStart(2, '0') + ':' + String(n).padStart(2, '0');
  };

  KBIL.t2m = function (hm) {
    const clean = KBIL.parseHM(hm) || '08:30';
    const parts = clean.split(':').map(Number);
    return parts[0] * 60 + parts[1];
  };

  KBIL.addMin = function (hm, mins) {
    const total = ((KBIL.t2m(hm) + mins) % 1440 + 1440) % 1440;
    return String(Math.floor(total / 60)).padStart(2, '0') + ':' + String(total % 60).padStart(2, '0');
  };
})();
