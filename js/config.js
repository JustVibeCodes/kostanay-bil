/* ==========================================================================
   Kostanay BIL — Global Config, Safe Storage & Time Utilities
   Works seamlessly on file:///, localhost, and GitHub Pages.
   ========================================================================== */
(function () {
  'use strict';

  const KBIL = (window.KBIL = window.KBIL || {});
  const memStore = {};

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
    /* Optional: paste your Google Cloud OAuth Web Client ID here to activate live Google Identity Services popup on HTTPS/GitHub Pages */
    googleClientId: '',
    portals: {
      bilOrg: 'https://bil.org.kz',
      edupage: 'https://kostanaybilim.edupage.org',
      bilemtihan: 'https://bilemtihan.kz',
      bilEdu: 'https://bil.edu.kz'
    },
    shifts: {
      s1_830: {
        label: { kz: '1 ауысым · 08:30', ru: '1 смена · 08:30', en: 'Shift 1 · 08:30' },
        bells: ['08:30', '09:20', '10:15', '11:10', '12:05', '13:00', '13:55', '14:45'],
        dur: 45
      },
      s1_800: {
        label: { kz: '1 ауысым · 08:00', ru: '1 смена · 08:00', en: 'Shift 1 · 08:00' },
        bells: ['08:00', '08:50', '09:45', '10:40', '11:35', '12:30', '13:25', '14:15'],
        dur: 45
      },
      s2_1400: {
        label: { kz: '2 ауысым · 14:00', ru: '2 смена · 14:00', en: 'Shift 2 · 14:00' },
        bells: ['14:00', '14:50', '15:40', '16:35', '17:25', '18:15', '19:05', '19:55'],
        dur: 45
      }
    }
  };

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
