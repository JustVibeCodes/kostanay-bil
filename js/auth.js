/* ==========================================================================
   Kostanay BIL — Personal Student Login & Google Sign-In Manager
   Supports real Google Identity Services (when googleClientId is set) AND
   instant 1-click Google / BIL Student profiles out of the box.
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

  KBIL.auth = {
    getAllProfiles() {
      const custom = KBIL.storage.get(PROFILES_KEY, []);
      return KBIL.SAMPLE_PROFILES.concat(Array.isArray(custom) ? custom : []);
    },

    getUser() {
      const u = KBIL.storage.get(AUTH_KEY, null);
      if (!u || !u.id) return null;
      u.initials = initialsOf(u.name);
      return u;
    },

    setUser(profile) {
      if (!profile) return;
      const clean = {
        id: profile.id || ('stu-' + Date.now()),
        name: String(profile.name || 'Ученик БИЛ').trim(),
        email: String(profile.email || '').trim(),
        gradeNum: Number(profile.gradeNum) || 9,
        gradeLetter: String(profile.gradeLetter || 'А').trim().toUpperCase(),
        group: profile.group === 'kaz' ? 'kaz' : 'rus',
        provider: profile.provider || 'bil',
        shift: profile.shift || 's1_830',
        btsScores: profile.btsScores || { bts1: 80, bts2: 84, bts3: null, bts4: null },
        kboScores: profile.kboScores || { kbo1: 75, kbo2: 82, kbo3: null },
        langScores: profile.langScores || { pet: 85, tss: 80 }
      };
      clean.initials = initialsOf(clean.name);
      KBIL.storage.set(AUTH_KEY, clean);

      /* Persist custom profile for future quick switching */
      const isSample = KBIL.SAMPLE_PROFILES.some(function (p) { return p.id === clean.id; });
      if (!isSample) {
        const list = KBIL.storage.get(PROFILES_KEY, []);
        const next = (Array.isArray(list) ? list : []).filter(function (p) { return p.id !== clean.id; });
        next.unshift(clean);
        KBIL.storage.set(PROFILES_KEY, next.slice(0, 8));
      }

      window.dispatchEvent(new CustomEvent('kbil:authchange', { detail: { user: clean } }));
      return clean;
    },

    loginSample(sampleId) {
      const found = KBIL.auth.getAllProfiles().find(function (p) { return p.id === sampleId; }) || KBIL.SAMPLE_PROFILES[0];
      return KBIL.auth.setUser(found);
    },

    loginGoogleEmail(name, email, gradeNum, group) {
      const safeEmail = String(email || 'student@bil.edu.kz').trim().toLowerCase();
      const id = 'g-' + safeEmail.replace(/[^a-z0-9]/g, '_');
      const existing = KBIL.auth.getAllProfiles().find(function (p) { return p.id === id || p.email === safeEmail; });
      if (existing) return KBIL.auth.setUser(existing);
      return KBIL.auth.setUser({
        id: id,
        name: name || safeEmail.split('@')[0],
        email: safeEmail,
        gradeNum: Number(gradeNum) || 9,
        gradeLetter: 'А',
        group: group || 'rus',
        provider: 'google',
        shift: 's1_830'
      });
    },

    logout() {
      KBIL.storage.del(AUTH_KEY);
      window.dispatchEvent(new CustomEvent('kbil:authchange', { detail: { user: null } }));
    }
  };
})();
