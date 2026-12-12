/* ==========================================================================
   Kostanay BIL — Student Hub Data Store & BilimClass JSON Importer
   Single 08:30 Shift · Honest source tracking ('custom' | 'demo' | 'bilimclass')
   ========================================================================== */
(function () {
  'use strict';

  const KBIL = (window.KBIL = window.KBIL || {});

  const DEFAULT_BELLS = ['08:30', '09:20', '10:15', '11:10', '12:05', '13:00', '13:55', '14:45'];
  const BELLS = (KBIL.CONFIG && KBIL.CONFIG.shifts && KBIL.CONFIG.shifts.s1_830 && Array.isArray(KBIL.CONFIG.shifts.s1_830.bells))
    ? KBIL.CONFIG.shifts.s1_830.bells.slice()
    : DEFAULT_BELLS.slice();
  const LESSON_DUR = (KBIL.CONFIG && KBIL.CONFIG.shifts && KBIL.CONFIG.shifts.s1_830 && KBIL.CONFIG.shifts.s1_830.dur) || 45;

  function endOfLesson(st) {
    return KBIL.addMin ? KBIL.addMin(st, LESSON_DUR) : st;
  }

  function bellSlot(num) {
    const idx = Math.max(0, Math.min(BELLS.length - 1, (Number(num) || 1) - 1));
    const st = BELLS[idx];
    return { num: idx + 1, st: st, en: endOfLesson(st) };
  }

  function monogramOf(name) {
    const n = String(name || '').toLowerCase();
    if (n.includes('алгебр') || n.includes('матем') || n.includes('algebra') || n.includes('math')) return '∑';
    if (n.includes('геом') || n.includes('geom')) return '△';
    if (n.includes('физик') || n.includes('phys')) return 'Φ';
    if (n.includes('хим') || n.includes('chem')) return 'Ch';
    if (n.includes('биолог') || n.includes('bio')) return 'Bio';
    if (n.includes('информ') || n.includes('python') || n.includes('cs') || n.includes('info')) return '</>';
    if (n.includes('англ') || n.includes('ағылш') || n.includes('eng')) return 'EN';
    if (n.includes('түрік') || n.includes('турец') || n.includes('turk')) return 'TR';
    if (n.includes('қазақ') || n.includes('казах')) return 'ҚТ';
    if (n.includes('орыс') || n.includes('русск') || n.includes('russ')) return 'RU';
    if (n.includes('тарих') || n.includes('истор') || n.includes('hist')) return 'Ист';
    if (n.includes('геогр') || n.includes('geog')) return 'Geo';
    return String(name || 'БЛ').trim().slice(0, 2).toUpperCase();
  }

  function emptyQuarter() {
    return { fo: [], bjb: null, tjb: null };
  }

  function emptyWorkspace(source) {
    const src = (source === 'demo' || source === 'bilimclass' || source === 'custom') ? source : 'custom';
    return {
      source: src,
      isDemo: src === 'demo',
      subjects: [],
      tt: { '1': [], '2': [], '3': [], '4': [], '5': [], '6': [] },
      hw: [],
      exams: {
        bts1: 0, bts2: 0, bts3: 0, bts4: 0,
        kbo1: 0, kbo2: 0, kbo3: 0,
        petP1: 0, petP2: 0, tss: 0
      }
    };
  }

  function demoWorkspaceFor(user) {
    const is7 = user && Number(user.gradeNum) === 7;
    const isKaz = user && user.group === 'kaz';
    const b = BELLS;

    return {
      source: 'demo',
      isDemo: true,
      subjects: [
        {
          id: 'demo_alg',
          name: isKaz ? 'Алгебра' : (is7 ? 'Математика' : 'Алгебра'),
          q: {
            '1': {
              fo: [{ v: 9, d: '18.09', t: 'Квадратичные функции' }, { v: 9, d: '04.10', t: 'Неравенства' }],
              bjb: { s: 13, m: 15, d: '16.10' },
              tjb: { s: 21, m: 25, d: '25.10' }
            },
            '2': {
              fo: [{ v: 9, d: '14.11', t: 'Нелинейные системы' }, { v: 10, d: '28.11', t: 'Графический метод' }, { v: 9, d: '06.12', t: 'Параметры' }],
              bjb: { s: 13, m: 15, d: '04.12' },
              tjb: { s: 21, m: 25, d: '18.12' }
            }
          }
        },
        {
          id: 'demo_phys',
          name: 'Physics',
          q: {
            '1': {
              fo: [{ v: 8, d: '20.09', t: 'Kinematics' }, { v: 9, d: '09.10', t: 'Vectors' }],
              bjb: { s: 12, m: 15, d: '17.10' },
              tjb: { s: 20, m: 25, d: '26.10' }
            },
            '2': {
              fo: [{ v: 8, d: '15.11', t: 'Momentum & Impulse' }, { v: 9, d: '02.12', t: 'Conservation Laws' }],
              bjb: { s: 12, m: 15, d: '05.12' },
              tjb: null
            }
          }
        },
        {
          id: 'demo_chem',
          name: 'Chemistry',
          q: {
            '1': {
              fo: [{ v: 8, d: '22.09', t: 'Atomic Structure' }],
              bjb: { s: 11, m: 15, d: '18.10' },
              tjb: { s: 19, m: 25, d: '27.10' }
            },
            '2': {
              fo: [{ v: 7, d: '19.11', t: 'Nitrogen & Ammonia' }, { v: 9, d: '05.12', t: 'Lab Practical #3' }],
              bjb: { s: 11, m: 15, d: '03.12' },
              tjb: { s: 18, m: 25, d: '20.12' }
            }
          }
        },
        {
          id: 'demo_inf',
          name: 'Informatics',
          q: {
            '1': {
              fo: [{ v: 10, d: '19.09', t: 'Arrays & Sorting' }],
              bjb: { s: 14, m: 15, d: '15.10' },
              tjb: { s: 24, m: 25, d: '24.10' }
            },
            '2': {
              fo: [{ v: 10, d: '18.11', t: 'Dynamic Programming' }, { v: 10, d: '07.12', t: 'Graphs & BFS' }],
              bjb: { s: 15, m: 15, d: '06.12' },
              tjb: { s: 24, m: 25, d: '17.12' }
            }
          }
        },
        {
          id: 'demo_eng',
          name: 'English (PET)',
          q: {
            '1': {
              fo: [{ v: 9, d: '21.09', t: 'Essay' }],
              bjb: { s: 14, m: 15, d: '14.10' },
              tjb: { s: 23, m: 25, d: '23.10' }
            },
            '2': {
              fo: [{ v: 10, d: '16.11', t: 'Speaking' }, { v: 9, d: '02.12', t: 'Reading' }],
              bjb: { s: 14, m: 15, d: '05.12' },
              tjb: { s: 23, m: 25, d: '18.12' }
            }
          }
        },
        {
          id: 'demo_hist',
          name: 'Қазақстан тарихы',
          q: {
            '1': {
              fo: [{ v: 9, d: '25.09', t: 'ХІХ ғ. реформалар' }],
              bjb: { s: 13, m: 15, d: '19.10' },
              tjb: { s: 21, m: 25, d: '26.10' }
            },
            '2': {
              fo: [{ v: 8, d: '20.11', t: 'Алаш қозғалысы' }, { v: 9, d: '08.12', t: 'Баяндама' }],
              bjb: { s: 12, m: 15, d: '04.12' },
              tjb: { s: 21, m: 25, d: '19.12' }
            }
          }
        }
      ],
      tt: {
        '1': [
          { num: 1, st: b[0], en: endOfLesson(b[0]), nm: is7 ? 'Математика' : 'Алгебра', rm: '204' },
          { num: 2, st: b[1], en: endOfLesson(b[1]), nm: 'Physics', rm: '301' },
          { num: 3, st: b[2], en: endOfLesson(b[2]), nm: 'Қазақстан тарихы', rm: '215' },
          { num: 4, st: b[3], en: endOfLesson(b[3]), nm: 'English (PET)', rm: '212' },
          { num: 5, st: b[4], en: endOfLesson(b[4]), nm: 'Informatics', rm: '401' },
          { num: 6, st: b[5], en: endOfLesson(b[5]), nm: 'Түрік тілі (TSS)', rm: '118' }
        ],
        '2': [
          { num: 1, st: b[0], en: endOfLesson(b[0]), nm: 'Chemistry', rm: '304' },
          { num: 2, st: b[1], en: endOfLesson(b[1]), nm: is7 ? 'Математика' : 'Алгебра', rm: '204' },
          { num: 3, st: b[2], en: endOfLesson(b[2]), nm: 'Қазақ тілі мен әдебиеті', rm: '112' },
          { num: 4, st: b[3], en: endOfLesson(b[3]), nm: 'Biology', rm: '306' },
          { num: 5, st: b[4], en: endOfLesson(b[4]), nm: 'English (PET)', rm: '212' }
        ],
        '3': [
          { num: 1, st: b[0], en: endOfLesson(b[0]), nm: 'Physics', rm: '301' },
          { num: 2, st: b[1], en: endOfLesson(b[1]), nm: 'Chemistry', rm: '304' },
          { num: 3, st: b[2], en: endOfLesson(b[2]), nm: is7 ? 'Математика' : 'Алгебра', rm: '204' },
          { num: 4, st: b[3], en: endOfLesson(b[3]), nm: 'Informatics', rm: '401' },
          { num: 5, st: b[4], en: endOfLesson(b[4]), nm: 'Қазақстан тарихы', rm: '215' }
        ],
        '4': [
          { num: 1, st: b[0], en: endOfLesson(b[0]), nm: 'Геометрия', rm: '204' },
          { num: 2, st: b[1], en: endOfLesson(b[1]), nm: 'English (PET)', rm: '212' },
          { num: 3, st: b[2], en: endOfLesson(b[2]), nm: 'Physics', rm: '301' },
          { num: 4, st: b[3], en: endOfLesson(b[3]), nm: 'Түрік тілі (TSS)', rm: '118' },
          { num: 5, st: b[4], en: endOfLesson(b[4]), nm: 'Дене шынықтыру', rm: 'Спортзал' }
        ],
        '5': [
          { num: 1, st: b[0], en: endOfLesson(b[0]), nm: 'Informatics', rm: '401' },
          { num: 2, st: b[1], en: endOfLesson(b[1]), nm: 'Chemistry', rm: '304' },
          { num: 3, st: b[2], en: endOfLesson(b[2]), nm: is7 ? 'Математика' : 'Алгебра', rm: '204' },
          { num: 4, st: b[3], en: endOfLesson(b[3]), nm: 'География', rm: '209' },
          { num: 5, st: b[4], en: endOfLesson(b[4]), nm: 'Қазақ тілі мен әдебиеті', rm: '112' }
        ],
        '6': [
          { num: 1, st: b[0], en: endOfLesson(b[0]), nm: 'ҚБО / БТС подготовка', rm: '204' },
          { num: 2, st: b[1], en: endOfLesson(b[1]), nm: 'Факультатив', rm: '401' }
        ]
      },
      hw: [
        { id: 1, subj: is7 ? 'Математика' : 'Алгебра', txt: '§4.3, №12–18', due: 'Завтра', done: false },
        { id: 2, subj: 'Chemistry', txt: 'Lab Report #3: Ammonia reactions', due: 'Пт', done: false },
        { id: 3, subj: 'English (PET)', txt: 'Reading Practice Part 4', due: 'Сделано', done: true }
      ],
      exams: {
        bts1: 84, bts2: 88, bts3: 91, bts4: 0,
        kbo1: 78, kbo2: 85, kbo3: 90,
        petP1: 86, petP2: 91, tss: 86
      }
    };
  }

  function normalizeLessons(list) {
    if (!Array.isArray(list)) return [];
    return list.map(function (l, i) {
      const slot = bellSlot((l && l.num) || (i + 1));
      const st = (l && KBIL.parseHM && KBIL.parseHM(l.st)) || slot.st;
      const en = (l && KBIL.parseHM && KBIL.parseHM(l.en)) || endOfLesson(st);
      return {
        num: Number(l && l.num) || (i + 1),
        st: st,
        en: en,
        nm: String((l && (l.nm || l.name || l.subjectName || l.subject)) || '').trim() || 'Урок',
        rm: String((l && (l.rm || l.room || l.cabinet)) || '').trim()
      };
    });
  }

  function normalizeWorkspace(raw) {
    if (!raw || typeof raw !== 'object') return emptyWorkspace('custom');
    const src = (raw.source === 'demo' || raw.source === 'bilimclass' || raw.source === 'custom')
      ? raw.source
      : (raw.isDemo ? 'demo' : 'custom');
    const base = emptyWorkspace(src);
    base.subjects = Array.isArray(raw.subjects) ? raw.subjects : [];
    ['1', '2', '3', '4', '5', '6'].forEach(function (d) {
      if (raw.tt && Array.isArray(raw.tt[d])) {
        base.tt[d] = normalizeLessons(raw.tt[d]);
      }
    });
    base.hw = Array.isArray(raw.hw)
      ? raw.hw.map(function (h, idx) {
          return {
            id: Number(h && h.id) || (Date.now() + idx),
            subj: String((h && h.subj) || '').trim(),
            txt: String((h && h.txt) || '').trim(),
            due: String((h && h.due) || '').trim(),
            done: Boolean(h && h.done)
          };
        }).filter(function (h) { return h.txt.length > 0; })
      : [];
    if (raw.exams && typeof raw.exams === 'object') {
      Object.keys(base.exams).forEach(function (k) {
        const v = Number(raw.exams[k]);
        base.exams[k] = (!isNaN(v) && v >= 0 && v <= 100) ? v : 0;
      });
    }
    return base;
  }

  function wsKey() {
    const u = KBIL.auth && KBIL.auth.getUser ? KBIL.auth.getUser() : null;
    return 'kbil_ws_v1_' + (u ? u.id : 'guest');
  }

  function parseQuarterMarksEntry(item, fallbackName, idx, qKey) {
    if (!item || typeof item !== 'object') return null;
    const nm = item.subjectName || item.subject || item.name || item.title || fallbackName;
    if (!nm) return null;

    const qObj = emptyQuarter();
    const rawFo = item.fo || item.formative || item.formattedScores || item.marks || item.scores;
    if (Array.isArray(rawFo)) {
      rawFo.forEach(function (m) {
        if (typeof m === 'number' && !isNaN(m)) {
          qObj.fo.push({ v: m, d: 'Импорт', t: 'ФО' });
        } else if (m && typeof m === 'object') {
          const val = Number(m.mark ?? m.value ?? m.v ?? m.score);
          if (!isNaN(val)) {
            qObj.fo.push({
              v: val,
              d: String(m.date || m.d || 'Импорт').slice(0, 10),
              t: String(m.topic || m.comment || m.t || 'ФО')
            });
          }
        }
      });
    }

    const sor = item.sor || item.bjb || (Array.isArray(item.sors) ? item.sors[item.sors.length - 1] : null);
    if (sor && typeof sor === 'object') {
      const sVal = Number(sor.mark ?? sor.score ?? sor.s);
      if (!isNaN(sVal)) {
        qObj.bjb = {
          s: sVal,
          m: Number(sor.markMax ?? sor.max ?? sor.m) || 15,
          d: String(sor.date || sor.d || 'Импорт').slice(0, 10)
        };
      }
    }

    const soch = item.soch || item.tjb;
    if (soch && typeof soch === 'object') {
      const tVal = Number(soch.mark ?? soch.score ?? soch.s);
      if (!isNaN(tVal)) {
        qObj.tjb = {
          s: tVal,
          m: Number(soch.markMax ?? soch.max ?? soch.m) || 25,
          d: String(soch.date || soch.d || 'Импорт').slice(0, 10)
        };
      }
    }

    const subj = { id: 'bc_' + (item.subjectId || item.id || idx), name: String(nm).trim(), q: {} };
    subj.q[String(qKey || 2)] = qObj;
    return subj;
  }

  KBIL.hubStore = {
    BELLS: BELLS,
    LESSON_DUR: LESSON_DUR,
    bellSlot: bellSlot,
    monogramOf: monogramOf,

    load() {
      const saved = KBIL.storage.get(wsKey(), null);
      if (saved && typeof saved === 'object' && Array.isArray(saved.subjects) && saved.tt) {
        return normalizeWorkspace(saved);
      }
      return emptyWorkspace('custom');
    },

    save(ws) {
      const clean = normalizeWorkspace(ws);
      KBIL.storage.set(wsKey(), clean);
      return clean;
    },

    isEmpty(ws) {
      const cur = ws || KBIL.hubStore.load();
      const hasSubj = (cur.subjects || []).length > 0;
      const hasLessons = ['1', '2', '3', '4', '5', '6'].some(function (d) {
        return (cur.tt && cur.tt[d] && cur.tt[d].length > 0);
      });
      const hasHw = (cur.hw || []).length > 0;
      return !hasSubj && !hasLessons && !hasHw;
    },

    loadDemo() {
      const u = KBIL.auth && KBIL.auth.getUser ? KBIL.auth.getUser() : null;
      const demo = demoWorkspaceFor(u);
      KBIL.storage.set(wsKey(), demo);
      return demo;
    },

    clearAll() {
      KBIL.storage.del(wsKey());
      return emptyWorkspace('custom');
    },

    reset() {
      return KBIL.hubStore.clearAll();
    },

    gradeFromPct(pct) {
      if (pct === null || pct === undefined || isNaN(pct)) return null;
      if (pct >= 84.5) return 5;
      if (pct >= 64.5) return 4;
      if (pct >= 39.5) return 3;
      return 2;
    },

    /* Official Kazakhstan BilimClass Formula: 25% FO + 25% BJB (SOR) + 50% TJB (SOCH) */
    calcSubjectQuarter(qObj, sim) {
      const base = qObj || emptyQuarter();
      const foVals = (base.fo || [])
        .map(function (x) { return Number(x.v); })
        .filter(function (n) { return !isNaN(n); });
      const simFo = (sim && Array.isArray(sim.addFo))
        ? sim.addFo.map(Number).filter(function (n) { return !isNaN(n); })
        : [];
      const allFo = foVals.concat(simFo);

      const hasFo = allFo.length > 0;
      const foAvg = hasFo ? (allFo.reduce(function (a, b) { return a + b; }, 0) / allFo.length) : 0;

      const bjbMax = (sim && Number(sim.bjbMax) > 0)
        ? Number(sim.bjbMax)
        : ((base.bjb && Number(base.bjb.m) > 0) ? Number(base.bjb.m) : 15);
      const bjbVal = (sim && sim.bjbVal !== undefined && sim.bjbVal !== null)
        ? Number(sim.bjbVal)
        : (base.bjb && base.bjb.s !== undefined && base.bjb.s !== null ? Number(base.bjb.s) : null);
      const hasBjb = bjbVal !== null && !isNaN(bjbVal);

      const tjbMax = (sim && Number(sim.tjbMax) > 0)
        ? Number(sim.tjbMax)
        : ((base.tjb && Number(base.tjb.m) > 0) ? Number(base.tjb.m) : 25);
      const tjbVal = (sim && sim.tjbVal !== undefined && sim.tjbVal !== null)
        ? Number(sim.tjbVal)
        : (base.tjb && base.tjb.s !== undefined && base.tjb.s !== null ? Number(base.tjb.s) : null);
      const hasTjb = tjbVal !== null && !isNaN(tjbVal);

      let formPartRatio = 0;
      if (hasFo && hasBjb) formPartRatio = 0.5 * (foAvg / 10) + 0.5 * (bjbVal / bjbMax);
      else if (hasFo) formPartRatio = foAvg / 10;
      else if (hasBjb) formPartRatio = bjbVal / bjbMax;

      let pct = null;
      if ((hasFo || hasBjb) && hasTjb) {
        pct = (0.5 * formPartRatio + 0.5 * (tjbVal / tjbMax)) * 100;
      } else if (hasFo || hasBjb) {
        pct = formPartRatio * 100;
      } else if (hasTjb) {
        pct = (tjbVal / tjbMax) * 100;
      }

      if (pct !== null) {
        pct = Math.max(0, Math.min(100, pct));
      }
      const grade = pct !== null ? KBIL.hubStore.gradeFromPct(pct) : null;

      /* Minimum TJB points required to reach Grade 4 (64.5%) and Grade 5 (84.5%) */
      const needFor = function (targetPct) {
        if (hasFo || hasBjb) {
          const neededTjbRatio = (targetPct / 100 - 0.5 * formPartRatio) / 0.5;
          return Math.ceil(neededTjbRatio * tjbMax - 1e-9);
        }
        return Math.ceil((targetPct / 100) * tjbMax - 1e-9);
      };

      return {
        foAvg: foAvg,
        foCount: allFo.length,
        hasFo: hasFo,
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

    /* Import from:
       1) BilimOS v6 APK Backup ({ store: { sub, mk, tt } })
       2) Raw bilimclass.kz { sub, mk, tt }
       3) Console snippet { subjects: /api/subjects, diary: /api/diary/quarter, tt? }
       4) Raw /diary/quarter array OR marks map keyed by subjectId/name
       5) Exported web workspace JSON ({ subjects: [...], tt: {...} })
       Always sets ws.source = 'bilimclass'. */
    importBilimJson(rawText) {
      let parsed = JSON.parse(String(rawText || '').trim());
      if (typeof parsed === 'string') parsed = JSON.parse(parsed);
      const ws = KBIL.hubStore.load();

      /* Unwrap optional bos_v6_store wrapper or stringified store */
      let maybeStore = null;
      if (parsed && parsed.bos_v6_store) {
        maybeStore = typeof parsed.bos_v6_store === 'string' ? JSON.parse(parsed.bos_v6_store) : parsed.bos_v6_store;
      } else if (parsed && parsed.store) {
        maybeStore = typeof parsed.store === 'string' ? JSON.parse(parsed.store) : parsed.store;
      }

      /* Format A: BilimOS v6 APK Backup ({ store: { sub, mk, tt } }) OR raw { sub, mk, tt } */
      const storeObj = (maybeStore && (maybeStore.sub || maybeStore.mk || maybeStore.tt))
        ? maybeStore
        : (parsed && (parsed.sub || (parsed.mk && typeof parsed.mk === 'object')) ? parsed : null);

      if (storeObj) {
        const subMap = {};
        const rawSub = storeObj.sub || {};
        if (Array.isArray(rawSub)) {
          rawSub.forEach(function (item, idx) {
            const sid = String((item && (item.id || item.subjectId)) || idx);
            const nm = (item && (item.name || item.subjectName || item.title)) || ('Предмет ' + sid);
            subMap[sid] = {
              id: 'imp_' + sid,
              name: String(nm).trim(),
              q: { '1': emptyQuarter(), '2': emptyQuarter(), '3': emptyQuarter(), '4': emptyQuarter() }
            };
          });
        } else {
          Object.keys(rawSub).forEach(function (sid) {
            const nm = (rawSub[sid] && (rawSub[sid].name || rawSub[sid].title)) || ('Предмет ' + sid);
            subMap[sid] = {
              id: 'imp_' + sid,
              name: String(nm).trim(),
              q: { '1': emptyQuarter(), '2': emptyQuarter(), '3': emptyQuarter(), '4': emptyQuarter() }
            };
          });
        }

        const mkList = Array.isArray(storeObj.mk) ? storeObj.mk : Object.values(storeObj.mk || {});
        mkList.forEach(function (rec) {
          if (!rec || typeof rec !== 'object') return;
          const qKey = String(rec.__q || rec.quarter || 2);
          const dt = String(rec.__dt || rec.date || '').slice(5, 10) || 'Импорт';
          const ensureSub = function (sid) {
            const key = String(sid);
            if (!subMap[key]) {
              subMap[key] = {
                id: 'imp_' + key,
                name: 'Предмет ' + key,
                q: { '1': emptyQuarter(), '2': emptyQuarter(), '3': emptyQuarter(), '4': emptyQuarter() }
              };
            }
            if (!subMap[key].q[qKey]) subMap[key].q[qKey] = emptyQuarter();
            return subMap[key];
          };

          if (rec.formattedScore && rec.formattedScore.subjectId) {
            const s = ensureSub(rec.formattedScore.subjectId);
            s.q[qKey].fo.push({ v: Number(rec.formattedScore.mark) || 0, d: dt, t: rec.__tp || 'ФО' });
          }
          if (rec.sor && rec.sor.subjectId) {
            const s = ensureSub(rec.sor.subjectId);
            s.q[qKey].bjb = { s: Number(rec.sor.mark) || 0, m: Number(rec.sor.markMax) || 15, d: dt };
          }
          if (rec.soch && rec.soch.subjectId) {
            const s = ensureSub(rec.soch.subjectId);
            s.q[qKey].tjb = { s: Number(rec.soch.mark) || 0, m: Number(rec.soch.markMax) || 25, d: dt };
          }
        });

        const importedSubs = Object.values(subMap);
        ws.source = 'bilimclass';
        ws.isDemo = false;
        if (importedSubs.length) ws.subjects = importedSubs;

        let ttCount = 0;
        if (storeObj.tt && typeof storeObj.tt === 'object') {
          ['1', '2', '3', '4', '5', '6'].forEach(function (d) {
            if (Array.isArray(storeObj.tt[d])) {
              ws.tt[d] = normalizeLessons(storeObj.tt[d]);
              ttCount += ws.tt[d].length;
            }
          });
        }
        if (Array.isArray(parsed.hw)) ws.hw = parsed.hw;
        if (!importedSubs.length && !ttCount) throw new Error('Empty BilimOS store');
        KBIL.hubStore.save(ws);
        return importedSubs.length || ttCount;
      }

      /* Format B: Direct web workspace export ({ subjects: [{ id, name, q }], tt: {...} }) */
      if (parsed && Array.isArray(parsed.subjects) && parsed.tt && typeof parsed.tt === 'object' && (!parsed.diary)) {
        const importedWs = normalizeWorkspace(parsed);
        importedWs.source = 'bilimclass';
        importedWs.isDemo = false;
        KBIL.hubStore.save(importedWs);
        return importedWs.subjects.length;
      }

      /* Format C: Console snippet payload ({ subjects: /api/subjects, diary: /api/diary/quarter, tt? }) */
      const qKeyDefault = String((parsed && (parsed.quarter || parsed.q)) || 2);
      const nameById = {};
      if (parsed && parsed.subjects) {
        const subSrc = Array.isArray(parsed.subjects)
          ? parsed.subjects
          : (Array.isArray(parsed.subjects.data) ? parsed.subjects.data : (Array.isArray(parsed.subjects.content) ? parsed.subjects.content : []));
        subSrc.forEach(function (s) {
          if (s && typeof s === 'object') {
            const sid = s.id ?? s.subjectId;
            const nm = s.name || s.subjectName || s.title;
            if (sid !== undefined && nm) nameById[String(sid)] = String(nm).trim();
          }
        });
      }

      const diaryPayload = (parsed && parsed.diary) ? parsed.diary : parsed;
      const arr = Array.isArray(diaryPayload)
        ? diaryPayload
        : (diaryPayload && typeof diaryPayload === 'object'
            ? (Array.isArray(diaryPayload.data) ? diaryPayload.data
              : (Array.isArray(diaryPayload.content) ? diaryPayload.content
                : (Array.isArray(diaryPayload.diary) ? diaryPayload.diary
                  : (Array.isArray(diaryPayload.items) ? diaryPayload.items
                    : (Array.isArray(diaryPayload.grades) ? diaryPayload.grades : null)))))
            : null);

      const imported = [];
      if (arr && arr.length) {
        arr.forEach(function (item, idx) {
          const fallbackName = (item && item.subjectId !== undefined && nameById[String(item.subjectId)]) || null;
          const subj = parseQuarterMarksEntry(item, fallbackName, idx, qKeyDefault);
          if (subj) imported.push(subj);
        });
      } else if (diaryPayload && typeof diaryPayload === 'object' && !Array.isArray(diaryPayload)) {
        /* Format D: Raw /diary/quarter marks map keyed by subjectId or subjectName */
        const skipKeys = { source: 1, quarter: 1, q: 1, tt: 1, hw: 1, exams: 1, subjects: 1, diary: 1, isDemo: 1 };
        Object.keys(diaryPayload).forEach(function (k, idx) {
          if (skipKeys[k]) return;
          const val = diaryPayload[k];
          if (val && typeof val === 'object' && !Array.isArray(val)) {
            const looksLikeMarks = ('fo' in val) || ('formative' in val) || ('formattedScores' in val) || ('marks' in val) || ('sor' in val) || ('bjb' in val) || ('soch' in val) || ('tjb' in val) || ('subjectName' in val) || ('name' in val);
            if (looksLikeMarks) {
              const fallbackName = nameById[k] || k;
              const subj = parseQuarterMarksEntry(val, fallbackName, idx, qKeyDefault);
              if (subj) imported.push(subj);
            }
          }
        });
      }

      /* If snippet returned only /api/subjects without marks yet, still create subject shells */
      if (!imported.length && Object.keys(nameById).length) {
        Object.keys(nameById).forEach(function (sid) {
          const s = { id: 'bc_' + sid, name: nameById[sid], q: {} };
          s.q[qKeyDefault] = emptyQuarter();
          imported.push(s);
        });
      }

      let ttImported = 0;
      if (parsed && parsed.tt && typeof parsed.tt === 'object') {
        ['1', '2', '3', '4', '5', '6'].forEach(function (d) {
          if (Array.isArray(parsed.tt[d])) {
            ws.tt[d] = normalizeLessons(parsed.tt[d]);
            ttImported += ws.tt[d].length;
          }
        });
      }

      if (imported.length || ttImported) {
        ws.source = 'bilimclass';
        ws.isDemo = false;
        if (imported.length) ws.subjects = imported;
        KBIL.hubStore.save(ws);
        return imported.length || ttImported;
      }

      throw new Error('Unsupported JSON structure');
    }
  };
})();
