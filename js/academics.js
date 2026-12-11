/* ==========================================================================
   Kostanay BIL — Academics & Official BIL Exam Registry Controller
   Filters real ҚБО, БТС, PET & TSS exam schedules on academics.html.
   ========================================================================== */
(function () {
  'use strict';

  const KBIL = (window.KBIL = window.KBIL || {});
  let activeFilter = 'ALL';

  function renderExamsTable() {
    const tbody = document.getElementById('acad-exams-tbody');
    if (!tbody) return;

    const list = (KBIL.EXAM_REGISTRY || []).filter(function (row) {
      if (activeFilter === 'ALL') return true;
      if (activeFilter === 'LANG') return row.code === 'PET' || row.code === 'TSS';
      return row.code === activeFilter;
    });

    tbody.innerHTML = list.map(function (row) {
      return '<tr>' +
        '<td><strong style="color:var(--ink-strong);display:block">' + KBIL.esc(row.name) + '</strong>' +
          '<span style="font-size:0.78rem;color:var(--ink-muted)">' + KBIL.esc(row.fullName) + '</span></td>' +
        '<td><span class="badge badge-' + KBIL.esc(row.tone) + ' mono">' + KBIL.esc(row.code) + '</span></td>' +
        '<td class="mono" style="font-weight:600">' + KBIL.esc(row.date) + '</td>' +
        '<td>' + KBIL.esc(KBIL.pick(row.grades)) + '</td>' +
        '<td style="font-weight:600;color:var(--ink-strong)">' + KBIL.esc(KBIL.pick(row.rules)) + '</td>' +
      '</tr>';
    }).join('');
  }

  document.addEventListener('DOMContentLoaded', function () {
    const bar = document.getElementById('acad-filter-bar');
    if (!bar) return;

    bar.querySelectorAll('[data-exam-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeFilter = btn.getAttribute('data-exam-filter');
        bar.querySelectorAll('[data-exam-filter]').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        renderExamsTable();
      });
    });

    renderExamsTable();
    window.addEventListener('kbil:langchange', renderExamsTable);
  });
})();
