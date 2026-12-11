/* ==========================================================================
   Kostanay BIL — Authentic BIL Platform Data, Events, Exams & Sample Profiles
   Derived from bil.org.kz dashboard & exams_collections JSON.
   ========================================================================== */
(function () {
  'use strict';

  const KBIL = (window.KBIL = window.KBIL || {});

  /* Real Calendar Events from bil.org.kz screenshot + official exam schedule */
  KBIL.EVENTS = [
    {
      id: 'ev-kiot',
      start: '2026-11-25',
      end: '2026-12-15',
      tone: 'rose',
      tag: 'STEM / IT',
      title: { kz: 'KIOT advanced', ru: 'KIOT advanced', en: 'KIOT advanced (IoT & Robotics)' },
      rangeLabel: { kz: '25 қараша – 15 желтоқсан', ru: '25 ноября – 15 декабря', en: 'Nov 25 – Dec 15' },
      status: { kz: 'Қазір', ru: 'Сейчас', en: 'Active' }
    },
    {
      id: 'ev-ubt2',
      start: '2026-12-07',
      end: '2026-12-11',
      tone: 'sky',
      tag: 'ҰБТ / ЕНТ',
      title: { kz: '10 сыныптар Байқау ҰБТ-2 сынағы', ru: '10 сыныптар Байқау ҰБТ-2 сынағы (Пробное ЕНТ-2)', en: 'Grade 10 Mock UNT-2 Assessment' },
      rangeLabel: { kz: '7 – 11 желтоқсан', ru: '7 – 11 декабря', en: 'Dec 7 – 11' },
      status: { kz: 'Қазір', ru: 'Сейчас', en: 'Active' }
    },
    {
      id: 'ev-histweek',
      start: '2026-12-07',
      end: '2026-12-11',
      tone: 'mint',
      tag: 'Апталық',
      title: { kz: 'Тарих және География апталығы', ru: 'Тарих және География апталығы (Неделя истории и географии)', en: 'History & Geography Academic Week' },
      rangeLabel: { kz: '7 – 11 желтоқсан', ru: '7 – 11 декабря', en: 'Dec 7 – 11' },
      status: { kz: 'Қазір', ru: 'Сейчас', en: 'Active' }
    },
    {
      id: 'ev-fest',
      start: '2026-12-07',
      end: '2026-12-13',
      tone: 'sand',
      tag: 'Фестиваль',
      title: { kz: 'Тарихым тұғырым фестивалі (Астана)', ru: 'Тарихым тұғырым фестивалі (Астана)', en: 'Tarihym Tugyrym National Festival (Astana)' },
      rangeLabel: { kz: '7 – 13 желтоқсан', ru: '7 – 13 декабря', en: 'Dec 7 – 13' },
      status: { kz: 'Қазір', ru: 'Сейчас', en: 'Active' }
    },
    {
      id: 'ev-parents',
      start: '2026-12-12',
      end: '2026-12-12',
      tone: 'sky',
      tag: 'Форум',
      title: { kz: 'Республикалық ата-ана форумы', ru: 'Республикалық ата-ана форумы (Форум родителей БИЛ)', en: 'Republican BIL Parents Forum' },
      rangeLabel: { kz: '12 желтоқсан', ru: '12 декабря', en: 'Dec 12' },
      status: { kz: 'Ертең', ru: 'Скоро', en: 'Upcoming' }
    },
    {
      id: 'ev-kbo2',
      start: '2027-01-24',
      end: '2027-01-24',
      tone: 'mint',
      tag: 'ҚБО',
      title: { kz: 'ҚБО-2 · Қазақстан Білім Олимпиадасы', ru: 'ҚБО-2 · Казахстанская Билим Олимпиада (II этап)', en: 'KBO-2 · Kazakhstan Bilim Olympiad Round II' },
      rangeLabel: { kz: '24 қаңтар', ru: '24 января', en: 'Jan 24' },
      status: { kz: 'Жоспарда', ru: 'По графику', en: 'Scheduled' }
    },
    {
      id: 'ev-bts3',
      start: '2027-02-27',
      end: '2027-02-27',
      tone: 'sand',
      tag: 'БТС',
      title: { kz: 'БТС-3 · Білім Тексеру Сынағы', ru: 'БТС-3 · Білім Тексеру Сынағы (7–10 классы)', en: 'BTS-3 · Academic Benchmark Exam' },
      rangeLabel: { kz: '27 ақпан', ru: '27 февраля', en: 'Feb 27' },
      status: { kz: 'Жоспарда', ru: 'По графику', en: 'Scheduled' }
    }
  ];

  /* Real Official BIL Exam Collections from exams_collections/ API */
  KBIL.EXAM_REGISTRY = [
    {
      code: 'KBO',
      name: 'ҚБО-1',
      fullName: 'Қазақстан Білім Олимпиадасы · I кезең',
      date: '2026-11-28',
      tone: 'mint',
      grades: { kz: '7–11 сынып (барлық пән кодтары 0107–5311)', ru: '7–11 классы (коды предметов 0107–5311)', en: 'Grades 7–11 (subject codes 0107–5311)' },
      rules: { kz: 'Салмағы: 7-сынып — 20%, 8–11 сынып — 30%', ru: 'Вес этапа: 7 кл. — 20%, 8–11 кл. — 30%', en: 'Stage weight: Grade 7 — 20%, Grades 8–11 — 30%' }
    },
    {
      code: 'KBO',
      name: 'ҚБО-2',
      fullName: 'Қазақстан Білім Олимпиадасы · II кезең',
      date: '2026-01-24',
      tone: 'mint',
      grades: { kz: '7–11 сынып · Олимпиадалық резерв', ru: '7–11 классы · Олимпиадный резерв', en: 'Grades 7–11 · Olympiad Reserve' },
      rules: { kz: 'Салмағы: 7-сынып — 40%, 8–11 сынып — 35%', ru: 'Вес этапа: 7 кл. — 40%, 8–11 кл. — 35%', en: 'Stage weight: Grade 7 — 40%, Grades 8–11 — 35%' }
    },
    {
      code: 'KBO',
      name: 'ҚБО-3',
      fullName: 'Қазақстан Білім Олимпиадасы · III финал',
      date: '2026-04-11',
      tone: 'mint',
      grades: { kz: '7–11 сынып · Финалдық рейтинг', ru: '7–11 классы · Финальный рейтинг школ БИЛ', en: 'Grades 7–11 · National BIL School Ranking' },
      rules: { kz: 'Салмағы: 7-сынып — 40%, 8–11 сынып — 35%', ru: 'Вес этапа: 7 кл. — 40%, 8–11 кл. — 35%', en: 'Stage weight: Grade 7 — 40%, Grades 8–11 — 35%' }
    },
    {
      code: 'BTS',
      name: 'БТС-1',
      fullName: 'Білім Тексеру Сынағы · 1-тоқсан',
      date: '2026-10-15',
      tone: 'sky',
      grades: { kz: '7–10 сынып (Қазақ және Орыс топтары)', ru: '7–10 классы (Казахская и Русская группы)', en: 'Grades 7–10 (Kazakh & Russian tracks)' },
      rules: { kz: '100 балдық шкала · Өту шегі: 50% (мин. 4 балл/пән)', ru: '100-балльная шкала · Порог: 50% (мин. 4 балла/предмет)', en: '100-pt scale · Pass threshold: 50% (min 4 pts/subject)' }
    },
    {
      code: 'BTS',
      name: 'БТС-2',
      fullName: 'Білім Тексеру Сынағы · 2-тоқсан',
      date: '2025-12-11',
      tone: 'sky',
      grades: { kz: '7–10 сынып (кодтар 2071kz/ru – 2102kz/ru)', ru: '7–10 классы (коды 2071kz/ru – 2102kz/ru)', en: 'Grades 7–10 (codes 2071kz/ru – 2102kz/ru)' },
      rules: { kz: 'Өту шегі: 50% · Мектептік рейтинг есептеледі', ru: 'Порог прохождения: 50% · Входит в рейтинг лицеев', en: 'Pass threshold: 50% · Counts toward BIL network rating' }
    },
    {
      code: 'BTS',
      name: 'БТС-3',
      fullName: 'Білім Тексеру Сынағы · 3-тоқсан',
      date: '2026-02-27',
      tone: 'sky',
      grades: { kz: '7–10 сынып (кодтар 3071kz/ru – 3102kz/ru)', ru: '7–10 классы (коды 3071kz/ru – 3102kz/ru)', en: 'Grades 7–10 (codes 3071kz/ru – 3102kz/ru)' },
      rules: { kz: 'Өту шегі: 50% · Пәндік динамика талдауы', ru: 'Порог прохождения: 50% · Анализ динамики по предметам', en: 'Pass threshold: 50% · Subject growth analytics' }
    },
    {
      code: 'BTS',
      name: 'БТС-4',
      fullName: 'Білім Тексеру Сынағы · Жылдық қорытынды',
      date: '2026-05-05',
      tone: 'sky',
      grades: { kz: '7–10 сынып · 2 күндік қорытынды сессия', ru: '7–10 классы · 2-дневная итоговая сессия (5–6 мая)', en: 'Grades 7–10 · 2-day final session (May 5–6)' },
      rules: { kz: 'Өту шегі: 50% · Сертификат және жылдық рейтинг', ru: 'Порог: 50% · Итоговый годовой срез знаний', en: 'Pass threshold: 50% · Annual mastery benchmark' }
    },
    {
      code: 'PET',
      name: 'PET-1 & PET-2',
      fullName: 'Cambridge English Language Assessment (8th Grade)',
      date: '2026-04-24',
      tone: 'sand',
      grades: { kz: '8-сынып · Ағылшын тілі (2 бөлім: коэфф. 0.833 және 1.0)', ru: '8 класс · Английский язык (2 части: коэф. 0.833 и 1.0)', en: 'Grade 8 · English CEFR (2 papers: weights 0.833 & 1.0)' },
      rules: { kz: '45% A2 · 70% Pass · 85% B1 · 90%+ B2', ru: '0–44 Fail · 45+ A2 · 70+ Pass · 85+ B1 · 90+ B2', en: '0–44 Fail · 45+ A2 · 70+ Pass · 85+ B1 · 90+ B2' }
    },
    {
      code: 'TSS',
      name: 'TSS-1 (8–9 Sinif)',
      fullName: 'Türkçe Seviye Sınavı · Language Exam',
      date: '2026-11-25',
      tone: 'slate',
      grades: { kz: '8–9 сынып · Түрік тілі деңгейлік сынағы', ru: '8–9 классы · Уровневый экзамен по турецкому языку', en: 'Grades 8–9 · Turkish Proficiency Exam' },
      rules: { kz: '45% Orta · 70% Geçti · 85% Yüksek · 90%+ Üstün (B1)', ru: '45+ Orta (A2) · 70+ Geçti · 85+ Yüksek · 90+ Üstün (B1)', en: '45+ Orta (A2) · 70+ Pass · 85+ High · 90+ Distinction (B1)' }
    }
  ];

  /* Ecosystem Links (Matches bil.org.kz sidebar + Kostanay EduPage + bilemtihan) */
  KBIL.ECOSYSTEM = [
    { name: 'BIL Platform', sub: 'bil.org.kz · Дашборд, БТС, ҚБО', url: 'https://bil.org.kz', badge: 'Core' },
    { name: 'EduPage Қостанай', sub: 'kostanaybilim.edupage.org', url: 'https://kostanaybilim.edupage.org', badge: 'Timetable' },
    { name: 'BilimClass', sub: 'bilimclass.kz · Электронный журнал', url: 'https://www.bilimclass.kz', badge: 'Grades' },
    { name: 'BIL Emtihan', sub: 'bilemtihan.kz · Приём в 7 класс', url: 'https://bilemtihan.kz', badge: 'Admissions' },
    { name: 'MyIDP & Qoldau', sub: 'Индивидуальный план и поддержка', url: 'https://bil.org.kz', badge: 'Student' },
    { name: 'Telos & BIL Fund', sub: 'bil.edu.kz · Сеть лицеев БИЛ', url: 'https://bil.edu.kz', badge: 'Network' }
  ];

  /* 5-Question Interactive Grade 7 Entrance Mini-Quiz */
  KBIL.QUIZ = [
    {
      q: {
        ru: '1. Числовая закономерность: найдите следующее число в ряду 3, 7, 15, 31, 63, ...',
        kz: '1. Сандық заңдылық: тізбектегі келесі санды табыңыз: 3, 7, 15, 31, 63, ...',
        en: '1. Number pattern: find the next number in the sequence 3, 7, 15, 31, 63, ...'
      },
      opts: ['95', '125', '127', '129'],
      ans: 2,
      exp: {
        ru: 'Каждое следующее число равно 2×предыдущее + 1: 63 × 2 + 1 = 127.',
        kz: 'Әр келесі сан алдыңғы санды 2-ге көбейтіп, 1-ді қосқанға тең: 63 × 2 + 1 = 127.',
        en: 'Each term follows 2×previous + 1: 63 × 2 + 1 = 127.'
      }
    },
    {
      q: {
        ru: '2. В олимпиадном кружке Костанай БИЛ 28 учеников. 18 ходят на математику, 15 — на информатику, а 3 не ходят ни на один из этих двух курсов. Сколько учеников посещают ОБА курса?',
        kz: '2. Қостанай БИЛ үйірмесінде 28 оқушы бар. 18-і математикаға, 15-і информатикаға барады, ал 3 оқушы екеуіне де бармайды. Неше оқушы ЕКІ курсқа да қатысады?',
        en: '2. Of 28 students in a Kostanay BIL club, 18 take Math, 15 take Informatics, and 3 take neither. How many students take BOTH?'
      },
      opts: ['5', '8', '10', '13'],
      ans: 1,
      exp: {
        ru: 'Хотя бы один курс посещают 28 − 3 = 25 учеников. По формуле включений: 18 + 15 − 25 = 8.',
        kz: 'Кемінде бір курсқа 28 − 3 = 25 оқушы барады. Қиылысуы: 18 + 15 − 25 = 8.',
        en: '28 − 3 = 25 take at least one course. Overlap = 18 + 15 − 25 = 8.'
      }
    },
    {
      q: {
        ru: '3. Поезд проходит мост длиной 450 м за 35 секунд, а мимо столба проезжает за 10 секунд. Какова длина поезда?',
        kz: '3. Пойыз ұзындығы 450 м көпірден 35 секундта, ал бағанның жанынан 10 секундта өтеді. Пойыздың ұзындығы қандай?',
        en: '3. A train crosses a 450 m bridge in 35 seconds and passes a pole in 10 seconds. What is the length of the train?'
      },
      opts: ['150 м', '180 м', '200 м', '225 м'],
      ans: 1,
      exp: {
        ru: 'На сам мост (без своей длины) поезд тратит 35 − 10 = 25 с, значит скорость = 450 / 25 = 18 м/с. Длина поезда = 18 × 10 = 180 м.',
        kz: 'Көпірдің өзіне 35 − 10 = 25 с кетеді, жылдамдығы = 450 / 25 = 18 м/с. Пойыз ұзындығы = 18 × 10 = 180 м.',
        en: '450 m takes 35 − 10 = 25 s, so speed = 18 m/s. Train length = 18 × 10 = 180 m.'
      }
    },
    {
      q: {
        ru: '4. Логика: Айбек выше Данияра, но ниже Санжара. Ерасыл ниже Данияра. Кто самый высокий?',
        kz: '4. Логика: Айбек Даниярдан биік, бірақ Санжардан аласа. Ерасыл Даниярдан аласа. Кім ең биік?',
        en: '4. Logic: Aibek is taller than Daniyar, but shorter than Sanzhar. Yerasyl is shorter than Daniyar. Who is the tallest?'
      },
      opts: ['Айбек', 'Данияр', 'Санжар', 'Ерасыл'],
      ans: 2,
      exp: {
        ru: 'Порядок по росту: Санжар > Айбек > Данияр > Ерасыл. Самый высокий — Санжар.',
        kz: 'Бой реті: Санжар > Айбек > Данияр > Ерасыл. Ең биігі — Санжар.',
        en: 'Order: Sanzhar > Aibek > Daniyar > Yerasyl. Tallest is Sanzhar.'
      }
    },
    {
      q: {
        ru: '5. Сумма трёх последовательных чётных чисел равна 138. Найдите наибольшее из них.',
        kz: '5. Үш тізбектес жұп санның қосындысы 138-ге тең. Олардың ең үлкенін табыңыз.',
        en: '5. The sum of three consecutive even integers is 138. What is the largest of them?'
      },
      opts: ['44', '46', '48', '50'],
      ans: 2,
      exp: {
        ru: 'Среднее число равно 138 / 3 = 46, значит числа: 44, 46 и 48. Наибольшее — 48.',
        kz: 'Ортаңғы сан 138 / 3 = 46, демек сандар: 44, 46, 48. Ең үлкені — 48.',
        en: 'Middle even integer is 138 / 3 = 46, so they are 44, 46, 48. Largest is 48.'
      }
    }
  ];

  /* Built-in Demo Student Profiles (Isolated personal exam scores, grades & timetables) */
  KBIL.SAMPLE_PROFILES = [
    {
      id: 'amir-9a',
      name: 'Амир Дулатұлы',
      email: 'amir.dulatuly@bil.edu.kz',
      gradeNum: 9,
      gradeLetter: 'А',
      group: 'rus',
      provider: 'google',
      shift: 's1_830',
      btsScores: { bts1: 84, bts2: 88, bts3: 91, bts4: null },
      kboScores: { kbo1: 78, kbo2: 85, kbo3: 90 },
      langScores: { pet: 89, tss: 86 }
    },
    {
      id: 'aisulu-7b',
      name: 'Айсұлу Нұрланқызы',
      email: 'aisulu.nurlan@bil.edu.kz',
      gradeNum: 7,
      gradeLetter: 'Б',
      group: 'kaz',
      provider: 'google',
      shift: 's1_830',
      btsScores: { bts1: 79, bts2: 83, bts3: 86, bts4: null },
      kboScores: { kbo1: 82, kbo2: 88, kbo3: 92 },
      langScores: { pet: 86, tss: 91 }
    }
  ];
})();
