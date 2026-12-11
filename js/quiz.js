/* ==========================================================================
   Kostanay BIL — Grade 7 Admissions Document Checklist & Entrance Mini-Quiz
   ========================================================================== */
(function () {
  'use strict';

  const KBIL = (window.KBIL = window.KBIL || {});
  const DOCS_KEY = 'kbil_adm_docs_v1';
  let answers = {};

  const DOC_ITEMS = [
    { id: 'd1', ru: 'Регистрация анкеты ученика 6 класса на портале bilemtihan.kz', kz: 'bilemtihan.kz порталында 6-сынып оқушысының анкетасын тіркеу', en: 'Online Grade 6 applicant registration on bilemtihan.kz' },
    { id: 'd2', ru: 'ИИН ребёнка и копия свидетельства о рождении', kz: 'Баланың ЖСН-і және туу туралы куәлік көшірмесі', en: 'Student IIN and birth certificate copy' },
    { id: 'd3', ru: 'Справка со школы с фото 3×4 и печатью', kz: 'Мектептен 3×4 фотосуреті мен мөрі бар анықтама', en: 'Current school certificate with 3×4 photo & stamp' },
    { id: 'd4', ru: 'Пропуск на I тур экзамена (распечатывается из личного кабинета)', kz: 'I кезең емтиханына рұқсатнама (жеке кабинеттен басып шығарылады)', en: 'Round I exam pass printed from applicant account' },
    { id: 'd5', ru: 'Медицинская карта (форма 026/у и 063/у — после зачисления)', kz: 'Медициналық карта (026/у және 063/у формасы — қабылданғаннан кейін)', en: 'Medical records (forms 026/u & 063/u — upon admission)' }
  ];

  function renderDocs() {
    const mount = document.getElementById('adm-docs-list');
    if (!mount) return;
    const saved = KBIL.storage.get(DOCS_KEY, {});
    const doneCount = DOC_ITEMS.filter(function (d) { return !!saved[d.id]; }).length;

    mount.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">' +
        '<span class="badge badge-sky mono">' + doneCount + ' / ' + DOC_ITEMS.length + '</span>' +
        '<button type="button" id="adm-docs-reset" style="border:0;background:none;color:var(--ink-muted);font-size:0.8rem;font-weight:600">Сбросить отметки</button>' +
      '</div>' +
      '<div style="display:flex;flex-direction:column;gap:8px">' +
        DOC_ITEMS.map(function (it) {
          const chk = !!saved[it.id];
          return '<label style="display:flex;align-items:flex-start;gap:12px;padding:12px 14px;border-radius:var(--rad-sm);border:1px solid ' +
            (chk ? 'var(--pastel-mint-bd)' : 'var(--border)') + ';background:' + (chk ? 'var(--pastel-mint-bg)' : 'var(--bg-surface)') + ';cursor:pointer">' +
            '<input type="checkbox" data-doc-id="' + it.id + '"' + (chk ? ' checked' : '') + ' style="width:18px;height:18px;margin-top:2px;accent-color:var(--brand)">' +
            '<span style="font-size:0.9rem;font-weight:500;color:var(--ink-strong);' + (chk ? 'text-decoration:line-through;opacity:0.8' : '') + '">' + KBIL.esc(KBIL.pick(it)) + '</span>' +
          '</label>';
        }).join('') +
      '</div>';

    mount.querySelectorAll('[data-doc-id]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        const next = KBIL.storage.get(DOCS_KEY, {});
        next[cb.getAttribute('data-doc-id')] = cb.checked;
        KBIL.storage.set(DOCS_KEY, next);
        renderDocs();
      });
    });

    document.getElementById('adm-docs-reset').onclick = function () {
      KBIL.storage.set(DOCS_KEY, {});
      renderDocs();
    };
  }

  function renderQuiz() {
    const mount = document.getElementById('adm-quiz-box');
    if (!mount) return;
    const quiz = KBIL.QUIZ || [];
    let correct = 0;
    let answered = 0;
    quiz.forEach(function (q, idx) {
      if (answers[idx] !== undefined) {
        answered++;
        if (answers[idx] === q.ans) correct++;
      }
    });

    mount.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:18px">' +
        '<div style="display:flex;align-items:center;gap:10px">' +
          '<span class="badge badge-mint mono" style="font-size:0.85rem;padding:6px 12px">Балл: ' + correct + ' / ' + quiz.length + '</span>' +
          '<span class="muted" style="font-size:0.85rem">Отвечено: ' + answered + ' из ' + quiz.length + '</span>' +
        '</div>' +
        '<button type="button" class="btn btn-outline btn-sm" id="quiz-reset-btn">Решить заново</button>' +
      '</div>' +
      '<div style="display:flex;flex-direction:column;gap:16px">' +
        quiz.map(function (item, qIdx) {
          const picked = answers[qIdx];
          const hasAns = picked !== undefined;
          return '<div class="panel" style="padding:20px">' +
            '<div style="font-weight:700;color:var(--ink-strong);margin-bottom:12px">' + KBIL.esc(KBIL.pick(item.q)) + '</div>' +
            '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px">' +
              item.opts.map(function (opt, oIdx) {
                let bg = 'var(--bg-canvas)';
                let bd = 'var(--border)';
                let col = 'var(--ink-strong)';
                if (hasAns) {
                  if (oIdx === item.ans) {
                    bg = 'var(--pastel-mint-bg)';
                    bd = '#16A34A';
                    col = 'var(--pastel-mint-ink)';
                  } else if (oIdx === picked && picked !== item.ans) {
                    bg = 'var(--pastel-rose-bg)';
                    bd = '#E11D48';
                    col = 'var(--pastel-rose-ink)';
                  }
                }
                return '<button type="button" data-q-pick="' + qIdx + ':' + oIdx + '" style="min-height:44px;padding:10px 14px;border-radius:var(--rad-sm);border:1.5px solid ' + bd + ';background:' + bg + ';color:' + col + ';font-weight:700;text-align:left">' +
                  '<span class="mono" style="opacity:0.65;margin-right:6px">' + ['A', 'B', 'C', 'D'][oIdx] + '.</span>' + KBIL.esc(opt) +
                '</button>';
              }).join('') +
            '</div>' +
            (hasAns ? (
              '<div style="margin-top:12px;padding:10px 14px;border-radius:var(--rad-sm);background:' +
              (picked === item.ans ? 'var(--pastel-mint-bg)' : 'var(--pastel-sand-bg)') + ';font-size:0.86rem;color:var(--ink-strong)">' +
              '<strong>' + (picked === item.ans ? 'Верно! ' : 'Разбор: ') + '</strong>' + KBIL.esc(KBIL.pick(item.exp)) +
              '</div>'
            ) : '') +
          '</div>';
        }).join('') +
      '</div>';

    document.getElementById('quiz-reset-btn').onclick = function () {
      answers = {};
      renderQuiz();
    };

    mount.querySelectorAll('[data-q-pick]').forEach(function (btn) {
      btn.onclick = function () {
        const parts = btn.getAttribute('data-q-pick').split(':').map(Number);
        answers[parts[0]] = parts[1];
        renderQuiz();
      };
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderDocs();
    renderQuiz();
    window.addEventListener('kbil:langchange', function () {
      renderDocs();
      renderQuiz();
    });
  });
})();
