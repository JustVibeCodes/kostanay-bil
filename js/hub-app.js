/* ==========================================================================
   Kostanay BIL — Student Hub Workspace (hub.html)
   4 Tabs: Schedule (08:30) · Grades & Calculator · BIL Exams · Tasks & Timer
   Honest BilimClass Import · Smooth In-Place Sliders · Full KZ / RU / EN i18n
   ========================================================================== */
(function () {
  'use strict';

  const KBIL = (window.KBIL = window.KBIL || {});

  let activeSection = 'schedule'; /* 'schedule' | 'grades' | 'exams' | 'tasks' */
  let selQuarter = '2';
  let selDay = String((new Date().getDay() >= 1 && new Date().getDay() <= 6) ? new Date().getDay() : 1);
  let subjSearch = '';
  let subjFilter = 'all';
  let hwFilter = 'all';
  let showAddLesson = false;
  let editingLessonIdx = null;
  let showAddSubject = false;
  let kboGradeOverride = null; /* null = follow profile gradeNum; 7 or 8 = manual toggle */
  let openDrawer = {}; /* { [subjId]: 'marks' | 'calc' | null } */
  let sims = {};       /* { [subjId]: { addFo: [], bjbVal, tjbVal } } */
  let lastGrade = {};  /* { [subjId]: number | null } for grade-5 celebration */

  /* Clean Pomodoro Focus Timer state (survives tab/DOM updates) */
  const timerState = {
    presetMin: 25,
    totalSec: 25 * 60,
    leftSec: 25 * 60,
    running: false,
    intervalId: null,
    rainOn: false,
    audioCtx: null,
    rainNode: null,
    rainGain: null
  };

  /* Safe read-only 10-second export snippet for bilimclass.kz (F12 -> Console) */
  const BILIMCLASS_SNIPPET =
    "(async()=>{const s=localStorage.getItem('bos_v6_store');let d;if(s){d={source:'bilimclass',store:JSON.parse(s)}}else{const g=async u=>{try{const r=await fetch(u,{credentials:'include'});return r.ok?await r.json():null}catch(e){return null}};d={source:'bilimclass',subjects:await g('/api/subjects'),diary:await g('/api/diary/quarter')}}const j=JSON.stringify(d);try{await navigator.clipboard.writeText(j);alert('JSON скопирован! Вставьте его в дневник Қостанай БИЛ.')}catch(e){console.log(j);prompt('Скопируйте JSON:',j)}})();";

  const DAY_SHORT = {
    ru: ['', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
    kz: ['', 'Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сн'],
    en: ['', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  };
  const DAY_FULL = {
    ru: ['', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'],
    kz: ['', 'Дүйсенбі', 'Сейсенбі', 'Сәрсенбі', 'Бейсенбі', 'Жұма', 'Сенбі'],
    en: ['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  };

  const T = {
    ru: {
      pageTitle: 'Дневник ученика — Қостанай БИЛ',
      tabSchedule: 'Расписание',
      tabGrades: 'Оценки и калькулятор',
      tabExams: 'Экзамены БИЛ',
      tabTasks: 'ДЗ и таймер',
      guestTitle: 'Дневник ученика',
      guestSub: 'Личный локальный дневник — данные хранятся только в вашем браузере.',
      shiftBadge: '08:30 · 1 смена',
      srcBilimclass: 'BilimClass JSON',
      srcDemo: 'Демо-данные',
      groupKaz: 'Қазақ тобы',
      groupRus: 'Русская группа',
      gradeSuffix: ' класс',
      btnImport: 'Загрузить из BilimClass',
      btnProfile: 'Профиль',
      btnChangeProfile: 'Профиль',
      btnPrint: 'Печать',
      /* Honest demo / empty banners */
      demoText: 'Сейчас показан пример данных (демо). Браузер не даёт стороннему сайту напрямую войти в твой bilimclass.kz, поэтому загрузи свои реальные уроки и оценки через импорт или очисти и заполни своё расписание.',
      demoBtnImport: 'Загрузить из BilimClass',
      demoBtnClear: 'Очистить и начать с чистого листа',
      emptyBannerTitle: 'Дневник пока пуст',
      emptyBannerText: 'Браузер не даёт стороннему сайту напрямую войти в твой bilimclass.kz — загрузи свои реальные уроки и оценки через импорт, заполни вручную или открой демо-пример для проверки.',
      emptyBtnImport: 'Загрузить из BilimClass',
      emptyBtnAdd: '+ Добавить урок / предмет',
      emptyBtnDemo: 'Посмотреть демо-пример',
      /* Import Modal */
      impKicker: 'ИМПОРТ ИЗ BILIMCLASS / BILIMOS',
      impTitle: 'Загрузить реальные данные из BilimClass',
      impDesc: '1) Из Android-приложения BilimOS: Настройки → Бэкап / Импорт → Скопировать и вставить ниже. 2) Через сайт bilimclass.kz: скопируйте скрипт ниже, откройте bilimclass.kz → F12 → Console, выполните его и вставьте JSON.',
      impSnippetLbl: 'Скрипт для bilimclass.kz (F12 → Console)',
      impCopyBtn: 'Скопировать скрипт для bilimclass.kz',
      impLink: 'Открыть bilimclass.kz ↗',
      impExport: 'Показать текущий JSON',
      impClear: 'Очистить всё',
      impApply: 'Импортировать JSON',
      /* Schedule */
      todayTag: 'Сегодня',
      schedKicker: 'РАСПИСАНИЕ · 1 СМЕНА 08:30',
      btnAddLesson: 'Добавить урок',
      editLessonTitle: 'Редактировать урок',
      addLessonTitle: 'Новый урок',
      lblLessonNum: 'Урок №',
      lblSubject: 'Предмет',
      lblStart: 'Начало',
      lblEnd: 'Конец',
      lblRoom: 'Каб.',
      btnSave: 'Сохранить',
      btnCancel: 'Отмена',
      lessonShort: 'ур.',
      roomPrefix: 'Каб. ',
      roomNone: 'Кабинет не указан',
      hasHwBadge: 'Есть ДЗ',
      breakMin: 'Перемена {m} мин',
      editLesson: 'Редактировать урок',
      delLesson: 'Удалить урок',
      emptyDayTitle: 'На этот день уроки не добавлены',
      emptyDaySub: 'Нажмите «Добавить урок» (время звонков 08:30 подставится автоматически) или импортируйте данные из BilimClass.',
      bellsRefTitle: 'Звонки Костанай БИЛ (единая смена 08:30–15:30)',
      statusDone: 'Уроки на сегодня завершены',
      statusDoneSub: 'Смена 08:30–15:30 завершена',
      statusNow: 'Сейчас идёт: ',
      statusNowSub: '{n}-й урок ({st}–{en}) · До звонка {m} мин',
      statusBefore: 'До 1-го урока: ',
      statusBreak: 'Перемена · Далее: ',
      statusStartAt: 'Начало в {st}',
      bellPeriod: '{n}-й урок',
      /* Grades */
      gradesKicker: 'ФОРМУЛА BILIMCLASS · 25% ФО + 25% БЖБ + 50% ТЖБ',
      gradesTitle: 'Оценки и калькулятор четверти',
      qLabel: ' ч.',
      qYear: 'Год',
      qFull: '{q} четверть',
      btnAddSubj: 'Добавить предмет',
      avgTitle: 'Средний балл',
      subjCountLbl: 'Предметов: {n}',
      dist5: 'оценок «5»',
      dist4: 'оценок «4»',
      dist3: '«3» и ниже',
      searchPh: 'Поиск предмета...',
      fltAll: 'Все',
      fltNear: 'Близко к повышению',
      fltFive: 'Пятёрки',
      fltBelow5: 'Ниже 5',
      emptyGradesTitle: 'Предметы и оценки пока не добавлены',
      emptyGradesSub: 'Добавьте свой предмет вручную или импортируйте JSON из BilimClass / BilimOS.',
      noSubjMatch: 'По фильтру предметы не найдены',
      yearSummary: 'Годовой итог (1–4 четв.)',
      noMarksYet: 'Оценок пока нет',
      foAvgLbl: 'ФО ср.',
      btnMarks: 'Оценки и даты',
      btnCalc: 'Калькулятор',
      delSubj: 'Удалить предмет',
      marksFoHead: 'Формативные оценки (ФО · 25%)',
      marksNoFo: 'ФО пока не добавлены',
      marksBjbHead: 'БЖБ / СОР (25%)',
      marksTjbHead: 'ТЖБ / СОЧ (50%)',
      marksScorePh: 'Балл',
      marksMaxPh: 'Макс',
      marksTopicPh: 'Тема или дата (напр. 12.12)',
      btnAddFo: '+ ФО',
      btnSaveSum: 'Сохранить БЖБ/ТЖБ',
      calcHead: 'Калькулятор: 25% ФО + 25% БЖБ + 50% ТЖБ',
      calcReset: 'Сбросить расчёт',
      calcSimFo: 'Добавить прогноз ФО:',
      calcBjb: 'БЖБ (25%)',
      calcTjb: 'ТЖБ (50%)',
      calcReal: 'Текущий:',
      calcSim: 'Прогноз:',
      need4Prefix: 'На «4» (64.5%): ',
      need5Prefix: 'На «5» (84.5%): ',
      needAlready: 'уже достаточно (0/{m})',
      needPts: 'нужно ≥ {n}/{m} на ТЖБ',
      needHard: 'нужно > {m}/{m} (повысьте ФО/БЖБ)',
      nsNamePh: 'Название предмета (напр. Алгебра)',
      nsFoPh: 'ФО (1–10)',
      nsBjbPh: 'БЖБ',
      nsTjbPh: 'ТЖБ',
      /* Exams */
      btsKicker: 'БТС · БІЛІМ ТЕКСЕРУ СЫНАҒЫ',
      btsTitle: 'Результаты БТС (0–100)',
      btsDesc: 'Проходной порог: 50%. Укажите баллы по 4 срезам за год.',
      btsAvg: 'Средний БТС:',
      btsPending: 'Не сдан',
      btsPass: 'Зачёт',
      btsFail: '<50%',
      kboKicker: 'ҚБО · ОЛИМПИАДНЫЙ РЕЙТИНГ',
      kboTitle: 'Калькулятор ҚБО',
      kboDesc: 'Веса bil.org.kz: 7 класс — 20/40/40%, 8–11 классы — 30/35/35%.',
      kboGrade7: '7 класс (20/40/40%)',
      kboGrade8: '8–11 класс (30/35/35%)',
      kboTotalLbl: 'Итоговый взвешенный балл ҚБО',
      ptsUnit: 'б.',
      langKicker: 'ЯЗЫКОВЫЕ ЭКЗАМЕНЫ · PET И TSS',
      langTitle: 'Cambridge PET и Turkish TSS',
      langDesc: 'Уровни: 45% (A2) · 70% (Pass) · 85% (B1) · 90%+ (B2 / Üstün).',
      petPaper1: 'Paper 1 (вес 5/6)',
      petPaper2: 'Paper 2 (вес 1.0)',
      /* Tasks & Timer */
      hwKicker: 'ДОМАШНИЕ ЗАДАНИЯ И ДЕДЛАЙНЫ',
      hwTitle: 'Список ДЗ',
      hwSubjPh: 'Предмет',
      hwTxtPh: 'Что нужно сделать...',
      hwDuePh: 'Срок (напр. Завтра)',
      hwAddBtn: '+ Добавить',
      hwAll: 'Все',
      hwActive: 'Активные',
      hwDone: 'Выполнено',
      hwClearDone: 'Удалить выполненные',
      hwEmpty: 'Список ДЗ пуст. Добавьте первое задание выше.',
      timerKicker: 'ФОКУС-ТАЙМЕР',
      timerTitle: 'Помодоро таймер',
      timerDesc: 'Таймер для подготовки к БТС, ҚБО и домашним заданиям.',
      timer25: '25 мин',
      timer50: '50 мин',
      timer5: 'Перерыв 5м',
      timerStart: 'Старт',
      timerPause: 'Пауза',
      timerReset: 'Сброс',
      timerRainOff: 'Звук дождя: выкл',
      timerRainOn: 'Звук дождя: вкл',
      timerDoneToast: 'Время вышло! Отличная работа.',
      /* Toasts */
      toastDemoLoaded: 'Загружен демо-пример. Нажмите «Очистить», чтобы начать с чистого листа.',
      toastCleared: 'Дневник очищен — можно заполнять свои данные',
      toastNeedName: 'Укажите название',
      toastLessonAdded: 'Урок добавлен в расписание',
      toastLessonUpdated: 'Урок обновлён',
      toastSubjAdded: 'Предмет добавлен',
      toastFoSaved: 'Оценка ФО сохранена',
      toastSumSaved: 'Баллы БЖБ / ТЖБ сохранены',
      toastHwAdded: 'Задание добавлено',
      toastImported: 'Данные BilimClass загружены ({n})',
      toastJsonError: 'Неверный JSON: вставьте экспорт из BilimOS APK или скрипта bilimclass.kz',
      toastExportShown: 'Текущий JSON показан в поле ниже',
      toastSnippetCopied: 'Скрипт скопирован! Откройте bilimclass.kz → F12 → Console и вставьте его'
    },
    kz: {
      pageTitle: 'Оқушы күнделігі — Қостанай БИЛ',
      tabSchedule: 'Кесте',
      tabGrades: 'Бағалар және калькулятор',
      tabExams: 'БИЛ емтихандары',
      tabTasks: 'Үй тапсырмасы және таймер',
      guestTitle: 'Оқушы күнделігі',
      guestSub: 'Жеке локалды күнделік — деректер тек сіздің браузеріңізде сақталады.',
      shiftBadge: '08:30 · 1 ауысым',
      srcBilimclass: 'BilimClass JSON',
      srcDemo: 'Демо-деректер',
      groupKaz: 'Қазақ тобы',
      groupRus: 'Орыс тобы',
      gradeSuffix: ' сынып',
      btnImport: 'BilimClass-тан жүктеу',
      btnProfile: 'Профиль',
      btnChangeProfile: 'Профиль',
      btnPrint: 'Басып шығару',
      demoText: 'Қазір үлгі деректер (демо) көрсетілген. Браузер бөгде сайтқа bilimclass.kz жүйесіне тікелей кіруге рұқсат бермейді, сондықтан нақты сабақтарың мен бағаларыңды импорт арқылы жүкте немесе тазалап өз кестеңді толтыр.',
      demoBtnImport: 'BilimClass-тан жүктеу',
      demoBtnClear: 'Тазалап, таза парақтан бастау',
      emptyBannerTitle: 'Күнделік әзірге бос',
      emptyBannerText: 'Браузер бөгде сайтқа bilimclass.kz жүйесіне тікелей кіруге рұқсат бермейді — нақты деректеріңді импортта, қолмен қос немесе демо-мысалды қара.',
      emptyBtnImport: 'BilimClass-тан жүктеу',
      emptyBtnAdd: '+ Сабақ / пән қосу',
      emptyBtnDemo: 'Демо-мысалды қарау',
      impKicker: 'BILIMCLASS / BILIMOS ИМПОРТ',
      impTitle: 'BilimClass нақты деректерін жүктеу',
      impDesc: '1) BilimOS Android қолданбасынан: Баптаулар → Бэкап / Импорт → Көшіру және төменге қою. 2) bilimclass.kz сайтынан: төмендегі скриптті көшіріп, bilimclass.kz → F12 → Console ішінде іске қосып, JSON-ды қойыңыз.',
      impSnippetLbl: 'bilimclass.kz скрипті (F12 → Console)',
      impCopyBtn: 'bilimclass.kz скриптін көшіру',
      impLink: 'bilimclass.kz ашу ↗',
      impExport: 'Қазіргі JSON-ды көрсету',
      impClear: 'Барлығын тазалау',
      impApply: 'JSON импорттау',
      todayTag: 'Бүгін',
      schedKicker: 'САБАҚ КЕСТЕСІ · 1 АУЫСЫМ 08:30',
      btnAddLesson: 'Сабақ қосу',
      editLessonTitle: 'Сабақты өңдеу',
      addLessonTitle: 'Жаңа сабақ',
      lblLessonNum: 'Сабақ №',
      lblSubject: 'Пән',
      lblStart: 'Басталуы',
      lblEnd: 'Аяқталуы',
      lblRoom: 'Каб.',
      btnSave: 'Сақтау',
      btnCancel: 'Болдырмау',
      lessonShort: 'саб.',
      roomPrefix: 'Каб. ',
      roomNone: 'Кабинет көрсетілмеген',
      hasHwBadge: 'Үй тапс.',
      breakMin: 'Үзіліс {m} мин',
      editLesson: 'Сабақты өңдеу',
      delLesson: 'Сабақты өшіру',
      emptyDayTitle: 'Бұл күнге сабақтар қосылмаған',
      emptyDaySub: '«Сабақ қосу» батырмасын басыңыз (08:30 қоңырау уақыты автоматты қойылады) немесе BilimClass-тан импорттаңыз.',
      bellsRefTitle: 'Қостанай БИЛ қоңырау кестесі (бірыңғай ауысым 08:30–15:30)',
      statusDone: 'Бүгінгі сабақтар аяқталды',
      statusDoneSub: '08:30–15:30 ауысымы аяқталды',
      statusNow: 'Қазір өтіп жатыр: ',
      statusNowSub: '{n}-сабақ ({st}–{en}) · Қоңырауға {m} мин',
      statusBefore: '1-сабаққа дейін: ',
      statusBreak: 'Үзіліс · Келесі: ',
      statusStartAt: 'Басталуы: {st}',
      bellPeriod: '{n}-сабақ',
      gradesKicker: 'BILIMCLASS ФОРМУЛАСЫ · 25% ФБ + 25% БЖБ + 50% ТЖБ',
      gradesTitle: 'Бағалар және тоқсан калькуляторы',
      qLabel: ' тоқ.',
      qYear: 'Жыл',
      qFull: '{q}-тоқсан',
      btnAddSubj: 'Пән қосу',
      avgTitle: 'Орташа балл',
      subjCountLbl: 'Пәндер саны: {n}',
      dist5: '«5» бағасы',
      dist4: '«4» бағасы',
      dist3: '«3» және төмен',
      searchPh: 'Пән іздеу...',
      fltAll: 'Барлығы',
      fltNear: 'Көтерілуге жақын',
      fltFive: 'Бестіктер',
      fltBelow5: '5-тен төмен',
      emptyGradesTitle: 'Пәндер мен бағалар әзірге жоқ',
      emptyGradesSub: 'Пәндерді қолмен қосыңыз немесе BilimClass / BilimOS JSON импорттаңыз.',
      noSubjMatch: 'Сүзгі бойынша пән табылмады',
      yearSummary: 'Жылдық қорытынды (1–4 тоқ.)',
      noMarksYet: 'Бағалар әзірге жоқ',
      foAvgLbl: 'ФБ орт.',
      btnMarks: 'Бағалар мен күндер',
      btnCalc: 'Калькулятор',
      delSubj: 'Пәнді өшіру',
      marksFoHead: 'Формативті бағалар (ФБ · 25%)',
      marksNoFo: 'ФБ әзірге жоқ',
      marksBjbHead: 'БЖБ (25%)',
      marksTjbHead: 'ТЖБ (50%)',
      marksScorePh: 'Балл',
      marksMaxPh: 'Макс',
      marksTopicPh: 'Тақырып немесе күн (мыс. 12.12)',
      btnAddFo: '+ ФБ',
      btnSaveSum: 'БЖБ/ТЖБ сақтау',
      calcHead: 'Калькулятор: 25% ФБ + 25% БЖБ + 50% ТЖБ',
      calcReset: 'Есепті тазалау',
      calcSimFo: 'Болжамды ФБ қосу:',
      calcBjb: 'БЖБ (25%)',
      calcTjb: 'ТЖБ (50%)',
      calcReal: 'Нақты:',
      calcSim: 'Болжам:',
      need4Prefix: '«4» үшін (64.5%): ',
      need5Prefix: '«5» үшін (84.5%): ',
      needAlready: 'жеткілікті (0/{m})',
      needPts: 'ТЖБ-дан ≥ {n}/{m} керек',
      needHard: '> {m}/{m} керек (ФБ/БЖБ көтеріңіз)',
      nsNamePh: 'Пән атауы (мыс. Алгебра)',
      nsFoPh: 'ФБ (1–10)',
      nsBjbPh: 'БЖБ',
      nsTjbPh: 'ТЖБ',
      btsKicker: 'БТС · БІЛІМ ТЕКСЕРУ СЫНАҒЫ',
      btsTitle: 'БТС нәтижелері (0–100)',
      btsDesc: 'Шекті деңгей: 50%. Жылдық 4 БТС балын енгізіңіз.',
      btsAvg: 'Орташа БТС:',
      btsPending: 'Күтілуде',
      btsPass: 'Өтті',
      btsFail: '<50%',
      kboKicker: 'ҚБО · ОЛИМПИАДА РЕЙТИНГІ',
      kboTitle: 'ҚБО калькуляторы',
      kboDesc: 'bil.org.kz салмақтары: 7 сынып — 20/40/40%, 8–11 сынып — 30/35/35%.',
      kboGrade7: '7 сынып (20/40/40%)',
      kboGrade8: '8–11 сынып (30/35/35%)',
      kboTotalLbl: 'ҚБО қорытынды балы',
      ptsUnit: 'б.',
      langKicker: 'ТІЛ ЕМТИХАНДАРЫ · PET ЖӘНЕ TSS',
      langTitle: 'Cambridge PET және Turkish TSS',
      langDesc: 'Деңгей шкаласы: 45% (A2) · 70% (Pass) · 85% (B1) · 90%+ (B2 / Üstün).',
      petPaper1: 'Paper 1 (салмақ 5/6)',
      petPaper2: 'Paper 2 (салмақ 1.0)',
      hwKicker: 'ҮЙ ТАПСЫРМАЛАРЫ МЕН МЕРЗІМДЕР',
      hwTitle: 'Үй тапсырмасы',
      hwSubjPh: 'Пән',
      hwTxtPh: 'Не орындау керек...',
      hwDuePh: 'Мерзімі (мыс. Ертең)',
      hwAddBtn: '+ Қосу',
      hwAll: 'Барлығы',
      hwActive: 'Белсенді',
      hwDone: 'Орындалды',
      hwClearDone: 'Орындалғанды өшіру',
      hwEmpty: 'Үй тапсырмалары тізімі бос.',
      timerKicker: 'ФОКУС-ТАЙМЕР',
      timerTitle: 'Помодоро таймері',
      timerDesc: 'БТС, ҚБО және үй тапсырмасына дайындалуға арналған таймер.',
      timer25: '25 мин',
      timer50: '50 мин',
      timer5: 'Үзіліс 5м',
      timerStart: 'Бастау',
      timerPause: 'Кідірту',
      timerReset: 'Қалпына келтіру',
      timerRainOff: 'Жаңбыр дыбысы: өшік',
      timerRainOn: 'Жаңбыр дыбысы: қосулы',
      timerDoneToast: 'Уақыт аяқталды! Жарайсың.',
      toastDemoLoaded: 'Демо-мысал жүктелді. Кез келген уақытта тазалауға болады.',
      toastCleared: 'Күнделік тазаланды — өз деректеріңді толтыра аласың',
      toastNeedName: 'Атауын енгізіңіз',
      toastLessonAdded: 'Сабақ кестеге қосылды',
      toastLessonUpdated: 'Сабақ жаңартылды',
      toastSubjAdded: 'Пән қосылды',
      toastFoSaved: 'ФБ бағасы сақталды',
      toastSumSaved: 'БЖБ / ТЖБ балдары сақталды',
      toastHwAdded: 'Тапсырма қосылды',
      toastImported: 'BilimClass деректері жүктелді ({n})',
      toastJsonError: 'JSON қатесі: BilimOS APK немесе bilimclass.kz скриптінің JSON-ын қойыңыз',
      toastExportShown: 'Қазіргі JSON төменде көрсетілді',
      toastSnippetCopied: 'Скрипт көшірілді! bilimclass.kz → F12 → Console бөліміне қойыңыз'
    },
    en: {
      pageTitle: 'Student Diary — Kostanay BIL',
      tabSchedule: 'Schedule',
      tabGrades: 'Grades & Calculator',
      tabExams: 'BIL Exams',
      tabTasks: 'Tasks & Timer',
      guestTitle: 'Student Diary',
      guestSub: 'Personal local diary — your data stays only in your browser.',
      shiftBadge: '08:30 · Single Shift',
      srcBilimclass: 'BilimClass JSON',
      srcDemo: 'Demo Data',
      groupKaz: 'Kazakh Group',
      groupRus: 'Russian Group',
      gradeSuffix: ' Grade',
      btnImport: 'Import from BilimClass',
      btnProfile: 'Profile',
      btnChangeProfile: 'Profile',
      btnPrint: 'Print',
      demoText: 'Sample demo data is currently shown. Browsers do not allow third-party sites to sign directly into your bilimclass.kz account — import your real lessons & grades or clear this demo to start fresh.',
      demoBtnImport: 'Import from BilimClass',
      demoBtnClear: 'Clear & Start Fresh',
      emptyBannerTitle: 'Your diary is currently empty',
      emptyBannerText: 'Browsers prevent third-party sites from signing directly into bilimclass.kz — import your real data, add lessons manually, or load a sample demo.',
      emptyBtnImport: 'Import from BilimClass',
      emptyBtnAdd: '+ Add Lesson / Subject',
      emptyBtnDemo: 'Preview Sample Demo',
      impKicker: 'IMPORT FROM BILIMCLASS / BILIMOS',
      impTitle: 'Import Real BilimClass Data',
      impDesc: '1) From BilimOS Android app: Settings → Backup / Import → Copy and paste below. 2) From bilimclass.kz web: copy the snippet below, run it in F12 → Console while logged into bilimclass.kz, and paste the JSON.',
      impSnippetLbl: 'bilimclass.kz export snippet (F12 → Console)',
      impCopyBtn: 'Copy script for bilimclass.kz',
      impLink: 'Open bilimclass.kz ↗',
      impExport: 'Show Current JSON',
      impClear: 'Clear All',
      impApply: 'Import JSON',
      todayTag: 'Today',
      schedKicker: 'SCHEDULE · SINGLE SHIFT 08:30',
      btnAddLesson: 'Add Lesson',
      editLessonTitle: 'Edit Lesson',
      addLessonTitle: 'New Lesson',
      lblLessonNum: 'Period №',
      lblSubject: 'Subject',
      lblStart: 'Start',
      lblEnd: 'End',
      lblRoom: 'Room',
      btnSave: 'Save',
      btnCancel: 'Cancel',
      lessonShort: 'cls',
      roomPrefix: 'Rm. ',
      roomNone: 'No room',
      hasHwBadge: 'HW due',
      breakMin: 'Break {m} min',
      editLesson: 'Edit lesson',
      delLesson: 'Delete lesson',
      emptyDayTitle: 'No lessons added for this day',
      emptyDaySub: 'Click "Add Lesson" (08:30 bell times fill automatically) or import from BilimClass.',
      bellsRefTitle: 'Kostanay BIL Bell Schedule (Single Shift 08:30–15:30)',
      statusDone: 'Classes finished for today',
      statusDoneSub: '08:30–15:30 shift completed',
      statusNow: 'In progress: ',
      statusNowSub: 'Period {n} ({st}–{en}) · {m} min left',
      statusBefore: 'Before Period 1: ',
      statusBreak: 'Break · Next: ',
      statusStartAt: 'Starts at {st}',
      bellPeriod: 'Period {n}',
      gradesKicker: 'BILIMCLASS FORMULA · 25% FO + 25% BJB + 50% TJB',
      gradesTitle: 'Grades & Quarter Calculator',
      qLabel: 'Q',
      qYear: 'Year',
      qFull: 'Quarter {q}',
      btnAddSubj: 'Add Subject',
      avgTitle: 'Average Score',
      subjCountLbl: 'Subjects: {n}',
      dist5: 'Grade 5',
      dist4: 'Grade 4',
      dist3: 'Grade ≤3',
      searchPh: 'Search subject...',
      fltAll: 'All',
      fltNear: 'Near upgrade',
      fltFive: 'Grade 5',
      fltBelow5: 'Below 5',
      emptyGradesTitle: 'No subjects or grades yet',
      emptyGradesSub: 'Add your subjects manually or import JSON from BilimClass / BilimOS.',
      noSubjMatch: 'No subjects match this filter',
      yearSummary: 'Annual average (Q1–Q4)',
      noMarksYet: 'No marks yet',
      foAvgLbl: 'FO avg',
      btnMarks: 'Marks & Dates',
      btnCalc: 'Calculator',
      delSubj: 'Delete subject',
      marksFoHead: 'Formative Marks (FO · 25%)',
      marksNoFo: 'No FO marks yet',
      marksBjbHead: 'BJB / SOR (25%)',
      marksTjbHead: 'TJB / SOCH (50%)',
      marksScorePh: 'Score',
      marksMaxPh: 'Max',
      marksTopicPh: 'Topic or date (e.g. 12.12)',
      btnAddFo: '+ Add FO',
      btnSaveSum: 'Save BJB/TJB',
      calcHead: 'Calculator: 25% FO + 25% BJB + 50% TJB',
      calcReset: 'Reset simulation',
      calcSimFo: 'Simulate future FO:',
      calcBjb: 'BJB (25%)',
      calcTjb: 'TJB (50%)',
      calcReal: 'Actual:',
      calcSim: 'Simulated:',
      need4Prefix: 'For 4 (64.5%): ',
      need5Prefix: 'For 5 (84.5%): ',
      needAlready: 'already met (0/{m})',
      needPts: 'need ≥ {n}/{m} on TJB',
      needHard: 'need > {m}/{m} (raise FO/BJB)',
      nsNamePh: 'Subject name (e.g. Algebra)',
      nsFoPh: 'FO (1–10)',
      nsBjbPh: 'BJB',
      nsTjbPh: 'TJB',
      btsKicker: 'BTS · KNOWLEDGE TEST',
      btsTitle: 'BTS Results (0–100)',
      btsDesc: 'Pass threshold: 50%. Enter your 4 annual BTS scores.',
      btsAvg: 'BTS Average:',
      btsPending: 'Pending',
      btsPass: 'Pass',
      btsFail: '<50%',
      kboKicker: 'KBO · OLYMPIAD RATING',
      kboTitle: 'KBO Calculator',
      kboDesc: 'Official bil.org.kz weights: Grade 7 — 20/40/40%, Grades 8–11 — 30/35/35%.',
      kboGrade7: 'Grade 7 (20/40/40%)',
      kboGrade8: 'Grades 8–11 (30/35/35%)',
      kboTotalLbl: 'Weighted KBO Score',
      ptsUnit: 'pts',
      langKicker: 'LANGUAGE EXAMS · PET & TSS',
      langTitle: 'Cambridge PET & Turkish TSS',
      langDesc: 'Levels: 45% (A2) · 70% (Pass) · 85% (B1) · 90%+ (B2 / Üstün).',
      petPaper1: 'Paper 1 (weight 5/6)',
      petPaper2: 'Paper 2 (weight 1.0)',
      hwKicker: 'HOMEWORK & DEADLINES',
      hwTitle: 'Homework List',
      hwSubjPh: 'Subject',
      hwTxtPh: 'Task description...',
      hwDuePh: 'Due (e.g. Tomorrow)',
      hwAddBtn: '+ Add',
      hwAll: 'All',
      hwActive: 'Active',
      hwDone: 'Completed',
      hwClearDone: 'Clear completed',
      hwEmpty: 'No homework tasks yet. Add one above.',
      timerKicker: 'FOCUS TIMER',
      timerTitle: 'Pomodoro Timer',
      timerDesc: 'Simple focus timer for BTS, KBO, and daily homework.',
      timer25: '25 min',
      timer50: '50 min',
      timer5: 'Break 5m',
      timerStart: 'Start',
      timerPause: 'Pause',
      timerReset: 'Reset',
      timerRainOff: 'Rain sound: off',
      timerRainOn: 'Rain sound: on',
      timerDoneToast: 'Time is up! Great focus session.',
      toastDemoLoaded: 'Sample demo loaded. Click "Clear & Start Fresh" anytime.',
      toastCleared: 'Diary cleared — ready for your own schedule',
      toastNeedName: 'Please enter a name',
      toastLessonAdded: 'Lesson added to schedule',
      toastLessonUpdated: 'Lesson updated',
      toastSubjAdded: 'Subject added',
      toastFoSaved: 'FO mark saved',
      toastSumSaved: 'BJB / TJB scores saved',
      toastHwAdded: 'Homework added',
      toastImported: 'BilimClass data imported ({n})',
      toastJsonError: 'Invalid JSON: paste a BilimOS APK backup or bilimclass.kz export JSON',
      toastExportShown: 'Current JSON shown below',
      toastSnippetCopied: 'Script copied! Open bilimclass.kz → F12 → Console and paste it'
    }
  };

  function tr(key, vars) {
    const lang = (KBIL.getLang && KBIL.getLang()) || 'ru';
    const dict = T[lang] || T.ru;
    let s = dict[key] !== undefined ? dict[key] : (T.ru[key] || key);
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k]));
      });
    }
    return s;
  }

  function icon(name) {
    return (KBIL.ICONS && KBIL.ICONS[name]) || '';
  }

  function copyTextSafe(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).catch(function () {
        fallbackCopy(text);
      });
    }
    fallbackCopy(text);
    return Promise.resolve();
  }

  function fallbackCopy(text) {
    const tmp = document.createElement('textarea');
    tmp.value = text;
    tmp.setAttribute('readonly', '');
    tmp.style.position = 'fixed';
    tmp.style.top = '-9999px';
    document.body.appendChild(tmp);
    tmp.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    document.body.removeChild(tmp);
  }

  /* Lightweight celebration burst when reaching Grade 5 in calculator */
  function celebrateGradeFive(anchorEl) {
    if (!anchorEl) return;
    try {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    } catch (e) { /* ignore */ }
    const rect = anchorEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const colors = ['#10B981', '#38BDF8', '#F59E0B', '#34D399', '#0EA5E9'];
    for (let i = 0; i < 10; i++) {
      const dot = document.createElement('span');
      const ang = (Math.PI * 2 * i) / 10 + (Math.random() * 0.3);
      const dist = 24 + Math.random() * 24;
      dot.setAttribute('aria-hidden', 'true');
      dot.style.cssText =
        'position:fixed;z-index:9999;pointer-events:none;width:7px;height:7px;border-radius:50%;' +
        'left:' + cx + 'px;top:' + cy + 'px;background:' + colors[i % colors.length] + ';' +
        'transform:translate(-50%,-50%) scale(1);opacity:1;' +
        'transition:transform 620ms cubic-bezier(.16,.84,.44,1),opacity 620ms ease-out;';
      document.body.appendChild(dot);
      requestAnimationFrame(function () {
        dot.style.transform = 'translate(' + (Math.cos(ang) * dist - 3.5).toFixed(1) + 'px,' + (Math.sin(ang) * dist - 3.5).toFixed(1) + 'px) scale(0.3)';
        dot.style.opacity = '0';
      });
      setTimeout(function () {
        if (dot.parentNode) dot.parentNode.removeChild(dot);
      }, 660);
    }
  }

  /* Optional gentle rain sound for Pomodoro focus timer (off by default) */
  function stopRainSound() {
    timerState.rainOn = false;
    try {
      if (timerState.rainNode) { timerState.rainNode.stop(); timerState.rainNode.disconnect(); }
      if (timerState.rainGain) timerState.rainGain.disconnect();
    } catch (e) { /* ignore */ }
    timerState.rainNode = null;
    timerState.rainGain = null;
  }

  function toggleRainSound() {
    if (timerState.rainOn) {
      stopRainSound();
      return false;
    }
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return false;
      if (!timerState.audioCtx) timerState.audioCtx = new Ctx();
      if (timerState.audioCtx.state === 'suspended') timerState.audioCtx.resume();
      const ctx = timerState.audioCtx;
      const bufSize = ctx.sampleRate * 2;
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 2.4;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 680;
      const gain = ctx.createGain();
      gain.gain.value = 0.07;
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start();
      timerState.rainNode = src;
      timerState.rainGain = gain;
      timerState.rainOn = true;
      return true;
    } catch (e) {
      timerState.rainOn = false;
      return false;
    }
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  function syncTimerDom() {
    const clock = document.getElementById('hub-timer-clock');
    const bar = document.getElementById('hub-timer-bar');
    const btn = document.getElementById('hub-timer-toggle');
    if (clock) clock.textContent = formatMMSS(timerState.leftSec);
    if (bar) {
      const donePct = timerState.totalSec > 0 ? Math.round(((timerState.totalSec - timerState.leftSec) / timerState.totalSec) * 100) : 0;
      bar.style.width = Math.max(0, Math.min(100, donePct)) + '%';
    }
    if (btn) btn.textContent = timerState.running ? tr('timerPause') : tr('timerStart');
  }

  function stopTimerInterval() {
    if (timerState.intervalId) {
      clearInterval(timerState.intervalId);
      timerState.intervalId = null;
    }
    timerState.running = false;
  }

  function toggleTimer() {
    if (timerState.running) {
      stopTimerInterval();
      syncTimerDom();
      return;
    }
    if (timerState.leftSec <= 0) timerState.leftSec = timerState.totalSec;
    timerState.running = true;
    syncTimerDom();
    timerState.intervalId = setInterval(function () {
      timerState.leftSec--;
      if (timerState.leftSec <= 0) {
        timerState.leftSec = 0;
        stopTimerInterval();
        if (KBIL.toast) KBIL.toast(tr('timerDoneToast'));
      }
      syncTimerDom();
    }, 1000);
  }

  function setTimerPreset(mins) {
    stopTimerInterval();
    timerState.presetMin = mins;
    timerState.totalSec = mins * 60;
    timerState.leftSec = mins * 60;
    syncTimerDom();
  }

  function syncStaticLabels() {
    document.title = tr('pageTitle');
    const map = {
      'hub-tab-lbl-schedule': 'tabSchedule',
      'hub-tab-lbl-grades': 'tabGrades',
      'hub-tab-lbl-exams': 'tabExams',
      'hub-tab-lbl-tasks': 'tabTasks',
      'hub-tab-lbl-hw': 'tabTasks',
      'hub-imp-kicker': 'impKicker',
      'hub-imp-title': 'impTitle',
      'hub-imp-desc': 'impDesc',
      'hub-imp-snippet-lbl': 'impSnippetLbl',
      'hub-copy-snippet': 'impCopyBtn',
      'hub-imp-bilim-link': 'impLink',
      'hub-imp-export': 'impExport',
      'hub-imp-clear': 'impClear',
      'hub-imp-apply': 'impApply'
    };
    Object.keys(map).forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      const span = el.querySelector('span');
      if (span && el.tagName === 'BUTTON') span.textContent = tr(map[id]);
      else el.textContent = tr(map[id]);
    });
    const snip = document.getElementById('hub-snippet-code');
    if (snip) snip.textContent = BILIMCLASS_SNIPPET;
  }

  function formatNeed(needVal, maxVal) {
    if (needVal <= 0) return tr('needAlready', { m: maxVal });
    if (needVal > maxVal) return tr('needHard', { m: maxVal });
    return tr('needPts', { n: needVal, m: maxVal });
  }

  function computeSubjectViews(ws, qKey) {
    return (ws.subjects || []).map(function (subj) {
      if (qKey === 'all') {
        const qList = ['1', '2', '3', '4'].map(function (qk) {
          return subj.q && subj.q[qk] ? KBIL.hubStore.calcSubjectQuarter(subj.q[qk], null) : null;
        }).filter(function (r) { return r && r.grade !== null; });
        const avgPct = qList.length ? (qList.reduce(function (a, x) { return a + x.pct; }, 0) / qList.length) : null;
        const g = avgPct !== null ? KBIL.hubStore.gradeFromPct(avgPct) : null;
        const baseRes = {
          pct: avgPct, grade: g, foAvg: 0, foCount: 0, hasFo: false,
          hasBjb: false, hasTjb: false, bjbVal: 0, bjbMax: 15, tjbVal: 0, tjbMax: 25,
          needTjb5: 0, needTjb4: 0
        };
        return {
          id: subj.id, name: subj.name, mono: KBIL.hubStore.monogramOf(subj.name),
          qData: { fo: [], bjb: null, tjb: null }, real: baseRes, calc: baseRes, isYear: true
        };
      }
      const qData = (subj.q && subj.q[qKey]) ? subj.q[qKey] : { fo: [], bjb: null, tjb: null };
      const real = KBIL.hubStore.calcSubjectQuarter(qData, null);
      const calc = KBIL.hubStore.calcSubjectQuarter(qData, sims[subj.id] || null);
      return {
        id: subj.id, name: subj.name, mono: KBIL.hubStore.monogramOf(subj.name),
        qData: qData, real: real, calc: calc, isYear: false
      };
    });
  }

  /* ========================================================================
     PROFILE BANNER & HONEST .demo-banner / ONBOARDING
     ======================================================================== */
  function buildNoticeBannerHtml(ws) {
    if (ws.source === 'demo') {
      return (
        '<div class="demo-banner no-print" data-banner-mode="demo">' +
          '<div class="demo-banner-copy">' +
            '<span>' + KBIL.esc(tr('demoText')) + '</span>' +
          '</div>' +
          '<div class="demo-banner-actions">' +
            '<button type="button" class="btn btn-primary btn-sm" id="hub-demo-import">' + icon('upload') + '<span>' + KBIL.esc(tr('demoBtnImport')) + '</span></button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="hub-btn-clear-demo">' + icon('trash') + '<span>' + KBIL.esc(tr('demoBtnClear')) + '</span></button>' +
          '</div>' +
        '</div>'
      );
    }

    if (KBIL.hubStore.isEmpty(ws)) {
      return (
        '<div class="demo-banner no-print" data-banner-mode="empty">' +
          '<div class="demo-banner-copy">' +
            '<strong>' + KBIL.esc(tr('emptyBannerTitle')) + '</strong>' +
            '<span>' + KBIL.esc(tr('emptyBannerText')) + '</span>' +
          '</div>' +
          '<div class="demo-banner-actions">' +
            '<button type="button" class="btn btn-primary btn-sm" id="hub-onb-import">' + icon('upload') + '<span>' + KBIL.esc(tr('emptyBtnImport')) + '</span></button>' +
            '<button type="button" class="btn btn-pastel btn-sm" id="hub-onb-add">' + icon('plus') + '<span>' + KBIL.esc(tr('emptyBtnAdd')) + '</span></button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="hub-onb-demo">' + KBIL.esc(tr('emptyBtnDemo')) + '</button>' +
          '</div>' +
        '</div>'
      );
    }
    return '';
  }

  function bindNoticeEvents() {
    const demoImp = document.getElementById('hub-demo-import');
    if (demoImp) demoImp.onclick = openImportModal;

    const clearDemo = document.getElementById('hub-btn-clear-demo');
    if (clearDemo) {
      clearDemo.onclick = function () {
        KBIL.hubStore.clearAll();
        sims = {};
        openDrawer = {};
        lastGrade = {};
        editingLessonIdx = null;
        if (KBIL.toast) KBIL.toast(tr('toastCleared'));
        renderHub();
      };
    }

    const onbImp = document.getElementById('hub-onb-import');
    if (onbImp) onbImp.onclick = openImportModal;

    const onbAdd = document.getElementById('hub-onb-add');
    if (onbAdd) {
      onbAdd.onclick = function () {
        if (activeSection === 'grades') {
          showAddSubject = true;
        } else {
          activeSection = 'schedule';
          showAddLesson = true;
          editingLessonIdx = null;
        }
        renderHub();
        const focusEl = document.getElementById(activeSection === 'grades' ? 'ns-name' : 'nl-name');
        if (focusEl) focusEl.focus();
      };
    }

    const onbDemo = document.getElementById('hub-onb-demo');
    if (onbDemo) {
      onbDemo.onclick = function () {
        KBIL.hubStore.loadDemo();
        sims = {};
        openDrawer = {};
        lastGrade = {};
        if (KBIL.toast) KBIL.toast(tr('toastDemoLoaded'));
        renderHub();
      };
    }
  }

  function renderProfileAndNotice(ws) {
    const mount = document.getElementById('hub-profile-mount');
    if (!mount) return;
    const user = KBIL.auth && KBIL.auth.getUser ? KBIL.auth.getUser() : null;

    const subtitle = user
      ? ('Қостанай БИЛ · ' + user.gradeNum + KBIL.esc(user.gradeLetter || '') + tr('gradeSuffix') + ' · ' + (user.group === 'kaz' ? tr('groupKaz') : tr('groupRus')))
      : tr('guestSub');

    const srcBadge = ws.source === 'bilimclass'
      ? '<span class="badge badge-mint mono">' + KBIL.esc(tr('srcBilimclass')) + '</span>'
      : (ws.source === 'demo' ? '<span class="badge badge-sand mono">' + KBIL.esc(tr('srcDemo')) + '</span>' : '');

    const noticeMount = document.getElementById('hub-notice-mount');
    const noticeHtml = buildNoticeBannerHtml(ws);

    mount.innerHTML =
      '<div class="hub-profile-banner">' +
        '<div class="hub-profile-left">' +
          '<div class="hub-avatar-lg">' + KBIL.esc(user ? user.initials : 'БЛ') + '</div>' +
          '<div>' +
            '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
              '<h1 style="font-size:1.25rem;margin:0">' + KBIL.esc(user ? user.name : tr('guestTitle')) + '</h1>' +
              '<span class="badge badge-sky mono">' + KBIL.esc(tr('shiftBadge')) + '</span>' +
              srcBadge +
            '</div>' +
            '<div style="font-size:0.84rem;color:var(--ink-muted);margin-top:3px">' + subtitle + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="hub-profile-actions no-print">' +
          '<button type="button" class="btn btn-pastel btn-sm" id="hub-btn-import">' + icon('upload') + '<span>' + KBIL.esc(tr('btnImport')) + '</span></button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="hub-btn-account">' + icon('user') + '<span>' + KBIL.esc(user ? tr('btnChangeProfile') : tr('btnProfile')) + '</span></button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="hub-btn-print">' + KBIL.esc(tr('btnPrint')) + '</button>' +
        '</div>' +
      '</div>' +
      (!noticeMount ? noticeHtml : '');

    if (noticeMount) noticeMount.innerHTML = noticeHtml;

    const accBtn = document.getElementById('hub-btn-account');
    if (accBtn) accBtn.onclick = function () { if (KBIL.openAuthModal) KBIL.openAuthModal(); };
    const prtBtn = document.getElementById('hub-btn-print');
    if (prtBtn) prtBtn.onclick = function () { window.print(); };
    const impBtn = document.getElementById('hub-btn-import');
    if (impBtn) impBtn.onclick = openImportModal;

    bindNoticeEvents();
  }

  /* ========================================================================
     TAB 1: SCHEDULE — ONE UNIFIED PANEL (.sched-single-panel) · 08:30 ONLY
     ======================================================================== */
  function renderScheduleSection(ws) {
    const lang = (KBIL.getLang && KBIL.getLang()) || 'ru';
    const now = new Date();
    const todayDw = (now.getDay() >= 1 && now.getDay() <= 6) ? String(now.getDay()) : '1';
    const nowM = now.getHours() * 60 + now.getMinutes();

    const todayLessons = (ws.tt && ws.tt[todayDw]) || [];
    const dayLessons = (ws.tt && ws.tt[selDay]) || [];

    const activeHwSubjects = {};
    (ws.hw || []).forEach(function (h) {
      if (!h.done && h.subj) activeHwSubjects[String(h.subj).toLowerCase()] = true;
    });

    /* Live 08:30 bell status strip using today's saved lessons or Kostanay BIL 08:30 bells */
    const liveSource = todayLessons.length
      ? todayLessons
      : KBIL.hubStore.BELLS.map(function (st, i) {
          return {
            num: i + 1,
            st: st,
            en: KBIL.addMin(st, KBIL.hubStore.LESSON_DUR),
            nm: tr('bellPeriod', { n: i + 1 }),
            rm: ''
          };
        });

    let liveHeadline = tr('statusDone');
    let liveSub = tr('statusDoneSub');
    let livePct = 100;
    for (let i = 0; i < liveSource.length; i++) {
      const L = liveSource[i];
      const s = KBIL.t2m(L.st);
      const e = KBIL.t2m(L.en);
      if (nowM >= s && nowM < e) {
        liveHeadline = tr('statusNow') + L.nm + (L.rm ? (' · ' + tr('roomPrefix') + L.rm) : '');
        liveSub = tr('statusNowSub', { n: L.num, st: L.st, en: L.en, m: (e - nowM) });
        livePct = Math.round(((nowM - s) / Math.max(1, e - s)) * 100);
        break;
      } else if (nowM < s) {
        liveHeadline = (i === 0 ? tr('statusBefore') : tr('statusBreak')) + L.nm;
        liveSub = tr('statusStartAt', { st: L.st }) + (L.rm ? (' · ' + tr('roomPrefix') + L.rm) : '');
        livePct = i === 0 ? 0 : 100;
        break;
      }
    }

    /* Pre-fill form for Add or Edit */
    const editObj = (editingLessonIdx !== null && dayLessons[editingLessonIdx]) ? dayLessons[editingLessonIdx] : null;
    const usedNums = {};
    dayLessons.forEach(function (l) { usedNums[Number(l.num)] = true; });
    let nextNum = 1;
    while (nextNum < 8 && usedNums[nextNum]) nextNum++;
    const formNum = editObj ? (Number(editObj.num) || 1) : nextNum;
    const defaultSlot = KBIL.hubStore.bellSlot(formNum);
    const formSt = editObj ? editObj.st : defaultSlot.st;
    const formEn = editObj ? editObj.en : defaultSlot.en;
    const formNm = editObj ? editObj.nm : '';
    const formRm = editObj ? editObj.rm : '';

    const isViewingToday = selDay === todayDw;
    const dayRows = [];
    dayLessons.forEach(function (l, idx) {
      const s = KBIL.t2m(l.st), e = KBIL.t2m(l.en);
      const isNow = isViewingToday && nowM >= s && nowM < e;
      const hasHw = activeHwSubjects[String(l.nm || '').toLowerCase()];

      dayRows.push(
        '<div class="lesson-row' + (isNow ? ' is-now' : '') + '">' +
          '<div style="display:flex;align-items:center;gap:12px;min-width:0;flex:1">' +
            '<span class="lesson-num">' + (l.num || (idx + 1)) + '</span>' +
            '<div style="min-width:0;flex:1">' +
              '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">' +
                '<strong style="font-size:0.92rem;color:var(--ink-strong)">' + KBIL.esc(l.nm) + '</strong>' +
                (hasHw ? '<span class="badge badge-sand" style="font-size:0.68rem;padding:2px 7px">' + KBIL.esc(tr('hasHwBadge')) + '</span>' : '') +
              '</div>' +
              '<span style="font-size:0.78rem;color:var(--ink-muted)">' + KBIL.esc(l.rm ? (tr('roomPrefix') + l.rm) : tr('roomNone')) + '</span>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:6px;flex-shrink:0">' +
            '<span class="mono" style="font-size:0.82rem;font-weight:700;color:var(--ink-body);margin-right:4px">' + KBIL.esc(l.st) + '–' + KBIL.esc(l.en) + '</span>' +
            '<button type="button" class="icon-btn no-print" style="width:32px;height:32px" data-edit-lesson="' + idx + '" title="' + KBIL.esc(tr('editLesson')) + '" aria-label="' + KBIL.esc(tr('editLesson')) + '">' + icon('edit') + '</button>' +
            '<button type="button" class="icon-btn no-print" style="width:32px;height:32px" data-del-lesson="' + idx + '" title="' + KBIL.esc(tr('delLesson')) + '" aria-label="' + KBIL.esc(tr('delLesson')) + '">' + icon('trash') + '</button>' +
          '</div>' +
        '</div>'
      );
      if (idx < dayLessons.length - 1) {
        const brk = KBIL.t2m(dayLessons[idx + 1].st) - KBIL.t2m(l.en);
        if (brk > 0 && brk <= 45) {
          dayRows.push('<div class="break-divider">' + KBIL.esc(tr('breakMin', { m: brk })) + '</div>');
        }
      }
    });

    const subjOptions = (ws.subjects || []).map(function (s) {
      return '<option value="' + KBIL.esc(s.name) + '"></option>';
    }).join('');

    const bellsRefHtml =
      '<div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">' +
        '<div style="font-size:0.76rem;font-weight:700;color:var(--ink-muted);margin-bottom:8px;text-align:left">' + KBIL.esc(tr('bellsRefTitle')) + '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:6px">' +
          KBIL.hubStore.BELLS.map(function (st, i) {
            const en = KBIL.addMin(st, KBIL.hubStore.LESSON_DUR);
            const isNowBell = nowM >= KBIL.t2m(st) && nowM < KBIL.t2m(en);
            return '<div class="mono" style="padding:6px 10px;border-radius:var(--rad-xs);font-size:0.76rem;border:1px solid ' + (isNowBell ? 'var(--brand)' : 'var(--border)') + ';background:' + (isNowBell ? 'var(--pastel-sky-bg)' : 'var(--bg-canvas)') + ';color:var(--ink-body);display:flex;justify-content:space-between;gap:6px">' +
              '<strong style="color:var(--ink-strong)">' + (i + 1) + '.</strong>' +
              '<span>' + st + '–' + en + '</span>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>';

    return (
      '<div class="sched-single-panel">' +
        /* Compact Live 08:30 Bell Status Strip */
        '<div class="sched-status-strip" id="hub-live-bell-strip">' +
          '<div style="flex:1;min-width:200px">' +
            '<strong style="display:block;font-size:0.94rem;color:var(--ink-strong)">' + KBIL.esc(liveHeadline) + '</strong>' +
            '<span style="font-size:0.8rem;color:var(--ink-muted)">' + KBIL.esc(liveSub) + '</span>' +
            '<div class="progress-track" style="margin-top:8px"><div class="progress-fill" style="width:' + livePct + '%"></div></div>' +
          '</div>' +
          '<span class="badge badge-sky mono">08:30–15:30</span>' +
        '</div>' +

        /* Unified Day Header + Add Lesson Button */
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">' +
          '<div>' +
            '<span class="kicker">' + KBIL.esc(tr('schedKicker')) + '</span>' +
            '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:3px">' +
              '<h2 style="font-size:1.15rem;margin:0">' + KBIL.esc((DAY_FULL[lang] || DAY_FULL.ru)[Number(selDay)]) + '</h2>' +
              (isViewingToday ? '<span class="badge badge-mint" style="font-size:0.72rem">' + KBIL.esc(tr('todayTag')) + '</span>' : '') +
            '</div>' +
          '</div>' +
          '<button type="button" class="btn btn-primary btn-sm no-print" id="hub-add-lesson-btn">' + icon('plus') + '<span>' + KBIL.esc(tr('btnAddLesson')) + '</span></button>' +
        '</div>' +

        /* Mon–Sat Day Tabs (defaults to today with visual dot/badge) */
        '<div class="day-tabs">' +
          [1, 2, 3, 4, 5, 6].map(function (d) {
            const ds = String(d);
            const cnt = ((ws.tt && ws.tt[ds]) || []).length;
            const isTod = ds === todayDw;
            return '<button type="button" class="day-tab' + (ds === selDay ? ' active' : '') + (isTod ? ' is-today' : '') + '" data-sel-day="' + d + '">' +
              '<span style="display:inline-flex;align-items:center;gap:4px">' +
                KBIL.esc((DAY_SHORT[lang] || DAY_SHORT.ru)[d]) +
                (isTod ? '<span class="day-today-dot" title="' + KBIL.esc(tr('todayTag')) + '"></span>' : '') +
              '</span>' +
              '<small class="mono" style="font-size:0.68rem;opacity:0.82">' + cnt + ' ' + KBIL.esc(tr('lessonShort')) + '</small>' +
            '</button>';
          }).join('') +
        '</div>' +

        /* Inline Add / Edit Lesson Form */
        '<div id="add-lesson-inline" style="display:' + (showAddLesson ? 'block' : 'none') + ';margin-bottom:14px" class="panel-subtle no-print">' +
          '<div style="font-size:0.82rem;font-weight:700;color:var(--ink-strong);margin-bottom:10px">' +
            KBIL.esc(editObj ? tr('editLessonTitle') : tr('addLessonTitle')) +
          '</div>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;align-items:end">' +
            '<div class="field">' +
              '<label for="nl-num">' + KBIL.esc(tr('lblLessonNum')) + '</label>' +
              '<select id="nl-num" class="select mono">' +
                KBIL.hubStore.BELLS.map(function (st, idx) {
                  const n = idx + 1;
                  const en = KBIL.addMin(st, KBIL.hubStore.LESSON_DUR);
                  return '<option value="' + n + '"' + (n === formNum ? ' selected' : '') + '>' + n + ' (' + st + '–' + en + ')</option>';
                }).join('') +
              '</select>' +
            '</div>' +
            '<div class="field" style="grid-column:span 2">' +
              '<label for="nl-name">' + KBIL.esc(tr('lblSubject')) + '</label>' +
              '<input id="nl-name" class="input" list="hub-subj-dl" placeholder="Алгебра / Physics / Химия" value="' + KBIL.esc(formNm) + '">' +
              '<datalist id="hub-subj-dl">' + subjOptions + '</datalist>' +
            '</div>' +
            '<div class="field">' +
              '<label for="nl-st">' + KBIL.esc(tr('lblStart')) + '</label>' +
              '<input id="nl-st" class="input mono" value="' + KBIL.esc(formSt) + '">' +
            '</div>' +
            '<div class="field">' +
              '<label for="nl-en">' + KBIL.esc(tr('lblEnd')) + '</label>' +
              '<input id="nl-en" class="input mono" value="' + KBIL.esc(formEn) + '">' +
            '</div>' +
            '<div class="field">' +
              '<label for="nl-rm">' + KBIL.esc(tr('lblRoom')) + '</label>' +
              '<input id="nl-rm" class="input mono" placeholder="204" value="' + KBIL.esc(formRm) + '">' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px">' +
            '<button type="button" class="btn btn-outline btn-sm" id="nl-cancel-btn">' + KBIL.esc(tr('btnCancel')) + '</button>' +
            '<button type="button" class="btn btn-primary btn-sm" id="nl-save-btn">' + KBIL.esc(tr('btnSave')) + '</button>' +
          '</div>' +
        '</div>' +

        /* Selected Day Lessons OR Honest Empty State + 08:30 Bells Reference */
        (dayRows.length
          ? '<div class="lesson-list">' + dayRows.join('') + '</div>'
          : '<div class="panel-subtle" style="text-align:center;padding:24px 18px">' +
              '<strong style="display:block;color:var(--ink-strong);font-size:0.94rem">' + KBIL.esc(tr('emptyDayTitle')) + '</strong>' +
              '<p style="font-size:0.84rem;color:var(--ink-muted);margin:6px auto 14px;max-width:54ch">' + KBIL.esc(tr('emptyDaySub')) + '</p>' +
              '<button type="button" class="btn btn-pastel btn-sm no-print" data-open-add-lesson>' + icon('plus') + '<span>' + KBIL.esc(tr('btnAddLesson')) + '</span></button>' +
              bellsRefHtml +
            '</div>') +
      '</div>'
    );
  }

  /* ========================================================================
     TAB 2: GRADES & CALCULATOR (25% FO + 25% BJB + 50% TJB)
     Smooth in-place slider updates (ZERO DOM rebuild on range input!)
     ======================================================================== */
  function updateGpaBarInPlace(ws) {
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

    const gpaEl = document.getElementById('hub-gpa-val');
    const ringEl = document.getElementById('hub-gpa-ring');
    const avgEl = document.getElementById('hub-avg-pct');
    const c5El = document.getElementById('hub-cnt-5');
    const c4El = document.getElementById('hub-cnt-4');
    const c3El = document.getElementById('hub-cnt-3');

    if (gpaEl) gpaEl.textContent = gpa;
    if (ringEl) ringEl.setAttribute('stroke-dasharray', dash + ' ' + circ);
    if (avgEl) avgEl.textContent = avgPct;
    if (c5El) c5El.textContent = String(c5);
    if (c4El) c4El.textContent = String(c4);
    if (c3El) c3El.textContent = String(c3);
  }

  function updateSubjectCardInPlace(ws, sid) {
    const card = document.querySelector('[data-subj-card="' + sid + '"]');
    if (!card) return;
    const subj = (ws.subjects || []).find(function (x) { return x.id === sid; });
    if (!subj) return;

    const qData = (subj.q && subj.q[selQuarter]) ? subj.q[selQuarter] : { fo: [], bjb: null, tjb: null };
    const real = KBIL.hubStore.calcSubjectQuarter(qData, null);
    const calc = KBIL.hubStore.calcSubjectQuarter(qData, sims[sid] || null);
    const hasPct = calc.pct !== null;
    const g = calc.grade;
    const diff = (hasPct && real.pct !== null) ? (calc.pct - real.pct) : 0;
    const need4Txt = formatNeed(calc.needTjb4, calc.tjbMax);
    const need5Txt = formatNeed(calc.needTjb5, calc.tjbMax);

    const summaryEl = card.querySelector('[data-card-summary]');
    if (summaryEl) {
      summaryEl.textContent = (calc.hasFo || calc.hasBjb || calc.hasTjb)
        ? ('ФО: ' + calc.foCount + ' · БЖБ: ' + (calc.hasBjb ? (calc.bjbVal + '/' + calc.bjbMax) : '—') + ' · ТЖБ: ' + (calc.hasTjb ? (calc.tjbVal + '/' + calc.tjbMax) : '—'))
        : tr('noMarksYet');
    }

    const pctEl = card.querySelector('[data-card-pct]');
    if (pctEl) pctEl.textContent = hasPct ? (calc.pct.toFixed(1) + '%') : '—';

    const diffEl = card.querySelector('[data-card-diff]');
    if (diffEl) {
      if (Math.abs(diff) > 0.05) {
        diffEl.className = 'mono';
        diffEl.style.fontSize = '0.74rem';
        diffEl.style.fontWeight = '700';
        diffEl.style.color = diff > 0 ? 'var(--pastel-mint-ink)' : 'var(--pastel-rose-ink)';
        diffEl.textContent = (diff > 0 ? '+' : '') + diff.toFixed(1) + '%';
      } else {
        diffEl.className = '';
        diffEl.style.fontSize = '0.73rem';
        diffEl.style.fontWeight = '500';
        diffEl.style.color = 'var(--ink-muted)';
        diffEl.textContent = tr('need5Prefix') + need5Txt;
      }
    }

    const gradeEl = card.querySelector('[data-card-grade]');
    if (gradeEl) {
      gradeEl.className = 'grade-box ' + (g ? ('grade-' + g) : 'badge-slate');
      gradeEl.textContent = g ? String(g) : '—';
      const prev = lastGrade[sid];
      if (g === 5 && prev !== undefined && prev !== null && prev < 5) {
        celebrateGradeFive(gradeEl);
      }
      lastGrade[sid] = g;
    }

    const foAvgEl = card.querySelector('[data-card-fo-avg]');
    if (foAvgEl) foAvgEl.textContent = calc.hasFo ? calc.foAvg.toFixed(1) : '—';

    const bjbLbl = card.querySelector('[data-bjb-label]');
    if (bjbLbl) bjbLbl.textContent = calc.bjbVal + ' / ' + calc.bjbMax;

    const tjbLbl = card.querySelector('[data-tjb-label]');
    if (tjbLbl) tjbLbl.textContent = calc.tjbVal + ' / ' + calc.tjbMax;

    const simOut = card.querySelector('[data-calc-sim]');
    if (simOut) simOut.textContent = hasPct ? (calc.pct.toFixed(1) + '% («' + g + '»)') : '—';

    const need4El = card.querySelector('[data-calc-need4]');
    if (need4El) need4El.textContent = tr('need4Prefix') + need4Txt;

    const need5El = card.querySelector('[data-calc-need5]');
    if (need5El) need5El.textContent = tr('need5Prefix') + need5Txt;

    updateGpaBarInPlace(ws);
  }

  function renderGradesSection(ws) {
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
      if (subjFilter === 'near') {
        return s.calc.pct !== null && s.calc.grade < 5 && ((s.calc.pct >= 79.5 && s.calc.pct < 84.5) || (s.calc.pct >= 59.5 && s.calc.pct < 64.5));
      }
      if (subjFilter === 'five') return s.calc.grade === 5;
      if (subjFilter === 'below5') return s.calc.grade !== null && s.calc.grade < 5;
      return true;
    });

    const subjectsHtml = filteredSubjects.map(function (s) {
      const g = s.calc.grade;
      lastGrade[s.id] = g;
      const hasPct = s.calc.pct !== null;
      const diff = (hasPct && s.real.pct !== null) ? (s.calc.pct - s.real.pct) : 0;
      const mode = openDrawer[s.id] || null;
      const simObj = sims[s.id] || { addFo: [] };
      const need5Txt = formatNeed(s.calc.needTjb5, s.calc.tjbMax);
      const need4Txt = formatNeed(s.calc.needTjb4, s.calc.tjbMax);

      const summaryLine = s.isYear
        ? tr('yearSummary')
        : (s.calc.hasFo || s.calc.hasBjb || s.calc.hasTjb
            ? ('ФО: ' + s.calc.foCount + ' · БЖБ: ' + (s.calc.hasBjb ? (s.calc.bjbVal + '/' + s.calc.bjbMax) : '—') + ' · ТЖБ: ' + (s.calc.hasTjb ? (s.calc.tjbVal + '/' + s.calc.tjbMax) : '—'))
            : tr('noMarksYet'));

      return '<article class="subj-card" data-subj-card="' + KBIL.esc(s.id) + '">' +
        '<div class="subj-card-body">' +
          '<div class="subj-top">' +
            '<div style="display:flex;align-items:center;gap:12px;min-width:0">' +
              '<span class="subj-monogram">' + KBIL.esc(s.mono) + '</span>' +
              '<div style="min-width:0">' +
                '<strong style="display:block;font-size:0.98rem;color:var(--ink-strong);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + KBIL.esc(s.name) + '</strong>' +
                '<span data-card-summary style="font-size:0.78rem;color:var(--ink-muted)">' + KBIL.esc(summaryLine) + '</span>' +
              '</div>' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:10px;flex-shrink:0">' +
              '<div style="text-align:right">' +
                '<strong class="mono" data-card-pct style="display:block;font-size:1.05rem;color:var(--ink-strong)">' + (hasPct ? (s.calc.pct.toFixed(1) + '%') : '—') + '</strong>' +
                (Math.abs(diff) > 0.05
                  ? '<span class="mono" data-card-diff style="font-size:0.74rem;font-weight:700;color:' + (diff > 0 ? 'var(--pastel-mint-ink)' : 'var(--pastel-rose-ink)') + '">' + (diff > 0 ? '+' : '') + diff.toFixed(1) + '%</span>'
                  : (!s.isYear ? '<span data-card-diff style="font-size:0.73rem;color:var(--ink-muted)">' + KBIL.esc(tr('need5Prefix') + need5Txt) + '</span>' : '<span data-card-diff></span>')) +
              '</div>' +
              '<span class="grade-box ' + (g ? ('grade-' + g) : 'badge-slate') + '" data-card-grade>' + (g || '—') + '</span>' +
            '</div>' +
          '</div>' +

          '<div class="subj-metrics-row no-print">' +
            '<span class="mono" style="font-size:0.78rem;color:var(--ink-muted)">' +
              (!s.isYear ? (KBIL.esc(tr('foAvgLbl')) + ': <strong data-card-fo-avg>' + (s.calc.hasFo ? s.calc.foAvg.toFixed(1) : '—') + '</strong>/10') : KBIL.esc(tr('qYear'))) +
            '</span>' +
            '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">' +
              (!s.isYear ? (
                '<button type="button" class="btn btn-sm ' + (mode === 'marks' ? 'btn-primary' : 'btn-outline') + '" data-subj-drawer="' + KBIL.esc(s.id) + ':marks">' + KBIL.esc(tr('btnMarks')) + '</button>' +
                '<button type="button" class="btn btn-sm ' + (mode === 'calc' ? 'btn-primary' : 'btn-pastel') + '" data-subj-drawer="' + KBIL.esc(s.id) + ':calc">' + icon('calc') + '<span>' + KBIL.esc(tr('btnCalc')) + '</span></button>'
              ) : '') +
              '<button type="button" class="icon-btn" style="width:34px;height:34px" data-del-subj="' + KBIL.esc(s.id) + '" title="' + KBIL.esc(tr('delSubj')) + '" aria-label="' + KBIL.esc(tr('delSubj')) + '">' + icon('trash') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        /* Drawer 1: Real FO / BJB / TJB Marks & Dates */
        (mode === 'marks' && !s.isYear ? (
          '<div class="marks-drawer">' +
            '<div style="font-size:0.8rem;font-weight:700;color:var(--ink-strong)">' + KBIL.esc(tr('marksFoHead')) + '</div>' +
            '<div class="fo-chip-list">' +
              ((s.qData.fo || []).map(function (m, mIdx) {
                return '<span class="fo-mark-pill">' +
                  '<strong style="color:var(--brand)">' + m.v + '/10</strong>' +
                  '<span style="color:var(--ink-muted);font-weight:500">' + KBIL.esc(m.d || '') + (m.t ? (' · ' + KBIL.esc(m.t)) : '') + '</span>' +
                  '<button type="button" data-del-fo="' + KBIL.esc(s.id) + ':' + mIdx + '" style="border:0;background:none;color:var(--pastel-rose-ink);font-weight:800;padding:0 2px;cursor:pointer" aria-label="Delete">×</button>' +
                '</span>';
              }).join('') || '<span class="muted" style="font-size:0.8rem">' + KBIL.esc(tr('marksNoFo')) + '</span>') +
            '</div>' +

            '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">' +
              '<select class="select mono" id="add-fo-val-' + KBIL.esc(s.id) + '" style="width:94px;min-height:38px;padding:6px 10px">' +
                [10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map(function (v) { return '<option value="' + v + '">' + v + '/10</option>'; }).join('') +
              '</select>' +
              '<input class="input" id="add-fo-top-' + KBIL.esc(s.id) + '" style="flex:1 1 140px;min-height:38px;padding:6px 10px" placeholder="' + KBIL.esc(tr('marksTopicPh')) + '">' +
              '<button type="button" class="btn btn-primary btn-sm" data-save-real-fo="' + KBIL.esc(s.id) + '">' + KBIL.esc(tr('btnAddFo')) + '</button>' +
            '</div>' +

            '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-top:12px">' +
              '<div class="panel-subtle" style="padding:10px 12px">' +
                '<div style="font-size:0.75rem;font-weight:700;color:var(--ink-muted);margin-bottom:6px">' + KBIL.esc(tr('marksBjbHead')) + '</div>' +
                '<div style="display:flex;align-items:center;gap:6px">' +
                  '<input type="number" min="0" max="100" class="input mono" id="real-bjb-s-' + KBIL.esc(s.id) + '" style="min-height:36px;padding:4px 8px" placeholder="' + KBIL.esc(tr('marksScorePh')) + '" value="' + (s.qData.bjb ? s.qData.bjb.s : '') + '">' +
                  '<span class="mono" style="color:var(--ink-muted)">/</span>' +
                  '<input type="number" min="1" max="100" class="input mono" id="real-bjb-m-' + KBIL.esc(s.id) + '" style="min-height:36px;padding:4px 8px" placeholder="' + KBIL.esc(tr('marksMaxPh')) + '" value="' + (s.qData.bjb ? s.qData.bjb.m : 15) + '">' +
                '</div>' +
              '</div>' +
              '<div class="panel-subtle" style="padding:10px 12px">' +
                '<div style="font-size:0.75rem;font-weight:700;color:var(--ink-muted);margin-bottom:6px">' + KBIL.esc(tr('marksTjbHead')) + '</div>' +
                '<div style="display:flex;align-items:center;gap:6px">' +
                  '<input type="number" min="0" max="100" class="input mono" id="real-tjb-s-' + KBIL.esc(s.id) + '" style="min-height:36px;padding:4px 8px" placeholder="' + KBIL.esc(tr('marksScorePh')) + '" value="' + (s.qData.tjb ? s.qData.tjb.s : '') + '">' +
                  '<span class="mono" style="color:var(--ink-muted)">/</span>' +
                  '<input type="number" min="1" max="100" class="input mono" id="real-tjb-m-' + KBIL.esc(s.id) + '" style="min-height:36px;padding:4px 8px" placeholder="' + KBIL.esc(tr('marksMaxPh')) + '" value="' + (s.qData.tjb ? s.qData.tjb.m : 25) + '">' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div style="display:flex;justify-content:flex-end;margin-top:10px">' +
              '<button type="button" class="btn btn-pastel btn-sm" data-save-sum="' + KBIL.esc(s.id) + '">' + KBIL.esc(tr('btnSaveSum')) + '</button>' +
            '</div>' +
          '</div>'
        ) : '') +

        /* Drawer 2: Interactive 25% FO / 25% BJB / 50% TJB Calculator */
        (mode === 'calc' && !s.isYear ? (
          '<div class="calc-drawer">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px">' +
              '<span style="font-size:0.82rem;font-weight:700;color:var(--ink-strong)">' + KBIL.esc(tr('calcHead')) + '</span>' +
              '<button type="button" style="border:0;background:none;color:var(--pastel-rose-ink);font-size:0.78rem;font-weight:700;cursor:pointer" data-reset-sim="' + KBIL.esc(s.id) + '">' + KBIL.esc(tr('calcReset')) + '</button>' +
            '</div>' +

            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px">' +
              '<span style="font-size:0.8rem;color:var(--ink-muted)">' + KBIL.esc(tr('calcSimFo')) + '</span>' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
                [10, 9, 8, 7, 6].map(function (v) {
                  return '<button type="button" class="btn btn-pastel btn-sm" style="min-height:34px;padding:4px 10px" data-sim-fo="' + KBIL.esc(s.id) + ':' + v + '">+' + v + '</button>';
                }).join('') +
              '</div>' +
            '</div>' +

            ((simObj.addFo && simObj.addFo.length) ? (
              '<div class="fo-chip-list" style="margin-bottom:10px">' +
                simObj.addFo.map(function (v, idx) {
                  return '<button type="button" class="badge badge-sky mono" style="cursor:pointer" data-rm-sim-fo="' + KBIL.esc(s.id) + ':' + idx + '">+' + v + ' ×</button>';
                }).join('') +
              '</div>'
            ) : '') +

            '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px">' +
              '<div>' +
                '<div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:700;color:var(--ink-body);margin-bottom:4px">' +
                  '<span>' + KBIL.esc(tr('calcBjb')) + '</span>' +
                  '<span class="mono" data-bjb-label>' + s.calc.bjbVal + ' / ' + s.calc.bjbMax + '</span>' +
                '</div>' +
                '<input type="range" class="range-slider" min="0" max="' + s.calc.bjbMax + '" value="' + s.calc.bjbVal + '" data-sim-bjb="' + KBIL.esc(s.id) + '">' +
              '</div>' +
              '<div>' +
                '<div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:700;color:var(--ink-body);margin-bottom:4px">' +
                  '<span>' + KBIL.esc(tr('calcTjb')) + '</span>' +
                  '<span class="mono" data-tjb-label>' + s.calc.tjbVal + ' / ' + s.calc.tjbMax + '</span>' +
                '</div>' +
                '<input type="range" class="range-slider" min="0" max="' + s.calc.tjbMax + '" value="' + s.calc.tjbVal + '" data-sim-tjb="' + KBIL.esc(s.id) + '">' +
              '</div>' +
            '</div>' +

            '<div style="margin-top:12px;padding:10px 12px;border-radius:var(--rad-xs);background:var(--bg-surface);border:1px solid var(--border);font-size:0.8rem;display:flex;flex-direction:column;gap:6px">' +
              '<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;color:var(--ink-body)">' +
                '<span>' + KBIL.esc(tr('calcReal')) + ' <strong class="mono" data-calc-real>' + (s.real.pct !== null ? (s.real.pct.toFixed(1) + '%') : '—') + '</strong></span>' +
                '<span>' + KBIL.esc(tr('calcSim')) + ' <strong class="mono" data-calc-sim style="color:var(--brand)">' + (hasPct ? (s.calc.pct.toFixed(1) + '% («' + g + '»)') : '—') + '</strong></span>' +
              '</div>' +
              '<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border)">' +
                '<span class="mono" data-calc-need4 style="color:var(--pastel-sky-ink);font-weight:700">' + KBIL.esc(tr('need4Prefix') + need4Txt) + '</span>' +
                '<span class="mono" data-calc-need5 style="color:var(--pastel-mint-ink);font-weight:700">' + KBIL.esc(tr('need5Prefix') + need5Txt) + '</span>' +
              '</div>' +
            '</div>' +
          '</div>'
        ) : '') +
      '</article>';
    }).join('');

    const qButtons = [
      ['1', '1' + tr('qLabel')],
      ['2', '2' + tr('qLabel')],
      ['3', '3' + tr('qLabel')],
      ['4', '4' + tr('qLabel')],
      ['all', tr('qYear')]
    ];

    return (
      '<div id="grades-section">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:16px">' +
          '<div>' +
            '<span class="kicker">' + KBIL.esc(tr('gradesKicker')) + '</span>' +
            '<h2 style="font-size:1.18rem;margin-top:4px">' + KBIL.esc(tr('gradesTitle')) + '</h2>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
            '<div class="quarter-strip" role="group" aria-label="Quarter switcher">' +
              qButtons.map(function (pair) {
                return '<button type="button" class="q-btn' + (selQuarter === pair[0] ? ' active' : '') + '" data-q-sel="' + pair[0] + '">' + KBIL.esc(pair[1]) + '</button>';
              }).join('') +
            '</div>' +
            '<button type="button" class="btn btn-primary btn-sm no-print" id="hub-add-subj-btn">' + icon('plus') + '<span>' + KBIL.esc(tr('btnAddSubj')) + '</span></button>' +
          '</div>' +
        '</div>' +

        /* Inline Add Subject Form */
        '<div id="add-subj-inline" class="panel-subtle no-print" style="display:' + (showAddSubject ? 'block' : 'none') + ';margin-bottom:16px">' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;align-items:end">' +
            '<div class="field" style="grid-column:span 2">' +
              '<label for="ns-name">' + KBIL.esc(tr('lblSubject')) + '</label>' +
              '<input id="ns-name" class="input" placeholder="' + KBIL.esc(tr('nsNamePh')) + '">' +
            '</div>' +
            '<div class="field">' +
              '<label for="ns-fo">' + KBIL.esc(tr('nsFoPh')) + '</label>' +
              '<input id="ns-fo" type="number" min="1" max="10" class="input mono" placeholder="9">' +
            '</div>' +
            '<div class="field">' +
              '<label for="ns-bjb">' + KBIL.esc(tr('nsBjbPh')) + ' (/15)</label>' +
              '<input id="ns-bjb" type="number" min="0" max="30" class="input mono" placeholder="13">' +
            '</div>' +
            '<div class="field">' +
              '<label for="ns-tjb">' + KBIL.esc(tr('nsTjbPh')) + ' (/25)</label>' +
              '<input id="ns-tjb" type="number" min="0" max="50" class="input mono" placeholder="21">' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px">' +
            '<button type="button" class="btn btn-outline btn-sm" id="ns-cancel-btn">' + KBIL.esc(tr('btnCancel')) + '</button>' +
            '<button type="button" class="btn btn-primary btn-sm" id="ns-save-btn">' + KBIL.esc(tr('btnSave')) + '</button>' +
          '</div>' +
        '</div>' +

        /* Compact GPA & Grade Count Bar */
        '<div class="gpa-summary-bar">' +
          '<div style="display:flex;align-items:center;gap:14px">' +
            '<div style="position:relative;width:64px;height:64px;flex-shrink:0">' +
              '<svg width="64" height="64" viewBox="0 0 64 64">' +
                '<circle cx="32" cy="32" r="26" fill="none" stroke="var(--bg-subtle)" stroke-width="6"/>' +
                '<circle id="hub-gpa-ring" cx="32" cy="32" r="26" fill="none" stroke="var(--brand)" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + dash + ' ' + circ + '" transform="rotate(-90 32 32)"/>' +
              '</svg>' +
              '<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1">' +
                '<strong class="mono" id="hub-gpa-val" style="font-size:0.92rem;color:var(--ink-strong)">' + gpa + '</strong>' +
                '<span class="mono" style="font-size:0.62rem;color:var(--ink-muted)">GPA</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<div style="font-size:0.78rem;font-weight:700;color:var(--ink-muted)">' + KBIL.esc(tr('avgTitle')) + ' (' + KBIL.esc(selQuarter === 'all' ? tr('qYear') : tr('qFull', { q: selQuarter })) + ')</div>' +
              '<div class="mono" id="hub-avg-pct" style="font-size:1.7rem;font-weight:800;color:var(--ink-strong);line-height:1.15">' + avgPct + '</div>' +
              '<div style="font-size:0.78rem;color:var(--ink-muted)">' + KBIL.esc(tr('subjCountLbl', { n: allSubjects.length })) + '</div>' +
            '</div>' +
          '</div>' +
          '<div></div>' +
          '<div class="dist-pills">' +
            '<div class="dist-box grade-5"><strong class="mono" id="hub-cnt-5" style="font-size:1.1rem;display:block">' + c5 + '</strong><span style="font-size:0.74rem">' + KBIL.esc(tr('dist5')) + '</span></div>' +
            '<div class="dist-box grade-4"><strong class="mono" id="hub-cnt-4" style="font-size:1.1rem;display:block">' + c4 + '</strong><span style="font-size:0.74rem">' + KBIL.esc(tr('dist4')) + '</span></div>' +
            '<div class="dist-box grade-3"><strong class="mono" id="hub-cnt-3" style="font-size:1.1rem;display:block">' + c3 + '</strong><span style="font-size:0.74rem">' + KBIL.esc(tr('dist3')) + '</span></div>' +
          '</div>' +
        '</div>' +

        (allSubjects.length
          ? (
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px" class="no-print">' +
                '<input type="search" class="input" id="hub-subj-search" style="max-width:300px" placeholder="' + KBIL.esc(tr('searchPh')) + '" value="' + KBIL.esc(subjSearch) + '">' +
                '<div class="filter-bar">' +
                  [['all', tr('fltAll')], ['near', tr('fltNear')], ['five', tr('fltFive')], ['below5', tr('fltBelow5')]].map(function (f) {
                    return '<button type="button" class="chip' + (subjFilter === f[0] ? ' active' : '') + '" data-subj-filter="' + f[0] + '">' + KBIL.esc(f[1]) + '</button>';
                  }).join('') +
                '</div>' +
              '</div>' +
              (filteredSubjects.length
                ? '<div class="subjects-grid">' + subjectsHtml + '</div>'
                : '<div class="panel-subtle" style="text-align:center;color:var(--ink-muted)">' + KBIL.esc(tr('noSubjMatch')) + '</div>')
            )
          : (
              '<div class="panel" style="text-align:center;padding:32px 20px">' +
                '<strong style="display:block;font-size:0.98rem;color:var(--ink-strong)">' + KBIL.esc(tr('emptyGradesTitle')) + '</strong>' +
                '<p style="font-size:0.86rem;color:var(--ink-muted);margin:6px auto 16px;max-width:52ch">' + KBIL.esc(tr('emptyGradesSub')) + '</p>' +
                '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap" class="no-print">' +
                  '<button type="button" class="btn btn-primary btn-sm" data-open-add-subj>' + icon('plus') + '<span>' + KBIL.esc(tr('btnAddSubj')) + '</span></button>' +
                  '<button type="button" class="btn btn-outline btn-sm" data-open-import>' + icon('upload') + '<span>' + KBIL.esc(tr('btnImport')) + '</span></button>' +
                '</div>' +
              '</div>'
            )) +
      '</div>'
    );
  }

  /* ========================================================================
     TAB 3: BIL EXAMS (БТС 1–4, ҚБО 1–3, Cambridge PET & Turkish TSS)
     Smooth in-place slider updates
     ======================================================================== */
  function petLevelText(pct) {
    if (pct >= 90) return 'B2 (90%+)';
    if (pct >= 85) return 'B1 (85%+)';
    if (pct >= 70) return 'Pass (70%+)';
    if (pct >= 45) return 'A2 (45%+)';
    return 'Fail (<45%)';
  }

  function tssLevelText(pct) {
    if (pct >= 90) return 'Üstün Başarı (90%+)';
    if (pct >= 85) return 'Yüksek Başarı (85%+)';
    if (pct >= 70) return 'Sınavdan Geçti (70%+)';
    if (pct >= 45) return 'Orta Seviye (45%+)';
    return 'Başarısız (<45%)';
  }

  function getKboWeights() {
    const user = KBIL.auth && KBIL.auth.getUser ? KBIL.auth.getUser() : null;
    const effectiveGrade = kboGradeOverride !== null ? kboGradeOverride : (user ? Number(user.gradeNum) : 9);
    const isGrade7 = effectiveGrade === 7;
    return { isGrade7: isGrade7, w1: isGrade7 ? 0.20 : 0.30, w2: isGrade7 ? 0.40 : 0.35, w3: isGrade7 ? 0.40 : 0.35 };
  }

  function updateExamsInPlace(ws) {
    const ex = ws.exams || {};
    const btsVals = [ex.bts1, ex.bts2, ex.bts3, ex.bts4].map(Number).filter(function (v) { return v > 0; });
    const btsAvg = btsVals.length ? (btsVals.reduce(function (a, b) { return a + b; }, 0) / btsVals.length).toFixed(1) : '—';
    const btsAvgEl = document.getElementById('hub-bts-avg');
    if (btsAvgEl) btsAvgEl.textContent = btsAvg;

    ['bts1', 'bts2', 'bts3', 'bts4'].forEach(function (k) {
      const val = Number(ex[k]) || 0;
      const pass = val >= 50;
      const badge = document.querySelector('[data-bts-badge="' + k + '"]');
      if (badge) {
        badge.className = 'badge ' + (val === 0 ? 'badge-slate' : (pass ? 'badge-mint' : 'badge-rose')) + ' mono';
        badge.textContent = val === 0 ? tr('btsPending') : (val + '/100 · ' + (pass ? tr('btsPass') : tr('btsFail')));
      }
    });

    const kw = getKboWeights();
    const kboTotal = ((Number(ex.kbo1) || 0) * kw.w1 + (Number(ex.kbo2) || 0) * kw.w2 + (Number(ex.kbo3) || 0) * kw.w3).toFixed(1);
    const kboEl = document.getElementById('hub-kbo-total');
    if (kboEl) kboEl.textContent = kboTotal;
    ['kbo1', 'kbo2', 'kbo3'].forEach(function (k) {
      const valEl = document.querySelector('[data-kbo-val="' + k + '"]');
      if (valEl) valEl.textContent = (Number(ex[k]) || 0) + ' ' + tr('ptsUnit');
    });

    const p1 = Number(ex.petP1) || 0;
    const p2 = Number(ex.petP2) || 0;
    const petAvg = Math.min(100, Math.round((p1 * (5 / 6) + p2 * 1) / (11 / 6)));
    const p1El = document.getElementById('hub-pet-p1-val');
    const p2El = document.getElementById('hub-pet-p2-val');
    const petAvgEl = document.getElementById('hub-pet-avg');
    const petLvlEl = document.getElementById('hub-pet-lvl');
    if (p1El) p1El.textContent = p1 + '%';
    if (p2El) p2El.textContent = p2 + '%';
    if (petAvgEl) petAvgEl.textContent = petAvg + '%';
    if (petLvlEl) petLvlEl.textContent = petLevelText(petAvg);

    const tssVal = Number(ex.tss) || 0;
    const tssValEl = document.getElementById('hub-tss-val');
    const tssLvlEl = document.getElementById('hub-tss-lvl');
    if (tssValEl) tssValEl.textContent = tssVal + '%';
    if (tssLvlEl) tssLvlEl.textContent = tssLevelText(tssVal);
  }

  function renderExamsSection(ws) {
    const kw = getKboWeights();
    const ex = ws.exams || {};

    const btsVals = [ex.bts1, ex.bts2, ex.bts3, ex.bts4].map(Number).filter(function (v) { return v > 0; });
    const btsAvg = btsVals.length ? (btsVals.reduce(function (a, b) { return a + b; }, 0) / btsVals.length).toFixed(1) : '—';
    const kboTotal = ((Number(ex.kbo1) || 0) * kw.w1 + (Number(ex.kbo2) || 0) * kw.w2 + (Number(ex.kbo3) || 0) * kw.w3).toFixed(1);

    const p1 = Number(ex.petP1) || 0;
    const p2 = Number(ex.petP2) || 0;
    const petAvg = Math.min(100, Math.round((p1 * (5 / 6) + p2 * 1) / (11 / 6)));
    const tssVal = Number(ex.tss) || 0;

    return (
      '<div class="exams-calc-grid">' +
        /* 1. BTS 1-4 */
        '<div class="panel">' +
          '<span class="badge badge-sky mono">' + KBIL.esc(tr('btsKicker')) + '</span>' +
          '<h2 style="font-size:1.08rem;margin-top:10px">' + KBIL.esc(tr('btsTitle')) + '</h2>' +
          '<p style="font-size:0.83rem;color:var(--ink-muted);margin-top:4px;margin-bottom:14px">' + KBIL.esc(tr('btsDesc')) + '</p>' +
          '<div class="panel-subtle" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">' +
            '<span style="font-size:0.8rem;color:var(--ink-muted)">' + KBIL.esc(tr('btsAvg')) + '</span>' +
            '<strong class="mono" id="hub-bts-avg" style="font-size:1.35rem;color:var(--ink-strong)">' + btsAvg + '</strong>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:12px">' +
            [['bts1', 'БТС-1'], ['bts2', 'БТС-2'], ['bts3', 'БТС-3'], ['bts4', 'БТС-4']].map(function (it) {
              const val = Number(ex[it[0]]) || 0;
              const pass = val >= 50;
              return '<div>' +
                '<div style="display:flex;justify-content:space-between;align-items:center;font-size:0.84rem;margin-bottom:4px">' +
                  '<strong>' + it[1] + '</strong>' +
                  '<span class="badge ' + (val === 0 ? 'badge-slate' : (pass ? 'badge-mint' : 'badge-rose')) + ' mono" data-bts-badge="' + it[0] + '">' +
                    (val === 0 ? KBIL.esc(tr('btsPending')) : (val + '/100 · ' + KBIL.esc(pass ? tr('btsPass') : tr('btsFail')))) +
                  '</span>' +
                '</div>' +
                '<input type="range" class="range-slider" min="0" max="100" value="' + val + '" data-exam-rng="' + it[0] + '">' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +

        /* 2. KBO 1-3 Weighted Calculator */
        '<div class="panel">' +
          '<span class="badge badge-mint mono">' + KBIL.esc(tr('kboKicker')) + '</span>' +
          '<h2 style="font-size:1.08rem;margin-top:10px">' + KBIL.esc(tr('kboTitle')) + '</h2>' +
          '<p style="font-size:0.83rem;color:var(--ink-muted);margin-top:4px;margin-bottom:12px">' + KBIL.esc(tr('kboDesc')) + '</p>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px" class="no-print">' +
            '<button type="button" class="chip' + (kw.isGrade7 ? ' active' : '') + '" style="min-height:34px;padding:4px 12px;font-size:0.78rem" data-kbo-grade="7">' + KBIL.esc(tr('kboGrade7')) + '</button>' +
            '<button type="button" class="chip' + (!kw.isGrade7 ? ' active' : '') + '" style="min-height:34px;padding:4px 12px;font-size:0.78rem" data-kbo-grade="8">' + KBIL.esc(tr('kboGrade8')) + '</button>' +
          '</div>' +
          '<div class="panel-subtle" style="text-align:center;margin-bottom:14px">' +
            '<div style="font-size:0.76rem;color:var(--ink-muted)">' + KBIL.esc(tr('kboTotalLbl')) + '</div>' +
            '<strong class="mono" id="hub-kbo-total" style="font-size:2rem;color:var(--ink-strong)">' + kboTotal + '</strong>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:10px">' +
            [
              ['kbo1', 'ҚБО-1 (' + Math.round(kw.w1 * 100) + '%)'],
              ['kbo2', 'ҚБО-2 (' + Math.round(kw.w2 * 100) + '%)'],
              ['kbo3', 'ҚБО-3 (' + Math.round(kw.w3 * 100) + '%)']
            ].map(function (it) {
              const val = Number(ex[it[0]]) || 0;
              return '<div>' +
                '<div style="display:flex;justify-content:space-between;font-size:0.83rem;font-weight:600;margin-bottom:3px">' +
                  '<span>' + it[1] + '</span><span class="mono" data-kbo-val="' + it[0] + '">' + val + ' ' + KBIL.esc(tr('ptsUnit')) + '</span>' +
                '</div>' +
                '<input type="range" class="range-slider" min="0" max="100" value="' + val + '" data-exam-rng="' + it[0] + '">' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +

        /* 3. Cambridge PET & Turkish TSS */
        '<div class="panel">' +
          '<span class="badge badge-sand mono">' + KBIL.esc(tr('langKicker')) + '</span>' +
          '<h2 style="font-size:1.08rem;margin-top:10px">' + KBIL.esc(tr('langTitle')) + '</h2>' +
          '<p style="font-size:0.83rem;color:var(--ink-muted);margin-top:4px;margin-bottom:14px">' + KBIL.esc(tr('langDesc')) + '</p>' +

          '<div class="panel-subtle" style="margin-bottom:12px">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">' +
              '<strong style="font-size:0.88rem;color:var(--ink-strong)">Cambridge PET (<span id="hub-pet-avg" class="mono">' + petAvg + '%</span>)</strong>' +
              '<span class="badge badge-mint mono" id="hub-pet-lvl">' + petLevelText(petAvg) + '</span>' +
            '</div>' +
            '<div style="margin-top:8px;font-size:0.78rem;color:var(--ink-body)">' + KBIL.esc(tr('petPaper1')) + ': <strong class="mono" id="hub-pet-p1-val">' + p1 + '%</strong></div>' +
            '<input type="range" class="range-slider" min="0" max="100" value="' + p1 + '" data-exam-rng="petP1">' +
            '<div style="margin-top:6px;font-size:0.78rem;color:var(--ink-body)">' + KBIL.esc(tr('petPaper2')) + ': <strong class="mono" id="hub-pet-p2-val">' + p2 + '%</strong></div>' +
            '<input type="range" class="range-slider" min="0" max="100" value="' + p2 + '" data-exam-rng="petP2">' +
          '</div>' +

          '<div class="panel-subtle">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">' +
              '<strong style="font-size:0.88rem;color:var(--ink-strong)">Turkish TSS (<span id="hub-tss-val" class="mono">' + tssVal + '%</span>)</strong>' +
              '<span class="badge badge-sky mono" id="hub-tss-lvl">' + tssLevelText(tssVal) + '</span>' +
            '</div>' +
            '<input type="range" class="range-slider" style="margin-top:8px" min="0" max="100" value="' + tssVal + '" data-exam-rng="tss">' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     TAB 4: TASKS & POMODORO TIMER (Clean Homework & Deadlines + Simple Timer)
     ======================================================================== */
  function renderTasksSection(ws) {
    const allHw = ws.hw || [];
    const doneCnt = allHw.filter(function (h) { return h.done; }).length;
    const filteredHw = allHw.filter(function (h) {
      if (hwFilter === 'active') return !h.done;
      if (hwFilter === 'done') return h.done;
      return true;
    });

    const subjOptions = (ws.subjects || []).map(function (s) {
      return '<option value="' + KBIL.esc(s.name) + '"></option>';
    }).join('');

    const donePct = timerState.totalSec > 0 ? Math.round(((timerState.totalSec - timerState.leftSec) / timerState.totalSec) * 100) : 0;

    return (
      '<div class="sched-grid-layout" style="align-items:start">' +
        /* Homework & Deadlines List */
        '<div class="panel">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px">' +
            '<div>' +
              '<span class="kicker">' + KBIL.esc(tr('hwKicker')) + '</span>' +
              '<h2 style="font-size:1.15rem;margin-top:4px">' + KBIL.esc(tr('hwTitle')) + '</h2>' +
            '</div>' +
            (doneCnt > 0
              ? '<button type="button" class="btn btn-outline btn-sm no-print" id="hw-clear-done-btn">' + icon('trash') + '<span>' + KBIL.esc(tr('hwClearDone')) + '</span></button>'
              : '') +
          '</div>' +

          '<form id="hub-hw-form" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px" class="no-print">' +
            '<input id="hw-subj-inp" class="input" list="hw-subj-dl" style="flex:1 1 130px" placeholder="' + KBIL.esc(tr('hwSubjPh')) + '">' +
            '<datalist id="hw-subj-dl">' + subjOptions + '</datalist>' +
            '<input id="hw-txt-inp" class="input" style="flex:2 1 190px" required placeholder="' + KBIL.esc(tr('hwTxtPh')) + '">' +
            '<input id="hw-due-inp" class="input" style="flex:0 1 135px" placeholder="' + KBIL.esc(tr('hwDuePh')) + '">' +
            '<button type="submit" class="btn btn-primary">' + KBIL.esc(tr('hwAddBtn')) + '</button>' +
          '</form>' +

          '<div class="filter-bar no-print" style="margin-bottom:14px">' +
            [
              ['all', tr('hwAll') + ' (' + allHw.length + ')'],
              ['active', tr('hwActive') + ' (' + (allHw.length - doneCnt) + ')'],
              ['done', tr('hwDone') + ' (' + doneCnt + ')']
            ].map(function (f) {
              return '<button type="button" class="chip' + (hwFilter === f[0] ? ' active' : '') + '" data-hw-flt="' + f[0] + '">' + KBIL.esc(f[1]) + '</button>';
            }).join('') +
          '</div>' +

          '<div style="display:flex;flex-direction:column;gap:8px">' +
            (filteredHw.map(function (h) {
              return '<div class="task-row' + (h.done ? ' is-done' : '') + '">' +
                '<label style="display:flex;align-items:flex-start;gap:10px;cursor:pointer;flex:1">' +
                  '<input type="checkbox" data-hw-toggle="' + h.id + '"' + (h.done ? ' checked' : '') + ' style="width:18px;height:18px;margin-top:3px;accent-color:var(--brand)">' +
                  '<div>' +
                    '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px">' +
                      (h.subj ? '<span class="badge badge-sky" style="font-size:0.7rem">' + KBIL.esc(h.subj) + '</span>' : '') +
                      (h.due ? '<span class="badge badge-slate mono" style="font-size:0.68rem">' + KBIL.esc(h.due) + '</span>' : '') +
                    '</div>' +
                    '<div style="font-size:0.9rem;font-weight:600;color:var(--ink-strong);' + (h.done ? 'text-decoration:line-through' : '') + '">' + KBIL.esc(h.txt) + '</div>' +
                  '</div>' +
                '</label>' +
                '<button type="button" class="icon-btn no-print" style="width:32px;height:32px" data-hw-del="' + h.id + '" aria-label="Delete">' + icon('trash') + '</button>' +
              '</div>';
            }).join('') || '<div class="panel-subtle" style="text-align:center;color:var(--ink-muted)">' + KBIL.esc(tr('hwEmpty')) + '</div>') +
          '</div>' +
        '</div>' +

        /* Simple Pomodoro Focus Timer */
        '<div class="panel no-print">' +
          '<span class="kicker">' + KBIL.esc(tr('timerKicker')) + '</span>' +
          '<h2 style="font-size:1.12rem;margin-top:4px">' + KBIL.esc(tr('timerTitle')) + '</h2>' +
          '<p style="font-size:0.83rem;color:var(--ink-muted);margin:4px 0 14px">' + KBIL.esc(tr('timerDesc')) + '</p>' +

          '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">' +
            [[25, tr('timer25')], [50, tr('timer50')], [5, tr('timer5')]].map(function (p) {
              return '<button type="button" class="chip' + (timerState.presetMin === p[0] ? ' active' : '') + '" style="min-height:34px;padding:4px 12px;font-size:0.8rem" data-timer-preset="' + p[0] + '">' + KBIL.esc(p[1]) + '</button>';
            }).join('') +
          '</div>' +

          '<div class="panel-subtle" style="text-align:center;padding:22px 16px;margin-bottom:14px">' +
            '<div id="hub-timer-clock" class="mono" style="font-size:2.6rem;font-weight:800;letter-spacing:0.04em;color:var(--ink-strong);line-height:1.1">' + formatMMSS(timerState.leftSec) + '</div>' +
            '<div class="progress-track" style="margin-top:14px"><div id="hub-timer-bar" class="progress-fill" style="width:' + donePct + '%"></div></div>' +
          '</div>' +

          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">' +
            '<button type="button" class="btn btn-primary" style="flex:1" id="hub-timer-toggle">' + KBIL.esc(timerState.running ? tr('timerPause') : tr('timerStart')) + '</button>' +
            '<button type="button" class="btn btn-outline" id="hub-timer-reset">' + KBIL.esc(tr('timerReset')) + '</button>' +
          '</div>' +

          '<button type="button" class="btn btn-outline btn-sm" id="hub-timer-rain" style="width:100%">' +
            KBIL.esc(timerState.rainOn ? tr('timerRainOn') : tr('timerRainOff')) +
          '</button>' +
        '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     MAIN RENDER & EVENT BINDING
     ======================================================================== */
  function renderHub() {
    const mainMount = document.getElementById('hub-main-mount');
    if (!mainMount) return;
    const ws = KBIL.hubStore.load();

    syncStaticLabels();
    renderProfileAndNotice(ws);

    document.querySelectorAll('[data-hub-tab]').forEach(function (btn) {
      const tabVal = btn.getAttribute('data-hub-tab');
      const normTab = tabVal === 'hw' ? 'tasks' : tabVal;
      const isAct = normTab === activeSection;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });

    if (activeSection === 'schedule') mainMount.innerHTML = renderScheduleSection(ws);
    else if (activeSection === 'grades') mainMount.innerHTML = renderGradesSection(ws);
    else if (activeSection === 'exams') mainMount.innerHTML = renderExamsSection(ws);
    else mainMount.innerHTML = renderTasksSection(ws);

    bindHubEvents(ws, mainMount);
  }

  function bindHubEvents(ws, root) {
    /* Schedule: Day tabs & 08:30 lesson CRUD (Add + Edit + Delete) */
    root.querySelectorAll('[data-sel-day]').forEach(function (b) {
      b.onclick = function () {
        selDay = b.getAttribute('data-sel-day');
        editingLessonIdx = null;
        showAddLesson = false;
        renderHub();
      };
    });

    const addLsBtn = document.getElementById('hub-add-lesson-btn');
    if (addLsBtn) {
      addLsBtn.onclick = function () {
        if (editingLessonIdx !== null) {
          editingLessonIdx = null;
          showAddLesson = true;
        } else {
          showAddLesson = !showAddLesson;
        }
        renderHub();
        if (showAddLesson) {
          const nm = document.getElementById('nl-name');
          if (nm) nm.focus();
        }
      };
    }

    root.querySelectorAll('[data-open-add-lesson]').forEach(function (b) {
      b.onclick = function () {
        editingLessonIdx = null;
        showAddLesson = true;
        renderHub();
        const nm = document.getElementById('nl-name');
        if (nm) nm.focus();
      };
    });

    root.querySelectorAll('[data-edit-lesson]').forEach(function (b) {
      b.onclick = function () {
        editingLessonIdx = Number(b.getAttribute('data-edit-lesson'));
        showAddLesson = true;
        renderHub();
        const nm = document.getElementById('nl-name');
        if (nm) nm.focus();
      };
    });

    const nlCancel = document.getElementById('nl-cancel-btn');
    if (nlCancel) {
      nlCancel.onclick = function () {
        showAddLesson = false;
        editingLessonIdx = null;
        renderHub();
      };
    }

    const nlNum = document.getElementById('nl-num');
    if (nlNum) {
      nlNum.onchange = function () {
        const slot = KBIL.hubStore.bellSlot(nlNum.value);
        const stEl = document.getElementById('nl-st');
        const enEl = document.getElementById('nl-en');
        if (stEl) stEl.value = slot.st;
        if (enEl) enEl.value = slot.en;
      };
    }

    const saveLsBtn = document.getElementById('nl-save-btn');
    if (saveLsBtn) {
      saveLsBtn.onclick = function () {
        const nm = document.getElementById('nl-name').value.trim();
        if (!nm) return KBIL.toast && KBIL.toast(tr('toastNeedName'));
        const num = Number(document.getElementById('nl-num').value) || 1;
        const slot = KBIL.hubStore.bellSlot(num);
        const st = KBIL.parseHM(document.getElementById('nl-st').value) || slot.st;
        const en = KBIL.parseHM(document.getElementById('nl-en').value) || KBIL.addMin(st, KBIL.hubStore.LESSON_DUR);
        const rm = document.getElementById('nl-rm').value.trim();
        ws.tt[selDay] = ws.tt[selDay] || [];
        const entry = { num: num, st: st, en: en, nm: nm, rm: rm };
        const wasEdit = editingLessonIdx !== null && ws.tt[selDay][editingLessonIdx];
        if (wasEdit) ws.tt[selDay][editingLessonIdx] = entry;
        else ws.tt[selDay].push(entry);
        ws.tt[selDay].sort(function (a, b) { return KBIL.t2m(a.st) - KBIL.t2m(b.st); });
        KBIL.hubStore.save(ws);
        showAddLesson = false;
        editingLessonIdx = null;
        if (KBIL.toast) KBIL.toast(tr(wasEdit ? 'toastLessonUpdated' : 'toastLessonAdded'));
        renderHub();
      };
    }

    root.querySelectorAll('[data-del-lesson]').forEach(function (b) {
      b.onclick = function () {
        const idx = Number(b.getAttribute('data-del-lesson'));
        if (ws.tt[selDay]) {
          ws.tt[selDay].splice(idx, 1);
          editingLessonIdx = null;
          KBIL.hubStore.save(ws);
          renderHub();
        }
      };
    });

    /* Grades: Quarter switcher, Add/Delete Subject, Search & Filter */
    root.querySelectorAll('[data-q-sel]').forEach(function (b) {
      b.onclick = function () { selQuarter = b.getAttribute('data-q-sel'); renderHub(); };
    });

    const addSubjBtn = document.getElementById('hub-add-subj-btn');
    if (addSubjBtn) {
      addSubjBtn.onclick = function () {
        showAddSubject = !showAddSubject;
        renderHub();
        if (showAddSubject) {
          const inp = document.getElementById('ns-name');
          if (inp) inp.focus();
        }
      };
    }

    root.querySelectorAll('[data-open-add-subj]').forEach(function (b) {
      b.onclick = function () {
        showAddSubject = true;
        renderHub();
        const inp = document.getElementById('ns-name');
        if (inp) inp.focus();
      };
    });

    root.querySelectorAll('[data-open-import]').forEach(function (b) {
      b.onclick = openImportModal;
    });

    const nsCancel = document.getElementById('ns-cancel-btn');
    if (nsCancel) {
      nsCancel.onclick = function () { showAddSubject = false; renderHub(); };
    }

    const nsSave = document.getElementById('ns-save-btn');
    if (nsSave) {
      nsSave.onclick = function () {
        const name = document.getElementById('ns-name').value.trim();
        if (!name) return KBIL.toast && KBIL.toast(tr('toastNeedName'));
        const qKey = selQuarter === 'all' ? '2' : selQuarter;
        const foRaw = document.getElementById('ns-fo').value.trim();
        const bjbRaw = document.getElementById('ns-bjb').value.trim();
        const tjbRaw = document.getElementById('ns-tjb').value.trim();
        const todayStr = new Date().toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' });

        const qObj = {
          fo: foRaw !== '' ? [{ v: Math.max(1, Math.min(10, Number(foRaw))), d: todayStr, t: 'ФО' }] : [],
          bjb: bjbRaw !== '' ? { s: Math.max(0, Number(bjbRaw)), m: 15, d: todayStr } : null,
          tjb: tjbRaw !== '' ? { s: Math.max(0, Number(tjbRaw)), m: 25, d: todayStr } : null
        };
        const newSubj = { id: 'sub_' + Date.now(), name: name, q: {} };
        newSubj.q[qKey] = qObj;
        ws.subjects = ws.subjects || [];
        ws.subjects.push(newSubj);
        KBIL.hubStore.save(ws);
        showAddSubject = false;
        if (KBIL.toast) KBIL.toast(tr('toastSubjAdded'));
        renderHub();
      };
    }

    root.querySelectorAll('[data-del-subj]').forEach(function (b) {
      b.onclick = function () {
        const sid = b.getAttribute('data-del-subj');
        ws.subjects = (ws.subjects || []).filter(function (x) { return x.id !== sid; });
        delete sims[sid];
        delete openDrawer[sid];
        delete lastGrade[sid];
        KBIL.hubStore.save(ws);
        renderHub();
      };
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

    /* Subject drawer toggles (lowercase data-subj-drawer) */
    root.querySelectorAll('[data-subj-drawer]').forEach(function (b) {
      b.onclick = function () {
        const parts = b.getAttribute('data-subj-drawer').split(':');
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
        const tp = document.getElementById('add-fo-top-' + sid).value.trim() || 'ФО';
        const subj = ws.subjects.find(function (x) { return x.id === sid; });
        if (!subj) return;
        const todayStr = new Date().toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' });
        subj.q = subj.q || {};
        subj.q[selQuarter] = subj.q[selQuarter] || { fo: [], bjb: null, tjb: null };
        subj.q[selQuarter].fo.push({ v: v, d: todayStr, t: tp });
        KBIL.hubStore.save(ws);
        if (KBIL.toast) KBIL.toast(tr('toastFoSaved'));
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

    /* Real BJB & TJB save */
    root.querySelectorAll('[data-save-sum]').forEach(function (b) {
      b.onclick = function () {
        const sid = b.getAttribute('data-save-sum');
        const subj = ws.subjects.find(function (x) { return x.id === sid; });
        if (!subj) return;
        const bs = document.getElementById('real-bjb-s-' + sid).value.trim();
        const bm = Number(document.getElementById('real-bjb-m-' + sid).value) || 15;
        const ts = document.getElementById('real-tjb-s-' + sid).value.trim();
        const tm = Number(document.getElementById('real-tjb-m-' + sid).value) || 25;
        const todayStr = new Date().toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' });

        subj.q = subj.q || {};
        subj.q[selQuarter] = subj.q[selQuarter] || { fo: [], bjb: null, tjb: null };
        subj.q[selQuarter].bjb = bs !== '' ? { s: Math.max(0, Math.min(bm, Number(bs))), m: bm, d: todayStr } : null;
        subj.q[selQuarter].tjb = ts !== '' ? { s: Math.max(0, Math.min(tm, Number(ts))), m: tm, d: todayStr } : null;
        KBIL.hubStore.save(ws);
        if (KBIL.toast) KBIL.toast(tr('toastSumSaved'));
        renderHub();
      };
    });

    /* Interactive Grade Calculator: What-if FO buttons */
    root.querySelectorAll('[data-sim-fo]').forEach(function (b) {
      b.onclick = function () {
        const parts = b.getAttribute('data-sim-fo').split(':');
        const sid = parts[0], val = Number(parts[1]);
        sims[sid] = sims[sid] || { addFo: [] };
        sims[sid].addFo = (sims[sid].addFo || []).concat([val]);
        const prev = lastGrade[sid];
        renderHub();
        const card = document.querySelector('[data-subj-card="' + sid + '"]');
        const gradeEl = card && card.querySelector('[data-card-grade]');
        if (gradeEl && lastGrade[sid] === 5 && prev !== undefined && prev !== null && prev < 5) {
          celebrateGradeFive(gradeEl);
        }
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

    /* Smooth IN-PLACE Slider Updates — NEVER rebuild #hub-main-mount on input! */
    root.querySelectorAll('[data-sim-bjb]').forEach(function (rng) {
      const onSlide = function () {
        const sid = rng.getAttribute('data-sim-bjb');
        sims[sid] = sims[sid] || { addFo: [] };
        sims[sid].bjbVal = Number(rng.value);
        updateSubjectCardInPlace(ws, sid);
      };
      rng.oninput = onSlide;
      rng.onchange = onSlide;
    });

    root.querySelectorAll('[data-sim-tjb]').forEach(function (rng) {
      const onSlide = function () {
        const sid = rng.getAttribute('data-sim-tjb');
        sims[sid] = sims[sid] || { addFo: [] };
        sims[sid].tjbVal = Number(rng.value);
        updateSubjectCardInPlace(ws, sid);
      };
      rng.oninput = onSlide;
      rng.onchange = onSlide;
    });

    root.querySelectorAll('[data-reset-sim]').forEach(function (b) {
      b.onclick = function () {
        delete sims[b.getAttribute('data-reset-sim')];
        renderHub();
      };
    });

    /* BIL Exams Sliders (in-place!) & KBO Grade Weight Toggle */
    root.querySelectorAll('[data-kbo-grade]').forEach(function (b) {
      b.onclick = function () {
        kboGradeOverride = Number(b.getAttribute('data-kbo-grade'));
        renderHub();
      };
    });

    root.querySelectorAll('[data-exam-rng]').forEach(function (rng) {
      const onInput = function () {
        const key = rng.getAttribute('data-exam-rng');
        ws.exams = ws.exams || {};
        ws.exams[key] = Number(rng.value);
        updateExamsInPlace(ws);
      };
      const onChange = function () {
        onInput();
        KBIL.hubStore.save(ws);
      };
      rng.oninput = onInput;
      rng.onchange = onChange;
    });

    /* Tasks & Pomodoro Timer */
    const hwForm = document.getElementById('hub-hw-form');
    if (hwForm) {
      hwForm.onsubmit = function (e) {
        e.preventDefault();
        const txt = document.getElementById('hw-txt-inp').value.trim();
        if (!txt) return;
        const subj = document.getElementById('hw-subj-inp').value.trim();
        const dueEl = document.getElementById('hw-due-inp');
        const due = dueEl ? dueEl.value.trim() : '';
        ws.hw = ws.hw || [];
        ws.hw.unshift({ id: Date.now(), subj: subj, txt: txt, due: due, done: false });
        KBIL.hubStore.save(ws);
        if (KBIL.toast) KBIL.toast(tr('toastHwAdded'));
        renderHub();
      };
    }

    root.querySelectorAll('[data-hw-flt]').forEach(function (b) {
      b.onclick = function () { hwFilter = b.getAttribute('data-hw-flt'); renderHub(); };
    });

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

    const hwClearDone = document.getElementById('hw-clear-done-btn');
    if (hwClearDone) {
      hwClearDone.onclick = function () {
        ws.hw = (ws.hw || []).filter(function (h) { return !h.done; });
        KBIL.hubStore.save(ws);
        renderHub();
      };
    }

    root.querySelectorAll('[data-timer-preset]').forEach(function (b) {
      b.onclick = function () {
        setTimerPreset(Number(b.getAttribute('data-timer-preset')) || 25);
        root.querySelectorAll('[data-timer-preset]').forEach(function (x) {
          x.classList.toggle('active', Number(x.getAttribute('data-timer-preset')) === timerState.presetMin);
        });
      };
    });

    const tToggle = document.getElementById('hub-timer-toggle');
    if (tToggle) tToggle.onclick = toggleTimer;

    const tReset = document.getElementById('hub-timer-reset');
    if (tReset) {
      tReset.onclick = function () {
        stopTimerInterval();
        timerState.leftSec = timerState.totalSec;
        syncTimerDom();
      };
    }

    const tRain = document.getElementById('hub-timer-rain');
    if (tRain) {
      tRain.onclick = function () {
        const on = toggleRainSound();
        tRain.textContent = on ? tr('timerRainOn') : tr('timerRainOff');
      };
    }
  }

  function openImportModal() {
    const modal = document.getElementById('hub-import-modal');
    const ta = document.getElementById('hub-import-textarea');
    if (!modal || !ta) return;
    syncStaticLabels();
    ta.value = '';
    modal.classList.add('open');
    ta.focus();
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!document.getElementById('hub-main-mount')) return;

    if (location.hash === '#tab-grades' || location.hash === '#grades-section') activeSection = 'grades';
    else if (location.hash === '#tab-exams') activeSection = 'exams';
    else if (location.hash === '#tab-tasks' || location.hash === '#tab-hw') activeSection = 'tasks';
    else activeSection = 'schedule';

    document.querySelectorAll('[data-hub-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const val = btn.getAttribute('data-hub-tab');
        activeSection = val === 'hw' ? 'tasks' : val;
        renderHub();
      });
    });

    const impModal = document.getElementById('hub-import-modal');
    if (impModal) {
      impModal.addEventListener('click', function (e) {
        if (e.target === impModal) impModal.classList.remove('open');
      });

      const closeBtn = document.getElementById('hub-imp-close');
      if (closeBtn) closeBtn.onclick = function () { impModal.classList.remove('open'); };

      const copySnipBtn = document.getElementById('hub-copy-snippet');
      if (copySnipBtn) {
        copySnipBtn.onclick = function () {
          copyTextSafe(BILIMCLASS_SNIPPET).then(function () {
            if (KBIL.toast) KBIL.toast(tr('toastSnippetCopied'));
          });
        };
      }

      const expBtn = document.getElementById('hub-imp-export');
      if (expBtn) {
        expBtn.onclick = function () {
          const ta = document.getElementById('hub-import-textarea');
          if (ta) {
            ta.value = JSON.stringify(KBIL.hubStore.load(), null, 2);
            ta.select();
            if (KBIL.toast) KBIL.toast(tr('toastExportShown'));
          }
        };
      }

      const applyBtn = document.getElementById('hub-imp-apply');
      if (applyBtn) {
        applyBtn.onclick = function () {
          try {
            const ta = document.getElementById('hub-import-textarea');
            const cnt = KBIL.hubStore.importBilimJson(ta ? ta.value : '');
            sims = {};
            openDrawer = {};
            lastGrade = {};
            impModal.classList.remove('open');
            if (KBIL.toast) KBIL.toast(tr('toastImported', { n: cnt }));
            renderHub();
          } catch (err) {
            if (KBIL.toast) KBIL.toast(tr('toastJsonError'));
          }
        };
      }

      const clearBtn = document.getElementById('hub-imp-clear');
      if (clearBtn) {
        clearBtn.onclick = function () {
          KBIL.hubStore.clearAll();
          sims = {};
          openDrawer = {};
          lastGrade = {};
          editingLessonIdx = null;
          impModal.classList.remove('open');
          if (KBIL.toast) KBIL.toast(tr('toastCleared'));
          renderHub();
        };
      }
    }

    renderHub();
    window.addEventListener('kbil:authchange', function () {
      sims = {};
      openDrawer = {};
      lastGrade = {};
      kboGradeOverride = null;
      editingLessonIdx = null;
      renderHub();
    });
    window.addEventListener('kbil:langchange', renderHub);
  });
})();
