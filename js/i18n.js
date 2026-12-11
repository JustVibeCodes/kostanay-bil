/* ==========================================================================
   Kostanay BIL — Live Trilingual Engine (KZ / RU / EN)
   ========================================================================== */
(function () {
  'use strict';

  const KBIL = (window.KBIL = window.KBIL || {});

  KBIL.DICT = {
    ru: {
      brand_name: 'Қостанай БИЛ',
      brand_sub: 'Лицей-интернат «Білім-Инновация»',
      nav_home: 'Главная',
      nav_academics: 'Обучение и экзамены',
      nav_admissions: 'Поступление',
      nav_hub: 'Кабинет BilimOS',
      nav_campus: 'Жизнь лицея',
      btn_signin: 'Войти',
      btn_search_hint: 'Поиск (Ctrl+K)',
      welcome_guest: 'Добро пожаловать на портал Костанайского лицея-интерната «Білім-Инновация» · Войди в профиль ученика для личного расписания, БТС/ҚБО и оценок',
      welcome_user_prefix: 'С возвращением,',
      welcome_open_hub: 'Открыть мой кабинет →',

      /* Home Page */
      hero_kicker: 'КОСТАНАЙ · ЛИЦЕЙ-ИНТЕРНАТ ДЛЯ ОДАРЁННЫХ ДЕТЕЙ',
      hero_title: 'Сильная наука, четыре языка и единый цифровой хаб ученика.',
      hero_desc: 'Официальная среда Костанайского БИЛ: углублённый STEM на английском, олимпиадная подготовка ҚБО, мониторинг БТС и встроенный веб-модуль BilimOS с живым расписанием и калькулятором оценок.',
      hero_cta_hub: 'Открыть BilimOS Hub',
      hero_cta_adm: 'Поступление в 7 класс',
      bell_live_kicker: 'ЗВОНКИ ЛИЦЕЯ · ПРЯМО СЕЙЧАС',
      cal_title: 'Календарь BIL Platform',
      cal_today: 'Сегодня',
      cal_upcoming: 'Предстоящие события лицея',

      m1_val: '7–11',
      m1_lbl: 'Классы обучения',
      m1_sub: 'Конкурсный отбор с 6 класса на bilemtihan.kz',
      m2_val: '4 языка',
      m2_lbl: 'Қазақ · Рус · Eng · Tür',
      m2_sub: 'STEM-предметы на английском, сертификация PET и TSS',
      m3_val: 'ҚБО & БТС',
      m3_lbl: 'Олимпиадный резерв',
      m3_sub: 'Ежегодные медали областных, республиканских и мировых этапов',
      m4_val: '98%+',
      m4_lbl: 'Гранты ведущих вузов',
      m4_sub: 'NU, SDU, KBTU и зарубежные исследовательские университеты',

      home_story_kicker: 'АРХИТЕКТУРА ОБУЧЕНИЯ',
      home_story_title: 'Не просто уроки, а академическая экосистема полного дня',
      home_story_desc: 'В Костанайском «Білім-Инновация» учебный корпус, научные лаборатории и пансион работают как единый кампус: утренние профильные пары, послеобеденные олимпиадные лиги и вечерняя подготовка с кураторами.',
      home_p1_t: '01 · Естественно-математический фокус на английском',
      home_p1_d: 'Алгебра, геометрия, физика, химия, биология и информатика ведутся по международным программам с терминологией на английском языке.',
      home_p2_t: '02 · Прозрачная диагностика БТС, ҚБО, PET и TSS',
      home_p2_d: 'Четыре среза Білім Тексеру Сынағы в год, три этапа Қазақстан Білім Олимпиадасы и языковые экзамены Cambridge PET / Turkish TSS.',
      home_p3_t: '03 · Ценностное воспитание и наставничество',
      home_p3_d: 'Клубы Zhas Galym, KIOT Robotics, дебаты, домбыра, спорт и поддержка выпускников БИЛ по всему миру.',

      home_hub_kicker: 'ВСТРОЕННЫЙ МОДУЛЬ BILIMOS WEB',
      home_hub_title: 'Твоё расписание, оценки BilimClass и калькуляторы БТС/ҚБО — прямо на сайте',
      home_hub_desc: 'Мы перенесли движок приложения BilimOS в веб-кабинет лицея: расписание на сегодня и неделю, все предметы с датами ФО/БЖБ/ТЖБ, расчёт нужного балла до «5» и персональная статистика экзаменов BIL Platform.',
      home_hub_btn: 'Перейти в Кабинет ученика',

      eco_kicker: 'ЦИФРОВАЯ ЭКОСИСТЕМА БИЛ',
      eco_title: 'Все платформы лицея в одном клике',

      /* Academics Page */
      acad_kicker: 'АКАДЕМИЧЕСКАЯ ПРОГРАММА И МОНИТОРИНГ',
      acad_title: 'Профильный STEM, четыре языка и официальный график экзаменов БИЛ',
      acad_desc: 'Актуальные данные из системы BIL Platform (bil.org.kz): расписание этапов ҚБО, срезов БТС и языковых экзаменов PET / TSS с официальными коэффициентами и порогами.',
      acad_lang_title: 'Четырёхъязычная модель обучения',
      acad_exams_kicker: 'ДАННЫЕ BIL.ORG.KZ · 2025–2027',
      acad_exams_title: 'Официальный реестр экзаменов (ҚБО · БТС · PET · TSS)',
      acad_th_exam: 'Экзамен',
      acad_th_type: 'Направление',
      acad_th_date: 'Дата проведения',
      acad_th_groups: 'Классы и группы',
      acad_th_rules: 'Коэффициенты и пороги',
      acad_olymp_kicker: 'ОЛИМПИАДНЫЙ ТРЕК',
      acad_olymp_title: 'Путь олимпиадника: от школьной лиги ҚБО до сборной Казахстана',

      /* Admissions Page */
      adm_kicker: 'ПОСТУПЛЕНИЕ В КОСТАНАЙ БИЛ · 7 КЛАСС',
      adm_title: 'Как поступить в лицей-интернат «Білім-Инновация»',
      adm_desc: 'Приём ведётся на конкурсной основе среди учеников 6 классов через единый республиканский портал bilemtihan.kz. Проверь этапы отбора и реши пробный мини-тест прямо ниже.',
      adm_steps_title: '4 шага поступления',
      adm_docs_title: 'Чек-лист документов (отмечай готовое)',
      adm_quiz_kicker: 'ИНТЕРАКТИВНЫЙ ТРЕНАЖЁР',
      adm_quiz_title: 'Пробный мини-тест (Математика и Логика · формат БИЛ)',
      adm_quiz_desc: '5 задач в стиле I тура вступительного экзамена. Выбери ответ, чтобы сразу увидеть разбор решения.',

      /* Student Hub Page */
      hub_kicker: 'BILIMOS WEB · ЛИЧНЫЙ КАБИНЕТ УЧЕНИКА',
      hub_tab_overview: 'Расписание и Оценки',
      hub_tab_exams: 'Экзамены BIL (БТС · ҚБО · PET)',
      hub_tab_hw: 'ДЗ, Дедлайны и Pomodoro',

      /* Campus Page */
      camp_kicker: 'КАМПУС · ПАНСИОН · КОНТАКТЫ',
      camp_title: 'Жизнь в Костанайском БИЛ: клубы, распорядок дня и связь с лицеем',
      camp_desc: 'Атмосфера братства, научных кружков, робототехники KIOT и уважения к традициям. Здесь же — точный адрес в Костанае и форма обратной связи для родителей.',
      camp_day_title: 'Распорядок дня лицеиста',
      camp_clubs_title: 'Клубы и ученические сообщества',
      camp_gallery_title: 'Кампус и лаборатории',
      camp_contact_title: 'Контакты и адрес в Костанае',

      /* Footer */
      ft_about: 'КГУ «Лицей-интернат «БІЛІМ-ИННОВАЦИЯ» для одарённых детей» Управления образования акимата Костанайской области.',
      ft_nav: 'Разделы сайта',
      ft_portals: 'Платформы БИЛ',
      ft_contacts: 'Адрес в Костанае',
      ft_addr: 'г. Костанай, пр. Кобыланды батыра, 31 (район КСК)'
    },

    kz: {
      brand_name: 'Қостанай БИЛ',
      brand_sub: '«Білім-Инновация» лицей-интернаты',
      nav_home: 'Басты бет',
      nav_academics: 'Оқу және емтихандар',
      nav_admissions: 'Оқуға түсу',
      nav_hub: 'BilimOS кабинеті',
      nav_campus: 'Лицей өмірі',
      btn_signin: 'Кіру',
      btn_search_hint: 'Іздеу (Ctrl+K)',
      welcome_guest: 'Қостанай «Білім-Инновация» лицей-интернатының порталына қош келдіңіз · Жеке кесте, БТС/ҚБО және бағалар үшін оқушы профиліне кіріңіз',
      welcome_user_prefix: 'Қош келдің,',
      welcome_open_hub: 'Жеке кабинетті ашу →',

      hero_kicker: 'ҚОСТАНАЙ · ДАРЫНДЫ БАЛАЛАРҒА АРНАЛҒАН ЛИЦЕЙ-ИНТЕРНАТ',
      hero_title: 'Терең ғылым, төрт тіл және оқушының бірыңғай цифрлық хабы.',
      hero_desc: 'Қостанай БИЛ ресми ортасы: ағылшын тіліндегі STEM пәндері, ҚБО олимпиадалық дайындығы, БТС мониторингі және тірі сабақ кестесі мен баға калькуляторы бар BilimOS веб-модулі.',
      hero_cta_hub: 'BilimOS Hub ашу',
      hero_cta_adm: '7-сыныпқа түсу',
      bell_live_kicker: 'ЛИЦЕЙ ҚОҢЫРАУЫ · ДӘЛ ҚАЗІР',
      cal_title: 'BIL Platform күнтізбесі',
      cal_today: 'Бүгін',
      cal_upcoming: 'Алдағы лицей іс-шаралары',

      m1_val: '7–11',
      m1_lbl: 'Оқу сыныптары',
      m1_sub: 'bilemtihan.kz арқылы 6-сыныптан конкурстық іріктеу',
      m2_val: '4 тіл',
      m2_lbl: 'Қазақ · Рус · Eng · Tür',
      m2_sub: 'Ағылшын тіліндегі STEM, Cambridge PET және TSS сертификаттары',
      m3_val: 'ҚБО & БТС',
      m3_lbl: 'Олимпиадалық резерв',
      m3_sub: 'Облыстық, республикалық және халықаралық жүлделер',
      m4_val: '98%+',
      m4_lbl: 'Үздік ЖОО гранттары',
      m4_sub: 'NU, SDU, KBTU және шетелдік жетекші университеттер',

      home_story_kicker: 'БІЛІМ БЕРУ АРХИТЕКТУРАСЫ',
      home_story_title: 'Тек сабақ емес, толық күндік академиялық экожүйе',
      home_story_desc: 'Қостанай «Білім-Инновация» лицейінде оқу корпусы, зертханалар мен жатақхана біртұтас кампус ретінде жұмыс істейді: таңғы пәндер, түстен кейінгі олимпиадалық лигалар және кешкі тәлімгерлік дайындық.',
      home_p1_t: '01 · Ағылшын тіліндегі жаратылыстану-математика бағыты',
      home_p1_d: 'Алгебра, геометрия, физика, химия, биология және информатика халықаралық бағдарламамен ағылшын тілінде оқытылады.',
      home_p2_t: '02 · БТС, ҚБО, PET және TSS ашық мониторингі',
      home_p2_d: 'Жылына төрт Білім Тексеру Сынағы, Қазақстан Білім Олимпиадасының үш кезеңі және PET / TSS тіл емтихандары.',
      home_p3_t: '03 · Құндылыққа негізделген тәрбие мен тәлімгерлік',
      home_p3_d: 'Zhas Galym, KIOT Robotics, дебат, домбыра, спорт клубтары және әлемдегі БИЛ түлектерінің қолдауы.',

      home_hub_kicker: 'КІРІКТІРІЛГЕН BILIMOS WEB МОДУЛІ',
      home_hub_title: 'Сабақ кестесі, BilimClass бағалары және БТС/ҚБО калькуляторы — бір бетте',
      home_hub_desc: 'Біз BilimOS қосымшасының қозғалтқышын лицей сайтына енгіздік: бүгінгі және апталық кесте, ФО/БЖБ/ТЖБ бағалары мен күндері, «5» алу үшін қажетті ұпай есебі және BIL Platform жеке емтихан нәтижелері.',
      home_hub_btn: 'Оқушы кабинетіне өту',

      eco_kicker: 'БИЛ ЦИФРЛЫҚ ЭКОЖҮЙЕСІ',
      eco_title: 'Лицейдің барлық платформалары бір жерде',

      acad_kicker: 'АКАДЕМИЯЛЫҚ БАҒДАРЛАМА ЖӘНЕ МОНИТОРИНГ',
      acad_title: 'STEM бағыты, төрт тіл және БИЛ ресми емтихандар кестесі',
      acad_desc: 'BIL Platform (bil.org.kz) жүйесіндегі нақты деректер: ҚБО кезеңдері, БТС сынақтары және PET / TSS тілдік емтихандарының ресми коэффициенттері мен шекті балдары.',
      acad_lang_title: 'Төрт тілді оқыту моделі',
      acad_exams_kicker: 'BIL.ORG.KZ ДЕРЕКТЕРІ · 2025–2027',
      acad_exams_title: 'Ресми емтихандар тізілімі (ҚБО · БТС · PET · TSS)',
      acad_th_exam: 'Емтихан',
      acad_th_type: 'Бағыты',
      acad_th_date: 'Өту күні',
      acad_th_groups: 'Сыныптар мен топтар',
      acad_th_rules: 'Коэффициенттер мен шектер',
      acad_olymp_kicker: 'ОЛИМПИАДАЛЫҚ БАҒЫТ',
      acad_olymp_title: 'Олимпиадашы жолы: ҚБО мектеп лигасынан Қазақстан құрамасына дейін',

      adm_kicker: 'ҚОСТАНАЙ БИЛ-ГЕ ТҮСУ · 7-СЫНЫП',
      adm_title: '«Білім-Инновация» лицей-интернатына қалай түсуге болады',
      adm_desc: 'Қабылдау 6-сынып оқушылары арасында bilemtihan.kz бірыңғай порталы арқылы конкурстық негізде өтеді. Іріктеу кезеңдерімен танысып, төмендегі сынама тестті тапсырып көріңіз.',
      adm_steps_title: 'Оқуға түсудің 4 қадамы',
      adm_docs_title: 'Құжаттар тізімі (дайынын белгілеңіз)',
      adm_quiz_kicker: 'ИНТЕРАКТИВТІ ЖАТТЫҚТЫРҒЫШ',
      adm_quiz_title: 'Сынама мини-тест (Математика және Логика · БИЛ форматы)',
      adm_quiz_desc: 'Қабылдау емтиханының I кезеңі үлгісіндегі 5 есеп. Шешімін бірден көру үшін жауапты таңдаңыз.',

      hub_kicker: 'BILIMOS WEB · ОҚУШЫНЫҢ ЖЕКЕ КАБИНЕТІ',
      hub_tab_overview: 'Кесте және Бағалар',
      hub_tab_exams: 'BIL Емтихандары (БТС · ҚБО · PET)',
      hub_tab_hw: 'ҮЖ, Дедлайндар және Pomodoro',

      camp_kicker: 'КАМПУС · ЖАТАҚХАНА · БАЙЛАНЫС',
      camp_title: 'Қостанай БИЛ өмірі: клубтар, күн тәртібі және байланыс',
      camp_desc: 'Бауырластық орта, ғылыми үйірмелер, KIOT робототехникасы және дәстүрге құрмет. Қостанайдағы нақты мекенжай мен ата-аналарға арналған кері байланыс формасы.',
      camp_day_title: 'Лицей оқушысының күн тәртібі',
      camp_clubs_title: 'Клубтар мен оқушылар қауымдастығы',
      camp_gallery_title: 'Кампус пен зертханалар',
      camp_contact_title: 'Қостанайдағы мекенжай және байланыс',

      ft_about: 'Қостанай облысы әкімдігі білім басқармасының «Дарынды балаларға арналған «БІЛІМ-ИННОВАЦИЯ» лицей-интернаты» КММ.',
      ft_nav: 'Сайт бөлімдері',
      ft_portals: 'БИЛ платформалары',
      ft_contacts: 'Қостанайдағы мекенжай',
      ft_addr: 'Қостанай қ., Қобыланды батыр даңғылы, 31 (КСК ауданы)'
    },

    en: {
      brand_name: 'Kostanay BIL',
      brand_sub: 'Bilim-Innovation Boarding Lyceum',
      nav_home: 'Home',
      nav_academics: 'Academics & Exams',
      nav_admissions: 'Admissions',
      nav_hub: 'BilimOS Hub',
      nav_campus: 'Campus Life',
      btn_signin: 'Sign in',
      btn_search_hint: 'Search (Ctrl+K)',
      welcome_guest: 'Welcome to Kostanay Bilim-Innovation Boarding Lyceum · Sign in to your student profile for personal timetable, BTS/KBO results, and grades',
      welcome_user_prefix: 'Welcome back,',
      welcome_open_hub: 'Open my Student Hub →',

      hero_kicker: 'KOSTANAY · BOARDING LYCEUM FOR GIFTED STUDENTS',
      hero_title: 'Rigorous STEM, four languages, and one unified student workspace.',
      hero_desc: 'The digital home of Kostanay BIL: English-taught STEM sciences, KBO Olympiad training, BTS academic benchmarks, and an integrated BilimOS Web Hub with live timetable and grade calculators.',
      hero_cta_hub: 'Open BilimOS Hub',
      hero_cta_adm: 'Grade 7 Admissions',
      bell_live_kicker: 'LYCEUM BELLS · LIVE NOW',
      cal_title: 'BIL Platform Calendar',
      cal_today: 'Today',
      cal_upcoming: 'Upcoming Lyceum Events',

      m1_val: '7–11',
      m1_lbl: 'Grade Levels',
      m1_sub: 'Competitive Grade 6 selection via bilemtihan.kz',
      m2_val: '4 Langs',
      m2_lbl: 'Kaz · Rus · Eng · Tur',
      m2_sub: 'English-medium STEM with Cambridge PET & Turkish TSS exams',
      m3_val: 'KBO & BTS',
      m3_lbl: 'Olympiad Reserve',
      m3_sub: 'Consistent medals at regional, national, and world olympiads',
      m4_val: '98%+',
      m4_lbl: 'University Scholarships',
      m4_sub: 'NU, SDU, KBTU, and leading international universities',

      home_story_kicker: 'ACADEMIC ARCHITECTURE',
      home_story_title: 'More than classes — a full-day academic & boarding ecosystem',
      home_story_desc: 'At Kostanay Bilim-Innovation, classrooms, science labs, and boarding residence operate as one cohesive campus: morning STEM blocks, afternoon Olympiad leagues, and mentored evening study.',
      home_p1_t: '01 · English-Medium STEM Core',
      home_p1_d: 'Algebra, geometry, physics, chemistry, biology, and computer science are taught in English using international curricula.',
      home_p2_t: '02 · Transparent BTS, KBO, PET & TSS Benchmarks',
      home_p2_d: 'Four BTS diagnostic exams per year, three KBO Olympiad rounds, and official Cambridge PET & Turkish TSS language certifications.',
      home_p3_t: '03 · Mentorship, Values & Alumni Network',
      home_p3_d: 'Zhas Galym research, KIOT Robotics, Debate, Dombyra, athletics, and lifelong mentorship from BIL alumni.',

      home_hub_kicker: 'INTEGRATED BILIMOS WEB ENGINE',
      home_hub_title: 'Your timetable, BilimClass grades, and BTS/KBO calculators on one page',
      home_hub_desc: 'We ported the BilimOS engine directly into the lyceum portal: today & weekly schedule, all subjects with FO/BJB/TJB dates, target-5 score solver, and personal BIL Platform exam tracking.',
      home_hub_btn: 'Launch Student Hub',

      eco_kicker: 'BIL DIGITAL ECOSYSTEM',
      eco_title: 'Every official BIL platform in one click',

      acad_kicker: 'CURRICULUM & BENCHMARKS',
      acad_title: 'STEM Tracks, Four Languages & Official BIL Exam Registry',
      acad_desc: 'Grounded in real BIL Platform (bil.org.kz) data: KBO rounds, BTS benchmarks, and PET / TSS language assessments with official weights and level thresholds.',
      acad_lang_title: 'Four-Language Instructional Model',
      acad_exams_kicker: 'BIL.ORG.KZ REGISTRY · 2025–2027',
      acad_exams_title: 'Official Exam Schedule (KBO · BTS · PET · TSS)',
      acad_th_exam: 'Exam',
      acad_th_type: 'Category',
      acad_th_date: 'Scheduled Date',
      acad_th_groups: 'Grades & Groups',
      acad_th_rules: 'Weights & Thresholds',
      acad_olymp_kicker: 'OLYMPIAD PATHWAY',
      acad_olymp_title: 'From KBO School Leagues to Team Kazakhstan',

      adm_kicker: 'KOSTANAY BIL ADMISSIONS · GRADE 7',
      adm_title: 'How to Apply to Kostanay Bilim-Innovation Lyceum',
      adm_desc: 'Grade 6 students across Kostanay Region apply competitively via bilemtihan.kz. Review the 4-stage timeline, check required documents, and take our interactive sample quiz below.',
      adm_steps_title: '4-Step Admission Process',
      adm_docs_title: 'Interactive Document Checklist',
      adm_quiz_kicker: 'INTERACTIVE PRACTICE',
      adm_quiz_title: 'Sample Entrance Mini-Quiz (Math & Logic · BIL Format)',
      adm_quiz_desc: '5 Round-I style logic and math problems. Pick an answer for instant step-by-step feedback.',

      hub_kicker: 'BILIMOS WEB · PERSONAL STUDENT WORKSPACE',
      hub_tab_overview: 'Timetable & Grades',
      hub_tab_exams: 'BIL Exams (BTS · KBO · PET)',
      hub_tab_hw: 'Homework, Deadlines & Pomodoro',

      camp_kicker: 'CAMPUS · BOARDING · CONTACTS',
      camp_title: 'Life at Kostanay BIL: Clubs, Daily Rhythm & Contact Info',
      camp_desc: 'A welcoming community of young scientists, KIOT robotics builders, debaters, and friends — plus our exact Kostanay address and parent inquiry desk.',
      camp_day_title: 'A Day in the Life of a Lyceum Student',
      camp_clubs_title: 'Student Clubs & Societies',
      camp_gallery_title: 'Campus & Science Labs',
      camp_contact_title: 'Kostanay Campus Address & Contacts',

      ft_about: 'Kostanay Bilim-Innovation Boarding Lyceum for Gifted Students (Kostanay Region Department of Education).',
      ft_nav: 'Site Pages',
      ft_portals: 'BIL Platforms',
      ft_contacts: 'Kostanay Address',
      ft_addr: '31 Kobylandy Batyr Ave, Kostanay, Kazakhstan'
    }
  };

  KBIL.getLang = function () {
    const saved = KBIL.storage.get('kbil_lang', 'ru');
    return KBIL.DICT[saved] ? saved : 'ru';
  };

  KBIL.t = function (key, fallback) {
    const lang = KBIL.getLang();
    const pack = KBIL.DICT[lang] || KBIL.DICT.ru;
    return pack[key] || KBIL.DICT.ru[key] || fallback || key;
  };

  KBIL.pick = function (obj) {
    if (!obj || typeof obj !== 'object') return String(obj ?? '');
    const lang = KBIL.getLang();
    return obj[lang] || obj.ru || obj.kz || obj.en || '';
  };

  KBIL.setLang = function (lang) {
    if (!KBIL.DICT[lang]) return;
    KBIL.storage.set('kbil_lang', lang);
    KBIL.applyI18n();
    window.dispatchEvent(new CustomEvent('kbil:langchange', { detail: { lang: lang } }));
  };

  KBIL.applyI18n = function () {
    const lang = KBIL.getLang();
    document.documentElement.lang = lang === 'kz' ? 'kk' : lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      const val = KBIL.t(key, '');
      if (val) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = KBIL.t(key, '');
      if (val) el.setAttribute('placeholder', val);
    });
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      const active = btn.getAttribute('data-lang-btn') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  };
})();
