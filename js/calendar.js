/* ==========================================================================
   Kostanay BIL — Signature Home Hero Controller
   1. Real-Time Lyceum Bell & Lesson Countdown
   2. Interactive Monthly BIL Platform Events Calendar (bil.org.kz events)
   3. Digital Ecosystem Dock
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

  let viewYear = 2026;
  let viewMonth = 11; /* 0-indexed: 11 = December 2026 */
  let selectedIso = '';

  function isoDate(y, m0, d) {
    return y + '-' + String(m0 + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
  }

  function eventsOnDate(iso) {
    return (KBIL.EVENTS || []).filter(function (ev) {
      return iso >= ev.start && iso <= ev.end;
    });
  }

  function renderLiveBell() {
    const box = document.getElementById('home-live-bell');
    if (!box) return;
    const lang = KBIL.getLang();
    const now = new Date();
    const nowM = now.getHours() * 60 + now.getMinutes();
    const dw = now.getDay();

    const sampleLessons = [
      { num: 1, st: '08:30', en: '09:15', nm: { ru: 'Algebra (STEM English)', kz: 'Algebra (Ағылшын тілінде)', en: 'Algebra (STEM English)' }, rm: '204' },
      { num: 2, st: '09:20', en: '10:05', nm: { ru: 'Physics · Олимпиадная группа', kz: 'Physics · Олимпиадалық топ', en: 'Physics · Olympiad Track' }, rm: '301' },
      { num: 3, st: '10:15', en: '11:00', nm: { ru: 'Chemistry Lab', kz: 'Chemistry Lab', en: 'Chemistry Lab' }, rm: '304' },
      { num: 4, st: '11:10', en: '11:55', nm: { ru: 'Қазақстан тарихы', kz: 'Қазақстан тарихы', en: 'History of Kazakhstan' }, rm: '215' },
      { num: 5, st: '12:05', en: '12:50', nm: { ru: 'Informatics / Python & C++', kz: 'Informatics / Python & C++', en: 'Informatics / Python & C++' }, rm: '401' },
      { num: 6, st: '13:00', en: '13:45', nm: { ru: 'Английский язык (Cambridge PET)', kz: 'Ағылшын тілі (Cambridge PET)', en: 'Cambridge English (PET/B2)' }, rm: '212' }
    ];

    let title = '';
    let sub = '';
    let rightBadge = '';
    let pct = 0;

    if (dw === 0) {
      title = lang === 'kz' ? 'Жексенбі · Демалыс күні' : lang === 'en' ? 'Sunday · Campus Rest Day' : 'Воскресенье · Выходной день';
      sub = lang === 'kz' ? 'Дүйсенбі 08:30 — 1-сабақ: Algebra (каб. 204)' : lang === 'en' ? 'Monday 08:30 — Period 1: Algebra (Rm 204)' : 'В понедельник 08:30 — 1-й урок: Algebra (каб. 204)';
      rightBadge = '08:30';
    } else {
      let matched = false;
      for (let i = 0; i < sampleLessons.length; i++) {
        const L = sampleLessons[i];
        const s = KBIL.t2m(L.st);
        const e = KBIL.t2m(L.en);
        if (nowM >= s && nowM < e) {
          const left = e - nowM;
          pct = Math.max(6, Math.min(100, Math.round(((nowM - s) / (e - s)) * 100)));
          title = L.num + (lang === 'en' ? ' Period · ' : '-й урок · ') + KBIL.pick(L.nm);
          sub = L.st + '–' + L.en + ' · Каб. ' + L.rm;
          rightBadge = (lang === 'kz' ? 'қалды ' : lang === 'en' ? 'left ' : 'ост. ') + left + ' мин';
          matched = true;
          break;
        } else if (nowM < s) {
          const wait = s - nowM;
          title = (i === 0
            ? (lang === 'kz' ? 'Таңғы жиын · 1-сабаққа дейін' : lang === 'en' ? 'Before Period 1' : 'До 1-го урока')
            : (lang === 'kz' ? 'Үзіліс · Келесі: ' : lang === 'en' ? 'Break · Next: ' : 'Перемена · Далее: ')) + ' ' + KBIL.pick(L.nm);
          sub = (lang === 'en' ? 'Starts at ' : 'Начало в ') + L.st + ' · Каб. ' + L.rm;
          rightBadge = wait <= 120 ? ((lang === 'en' ? 'in ' : 'через ') + wait + ' мин') : L.st;
          pct = i === 0 ? 0 : 100;
          matched = true;
          break;
        }
      }
      if (!matched) {
        title = lang === 'kz' ? 'Негізгі сабақтар аяқталды · ҚБО / Клуб уақыты' : lang === 'en' ? 'Core classes done · Olympiad & Club Hours' : 'Уроки завершены · Время клубов, ҚБО и самоподготовки';
        sub = lang === 'kz' ? '15:30–17:30 Олимпиадалық резерв · KIOT Robotics · Etüt' : lang === 'en' ? '15:30–17:30 Olympiad Reserve · KIOT Robotics · Evening Study' : '15:30–17:30 Олимпиадный резерв · KIOT Robotics · Вечерний этюд';
        rightBadge = 'Etüt';
        pct = 100;
      }
    }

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
        '<a href="hub.html" style="font-weight:700;font-size:0.82rem">' + (lang === 'kz' ? 'Толық кесте →' : lang === 'en' ? 'Full schedule →' : 'Моё расписание →') + '</a>' +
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
      const isToday = iso === todayIso || (!todayIso.startsWith('2026-12') && iso === '2026-12-11' && !selectedIso);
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

    const listToRender = shownEvents.length ? shownEvents : (KBIL.EVENTS || []).slice(0, 4);

    const eventsHtml = listToRender.slice(0, 5).map(function (ev) {
      const parts = ev.start.split('-').map(Number);
      const mShort = (MON_SHORT[lang] || MON_SHORT.ru)[(parts[1] - 1 + 12) % 12];
      return '<div class="event-row">' +
        '<div class="event-date-box ' + KBIL.esc(ev.tone) + '">' +
          '<small>' + KBIL.esc(mShort) + '</small>' +
          '<strong>' + parts[2] + '</strong>' +
        '</div>' +
        '<div style="min-width:0;flex:1">' +
          '<div style="font-weight:700;font-size:0.88rem;color:var(--ink-strong);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + KBIL.esc(KBIL.pick(ev.title)) + '</div>' +
          '<div style="font-size:0.77rem;color:var(--ink-muted)">' + KBIL.esc(KBIL.pick(ev.rangeLabel)) + ' · ' + KBIL.esc(ev.tag) + '</div>' +
        '</div>' +
        '<span class="badge badge-slate" style="font-size:0.7rem">' + KBIL.esc(KBIL.pick(ev.status)) + '</span>' +
      '</div>';
    }).join('');

    mount.innerHTML =
      '<div class="cal-header">' +
        '<div>' +
          '<span class="mono" style="font-size:0.72rem;font-weight:700;color:var(--brand);text-transform:uppercase">BIL.ORG.KZ · LIVE</span>' +
          '<h3 style="font-size:1.08rem;margin-top:2px">' + KBIL.esc((MONTHS[lang] || MONTHS.ru)[viewMonth]) + ' ' + viewYear + '</h3>' +
        '</div>' +
        '<div class="cal-nav-btns">' +
          '<button type="button" class="btn btn-pastel btn-sm" id="cal-btn-today">' + KBIL.esc(KBIL.t('cal_today')) + '</button>' +
          '<button type="button" class="icon-btn" id="cal-btn-prev" aria-label="Previous month">' + KBIL.ICONS.chevL + '</button>' +
          '<button type="button" class="icon-btn" id="cal-btn-next" aria-label="Next month">' + KBIL.ICONS.chevR + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="cal-weekdays">' +
        (WDAYS[lang] || WDAYS.ru).map(function (w) { return '<span>' + w + '</span>'; }).join('') +
      '</div>' +
      '<div class="cal-days">' + cellsHtml + '</div>' +
      '<div class="event-list">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;font-size:0.78rem;font-weight:700;color:var(--ink-muted)">' +
          '<span>' + (selectedIso ? ('События на ' + selectedIso) : KBIL.esc(KBIL.t('cal_upcoming'))) + '</span>' +
          (selectedIso ? '<button type="button" id="cal-clear-sel" style="border:0;background:none;color:var(--brand);font-weight:700;font-size:0.76rem">Показать все</button>' : '') +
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
      viewYear = 2026;
      viewMonth = 11;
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
          '<span class="badge badge-sky" style="font-size:0.68rem;padding:2px 8px">' + KBIL.esc(item.badge) + '</span>' +
          '<span style="color:var(--ink-muted)">' + KBIL.ICONS.external + '</span>' +
        '</div>' +
        '<strong style="margin-top:6px">' + KBIL.esc(item.name) + '</strong>' +
        '<span>' + KBIL.esc(item.sub) + '</span>' +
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
    });
  });
})();
