/* ==========================================================================
   Kostanay BIL — Home Hero Controller
   1. Real Kostanay BIL 08:30 Single-Shift Bell Schedule (or user's saved timetable)
   2. Interactive Monthly BIL Platform Events Calendar (bil.org.kz events)
   3. Core Official Portals Grid
   ========================================================================== */
(function () {
  'use strict';

  const KBIL = (window.KBIL = window.KBIL || {});

  const MONTHS = {
    ru: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
    kz: ['Қаңтар', 'Ақпан', 'Наурыз', 'Сәуір', 'Мамыр', 'Маусым', 'Шілде', 'Тамыз', 'Қыркүйек', 'Қазан', 'Қараша', 'Желтоқсан'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  };
  const MON_SHORT = {
    ru: ['ЯНВ', 'ФЕВ', 'МАР', 'АПР', 'МАЙ', 'ИЮН', 'ИЮЛ', 'АВГ', 'СЕН', 'ОКТ', 'НОЯ', 'ДЕК'],
    kz: ['ҚАҢ', 'АҚП', 'НАУ', 'СӘУ', 'МАМ', 'МАУ', 'ШІЛ', 'ТАМ', 'ҚЫР', 'ҚАЗ', 'ҚАР', 'ЖЕЛ'],
    en: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
  };
  const WDAYS = {
    ru: ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'],
    kz: ['ДС', 'СС', 'СР', 'БС', 'ЖМ', 'СН', 'ЖС'],
    en: ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU']
  };

  const DEFAULT_BELLS = ['08:30', '09:20', '10:15', '11:10', '12:05', '13:00', '13:55', '14:45'];
  const DEFAULT_DUR = 45;

  const initDate = new Date();
  const inRange = initDate.getFullYear() === 2026 || initDate.getFullYear() === 2027;
  let viewYear = inRange ? initDate.getFullYear() : 2026;
  let viewMonth = inRange ? initDate.getMonth() : 11; /* 0-indexed: 11 = December 2026 */
  let selectedIso = '';

  function isoDate(y, m0, d) {
    return y + '-' + String(m0 + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
  }

  function eventsOnDate(iso) {
    return (KBIL.EVENTS || []).filter(function (ev) {
      return iso >= ev.start && iso <= ev.end;
    });
  }

  function getShiftSchedule() {
    const cfgShift = KBIL.CONFIG && KBIL.CONFIG.shifts && KBIL.CONFIG.shifts.s1_830;
    const bells = (cfgShift && Array.isArray(cfgShift.bells) && cfgShift.bells.length) ? cfgShift.bells : DEFAULT_BELLS;
    const dur = (cfgShift && Number(cfgShift.dur)) || DEFAULT_DUR;
    return bells.map(function (st, idx) {
      return {
        num: idx + 1,
        st: st,
        en: KBIL.addMin ? KBIL.addMin(st, dur) : st,
        nm: '',
        rm: ''
      };
    });
  }

  function getSavedDayLessons(dw) {
    if (!KBIL.storage || dw < 1 || dw > 6) return null;
    const user = (KBIL.auth && typeof KBIL.auth.getUser === 'function') ? KBIL.auth.getUser() : null;
    const wsKey = 'kbil_ws_v1_' + (user && user.id ? user.id : 'guest');
    const ws = KBIL.storage.get(wsKey, null);
    if (!ws || ws.isDemo || ws.source === 'demo' || !ws.tt || !Array.isArray(ws.tt[String(dw)]) || ws.tt[String(dw)].length === 0) {
      return null;
    }
    return ws.tt[String(dw)]
      .filter(function (l) { return l && l.st && l.en; })
      .slice()
      .sort(function (a, b) { return KBIL.t2m(a.st) - KBIL.t2m(b.st); });
  }

  function periodLabel(num, lang) {
    if (lang === 'kz') return num + '-сабақ';
    if (lang === 'en') return 'Period ' + num;
    return num + '-й урок';
  }

  function renderLiveBell() {
    const box = document.getElementById('home-live-bell');
    if (!box) return;
    const lang = KBIL.getLang();
    const now = new Date();
    const nowM = now.getHours() * 60 + now.getMinutes();
    const dw = now.getDay();

    const savedLessons = getSavedDayLessons(dw);
    const hasPersonal = Boolean(savedLessons && savedLessons.length);
    const periods = hasPersonal ? savedLessons : getShiftSchedule();

    const minUnit = lang === 'en' ? 'min' : 'мин';
    const roomPrefix = lang === 'kz' ? 'Каб. ' : lang === 'en' ? 'Rm ' : 'Каб. ';

    let title = '';
    let sub = '';
    let rightBadge = '';
    let pct = 0;

    if (dw === 0) {
      title = lang === 'kz'
        ? 'Жексенбі · Демалыс күні'
        : lang === 'en'
          ? 'Sunday · No classes'
          : 'Воскресенье · Выходной';
      sub = lang === 'kz'
        ? '1-сабақ дүйсенбі 08:30-да басталады (08:30–15:30)'
        : lang === 'en'
          ? 'Period 1 starts Monday at 08:30 (single shift 08:30–15:30)'
          : '1-й урок в понедельник в 08:30 (единая смена 08:30–15:30)';
      rightBadge = '08:30';
    } else {
      let matched = false;
      for (let i = 0; i < periods.length; i++) {
        const L = periods[i];
        const s = KBIL.t2m(L.st);
        const e = KBIL.t2m(L.en);
        const pLbl = periodLabel(L.num || (i + 1), lang);
        const lessonTitle = (hasPersonal && L.nm) ? (pLbl + ' · ' + L.nm) : pLbl;
        const roomSuffix = (hasPersonal && L.rm) ? (' · ' + roomPrefix + L.rm) : '';

        if (nowM >= s && nowM < e) {
          const left = e - nowM;
          pct = Math.max(6, Math.min(100, Math.round(((nowM - s) / Math.max(1, e - s)) * 100)));
          title = lessonTitle;
          sub = L.st + '–' + L.en + roomSuffix + (!hasPersonal ? (lang === 'kz' ? ' · 1 ауысым (08:30–15:30)' : lang === 'en' ? ' · Single shift (08:30–15:30)' : ' · 1 смена (08:30–15:30)') : '');
          rightBadge = (lang === 'kz' ? 'қалды ' : lang === 'en' ? 'left ' : 'ост. ') + left + ' ' + minUnit;
          matched = true;
          break;
        } else if (nowM < s) {
          const wait = s - nowM;
          if (i === 0) {
            title = (lang === 'kz' ? '1-сабаққа дейін' : lang === 'en' ? 'Before Period 1' : 'До 1-го урока') + ((hasPersonal && L.nm) ? (' · ' + L.nm) : '');
          } else {
            title = (lang === 'kz' ? 'Үзіліс · Келесі: ' : lang === 'en' ? 'Break · Next: ' : 'Перемена · Далее: ') + lessonTitle;
          }
          sub = (lang === 'kz' ? 'Басталуы ' : lang === 'en' ? 'Starts at ' : 'Начало в ') + L.st + ' (' + L.st + '–' + L.en + ')' + roomSuffix;
          rightBadge = wait <= 120
            ? (lang === 'kz' ? wait + ' ' + minUnit + ' кейін' : lang === 'en' ? 'in ' + wait + ' ' + minUnit : 'через ' + wait + ' ' + minUnit)
            : L.st;
          pct = i === 0 ? 0 : 100;
          matched = true;
          break;
        }
      }

      if (!matched) {
        const lastEnd = periods.length ? periods[periods.length - 1].en : '15:30';
        title = lang === 'kz'
          ? 'Бүгінгі сабақтар аяқталды (08:30–' + lastEnd + ')'
          : lang === 'en'
            ? 'Classes finished for today (08:30–' + lastEnd + ')'
            : 'Уроки смены завершены (08:30–' + lastEnd + ')';
        sub = lang === 'kz'
          ? '15:30-дан кейін — үйірмелер, ҚБО дайындығы және кешкі этюд'
          : lang === 'en'
            ? 'After 15:30 — clubs, KBO training, and evening study'
            : 'После 15:30 — кружки, подготовка к ҚБО и вечерняя самоподготовка';
        rightBadge = '08:30–' + lastEnd;
        pct = 100;
      }
    }

    const linkText = hasPersonal
      ? (lang === 'kz' ? 'Менің кестем →' : lang === 'en' ? 'My timetable →' : 'Моё расписание →')
      : (lang === 'kz' ? 'Өз кестеңді қосу →' : lang === 'en' ? 'Add your timetable →' : 'Добавить своё расписание →');

    box.innerHTML =
      '<div class="live-bell-top">' +
        '<div style="display:flex;align-items:center;gap:10px">' +
          '<span class="pulse-dot"></span>' +
          '<span class="mono" style="font-size:0.74rem;font-weight:700;color:var(--brand);text-transform:uppercase">' + KBIL.esc(KBIL.t('bell_live_kicker')) + '</span>' +
        '</div>' +
        '<span class="badge badge-sky mono">' + KBIL.esc(rightBadge) + '</span>' +
      '</div>' +
      '<div style="margin-top:8px;font-weight:700;font-size:1rem;color:var(--ink-strong)">' + KBIL.esc(title) + '</div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:3px;font-size:0.83rem;color:var(--ink-muted);flex-wrap:wrap">' +
        '<span>' + KBIL.esc(sub) + '</span>' +
        '<a href="hub.html" style="font-weight:700;font-size:0.82rem">' + KBIL.esc(linkText) + '</a>' +
      '</div>' +
      (pct > 0 ? '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' : '');
  }

  function renderCalendar() {
    const mount = document.getElementById('home-bil-calendar');
    if (!mount) return;
    const lang = KBIL.getLang();
    const now = new Date();
    const todayIso = isoDate(now.getFullYear(), now.getMonth(), now.getDate());

    const firstDay = new Date(viewYear, viewMonth, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; /* Monday = 0 */
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();

    let cellsHtml = '';
    for (let i = startOffset - 1; i >= 0; i--) {
      cellsHtml += '<span class="cal-day muted-day">' + (prevMonthDays - i) + '</span>';
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = isoDate(viewYear, viewMonth, d);
      const evs = eventsOnDate(iso);
      const isToday = iso === todayIso || (!inRange && iso === '2026-12-12' && !selectedIso);
      const isSel = selectedIso === iso;
      const cls = 'cal-day' + (isToday ? ' today' : '') + (isSel ? ' selected' : '');
      const dot = evs.length ? '<span class="cal-dot"></span>' : '';
      cellsHtml += '<button type="button" class="' + cls + '" data-cal-iso="' + iso + '" aria-label="' + iso + '">' +
        '<span>' + d + '</span>' + dot +
      '</button>';
    }

    const shownEvents = selectedIso
      ? eventsOnDate(selectedIso)
      : (KBIL.EVENTS || []).filter(function (ev) {
          const ym = viewYear + '-' + String(viewMonth + 1).padStart(2, '0');
          return ev.start.startsWith(ym) || ev.end.startsWith(ym);
        });

    const listToRender = selectedIso ? shownEvents : (shownEvents.length ? shownEvents : (KBIL.EVENTS || []).slice(0, 4));

    const emptyLabel = lang === 'kz' ? 'Бұл күнге іс-шара жоқ' : lang === 'en' ? 'No events on this date' : 'На эту дату событий нет';
    const prevLabel = lang === 'kz' ? 'Алдыңғы ай' : lang === 'en' ? 'Previous month' : 'Предыдущий месяц';
    const nextLabel = lang === 'kz' ? 'Келесі ай' : lang === 'en' ? 'Next month' : 'Следующий месяц';

    const eventsHtml = listToRender.length
      ? listToRender.slice(0, 5).map(function (ev) {
          const parts = ev.start.split('-').map(Number);
          const mShort = (MON_SHORT[lang] || MON_SHORT.ru)[(parts[1] - 1 + 12) % 12];
          return '<div class="event-row">' +
            '<div class="event-date-box ' + KBIL.esc(ev.tone) + '">' +
              '<small>' + KBIL.esc(mShort) + '</small>' +
              '<strong>' + parts[2] + '</strong>' +
            '</div>' +
            '<div style="min-width:0;flex:1">' +
              '<div style="font-weight:700;font-size:0.88rem;color:var(--ink-strong);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + KBIL.esc(KBIL.pick(ev.title)) + '</div>' +
              '<div style="font-size:0.77rem;color:var(--ink-muted)">' + KBIL.esc(KBIL.pick(ev.rangeLabel)) + ' · ' + KBIL.esc(KBIL.pick(ev.tag)) + '</div>' +
            '</div>' +
            '<span class="badge badge-slate" style="font-size:0.7rem">' + KBIL.esc(KBIL.pick(ev.status)) + '</span>' +
          '</div>';
        }).join('')
      : '<div style="padding:10px 4px;font-size:0.84rem;color:var(--ink-muted)">' + KBIL.esc(emptyLabel) + '</div>';

    const selectedHeading = lang === 'kz'
      ? ('Күн оқиғалары: ' + selectedIso)
      : lang === 'en'
        ? ('Events on ' + selectedIso)
        : ('События на ' + selectedIso);
    const showAllLabel = lang === 'kz' ? 'Барлығын көрсету' : lang === 'en' ? 'Show all' : 'Показать все';

    mount.innerHTML =
      '<div class="cal-header">' +
        '<div>' +
          '<span class="mono" style="font-size:0.72rem;font-weight:700;color:var(--brand);text-transform:uppercase">BIL.ORG.KZ</span>' +
          '<h3 style="font-size:1.08rem;margin-top:2px">' + KBIL.esc((MONTHS[lang] || MONTHS.ru)[viewMonth]) + ' ' + viewYear + '</h3>' +
        '</div>' +
        '<div class="cal-nav-btns">' +
          '<button type="button" class="btn btn-pastel btn-sm" id="cal-btn-today">' + KBIL.esc(KBIL.t('cal_today')) + '</button>' +
          '<button type="button" class="icon-btn" id="cal-btn-prev" aria-label="' + KBIL.esc(prevLabel) + '">' + KBIL.ICONS.chevL + '</button>' +
          '<button type="button" class="icon-btn" id="cal-btn-next" aria-label="' + KBIL.esc(nextLabel) + '">' + KBIL.ICONS.chevR + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="cal-weekdays">' +
        (WDAYS[lang] || WDAYS.ru).map(function (w) { return '<span>' + w + '</span>'; }).join('') +
      '</div>' +
      '<div class="cal-days">' + cellsHtml + '</div>' +
      '<div class="event-list">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;font-size:0.78rem;font-weight:700;color:var(--ink-muted)">' +
          '<span>' + KBIL.esc(selectedIso ? selectedHeading : KBIL.t('cal_upcoming')) + '</span>' +
          (selectedIso ? '<button type="button" id="cal-clear-sel" style="border:0;background:none;color:var(--brand);font-weight:700;font-size:0.76rem">' + KBIL.esc(showAllLabel) + '</button>' : '') +
        '</div>' +
        eventsHtml +
      '</div>';

    document.getElementById('cal-btn-prev').onclick = function () {
      selectedIso = '';
      viewMonth--;
      if (viewMonth < 0) { viewMonth = 11; viewYear--; }
      renderCalendar();
    };
    document.getElementById('cal-btn-next').onclick = function () {
      selectedIso = '';
      viewMonth++;
      if (viewMonth > 11) { viewMonth = 0; viewYear++; }
      renderCalendar();
    };
    document.getElementById('cal-btn-today').onclick = function () {
      selectedIso = '';
      const cur = new Date();
      if (cur.getFullYear() === 2026 || cur.getFullYear() === 2027) {
        viewYear = cur.getFullYear();
        viewMonth = cur.getMonth();
      } else {
        viewYear = 2026;
        viewMonth = 11;
      }
      renderCalendar();
    };
    const clr = document.getElementById('cal-clear-sel');
    if (clr) clr.onclick = function () { selectedIso = ''; renderCalendar(); };

    mount.querySelectorAll('[data-cal-iso]').forEach(function (btn) {
      btn.onclick = function () {
        const iso = btn.getAttribute('data-cal-iso');
        selectedIso = selectedIso === iso ? '' : iso;
        renderCalendar();
      };
    });
  }

  function renderEcosystem() {
    const box = document.getElementById('home-ecosystem');
    if (!box) return;
    box.innerHTML = (KBIL.ECOSYSTEM || []).map(function (item) {
      return '<a class="eco-tile" href="' + item.url + '" target="_blank" rel="noopener">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px">' +
          '<span class="badge badge-sky" style="font-size:0.68rem;padding:2px 8px">' + KBIL.esc(KBIL.pick(item.badge)) + '</span>' +
          '<span style="color:var(--ink-muted)">' + KBIL.ICONS.external + '</span>' +
        '</div>' +
        '<strong style="margin-top:6px">' + KBIL.esc(KBIL.pick(item.name)) + '</strong>' +
        '<span>' + KBIL.esc(KBIL.pick(item.sub)) + '</span>' +
      '</a>';
    }).join('');
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderLiveBell();
    renderCalendar();
    renderEcosystem();
    setInterval(renderLiveBell, 30000);
    window.addEventListener('kbil:langchange', function () {
      renderLiveBell();
      renderCalendar();
      renderEcosystem();
    });
    window.addEventListener('kbil:authchange', renderLiveBell);
  });
})();
