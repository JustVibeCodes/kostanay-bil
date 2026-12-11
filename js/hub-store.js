/* ==========================================================================
   Kostanay BIL — BilimOS Web Per-User Data Store & BilimClass JSON Importer
   Each logged-in student gets an isolated store in localStorage.
   ========================================================================== */
(function () {
  'use strict';

  const KBIL = (window.KBIL = window.KBIL || {});

  function monogramOf(name) {
    const n = String(name || '').toLowerCase();
    if (n.includes('алгебр') || n.includes('матем') || n.includes('algebra')) return '∑';
    if (n.includes('геом') || n.includes('geom')) return '△';
    if (n.includes('физик') || n.includes('phys')) return 'Φ';
    if (n.includes('хим') || n.includes('chem')) return 'Ch';
    if (n.includes('биолог') || n.includes('bio')) return 'Bio';
    if (n.includes('информ') || n.includes('python') || n.includes('cs')) return '</>';
    if (n.includes('англ') || n.includes('eng')) return 'EN';
    if (n.includes('түрік') || n.includes('турец') || n.includes('turk')) return 'TR';
    if (n.includes('қазақ') || n.includes('казах')) return 'ҚТ';
    if (n.includes('тарих') || n.includes('истор')) return 'Ист';
    return String(name || 'БЛ').trim().slice(0, 2).toUpperCase();
  }

  function defaultWorkspaceFor(user) {
    const is7 = user && Number(user.gradeNum) === 7;
    const isKaz = user && user.group === 'kaz';

    return {
      shift: (user && user.shift) || 's1_830',
      subjects: [
        {
          id: 'alg',
          name: isKaz ? 'Алгебра (STEM Eng)' : (is7 ? 'Математика (STEM Eng)' : 'Алгебра (STEM Eng)'),
          q: {
            '1': { fo: [{ v: 9, d: '18 сен', t: 'Квадратичные функции' }, { v: 9, d: '04 окт', t: 'Неравенства' }], bjb: { s: 13, m: 15, d: '16 окт' }, tjb: { s: 21, m: 25, d: '25 окт' } },
            '2': { fo: [{ v: 9, d: '14 ноя', t: 'Нелинейные системы' }, { v: 10, d: '28 ноя', t: 'Графический метод' }, { v: 9, d: '06 дек', t: 'Параметры' }], bjb: { s: 13, m: 15, d: '04 дек' }, tjb: { s: 21, m: 25, d: '18 дек (Прогноз)' } }
          }
        },
        {
          id: 'phys',
          name: 'Physics (English Track)',
          q: {
            '1': { fo: [{ v: 8, d: '20 сен', t: 'Kinematics' }, { v: 9, d: '09 окт', t: 'Vectors' }], bjb: { s: 12, m: 15, d: '17 окт' }, tjb: { s: 20, m: 25, d: '26 окт' } },
            '2': { fo: [{ v: 8, d: '15 ноя', t: 'Momentum & Impulse' }, { v: 9, d: '02 дек', t: 'Conservation Laws' }], bjb: { s: 12, m: 15, d: '05 дек' }, tjb: { s: 20, m: 25, d: '19 дек (Прогноз)' } }
          }
        },
        {
          id: 'chem',
          name: 'Chemistry (English Track)',
          q: {
            '1': { fo: [{ v: 8, d: '22 сен', t: 'Atomic Structure' }], bjb: { s: 11, m: 15, d: '18 окт' }, tjb: { s: 19, m: 25, d: '27 окт' } },
            '2': { fo: [{ v: 7, d: '19 ноя', t: 'Nitrogen & Ammonia' }, { v: 9, d: '05 дек', t: 'Lab Practical #3' }], bjb: { s: 11, m: 15, d: '03 дек' }, tjb: { s: 18, m: 25, d: '20 дек (Прогноз)' } }
          }
        },
        {
          id: 'inf',
          name: 'Informatics (Python & C++)',
          q: {
            '1': { fo: [{ v: 10, d: '19 сен', t: 'Arrays & Sorting' }], bjb: { s: 14, m: 15, d: '15 окт' }, tjb: { s: 24, m: 25, d: '24 окт' } },
            '2': { fo: [{ v: 10, d: '18 ноя', t: 'Dynamic Programming' }, { v: 10, d: '07 дек', t: 'Graphs & BFS' }], bjb: { s: 15, m: 15, d: '06 дек' }, tjb: { s: 24, m: 25, d: '17 дек (Прогноз)' } }
          }
        },
        {
          id: 'eng',
          name: 'Cambridge English (PET / B2)',
          q: {
            '1': { fo: [{ v: 9, d: '21 сен', t: 'Academic Essay' }], bjb: { s: 14, m: 15, d: '14 окт' }, tjb: { s: 23, m: 25, d: '23 окт' } },
            '2': { fo: [{ v: 10, d: '16 ноя', t: 'Speaking Debate' }, { v: 9, d: '02 дек', t: 'Reading Comprehension' }], bjb: { s: 14, m: 15, d: '05 дек' }, tjb: { s: 23, m: 25, d: '18 дек (Прогноз)' } }
          }
        },
        {
          id: 'hist',
          name: 'Қазақстан тарихы',
          q: {
            '1': { fo: [{ v: 9, d: '25 сен', t: 'ХІХ ғ. реформалар' }], bjb: { s: 13, m: 15, d: '19 окт' }, tjb: { s: 21, m: 25, d: '26 окт' } },
            '2': { fo: [{ v: 8, d: '20 ноя', t: 'Алаш қозғалысы' }, { v: 9, d: '08 дек', t: 'Тарих апталығы баяндама' }], bjb: { s: 12, m: 15, d: '04 дек' }, tjb: { s: 21, m: 25, d: '19 дек (Прогноз)' } }
          }
        },
        {
          id: 'tur',
          name: 'Түрік тілі (TSS)',
          q: {
            '1': { fo: [{ v: 9, d: '24 сен', t: 'Diyalog & Okuma' }], bjb: { s: 13, m: 15, d: '16 окт' }, tjb: { s: 22, m: 25, d: '25 окт' } },
            '2': { fo: [{ v: 9, d: '25 ноя', t: 'TSS-1 Hazırlık' }, { v: 10, d: '06 дек', t: 'Kompozisyon' }], bjb: { s: 13, m: 15, d: '05 дек' }, tjb: { s: 22, m: 25, d: '17 дек (Прогноз)' } }
          }
        }
      ],
      tt: {
        '1': [
          { num: 1, st: '08:30', en: '09:15', nm: 'Алгебра (STEM Eng)', rm: '204' },
          { num: 2, st: '09:20', en: '10:05', nm: 'Physics (English Track)', rm: '301' },
          { num: 3, st: '10:15', en: '11:00', nm: 'Қазақстан тарихы', rm: '215' },
          { num: 4, st: '11:10', en: '11:55', nm: 'Cambridge English (PET / B2)', rm: '212' },
          { num: 5, st: '12:05', en: '12:50', nm: 'Informatics (Python & C++)', rm: '401' },
          { num: 6, st: '13:00', en: '13:45', nm: 'Түрік тілі (TSS)', rm: '118' }
        ],
        '2': [
          { num: 1, st: '08:30', en: '09:15', nm: 'Chemistry (English Track)', rm: '304' },
          { num: 2, st: '09:20', en: '10:05', nm: 'Алгебра (STEM Eng)', rm: '204' },
          { num: 3, st: '10:15', en: '11:00', nm: 'Қазақ тілі мен әдебиеті', rm: '112' },
          { num: 4, st: '11:10', en: '11:55', nm: 'Biology Lab (STEM)', rm: '306' },
          { num: 5, st: '12:05', en: '12:50', nm: 'Cambridge English (PET / B2)', rm: '212' }
        ],
        '3': [
          { num: 1, st: '08:30', en: '09:15', nm: 'Physics (English Track)', rm: '301' },
          { num: 2, st: '09:20', en: '10:05', nm: 'Chemistry (English Track)', rm: '304' },
          { num: 3, st: '10:15', en: '11:00', nm: 'Алгебра (STEM Eng)', rm: '204' },
          { num: 4, st: '11:10', en: '11:55', nm: 'Informatics (Python & C++)', rm: '401' },
          { num: 5, st: '12:05', en: '12:50', nm: 'Қазақстан тарихы', rm: '215' },
          { num: 6, st: '13:00', en: '13:45', nm: 'Кураторский час / ҚБО Лига', rm: 'Актовый' }
        ],
        '4': [
          { num: 1, st: '08:30', en: '09:15', nm: 'Геометрия (STEM Eng)', rm: '204' },
          { num: 2, st: '09:20', en: '10:05', nm: 'Cambridge English (PET / B2)', rm: '212' },
          { num: 3, st: '10:15', en: '11:00', nm: 'Physics (English Track)', rm: '301' },
          { num: 4, st: '11:10', en: '11:55', nm: 'Түрік тілі (TSS)', rm: '118' },
          { num: 5, st: '12:05', en: '12:50', nm: 'Дене шынықтыру', rm: 'Спортзал' }
        ],
        '5': [
          { num: 1, st: '08:30', en: '09:15', nm: 'Informatics (Python & C++)', rm: '401' },
          { num: 2, st: '09:20', en: '10:05', nm: 'Chemistry (English Track)', rm: '304' },
          { num: 3, st: '10:15', en: '11:00', nm: 'Алгебра (STEM Eng)', rm: '204' },
          { num: 4, st: '11:10', en: '11:55', nm: 'География', rm: '209' },
          { num: 5, st: '12:05', en: '12:50', nm: 'Қазақ тілі мен әдебиеті', rm: '112' }
        ],
        '6': [
          { num: 1, st: '09:00', en: '09:45', nm: 'БТС / ҚБО Тренинг-сессия', rm: '204' },
          { num: 2, st: '09:55', en: '10:40', nm: 'KIOT Robotics / Zhas Galym', rm: '401' }
        ]
      },
      hw: [
        { id: 1, subj: 'Алгебра (STEM Eng)', txt: 'Section 4.3 #12–18 — нелинейные системы с параметром', due: 'Завтра', tag: 'БЖБ', done: false },
        { id: 2, subj: 'Chemistry (English Track)', txt: 'Lab Report #3: Ammonia & Nitric Acid reactions', due: 'Завтра', tag: 'ТЖБ', done: false },
        { id: 3, subj: 'Қазақстан тарихы', txt: 'Тарих апталығы: эссе «Алаш зиялыларының мұрасы»', due: 'Пятница', tag: 'Важно', done: false },
        { id: 4, subj: 'Cambridge English (PET / B2)', txt: 'PET Practice Paper 2 — Reading Part 4 & 5', due: 'Готово', tag: 'Обычное', done: true }
      ],
      deadlines: [
        { id: 101, subj: 'Chemistry (English Track)', kind: 'ТЖБ', title: 'Quarter 2 Summative Assessment (50%)', date: '2026-12-20' },
        { id: 102, subj: 'Алгебра (STEM Eng)', kind: 'ТЖБ', title: 'Итоговый ТЖБ за 2 четверть', date: '2026-12-18' },
        { id: 103, subj: 'ҚБО-2', kind: 'ҚБО', title: 'Қазақстан Білім Олимпиадасы · II кезең', date: '2027-01-24' }
      ],
      exams: {
        bts1: (user && user.btsScores && user.btsScores.bts1) ?? 84,
        bts2: (user && user.btsScores && user.btsScores.bts2) ?? 88,
        bts3: (user && user.btsScores && user.btsScores.bts3) ?? 91,
        bts4: (user && user.btsScores && user.btsScores.bts4) ?? 0,
        kbo1: (user && user.kboScores && user.kboScores.kbo1) ?? 78,
        kbo2: (user && user.kboScores && user.kboScores.kbo2) ?? 85,
        kbo3: (user && user.kboScores && user.kboScores.kbo3) ?? 90,
        petP1: 86,
        petP2: 91,
        tss: (user && user.langScores && user.langScores.tss) ?? 86
      }
    };
  }

  function wsKey() {
    const u = KBIL.auth.getUser();
    return 'kbil_ws_v1_' + (u ? u.id : 'guest');
  }

  KBIL.hubStore = {
    monogramOf: monogramOf,

    load() {
      const u = KBIL.auth.getUser();
      const saved = KBIL.storage.get(wsKey(), null);
      if (saved && Array.isArray(saved.subjects) && saved.tt) return saved;
      const fresh = defaultWorkspaceFor(u);
      KBIL.storage.set(wsKey(), fresh);
      return fresh;
    },

    save(ws) {
      KBIL.storage.set(wsKey(), ws);
    },

    reset() {
      const u = KBIL.auth.getUser();
      const fresh = defaultWorkspaceFor(u);
      KBIL.storage.set(wsKey(), fresh);
      return fresh;
    },

    gradeFromPct(pct) {
      if (pct == null || isNaN(pct)) return null;
      if (pct >= 84.5) return 5;
      if (pct >= 64.5) return 4;
      if (pct >= 39.5) return 3;
      return 2;
    },

    /* Exact Kazakhstan BilimClass Formula: 25% FO + 25% BJB (SOR) + 50% TJB (SOCH) */
    calcSubjectQuarter(qObj, sim) {
      const base = qObj || { fo: [], bjb: null, tjb: null };
      const foVals = (base.fo || []).map(function (x) { return Number(x.v); }).filter(function (n) { return !isNaN(n); });
      const simFo = (sim && Array.isArray(sim.addFo)) ? sim.addFo : [];
      const allFo = foVals.concat(simFo);

      const foAvg = allFo.length ? (allFo.reduce(function (a, b) { return a + b; }, 0) / allFo.length) : 0;
      const hasFo = allFo.length > 0;

      const bjbMax = (sim && sim.bjbMax) || (base.bjb && base.bjb.m) || 15;
      const bjbVal = (sim && sim.bjbVal !== undefined) ? sim.bjbVal : (base.bjb ? base.bjb.s : null);
      const hasBjb = bjbVal !== null && bjbVal !== undefined;

      const tjbMax = (sim && sim.tjbMax) || (base.tjb && base.tjb.m) || 25;
      const tjbVal = (sim && sim.tjbVal !== undefined) ? sim.tjbVal : (base.tjb ? base.tjb.s : null);
      const hasTjb = tjbVal !== null && tjbVal !== undefined;

      /* Current Formative + BJB half (50% max) + TJB half (50% max) */
      let formPartRatio = 0;
      if (hasFo && hasBjb) formPartRatio = 0.5 * (foAvg / 10) + 0.5 * (bjbVal / bjbMax);
      else if (hasFo) formPartRatio = foAvg / 10;
      else if (hasBjb) formPartRatio = bjbVal / bjbMax;

      let pct = 0;
      if ((hasFo || hasBjb) && hasTjb) {
        pct = (0.5 * formPartRatio + 0.5 * (tjbVal / tjbMax)) * 100;
      } else if (hasFo || hasBjb) {
        pct = formPartRatio * 100;
      } else if (hasTjb) {
        pct = (tjbVal / tjbMax) * 100;
      }

      pct = Math.max(0, Math.min(100, pct));
      const grade = (hasFo || hasBjb || hasTjb) ? KBIL.hubStore.gradeFromPct(pct) : null;

      /* Calculate minimum TJB points needed to reach Grade 5 (84.5%) and Grade 4 (64.5%) */
      const needFor = function (targetPct) {
        const neededTjbRatio = (targetPct / 100 - 0.5 * formPartRatio) / 0.5;
        return Math.ceil(neededTjbRatio * tjbMax);
      };

      return {
        foAvg: foAvg,
        foCount: allFo.length,
        bjbVal: hasBjb ? bjbVal : 0,
        bjbMax: bjbMax,
        hasBjb: hasBjb,
        tjbVal: hasTjb ? tjbVal : 0,
        tjbMax: tjbMax,
        hasTjb: hasTjb,
        pct: pct,
        grade: grade,
        needTjb5: needFor(84.5),
        needTjb4: needFor(64.5)
      };
    },

    /* Import from BilimOS 6.0 Android App Backup JSON OR raw bilimclass.kz /diary/quarter JSON */
    importBilimJson(rawText) {
      const parsed = JSON.parse(rawText);
      const ws = KBIL.hubStore.load();

      /* Format A: Full BilimOS v6 Backup ({ store: { sub, mk, tt }, hw, dl }) */
      const storeObj = parsed.store && parsed.store.sub ? parsed.store : (parsed.sub && parsed.mk ? parsed : null);
      if (storeObj) {
        const subMap = {};
        Object.keys(storeObj.sub || {}).forEach(function (sid) {
          const nm = storeObj.sub[sid].name || ('Предмет ' + sid);
          subMap[sid] = { id: 'imp_' + sid, name: nm, q: { '1': { fo: [], bjb: null, tjb: null }, '2': { fo: [], bjb: null, tjb: null }, '3': { fo: [], bjb: null, tjb: null }, '4': { fo: [], bjb: null, tjb: null } } };
        });

        Object.values(storeObj.mk || {}).forEach(function (rec) {
          if (!rec || typeof rec !== 'object') return;
          const qKey = String(rec.__q || 2);
          const dt = String(rec.__dt || '').slice(5) || 'Импорт';
          if (rec.formattedScore && rec.formattedScore.subjectId) {
            const s = subMap[rec.formattedScore.subjectId];
            if (s && s.q[qKey]) s.q[qKey].fo.push({ v: Number(rec.formattedScore.mark) || 0, d: dt, t: rec.__tp || 'ФО' });
          }
          if (rec.sor && rec.sor.subjectId) {
            const s = subMap[rec.sor.subjectId];
            if (s && s.q[qKey]) s.q[qKey].bjb = { s: Number(rec.sor.mark) || 0, m: Number(rec.sor.markMax) || 15, d: dt };
          }
          if (rec.soch && rec.soch.subjectId) {
            const s = subMap[rec.soch.subjectId];
            if (s && s.q[qKey]) s.q[qKey].tjb = { s: Number(rec.soch.mark) || 0, m: Number(rec.soch.markMax) || 25, d: dt };
          }
        });

        const importedSubs = Object.values(subMap);
        if (importedSubs.length) ws.subjects = importedSubs;

        if (storeObj.tt && typeof storeObj.tt === 'object') {
          ['1', '2', '3', '4', '5', '6'].forEach(function (d) {
            if (Array.isArray(storeObj.tt[d]) && storeObj.tt[d].length) {
              ws.tt[d] = storeObj.tt[d].map(function (l, idx) {
                return { num: l.num || (idx + 1), st: l.st || '08:30', en: l.en || '09:15', nm: l.nm || 'Урок', rm: l.rm || '' };
              });
            }
          });
        }
        if (Array.isArray(parsed.hw) && parsed.hw.length) ws.hw = parsed.hw;
        KBIL.hubStore.save(ws);
        return importedSubs.length;
      }

      /* Format B: Direct web workspace export */
      if (Array.isArray(parsed.subjects) && parsed.tt) {
        KBIL.hubStore.save(parsed);
        return parsed.subjects.length;
      }

      throw new Error('Unsupported JSON structure');
    }
  };
})();
