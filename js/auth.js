/* ==========================================================================
   Kostanay BIL — Local Student Profile Manager
   Stores student profile locally in browser storage (no external auth).
   ========================================================================== */
(function () {
  'use strict';

  const KBIL = (window.KBIL = window.KBIL || {});
  const AUTH_KEY = 'kbil_active_user_v1';
  const PROFILES_KEY = 'kbil_custom_profiles_v1';

  function initialsOf(name) {
    const parts = String(name || 'BIL').trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return String(parts[0] || 'BL').slice(0, 2).toUpperCase();
  }

  function clampGrade(n) {
    const num = Number(n);
    if (isNaN(num)) return 9;
    return Math.min(11, Math.max(7, Math.round(num)));
  }

  KBIL.auth = {
    getAllProfiles() {
      const custom = KBIL.storage.get(PROFILES_KEY, []);
      return Array.isArray(custom) ? custom : [];
    },

    getUser() {
      const u = KBIL.storage.get(AUTH_KEY, null);
      if (!u || !u.id) return null;
      u.initials = initialsOf(u.name);
      u.shift = 's1_830';
      return u;
    },

    setUser(profile) {
      if (!profile) return null;
      const prev = KBIL.storage.get(AUTH_KEY, null);
      const id = profile.id || ('stu-' + Date.now());
      const sameUser = prev && prev.id === id;

      const clean = {
        id: id,
        name: String(profile.name || 'Ученик БИЛ').trim(),
        gradeNum: clampGrade(profile.gradeNum),
        gradeLetter: String(profile.gradeLetter || 'А').trim().toUpperCase().slice(0, 2),
        group: profile.group === 'kaz' ? 'kaz' : 'rus',
        provider: 'local',
        shift: 's1_830'
      };
      if (profile.btsScores) clean.btsScores = profile.btsScores;
      else if (sameUser && prev.btsScores) clean.btsScores = prev.btsScores;
      if (profile.kboScores) clean.kboScores = profile.kboScores;
      else if (sameUser && prev.kboScores) clean.kboScores = prev.kboScores;
      if (profile.langScores) clean.langScores = profile.langScores;
      else if (sameUser && prev.langScores) clean.langScores = prev.langScores;
      clean.initials = initialsOf(clean.name);

      KBIL.storage.set(AUTH_KEY, clean);

      const list = KBIL.storage.get(PROFILES_KEY, []);
      const next = (Array.isArray(list) ? list : []).filter(function (p) { return p.id !== clean.id; });
      next.unshift(clean);
      KBIL.storage.set(PROFILES_KEY, next.slice(0, 8));

      window.dispatchEvent(new CustomEvent('kbil:authchange', { detail: { user: clean } }));
      return clean;
    },

    logout() {
      KBIL.storage.del(AUTH_KEY);
      window.dispatchEvent(new CustomEvent('kbil:authchange', { detail: { user: null } }));
    }
  };
})();
