/* ==========================================================================
   Kostanay BIL — Complete BilimOS Web Student Hub UI Controller (hub.html)
   1. Today + Full Weekly Timetable (Mon-Sat) with Live Bell & Lesson Editor
   2. All Subjects + Real FO/BJB/TJB Marks + Inline Grade Calculator + 5-Spark
   3. Personal BIL Platform Exam Results & Calculators (БТС · ҚБО · PET · TSS)
   4. Homework, Deadlines & Web Audio Pomodoro Focus Hub
   ========================================================================== */
(function () {
  'use strict';

  const KBIL = (window.KBIL = window.KBIL || {});

  let activeSection = 'overview'; /* 'overview' | 'exams' | 'hw' */
  let selQuarter = '2';
  let selDay = String((new Date().getDay() >= 1 && new Date().getDay() <= 6) ? new Date().getDay() : 1);
  let subjSearch = '';
  let subjFilter = 'all';
  let openDrawer = {}; /* { [subjId]: 'marks' | 'calc' | null } */
  let sims = {};       /* { [subjId]: { addFo: [], bjbVal, tjbVal } } */

  /* Pomodoro & Web Audio state */
  let pomoTotal = 25 * 60;
  let pomoLeft = 25 * 60;
  let pomoRunning = false;
  let pomoTimer = null;
  let ambientMode = 'none';
  let audioCtx = null;
  let ambientNodes = [];
  let lastSparkTime = 0;

  const DAY_NAMES = {
    ru: ['', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
    kz: ['', 'Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сн'],
    en: ['', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  };
  const DAY_FULL = {
    ru: ['', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'],
    kz: ['', 'Дүйсенбі', 'Сейсенбі', 'Сәрсенбі', 'Бейсенбі', 'Жұма', 'Сенбі'],
    en: ['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  };

  function spawnFiveSparks(anchorEl) {
    if (Date.now() - lastSparkTime < 800) return;
    lastSparkTime = Date.now();
    let layer = document.getElementById('hub-spark-layer');
    if (!layer) {
      layer = document.createElement('div');
      layer.id = 'hub-spark-layer';
      layer.className = 'spark-container';
      document.body.appendChild(layer);
    }
    const r = anchorEl ? anchorEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 3, width: 40, height: 20 };
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const colors = ['#16A34A', '#0369A1', '#F59E0B', '#38BDF8', '#22C55E'];

    for (let i = 0; i < 14; i++) {
      const ang = (Math.PI * 2 * i) / 14;
      const dist = 34 + Math.random() * 46;
      const dot = document.createElement('span');
      dot.className = 'hub-spark-dot';
      dot.style.left = cx + 'px';
      dot.style.top = cy + 'px';
      dot.style.background = colors[i % colors.length];
      dot.style.setProperty('--tx', (Math.cos(ang) * dist).toFixed(1) + 'px');
      dot.style.setProperty('--ty', (Math.sin(ang) * dist).toFixed(1) + 'px');
      layer.appendChild(dot);
      setTimeout(function () { dot.remove(); }, 700);
    }
    KBIL.toast('Отлично! Прогноз поднялся до оценки «5» (84.5%+)');
  }

  function stopAmbient() {
    ambientNodes.forEach(function (n) {
      try { if (n.stop) n.stop(); if (n.disconnect) n.disconnect(); } catch (e) { /* ignore */ }
    });
    ambientNodes = [];
  }

  function startAmbient(mode) {
    stopAmbient();
    ambientMode = mode;
    if (!mode || mode === 'none') return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      if (mode === 'rain') {
        const len = audioCtx.sampleRate * 2;
        const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
        const data = buf.getChannelData(0);
        let last = 0;
        for (let i = 0; i < len; i++) {
          const w = Math.random() * 2 - 1;
          last = (last + 0.04 * w) / 1.04;
          data[i] = last * 2.4;
        }
        const src = audioCtx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        const flt = audioCtx.createBiquadFilter();
        flt.type = 'lowpass';
        flt.frequency.value = 760;
        const gain = audioCtx.createGain();
        gain.gain.value = 0.07;
        src.connect(flt);
        flt.connect(gain);
        gain.connect(audioCtx.destination);
        src.start();
        ambientNodes = [src, flt, gain];
      } else {
        const freqs = mode === 'space' ? [110, 164.8] : [200, 210];
        const flt = audioCtx.createBiquadFilter();
        flt.type = 'lowpass';
        flt.frequency.value = 340;
        const gain = audioCtx.createGain();
        gain.gain.value = 0.024;
        flt.connect(gain);
        gain.connect(audioCtx.destination);
        const oscs = freqs.map(function (f) {
          const o = audioCtx.createOscillator();
          o.type = 'sine';
          o.frequency.value = f;
          o.connect(flt);
          o.start();
          return o;
        });
        ambientNodes = oscs.concat([flt, gain]);
      }
    } catch (e) { /* audio unsupported */ }
  }

  function computeSubjectViews(ws, qKey) {
    return (ws.subjects || []).map(function (subj) {
      if (qKey === 'all') {
        const qList = ['1', '2', '3', '4'].map(function (qk) {
          return subj.q && subj.q[qk] ? KBIL.hubStore.calcSubjectQuarter(subj.q[qk], null) : null;
        }).filter(function (r) { return r && r.grade !== null; });
        const avgPct = qList.length ? (qList.reduce(function (a, x) { return a + x.pct; }, 0) / qList.length) : 82;
        const g = KBIL.hubStore.gradeFromPct(avgPct);
        return {
          id: subj.id,
          name: subj.name,
          mono: KBIL.hubStore.monogramOf(subj.name),
          qData: { fo: [], bjb: null, tjb: null },
          real: { pct: avgPct, grade: g, foAvg: 0, foCount: 0, hasBjb: false, hasTjb: false, bjbVal: 0, bjbMax: 15, tjbVal: 0, tjbMax: 25, needTjb5: 0, needTjb4: 0 },
          calc: { pct: avgPct, grade: g, foAvg: 0, foCount: 0, hasBjb: false, hasTjb: false, bjbVal: 0, bjbMax: 15, tjbVal: 0, tjbMax: 25, needTjb5: 0, needTjb4: 0 },
          isYear: true
        };
      }
      const qData = (subj.q && subj.q[qKey]) || { fo: [], bjb: { s: 12, m: 15, d: 'План' }, tjb: { s: 20, m: 25, d: 'Прогноз' } };
      const real = KBIL.hubStore.calcSubjectQuarter(qData, null);
      const calc = KBIL.hubStore.calcSubjectQuarter(qData, sims[subj.id] || null);
      return {
        id: subj.id,
        name: subj.name,
        mono: KBIL.hubStore.monogramOf(subj.name),
        qData: qData,
        real: real,
        calc: calc,
        isYear: false
      };
    });
  }

  function renderProfileBanner(ws) {
    const mount = document.getElementById('hub-profile-mount');
    if (!mount) return;
    const user = KBIL.auth.getUser();

    mount.innerHTML =
      '<div class="hub-profile-banner">' +
        '<div class="hub-profile-left">' +
          '<div class="hub-avatar-lg">' + KBIL.esc(user ? user.initials : '9А') + '</div>' +
          '<div>' +
            '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
              '<h1 style="font-size:1.28rem">' + KBIL.esc(user ? user.name : 'Гостевой режим · Костанай БИЛ (9А)') + '</h1>' +
              (user && user.provider === 'google' ? '<span class="badge badge-mint">Google ID</span>' : '<span class="badge badge-sky">BIL Student</span>') +
            '</div>' +
            '<div style="font-size:0.86rem;color:var(--ink-muted);margin-top:3px">' +
              (user
                ? ('Қостанай «Білім-Инновация» лицей-интернаты · ' + user.gradeNum + KBIL.esc(user.gradeLetter) + ' класс · ' + (user.group === 'kaz' ? 'Қазақ тобы' : 'Русская группа'))
                : 'Нажми «Войти / Google», чтобы открыть свой личный дневник, оценки БТС/ҚБО и сохранить изменения') +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap" class="no-print">' +
          '<button type="button" class="btn btn-pastel btn-sm" id="hub-btn-import">' + KBIL.ICONS.upload + '<span>Импорт BilimClass / BilimOS</span></button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="hub-btn-account">' + KBIL.ICONS.user + '<span>' + (user ? 'Сменить аккаунт' : 'Войти / Google') + '</span></button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="hub-btn-print">Печать</button>' +
        '</div>' +
      '</div>';

    document.getElementById('hub-btn-account').onclick = KBIL.openAuthModal;
    document.getElementById('hub-btn-print').onclick = function () { window.print(); };
    document.getElementById('hub-btn-import').onclick = openImportModal;
  }

  function renderOverviewSection(ws) {
    const lang = KBIL.getLang();
    const now = new Date();
    const todayDw = (now.getDay() >= 1 && now.getDay() <= 6) ? String(now.getDay()) : '1';
    const nowM = now.getHours() * 60 + now.getMinutes();

    const todayLessons = ws.tt[todayDw] || [];
    const weekDayLessons = ws.tt[selDay] || [];
    const activeHwSubjects = {};
    (ws.hw || []).forEach(function (h) {
      if (!h.done) activeHwSubjects[String(h.subj || '').toLowerCase()] = true;
    });

    /* Live Lesson Status */
    let liveHeadline = 'Уроки на сегодня завершены';
    let liveSub = 'Можно перейти к подготовке ҚБО / БТС или вечернему этюду';
    let livePct = 100;
    for (let i = 0; i < todayLessons.length; i++) {
      const L = todayLessons[i];
      const s = KBIL.t2m(L.st);
      const e = KBIL.t2m(L.en);
      if (nowM >= s && nowM < e) {
        liveHeadline = 'Сейчас идёт: ' + L.nm + (L.rm ? (' · каб. ' + L.rm) : '');
        liveSub = L.num + '-й урок (' + L.st + '–' + L.en + ') · До звонка ' + (e - nowM) + ' мин';
        livePct = Math.round(((nowM - s) / Math.max(1, e - s)) * 100);
        break;
      } else if (nowM < s) {
        liveHeadline = (i === 0 ? 'До 1-го урока: ' : 'Перемена · Далее: ') + L.nm;
        liveSub = 'Начало в ' + L.st + (L.rm ? (' · каб. ' + L.rm) : '');
        livePct = i === 0 ? 0 : 100;
        break;
      }
    }

    /* Today schedule rows */
    const todayRowsHtml = todayLessons.map(function (l) {
      const s = KBIL.t2m(l.st), e = KBIL.t2m(l.en);
      const isNow = nowM >= s && nowM < e;
      return '<div class="lesson-row' + (isNow ? ' is-now' : '') + '">' +
        '<div style="display:flex;align-items:center;gap:10px;min-width:0">' +
          '<span class="lesson-num">' + l.num + '</span>' +
          '<div style="min-width:0">' +
            '<strong style="display:block;font-size:0.88rem;color:var(--ink-strong);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + KBIL.esc(l.nm) + '</strong>' +
            '<span style="font-size:0.76rem;color:var(--ink-muted)">' + (l.rm ? ('Каб. ' + KBIL.esc(l.rm)) : 'Аудитория') + '</span>' +
          '</div>' +
        '</div>' +
        '<span class="mono" style="font-size:0.78rem;font-weight:700;color:var(--ink-muted);flex-shrink:0">' + KBIL.esc(l.st) + '–' + KBIL.esc(l.en) + '</span>' +
      '</div>';
    }).join('') || '<div class="muted" style="font-size:0.86rem">На сегодня уроков нет</div>';

    /* Full week selected day rows with break dividers */
    const weekRows = [];
    weekDayLessons.forEach(function (l, idx) {
      const hasHw = activeHwSubjects[String(l.nm || '').toLowerCase()];
      weekRows.push(
        '<div class="lesson-row">' +
          '<div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1">' +
            '<span class="lesson-num">' + (l.num || (idx + 1)) + '</span>' +
            '<div style="min-width:0;flex:1">' +
              '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">' +
                '<strong style="font-size:0.9rem;color:var(--ink-strong)">' + KBIL.esc(l.nm) + '</strong>' +
                (hasHw ? '<span class="badge badge-sand" style="font-size:0.68rem;padding:2px 7px">Есть ДЗ</span>' : '') +
              '</div>' +
              '<span style="font-size:0.77rem;color:var(--ink-muted)">' + (l.rm ? ('Кабинет ' + KBIL.esc(l.rm)) : 'Кабинет не указан') + '</span>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:8px;flex-shrink:0">' +
            '<span class="mono" style="font-size:0.8rem;font-weight:700">' + KBIL.esc(l.st) + '–' + KBIL.esc(l.en) + '</span>' +
            '<button type="button" class="icon-btn no-print" style="width:32px;height:32px" data-del-lesson="' + idx + '" title="Удалить урок" aria-label="Удалить урок">' + KBIL.ICONS.trash + '</button>' +
          '</div>' +
        '</div>'
      );
      if (idx < weekDayLessons.length - 1) {
        const brk = KBIL.t2m(weekDayLessons[idx + 1].st) - KBIL.t2m(l.en);
        if (brk > 0 && brk <= 45) {
          weekRows.push('<div class="break-divider">Перемена ' + brk + ' мин</div>');
        }
      }
    });

    /* Subjects & Grades Computation */
    const allSubjects = computeSubjectViews(ws, selQuarter);
    const graded = allSubjects.filter(function (s) { return s.calc.grade !== null; });
    const gpa = graded.length ? (graded.reduce(function (a, s) { return a + s.calc.grade; }, 0) / graded.length).toFixed(2) : '—';
    const avgPct = graded.length ? (graded.reduce(function (a, s) { return a + s.calc.pct; }, 0) / graded.length).toFixed(1) + '%' : '—';
    const c5 = graded.filter(function (s) { return s.calc.grade === 5; }).length;
    const c4 = graded.filter(function (s) { return s.calc.grade === 4; }).length;
    const c3 = graded.filter(function (s) { return s.calc.grade <= 3; }).length;

    const gpaFrac = isNaN(parseFloat(gpa)) ? 0 : Math.min(1, parseFloat(gpa) / 5);
    const circ = (2 * Math.PI * 26).toFixed(1);
    const dash = (gpaFrac * 2 * Math.PI * 26).toFixed(1);

    const filteredSubjects = allSubjects.filter(function (s) {
      if (subjSearch && !s.name.toLowerCase().includes(subjSearch.toLowerCase())) return false;
      if (subjFilter === 'near') return s.calc.grade < 5 && ((s.calc.pct >= 79.5 && s.calc.pct < 84.5) || (s.calc.pct >= 59.5 && s.calc.pct < 64.5));
      if (subjFilter === 'five') return s.calc.grade === 5;
      if (subjFilter === 'below5') return s.calc.grade !== null && s.calc.grade < 5;
      return true;
    });

    const subjectsHtml = filteredSubjects.map(function (s) {
      const g = s.calc.grade || 4;
      const diff = s.calc.pct - s.real.pct;
      const mode = openDrawer[s.id] || null;
      const simObj = sims[s.id] || { addFo: [] };
      const need5Txt = s.calc.needTjb5 <= 0
        ? 'Уже «5» даже при 0'
        : (s.calc.needTjb5 > s.calc.tjbMax ? ('Макс. ' + s.calc.tjbMax + ' мало без новых ФО') : ('Нужно ≥ ' + s.calc.needTjb5 + ' из ' + s.calc.tjbMax + ' на ТЖБ'));

      return '<article class="subj-card">' +
        '<div class="subj-card-body">' +
          '<div class="subj-top">' +
            '<div style="display:flex;align-items:center;gap:12px;min-width:0">' +
              '<span class="subj-monogram">' + KBIL.esc(s.mono) + '</span>' +
              '<div style="min-width:0">' +
                '<strong style="display:block;font-size:0.98rem;color:var(--ink-strong);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + KBIL.esc(s.name) + '</strong>' +
                '<span style="font-size:0.78rem;color:var(--ink-muted)">' +
                  (s.isYear ? 'Годовой итог (1–4 четв.)' : ('ФО: ' + s.calc.foCount + ' · БЖБ: ' + s.calc.bjbVal + '/' + s.calc.bjbMax + ' · ТЖБ: ' + s.calc.tjbVal + '/' + s.calc.tjbMax)) +
                '</span>' +
              '</div>' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:10px;flex-shrink:0">' +
              '<div style="text-align:right">' +
                '<strong class="mono" style="display:block;font-size:1.05rem;color:var(--ink-strong)">' + s.calc.pct.toFixed(1) + '%</strong>' +
                (Math.abs(diff) > 0.05
                  ? '<span class="mono" style="font-size:0.74rem;font-weight:700;color:' + (diff > 0 ? '#15803D' : '#BE123C') + '">' + (diff > 0 ? '+' : '') + diff.toFixed(1) + '% сим.</span>'
                  : '<span style="font-size:0.73rem;color:var(--ink-muted)">' + KBIL.esc(need5Txt) + '</span>') +
              '</div>' +
              '<span class="grade-box grade-' + g + '">' + (s.calc.grade || '—') + '</span>' +
            '</div>' +
          '</div>' +

          (!s.isYear ? (
            '<div class="subj-metrics-row no-print">' +
              '<span class="mono" style="font-size:0.78rem;color:var(--ink-muted)">ФО ср. <strong>' + s.calc.foAvg.toFixed(1) + '</strong>/10</span>' +
              '<div style="display:flex;gap:6px">' +
                '<button type="button" class="btn btn-sm ' + (mode === 'marks' ? 'btn-navy' : 'btn-outline') + '" data-Subj-drawer="' + s.id + ':marks">Оценки и даты</button>' +
                '<button type="button" class="btn btn-sm ' + (mode === 'calc' ? 'btn-primary' : 'btn-pastel') + '" data-Subj-drawer="' + s.id + ':calc">' + KBIL.ICONS.calc + '<span>Калькулятор</span></button>' +
              '</div>' +
            '</div>'
          ) : '') +
        '</div>' +

        /* Drawer 1: Real Marks & Dates + Add Mark */
        (mode === 'marks' && !s.isYear ? (
          '<div class="marks-drawer">' +
            '<div style="font-size:0.8rem;font-weight:700;color:var(--ink-strong)">Формативные оценки (ФО · 25%):</div>' +
            '<div class="fo-chip-list">' +
              ((s.qData.fo || []).map(function (m, mIdx) {
                return '<span class="fo-mark-pill">' +
                  '<strong style="color:var(--brand)">' + m.v + '/10</strong>' +
                  '<span style="color:var(--ink-muted);font-weight:500">' + KBIL.esc(m.d) + (m.t ? (' · ' + KBIL.esc(m.t)) : '') + '</span>' +
                  '<button type="button" data-del-fo="' + s.id + ':' + mIdx + '" style="border:0;background:none;color:var(--pastel-rose-ink);font-weight:800;padding:0 2px" title="Удалить">×</button>' +
                '</span>';
              }).join('') || '<span class="muted" style="font-size:0.8rem">Пока нет ФО</span>') +
            '</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px">' +
              '<div class="panel-subtle" style="padding:10px 12px">' +
                '<div style="font-size:0.74rem;color:var(--ink-muted)">БЖБ / СОР (25%)</div>' +
                '<strong class="mono" style="font-size:0.95rem">' + (s.qData.bjb ? (s.qData.bjb.s + ' / ' + s.qData.bjb.m + ' (' + KBIL.esc(s.qData.bjb.d) + ')') : 'Не выставлено') + '</strong>' +
              '</div>' +
              '<div class="panel-subtle" style="padding:10px 12px">' +
                '<div style="font-size:0.74rem;color:var(--ink-muted)">ТЖБ / СОЧ (50%)</div>' +
                '<strong class="mono" style="font-size:0.95rem">' + (s.qData.tjb ? (s.qData.tjb.s + ' / ' + s.qData.tjb.m + ' (' + KBIL.esc(s.qData.tjb.d) + ')') : 'Не выставлено') + '</strong>' +
              '</div>' +
            '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">' +
              '<select class="select" id="add-fo-val-' + s.id + '" style="width:94px;min-height:38px;padding:6px 10px">' +
                [10, 9, 8, 7, 6, 5].map(function (v) { return '<option value="' + v + '">ФО ' + v + '</option>'; }).join('') +
              '</select>' +
              '<input class="input" id="add-fo-top-' + s.id + '" style="flex:1 1 130px;min-height:38px;padding:6px 10px" placeholder="Тема урока / дата">' +
              '<button type="button" class="btn btn-primary btn-sm" data-save-real-fo="' + s.id + '">+ В журнал</button>' +
            '</div>' +
          '</div>'
        ) : '') +

        /* Drawer 2: Interactive BilimOS Grade Calculator (What-if Simulation) */
        (mode === 'calc' && !s.isYear ? (
          '<div class="calc-drawer">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px">' +
              '<span style="font-size:0.82rem;font-weight:700;color:var(--ink-strong)">Симулятор оценок (ФО 25% + БЖБ 25% + ТЖБ 50%)</span>' +
              '<button type="button" style="border:0;background:none;color:var(--pastel-rose-ink);font-size:0.78rem;font-weight:700" data-reset-sim="' + s.id + '">Сбросить симуляцию</button>' +
            '</div>' +

            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px">' +
              '<span style="font-size:0.8rem;color:var(--ink-muted)">Проверить будущие ФО:</span>' +
              '<div style="display:flex;gap:6px">' +
                [10, 9, 8, 7].map(function (v) {
                  return '<button type="button" class="btn btn-pastel btn-sm" style="min-height:34px;padding:4px 10px" data-sim-fo="' + s.id + ':' + v + '">+' + v + '</button>';
                }).join('') +
              '</div>' +
            '</div>' +

            ((simObj.addFo && simObj.addFo.length) ? (
              '<div class="fo-chip-list" style="margin-bottom:10px">' +
                simObj.addFo.map(function (v, idx) {
                  return '<button type="button" class="badge badge-sky mono" data-rm-sim-fo="' + s.id + ':' + idx + '">+' + v + ' ФО ×</button>';
                }).join('') +
              '</div>'
            ) : '') +

            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">' +
              '<div>' +
                '<div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:700;margin-bottom:4px">' +
                  '<span>БЖБ (макс. ' + s.calc.bjbMax + ')</span>' +
                  '<span class="mono">' + s.calc.bjbVal + ' / ' + s.calc.bjbMax + '</span>' +
                '</div>' +
                '<input type="range" class="range-slider" min="0" max="' + s.calc.bjbMax + '" value="' + s.calc.bjbVal + '" data-sim-bjb="' + s.id + '">' +
              '</div>' +
              '<div>' +
                '<div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:700;margin-bottom:4px">' +
                  '<span>ТЖБ (макс. ' + s.calc.tjbMax + ')</span>' +
                  '<span class="mono">' + s.calc.tjbVal + ' / ' + s.calc.tjbMax + '</span>' +
                '</div>' +
                '<input type="range" class="range-slider" min="0" max="' + s.calc.tjbMax + '" value="' + s.calc.tjbVal + '" data-sim-tjb="' + s.id + '">' +
              '</div>' +
            '</div>' +

            '<div style="margin-top:10px;padding:9px 12px;border-radius:var(--rad-xs);background:var(--bg-surface);border:1px solid var(--border);font-size:0.8rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px">' +
              '<span>Реальный балл: <strong class="mono">' + s.real.pct.toFixed(1) + '%</strong> → Симуляция: <strong class="mono" style="color:var(--brand)">' + s.calc.pct.toFixed(1) + '% («' + s.calc.grade + '»)</strong></span>' +
              '<span class="mono" style="color:var(--pastel-mint-ink);font-weight:700">' + KBIL.esc(need5Txt) + '</span>' +
            '</div>' +
          '</div>'
        ) : '') +
      '</article>';
    }).join('');

    return (
      /* PART 1: TODAY + WEEKLY TIMETABLE */
      '<div class="sched-grid-layout" style="margin-bottom:var(--sp-8)">' +
        '<div class="panel">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px">' +
            '<div>' +
              '<span class="kicker">СЕГОДНЯ · ' + KBIL.esc((DAY_FULL[lang] || DAY_FULL.ru)[Number(todayDw)]) + '</span>' +
              '<h3 style="margin-top:4px">Расписание на сегодня</h3>' +
            '</div>' +
            '<select class="select no-print" id="hub-shift-select" style="width:auto;min-height:38px;padding:6px 10px;font-size:0.8rem">' +
              Object.keys(KBIL.CONFIG.shifts).map(function (sk) {
                return '<option value="' + sk + '"' + (ws.shift === sk ? ' selected' : '') + '>' + KBIL.esc(KBIL.pick(KBIL.CONFIG.shifts[sk].label)) + '</option>';
              }).join('') +
            '</select>' +
          '</div>' +
          '<div class="panel-subtle" style="margin-bottom:12px;border-left:4px solid var(--brand)">' +
            '<strong style="display:block;font-size:0.92rem;color:var(--ink-strong)">' + KBIL.esc(liveHeadline) + '</strong>' +
            '<span style="font-size:0.79rem;color:var(--ink-muted)">' + KBIL.esc(liveSub) + '</span>' +
            '<div class="progress-track"><div class="progress-fill" style="width:' + livePct + '%"></div></div>' +
          '</div>' +
          '<div class="lesson-list">' + todayRowsHtml + '</div>' +
        '</div>' +

        '<div class="panel">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px">' +
            '<div>' +
              '<span class="kicker">ПОЛНАЯ НЕДЕЛЯ · ПН–СБ</span>' +
              '<h3 style="margin-top:4px">Расписание на неделю (' + KBIL.esc((DAY_FULL[lang] || DAY_FULL.ru)[Number(selDay)]) + ')</h3>' +
            '</div>' +
            '<button type="button" class="btn btn-pastel btn-sm no-print" id="hub-add-lesson-btn">' + KBIL.ICONS.plus + '<span>Урок</span></button>' +
          '</div>' +
          '<div class="day-tabs">' +
            [1, 2, 3, 4, 5, 6].map(function (d) {
              const cnt = (ws.tt[String(d)] || []).length;
              return '<button type="button" class="day-tab' + (String(d) === selDay ? ' active' : '') + '" data-sel-day="' + d + '">' +
                '<span>' + KBIL.esc((DAY_NAMES[lang] || DAY_NAMES.ru)[d]) + '</span>' +
                '<small class="mono" style="font-size:0.68rem;opacity:0.8">' + cnt + ' ур.</small>' +
              '</button>';
            }).join('') +
          '</div>' +
          '<div id="add-lesson-inline" style="display:none;margin-bottom:12px" class="panel-subtle">' +
            '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;align-items:end">' +
              '<div class="field"><label>Предмет</label><input id="nl-name" class="input" placeholder="Algebra / Химия"></div>' +
              '<div class="field"><label>Начало</label><input id="nl-st" class="input mono" value="13:55"></div>' +
              '<div class="field"><label>Конец</label><input id="nl-en" class="input mono" value="14:40"></div>' +
              '<div class="field"><label>Каб.</label><input id="nl-rm" class="input mono" placeholder="304"></div>' +
              '<button type="button" class="btn btn-primary" id="nl-save-btn">OK</button>' +
            '</div>' +
          '</div>' +
          '<div class="lesson-list">' + (weekRows.join('') || '<div class="muted">На этот день уроков нет</div>') + '</div>' +
        '</div>' +
      '</div>' +

      /* PART 2: ALL SUBJECTS, GRADES & BILIMOS GRADE CALCULATOR */
      '<div id="grades-section">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:16px">' +
          '<div>' +
            '<span class="kicker">BILIMCLASS & BILIMOS ENGINE</span>' +
            '<h2 style="margin-top:4px">Все предметы, оценки и калькулятор четверти</h2>' +
          '</div>' +
          '<div class="quarter-strip" role="group" aria-label="Quarter switcher">' +
            [['1', '1 ч.'], ['2', '2 ч.'], ['3', '3 ч.'], ['4', '4 ч.'], ['all', 'Год']].map(function (pair) {
              return '<button type="button" class="q-btn' + (selQuarter === pair[0] ? ' active' : '') + '" data-q-sel="' + pair[0] + '">' + pair[1] + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<div class="gpa-summary-bar">' +
          '<div style="display:flex;align-items:center;gap:14px">' +
            '<div style="position:relative;width:64px;height:64px;flex-shrink:0">' +
              '<svg width="64" height="64" viewBox="0 0 64 64">' +
                '<circle cx="32" cy="32" r="26" fill="none" stroke="var(--bg-subtle)" stroke-width="6"/>' +
                '<circle cx="32" cy="32" r="26" fill="none" stroke="var(--brand)" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + dash + ' ' + circ + '" transform="rotate(-90 32 32)"/>' +
              '</svg>' +
              '<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1">' +
                '<strong class="mono" style="font-size:0.92rem;color:var(--ink-strong)">' + gpa + '</strong>' +
                '<span class="mono" style="font-size:0.62rem;color:var(--ink-muted)">GPA</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<div style="font-size:0.78rem;font-weight:700;color:var(--ink-muted)">Средний балл (' + (selQuarter === 'all' ? 'Год' : (selQuarter + ' четверть')) + ')</div>' +
              '<div class="mono" style="font-size:1.75rem;font-weight:800;color:var(--brand-navy);line-height:1.15">' + avgPct + '</div>' +
              '<div style="font-size:0.78rem;color:var(--ink-muted)">Предметов: ' + allSubjects.length + ' · Нажми «Калькулятор» на любом предмете</div>' +
            '</div>' +
          '</div>' +
          '<div></div>' +
          '<div class="dist-pills">' +
            '<div class="dist-box grade-5"><strong class="mono" style="font-size:1.1rem;display:block">' + c5 + '</strong><span style="font-size:0.74rem">оценок «5»</span></div>' +
            '<div class="dist-box grade-4"><strong class="mono" style="font-size:1.1rem;display:block">' + c4 + '</strong><span style="font-size:0.74rem">оценок «4»</span></div>' +
            '<div class="dist-box grade-3"><strong class="mono" style="font-size:1.1rem;display:block">' + c3 + '</strong><span style="font-size:0.74rem">«3» и ниже</span></div>' +
          '</div>' +
        '</div>' +

        '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px" class="no-print">' +
          '<input type="search" class="input" id="hub-subj-search" style="max-width:300px" placeholder="Поиск предмета..." value="' + KBIL.esc(subjSearch) + '">' +
          '<div class="filter-bar">' +
            [['all', 'Все предметы'], ['near', 'Близко к повышению'], ['five', 'Пятёрки'], ['below5', 'Ниже 5']].map(function (f) {
              return '<button type="button" class="chip' + (subjFilter === f[0] ? ' active' : '') + '" data-subj-filter="' + f[0] + '">' + f[1] + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<div class="subjects-grid">' + subjectsHtml + '</div>' +
      '</div>'
    );
  }

  function renderExamsSection(ws) {
    const user = KBIL.auth.getUser();
    const gradeNum = user ? Number(user.gradeNum) : 9;
    const ex = ws.exams || {};

    /* Official KBO Weights from bil.org.kz exams_collections */
    const w1 = gradeNum === 7 ? 0.20 : 0.30;
    const w2 = gradeNum === 7 ? 0.40 : 0.35;
    const w3 = gradeNum === 7 ? 0.40 : 0.35;
    const kboTotal = ((Number(ex.kbo1) || 0) * w1 + (Number(ex.kbo2) || 0) * w2 + (Number(ex.kbo3) || 0) * w3).toFixed(1);

    /* Official PET Weighted Score (Paper 1 weight 0.8333, Paper 2 weight 1.0 normalized to 100) */
    const petAvg = Math.min(100, Math.round(((Number(ex.petP1) || 0) * (5 / 6) + (Number(ex.petP2) || 0) * 1) / (11 / 6)));
    const petLevel = petAvg >= 90 ? 'B2 (90%+)' : petAvg >= 85 ? 'B1 (85%+)' : petAvg >= 70 ? 'Pass (70%+)' : petAvg >= 45 ? 'A2 (45%+)' : 'Fail (<45%)';

    const tssVal = Number(ex.tss) || 0;
    const tssLevel = tssVal >= 90 ? 'Üstün Başarı Belgesi (B1)' : tssVal >= 85 ? 'Yüksek Başarı (A2+)' : tssVal >= 70 ? 'Sınavdan Geçti (A2)' : tssVal >= 45 ? 'Orta Seviye (A2)' : 'Başarısız';

    return (
      '<div class="exams-calc-grid">' +
        /* 1. BTS Personal Results */
        '<div class="panel">' +
          '<span class="badge badge-sky mono">БТС · БІЛІМ ТЕКСЕРУ СЫНАҒЫ</span>' +
          '<h3 style="margin-top:10px">Мои результаты БТС (100 баллов)</h3>' +
          '<p style="font-size:0.83rem;color:var(--ink-muted);margin-top:4px;margin-bottom:14px">Официальный проходной порог BIL Platform: 50%. Измени баллы, чтобы сохранить свою динамику.</p>' +
          '<div style="display:flex;flex-direction:column;gap:12px">' +
            [['bts1', 'БТС-1 (15 окт)'], ['bts2', 'БТС-2 (11 дек)'], ['bts3', 'БТС-3 (27 фев)'], ['bts4', 'БТС-4 (05 мая)']].map(function (it) {
              const val = Number(ex[it[0]]) || 0;
              const pass = val >= 50;
              return '<div>' +
                '<div style="display:flex;justify-content:space-between;align-items:center;font-size:0.84rem;margin-bottom:4px">' +
                  '<strong>' + it[1] + '</strong>' +
                  '<span class="badge ' + (val === 0 ? 'badge-slate' : (pass ? 'badge-mint' : 'badge-rose')) + ' mono">' + (val === 0 ? 'Ожидается' : (val + '/100 · ' + (pass ? 'Зачёт' : '<50%'))) + '</span>' +
                '</div>' +
                '<input type="range" class="range-slider" min="0" max="100" value="' + val + '" data-exam-rng="' + it[0] + '">' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +

        /* 2. KBO Weighted Calculator */
        '<div class="panel">' +
          '<span class="badge badge-mint mono">ҚБО · OLYMPIAD RATING</span>' +
          '<h3 style="margin-top:10px">Калькулятор ҚБО (' + gradeNum + ' класс)</h3>' +
          '<p style="font-size:0.83rem;color:var(--ink-muted);margin-top:4px;margin-bottom:14px">Коэффициенты из bil.org.kz для ' + gradeNum + ' кл.: ' + Math.round(w1 * 100) + '% + ' + Math.round(w2 * 100) + '% + ' + Math.round(w3 * 100) + '%.</p>' +
          '<div class="panel-subtle" style="text-align:center;margin-bottom:14px">' +
            '<div style="font-size:0.76rem;color:var(--ink-muted)">Итоговый взвешенный балл ҚБО</div>' +
            '<strong class="mono" style="font-size:2rem;color:var(--brand-navy)">' + kboTotal + '</strong>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:10px">' +
            [['kbo1', 'ҚБО-1 (28 ноя · ' + Math.round(w1 * 100) + '%)'], ['kbo2', 'ҚБО-2 (24 янв · ' + Math.round(w2 * 100) + '%)'], ['kbo3', 'ҚБО-3 (11 апр · ' + Math.round(w3 * 100) + '%)']].map(function (it) {
              const val = Number(ex[it[0]]) || 0;
              return '<div>' +
                '<div style="display:flex;justify-content:space-between;font-size:0.83rem;font-weight:600;margin-bottom:3px">' +
                  '<span>' + it[1] + '</span><span class="mono">' + val + ' б.</span>' +
                '</div>' +
                '<input type="range" class="range-slider" min="0" max="100" value="' + val + '" data-exam-rng="' + it[0] + '">' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +

        /* 3. PET & TSS Language Level Predictor */
        '<div class="panel">' +
          '<span class="badge badge-sand mono">LANGUAGE EXAMS · PET & TSS</span>' +
          '<h3 style="margin-top:10px">Уровни Cambridge PET и TSS</h3>' +
          '<p style="font-size:0.83rem;color:var(--ink-muted);margin-top:4px;margin-bottom:14px">Шкала BIL Platform: 45% (A2/Orta) · 70% (Pass/Geçti) · 85% (B1/Yüksek) · 90%+ (B2/Üstün).</p>' +

          '<div class="panel-subtle" style="margin-bottom:12px">' +
            '<div style="display:flex;justify-content:space-between;align-items:center">' +
              '<strong style="font-size:0.88rem">English PET (' + petAvg + '%)</strong>' +
              '<span class="badge badge-mint mono">' + petLevel + '</span>' +
            '</div>' +
            '<div style="margin-top:8px;font-size:0.78rem">Paper 1 (коэф. 0.833): <strong class="mono">' + ex.petP1 + '%</strong></div>' +
            '<input type="range" class="range-slider" min="0" max="100" value="' + ex.petP1 + '" data-exam-rng="petP1">' +
            '<div style="margin-top:4px;font-size:0.78rem">Paper 2 (коэф. 1.0): <strong class="mono">' + ex.petP2 + '%</strong></div>' +
            '<input type="range" class="range-slider" min="0" max="100" value="' + ex.petP2 + '" data-exam-rng="petP2">' +
          '</div>' +

          '<div class="panel-subtle">' +
            '<div style="display:flex;justify-content:space-between;align-items:center">' +
              '<strong style="font-size:0.88rem">Turkish TSS (' + tssVal + '%)</strong>' +
              '<span class="badge badge-sky mono">' + tssLevel + '</span>' +
            '</div>' +
            '<input type="range" class="range-slider" style="margin-top:8px" min="0" max="100" value="' + tssVal + '" data-exam-rng="tss">' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderHwSection(ws) {
    const mm = String(Math.floor(pomoLeft / 60)).padStart(2, '0');
    const ss = String(pomoLeft % 60).padStart(2, '0');

    return (
      '<div class="split-2" style="align-items:start">' +
        /* Homework Tracker */
        '<div class="panel">' +
          '<span class="kicker">ДОМАШНИЕ ЗАДАНИЯ · ЭТЮД</span>' +
          '<h3 style="margin-top:4px;margin-bottom:14px">Мои задания и подготовка к БЖБ/ТЖБ</h3>' +
          '<form id="hub-hw-form" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px">' +
            '<select id="hw-subj-inp" class="select" style="flex:1 1 160px">' +
              (ws.subjects || []).map(function (s) { return '<option value="' + KBIL.esc(s.name) + '">' + KBIL.esc(s.name) + '</option>'; }).join('') +
            '</select>' +
            '<input id="hw-txt-inp" class="input" style="flex:2 1 180px" required placeholder="Что задали на этюд...">' +
            '<button type="submit" class="btn btn-primary">+ ДЗ</button>' +
          '</form>' +
          '<div style="display:flex;flex-direction:column;gap:8px">' +
            ((ws.hw || []).map(function (h) {
              return '<div class="event-row" style="justify-content:space-between;' + (h.done ? 'opacity:0.65' : '') + '">' +
                '<label style="display:flex;align-items:flex-start;gap:10px;cursor:pointer;flex:1">' +
                  '<input type="checkbox" data-hw-toggle="' + h.id + '"' + (h.done ? ' checked' : '') + ' style="width:18px;height:18px;margin-top:3px;accent-color:var(--brand)">' +
                  '<div>' +
                    '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">' +
                      '<span class="badge badge-sky" style="font-size:0.7rem">' + KBIL.esc(h.subj) + '</span>' +
                      (h.tag && h.tag !== 'Обычное' ? '<span class="badge badge-sand" style="font-size:0.7rem">' + KBIL.esc(h.tag) + '</span>' : '') +
                    '</div>' +
                    '<div style="font-size:0.88rem;font-weight:600;color:var(--ink-strong);margin-top:3px;' + (h.done ? 'text-decoration:line-through' : '') + '">' + KBIL.esc(h.txt) + '</div>' +
                  '</div>' +
                '</label>' +
                '<button type="button" class="icon-btn" style="width:32px;height:32px" data-hw-del="' + h.id + '" aria-label="Удалить">' + KBIL.ICONS.trash + '</button>' +
              '</div>';
            }).join('') || '<div class="muted">Все задания выполнены!</div>') +
          '</div>' +
        '</div>' +

        /* Pomodoro Focus Hub & Deadlines */
        '<div style="display:flex;flex-direction:column;gap:var(--sp-5)">' +
          '<div class="panel">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">' +
              '<div><span class="kicker">POMODORO · ВЕЧЕРНИЙ ЭТЮД</span><h3 style="margin-top:4px">Фокус-таймер со звуковым фоном</h3></div>' +
              '<div style="display:flex;gap:4px">' +
                [25, 45, 5].map(function (m) {
                  return '<button type="button" class="btn btn-sm ' + (pomoTotal === m * 60 ? 'btn-navy' : 'btn-outline') + '" data-pomo-min="' + m + '">' + m + 'м</button>';
                }).join('') +
              '</div>' +
            '</div>' +
            '<div style="display:flex;align-items:center;justify-content:space-between;margin:18px 0">' +
              '<div class="pomo-clock-display" id="pomo-clock-tx">' + mm + ':' + ss + '</div>' +
              '<div style="display:flex;gap:8px">' +
                '<button type="button" class="btn btn-primary" id="pomo-start-btn">' + (pomoRunning ? 'Пауза' : 'Старт') + '</button>' +
                '<button type="button" class="btn btn-outline" id="pomo-reset-btn">Сброс</button>' +
              '</div>' +
            '</div>' +
            '<div class="filter-bar">' +
              [['none', 'Тишина'], ['rain', 'Шум дождя'], ['space', 'Глубокий космос'], ['alpha', 'Альфа-ритм']].map(function (a) {
                return '<button type="button" class="chip' + (ambientMode === a[0] ? ' active' : '') + '" data-amb-mode="' + a[0] + '">' + a[1] + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="panel">' +
            '<span class="kicker">БЛИЖАЙШИЕ СРОКИ</span>' +
            '<h3 style="margin-top:4px;margin-bottom:12px">Дедлайны ТЖБ, БТС и ҚБО</h3>' +
            '<div style="display:flex;flex-direction:column;gap:8px">' +
              (ws.deadlines || []).map(function (d) {
                return '<div class="event-row" style="justify-content:space-between">' +
                  '<div><strong style="display:block;font-size:0.88rem;color:var(--ink-strong)">' + KBIL.esc(d.subj) + ' · ' + KBIL.esc(d.title) + '</strong>' +
                  '<span class="mono" style="font-size:0.76rem;color:var(--ink-muted)">' + KBIL.esc(d.date) + '</span></div>' +
                  '<span class="badge badge-sand mono">' + KBIL.esc(d.kind) + '</span>' +
                '</div>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderHub() {
    const mainMount = document.getElementById('hub-main-mount');
    if (!mainMount) return;
    const ws = KBIL.hubStore.load();

    renderProfileBanner(ws);

    document.querySelectorAll('[data-hub-tab]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-hub-tab') === activeSection);
    });

    if (activeSection === 'overview') mainMount.innerHTML = renderOverviewSection(ws);
    else if (activeSection === 'exams') mainMount.innerHTML = renderExamsSection(ws);
    else mainMount.innerHTML = renderHwSection(ws);

    bindHubEvents(ws, mainMount);
  }

  function bindHubEvents(ws, root) {
    /* Shift selector */
    const shSel = document.getElementById('hub-shift-select');
    if (shSel) {
      shSel.onchange = function () {
        ws.shift = shSel.value;
        const bells = (KBIL.CONFIG.shifts[ws.shift] || KBIL.CONFIG.shifts.s1_830).bells;
        Object.keys(ws.tt).forEach(function (d) {
          ws.tt[d] = (ws.tt[d] || []).map(function (l, i) {
            const st = bells[i] || KBIL.addMin(bells[0], i * 55);
            return { num: i + 1, st: st, en: KBIL.addMin(st, 45), nm: l.nm, rm: l.rm };
          });
        });
        KBIL.hubStore.save(ws);
        KBIL.toast('Звонки пересчитаны под выбранную смену');
        renderHub();
      };
    }

    /* Day tabs & lesson CRUD */
    root.querySelectorAll('[data-sel-day]').forEach(function (b) {
      b.onclick = function () { selDay = b.getAttribute('data-sel-day'); renderHub(); };
    });

    const addLsBtn = document.getElementById('hub-add-lesson-btn');
    if (addLsBtn) {
      addLsBtn.onclick = function () {
        const box = document.getElementById('add-lesson-inline');
        box.style.display = box.style.display === 'none' ? 'block' : 'none';
      };
    }

    const saveLsBtn = document.getElementById('nl-save-btn');
    if (saveLsBtn) {
      saveLsBtn.onclick = function () {
        const nm = document.getElementById('nl-name').value.trim();
        if (!nm) return KBIL.toast('Укажи название урока');
        const st = KBIL.parseHM(document.getElementById('nl-st').value) || '13:55';
        const en = KBIL.parseHM(document.getElementById('nl-en').value) || KBIL.addMin(st, 45);
        const rm = document.getElementById('nl-rm').value.trim();
        ws.tt[selDay] = ws.tt[selDay] || [];
        ws.tt[selDay].push({ num: ws.tt[selDay].length + 1, st: st, en: en, nm: nm, rm: rm });
        ws.tt[selDay].sort(function (a, b) { return KBIL.t2m(a.st) - KBIL.t2m(b.st); });
        ws.tt[selDay].forEach(function (l, i) { l.num = i + 1; });
        KBIL.hubStore.save(ws);
        KBIL.toast('Урок добавлен в расписание');
        renderHub();
      };
    }

    root.querySelectorAll('[data-del-lesson]').forEach(function (b) {
      b.onclick = function () {
        const idx = Number(b.getAttribute('data-del-lesson'));
        ws.tt[selDay].splice(idx, 1);
        ws.tt[selDay].forEach(function (l, i) { l.num = i + 1; });
        KBIL.hubStore.save(ws);
        renderHub();
      };
    });

    /* Quarter switcher, search, filter */
    root.querySelectorAll('[data-q-sel]').forEach(function (b) {
      b.onclick = function () { selQuarter = b.getAttribute('data-q-sel'); renderHub(); };
    });

    const sInp = document.getElementById('hub-subj-search');
    if (sInp) {
      sInp.oninput = function () {
        subjSearch = sInp.value;
        renderHub();
        const again = document.getElementById('hub-subj-search');
        if (again) { again.focus(); again.setSelectionRange(subjSearch.length, subjSearch.length); }
      };
    }

    root.querySelectorAll('[data-subj-filter]').forEach(function (b) {
      b.onclick = function () { subjFilter = b.getAttribute('data-subj-filter'); renderHub(); };
    });

    /* Subject drawers: Marks vs Calculator */
    root.querySelectorAll('[data-Subj-drawer]').forEach(function (b) {
      b.onclick = function () {
        const parts = b.getAttribute('data-Subj-drawer').split(':');
        const sid = parts[0], mode = parts[1];
        openDrawer[sid] = openDrawer[sid] === mode ? null : mode;
        renderHub();
      };
    });

    /* Real FO CRUD */
    root.querySelectorAll('[data-save-real-fo]').forEach(function (b) {
      b.onclick = function () {
        const sid = b.getAttribute('data-save-real-fo');
        const v = Number(document.getElementById('add-fo-val-' + sid).value) || 10;
        const tp = document.getElementById('add-fo-top-' + sid).value.trim() || 'Урок';
        const subj = ws.subjects.find(function (x) { return x.id === sid; });
        if (!subj) return;
        subj.q = subj.q || {};
        subj.q[selQuarter] = subj.q[selQuarter] || { fo: [], bjb: { s: 12, m: 15, d: 'План' }, tjb: { s: 20, m: 25, d: 'Прогноз' } };
        subj.q[selQuarter].fo.push({ v: v, d: 'Сегодня', t: tp });
        KBIL.hubStore.save(ws);
        KBIL.toast('Оценка ФО ' + v + ' сохранена');
        renderHub();
      };
    });

    root.querySelectorAll('[data-del-fo]').forEach(function (b) {
      b.onclick = function () {
        const parts = b.getAttribute('data-del-fo').split(':');
        const subj = ws.subjects.find(function (x) { return x.id === parts[0]; });
        if (subj && subj.q && subj.q[selQuarter]) {
          subj.q[selQuarter].fo.splice(Number(parts[1]), 1);
          KBIL.hubStore.save(ws);
          renderHub();
        }
      };
    });

    /* What-if Grade Calculator Simulations + 5-Grade Celebration Sparks */
    root.querySelectorAll('[data-sim-fo]').forEach(function (b) {
      b.onclick = function () {
        const parts = b.getAttribute('data-sim-fo').split(':');
        const sid = parts[0], val = Number(parts[1]);
        const before = computeSubjectViews(ws, selQuarter).find(function (x) { return x.id === sid; });
        sims[sid] = sims[sid] || { addFo: [] };
        sims[sid].addFo = (sims[sid].addFo || []).concat([val]);
        const after = computeSubjectViews(ws, selQuarter).find(function (x) { return x.id === sid; });
        if (before && after && before.calc.grade < 5 && after.calc.grade === 5) spawnFiveSparks(b);
        renderHub();
      };
    });

    root.querySelectorAll('[data-rm-sim-fo]').forEach(function (b) {
      b.onclick = function () {
        const parts = b.getAttribute('data-rm-sim-fo').split(':');
        const sid = parts[0], idx = Number(parts[1]);
        if (sims[sid] && Array.isArray(sims[sid].addFo)) {
          sims[sid].addFo.splice(idx, 1);
          renderHub();
        }
      };
    });

    root.querySelectorAll('[data-sim-bjb]').forEach(function (rng) {
      rng.oninput = function () {
        const sid = rng.getAttribute('data-sim-bjb');
        const before = computeSubjectViews(ws, selQuarter).find(function (x) { return x.id === sid; });
        sims[sid] = sims[sid] || { addFo: [] };
        sims[sid].bjbVal = Number(rng.value);
        const after = computeSubjectViews(ws, selQuarter).find(function (x) { return x.id === sid; });
        if (before && after && before.calc.grade < 5 && after.calc.grade === 5) spawnFiveSparks(rng);
        renderHub();
      };
    });

    root.querySelectorAll('[data-sim-tjb]').forEach(function (rng) {
      rng.oninput = function () {
        const sid = rng.getAttribute('data-sim-tjb');
        const before = computeSubjectViews(ws, selQuarter).find(function (x) { return x.id === sid; });
        sims[sid] = sims[sid] || { addFo: [] };
        sims[sid].tjbVal = Number(rng.value);
        const after = computeSubjectViews(ws, selQuarter).find(function (x) { return x.id === sid; });
        if (before && after && before.calc.grade < 5 && after.calc.grade === 5) spawnFiveSparks(rng);
        renderHub();
      };
    });

    root.querySelectorAll('[data-reset-sim]').forEach(function (b) {
      b.onclick = function () {
        delete sims[b.getAttribute('data-reset-sim')];
        renderHub();
      };
    });

    /* BIL Platform Exams Sliders */
    root.querySelectorAll('[data-exam-rng]').forEach(function (rng) {
      rng.onchange = function () {
        const key = rng.getAttribute('data-exam-rng');
        ws.exams = ws.exams || {};
        ws.exams[key] = Number(rng.value);
        KBIL.hubStore.save(ws);
        renderHub();
      };
    });

    /* Homework & Pomodoro */
    const hwForm = document.getElementById('hub-hw-form');
    if (hwForm) {
      hwForm.onsubmit = function (e) {
        e.preventDefault();
        const txt = document.getElementById('hw-txt-inp').value.trim();
        if (!txt) return;
        const subj = document.getElementById('hw-subj-inp').value;
        ws.hw = ws.hw || [];
        ws.hw.unshift({ id: Date.now(), subj: subj, txt: txt, due: 'Завтра', tag: 'Этюд', done: false });
        KBIL.hubStore.save(ws);
        KBIL.toast('Домашнее задание добавлено');
        renderHub();
      };
    }

    root.querySelectorAll('[data-hw-toggle]').forEach(function (cb) {
      cb.onchange = function () {
        const id = Number(cb.getAttribute('data-hw-toggle'));
        const item = (ws.hw || []).find(function (h) { return h.id === id; });
        if (item) { item.done = cb.checked; KBIL.hubStore.save(ws); renderHub(); }
      };
    });

    root.querySelectorAll('[data-hw-del]').forEach(function (b) {
      b.onclick = function () {
        const id = Number(b.getAttribute('data-hw-del'));
        ws.hw = (ws.hw || []).filter(function (h) { return h.id !== id; });
        KBIL.hubStore.save(ws);
        renderHub();
      };
    });

    root.querySelectorAll('[data-pomo-min]').forEach(function (b) {
      b.onclick = function () {
        clearInterval(pomoTimer);
        pomoRunning = false;
        pomoTotal = Number(b.getAttribute('data-pomo-min')) * 60;
        pomoLeft = pomoTotal;
        stopAmbient();
        renderHub();
      };
    });

    const pStart = document.getElementById('pomo-start-btn');
    if (pStart) {
      pStart.onclick = function () {
        pomoRunning = !pomoRunning;
        if (pomoRunning) {
          startAmbient(ambientMode);
          pomoTimer = setInterval(function () {
            if (pomoLeft > 0) {
              pomoLeft--;
              const el = document.getElementById('pomo-clock-tx');
              if (el) el.textContent = String(Math.floor(pomoLeft / 60)).padStart(2, '0') + ':' + String(pomoLeft % 60).padStart(2, '0');
            } else {
              clearInterval(pomoTimer);
              pomoRunning = false;
              stopAmbient();
              KBIL.toast('Фокус-сессия завершена! Отличная работа.');
              renderHub();
            }
          }, 1000);
        } else {
          clearInterval(pomoTimer);
          stopAmbient();
        }
        renderHub();
      };
    }

    const pReset = document.getElementById('pomo-reset-btn');
    if (pReset) {
      pReset.onclick = function () {
        clearInterval(pomoTimer);
        pomoRunning = false;
        pomoLeft = pomoTotal;
        stopAmbient();
        renderHub();
      };
    }

    root.querySelectorAll('[data-amb-mode]').forEach(function (b) {
      b.onclick = function () {
        ambientMode = b.getAttribute('data-amb-mode');
        if (pomoRunning) startAmbient(ambientMode);
        renderHub();
      };
    });
  }

  function openImportModal() {
    const modal = document.getElementById('hub-import-modal');
    const ta = document.getElementById('hub-import-textarea');
    if (!modal || !ta) return;
    ta.value = JSON.stringify(KBIL.hubStore.load(), null, 2);
    modal.classList.add('open');
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!document.getElementById('hub-main-mount')) return;

    /* Check URL hash for direct jump to exams tab */
    if (location.hash === '#tab-exams') activeSection = 'exams';
    else if (location.hash === '#tab-hw') activeSection = 'hw';

    document.querySelectorAll('[data-hub-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeSection = btn.getAttribute('data-hub-tab');
        renderHub();
      });
    });

    const impModal = document.getElementById('hub-import-modal');
    if (impModal) {
      impModal.addEventListener('click', function (e) {
        if (e.target === impModal) impModal.classList.remove('open');
      });
      document.getElementById('hub-imp-close').onclick = function () { impModal.classList.remove('open'); };
      document.getElementById('hub-imp-apply').onclick = function () {
        try {
          const cnt = KBIL.hubStore.importBilimJson(document.getElementById('hub-import-textarea').value);
          sims = {};
          impModal.classList.remove('open');
          KBIL.toast('Успешно загружено предметов: ' + cnt);
          renderHub();
        } catch (err) {
          KBIL.toast('Ошибка JSON: вставь бэкап из BilimOS APK или экспорта сайта');
        }
      };
      document.getElementById('hub-imp-reset').onclick = function () {
        KBIL.hubStore.reset();
        sims = {};
        impModal.classList.remove('open');
        KBIL.toast('Восстановлены стандартные данные профиля');
        renderHub();
      };
    }

    renderHub();
    window.addEventListener('kbil:authchange', function () { sims = {}; renderHub(); });
    window.addEventListener('kbil:langchange', renderHub);
  });
})();
