/* ==========================================================================
   Kostanay BIL — Trilingual Dictionary & Translator (KZ / RU / EN)
   Plain, direct, factual copy across all 4 pages.
   ========================================================================== */
(function () {
  'use strict';

  const KBIL = (window.KBIL = window.KBIL || {});

  KBIL.DICT = {
    ru: {
      /* Shell & Navigation */
      brand_name: 'Қостанай БИЛ',
      brand_sub: 'Лицей-интернат «Білім-Инновация»',
      nav_home: 'Главная',
      nav_hub: 'Дневник и оценки',
      nav_academics: 'Экзамены',
      nav_campus: 'О лицее',
      btn_signin: 'Профиль',

      /* Home Page */
      hero_kicker: 'КОСТАНАЙ · 7–11 КЛАССЫ · ОДНА СМЕНА С 08:30',
      hero_title: 'Костанайский лицей-интернат «Білім-Инновация»',
      hero_desc: 'Углублённое изучение математики, физики, химии, биологии и информатики на английском языке, график экзаменов БТС и ҚБО, расписание звонков с 08:30 и веб-дневник ученика.',
      hero_cta_hub: 'Открыть дневник и оценки',
      hero_cta_acad: 'График экзаменов',
      bell_live_kicker: 'РАСПИСАНИЕ ЗВОНКОВ · 1 СМЕНА (08:30)',
      cal_title: 'Календарь BIL Platform',
      cal_today: 'Сегодня',
      cal_upcoming: 'События лицея',

      m1_val: '7–11',
      m1_lbl: 'Классы обучения',
      m1_sub: 'Казахское и русское отделения, обучение в 1 смену с 08:30',
      m2_val: '08:30–15:30',
      m2_lbl: 'Одна смена',
      m2_sub: '8 уроков по 45 минут, после уроков — кружки и самоподготовка',
      m3_val: 'ҚБО · БТС · PET · TSS',
      m3_lbl: 'Экзамены и олимпиады',
      m3_sub: '4 среза БТС, 3 этапа ҚБО и языковые экзамены в учебном году',
      m4_val: '4 языка',
      m4_lbl: 'Қазақ · Рус · Eng · Tür',
      m4_sub: 'Естественно-математические предметы преподаются на английском',

      home_story_kicker: 'ОБ УЧЕБНОМ ПРОЦЕССЕ',
      home_story_title: 'Уроки, лаборатории и пансион на одном кампусе',
      home_story_desc: 'В лицее объединены учебный корпус, кабинеты физики, химии и информатики, а также общежитие для иногородних учеников. Занятия идут в одну смену с 08:30.',
      home_p1_t: '1. Естественно-математические предметы на английском',
      home_p1_d: 'Алгебра, геометрия, физика, химия, биология и информатика преподаются с английской терминологией и учебниками.',
      home_p2_t: '2. Регулярные экзамены БТС, ҚБО, PET и TSS',
      home_p2_d: 'Четыре среза Білім Тексеру Сынағы в год, три этапа Қазақстан Білім Олимпиадасы и языковые экзамены Cambridge PET / Turkish TSS.',
      home_p3_t: '3. Кружки, спорт и вечерняя самоподготовка',
      home_p3_d: 'Робототехника KIOT, научные проекты Zhas Galym, дебаты, домбыра, спортивные секции и вечерний этюд в пансионе.',

      home_hub_kicker: 'ДНЕВНИК УЧЕНИКА',
      home_hub_title: 'Расписание на 08:30, расчёт оценок и калькулятор экзаменов БИЛ',
      home_hub_desc: 'В разделе «Дневник и оценки» можно вести своё расписание по звонкам лицея, считать четвертную оценку по формуле 25% ФО / 25% БЖБ / 50% ТЖБ, импортировать данные из BilimClass или BilimOS и проверять баллы БТС, ҚБО, PET и TSS.',
      home_hub_btn: 'Открыть дневник и оценки',
      home_hub_btn2: 'Таблица экзаменов БИЛ',
      home_hub_card_head: 'Что есть в кабинете ученика',
      home_hub_card_badge: 'Локально в браузере',
      home_hub_f1_t: 'Расписание звонков (08:30–15:30)',
      home_hub_f1_d: 'Добавление своих уроков на 1–8 пары и импорт JSON из BilimClass / BilimOS',
      home_hub_f1_b: 'Пн–Сб',
      home_hub_f2_t: 'Калькулятор оценок BilimClass',
      home_hub_f2_d: 'Формула 25% ФО + 25% БЖБ + 50% ТЖБ и нужный балл ТЖБ на «4» и «5»',
      home_hub_f2_b: '25/25/50%',
      home_hub_f3_t: 'Калькулятор БТС, ҚБО, PET и TSS',
      home_hub_f3_d: 'Веса ҚБО для 7 класса (20/40/40%) и 8–11 классов (30/35/35%), уровни A2–B2',
      home_hub_f3_b: 'bil.org.kz',

      eco_kicker: 'ОФИЦИАЛЬНЫЕ ПЛАТФОРМЫ',
      eco_title: 'Основные сайты для учеников и родителей',

      /* Student Hub */
      hub_kicker: 'ДНЕВНИК УЧЕНИКА · СМЕНА 08:30',
      hub_tab_schedule: 'Расписание',
      hub_tab_grades: 'Оценки и калькулятор',
      hub_tab_exams: 'Экзамены БИЛ',
      hub_tab_tasks: 'ДЗ и таймер',
      hub_tab_hw: 'Домашние задания',

      /* Academics Page */
      acad_kicker: 'УЧЕБНАЯ ПРОГРАММА И ЭКЗАМЕНЫ',
      acad_title: 'Четыре языка и график экзаменов БИЛ',
      acad_desc: 'Сроки проведения ҚБО, БТС, Cambridge PET и Turkish TSS по данным BIL Platform (bil.org.kz), а также официальные весовые коэффициенты и проходные пороги.',
      acad_btn_calc: 'Калькулятор ҚБО / PET',
      acad_btn_table: 'Перейти к таблице экзаменов',
      acad_lang_kicker: 'KZ · RU · EN · TR',
      acad_lang_title: 'Четыре языка обучения',
      acad_l1_t: 'Казахский язык и гуманитарные предметы',
      acad_l1_d: 'Қазақ тілі мен әдебиеті, история Казахстана, география, классные часы и участие в республиканских проектах.',
      acad_l2_t: 'Точные науки на английском и Cambridge PET',
      acad_l2_d: 'Алгебра, геометрия, физика, химия, биология и информатика на английском языке. В 8 классе сдаются PET-1 и PET-2 (уровни A2–B2).',
      acad_l3_t: 'Русский язык и профильные группы',
      acad_l3_d: 'Русский язык и литература, академическое письмо и подготовка к ЕНТ в казахском и русском отделениях.',
      acad_l4_t: 'Турецкий язык и экзамен TSS',
      acad_l4_d: 'Разговорная и письменная практика, ежегодный уровневый экзамен Türkçe Seviye Sınavı (TSS-1) для 8–9 классов.',

      acad_exams_kicker: 'ДАННЫЕ BIL.ORG.KZ · 2025–2027',
      acad_exams_title: 'Реестр экзаменов (ҚБО · БТС · PET · TSS)',
      acad_f_all: 'Все (9)',
      acad_f_kbo: 'ҚБО (Олимпиада)',
      acad_f_bts: 'БТС (Срезы)',
      acad_f_lang: 'PET и TSS (Языки)',
      acad_th_exam: 'Экзамен',
      acad_th_type: 'Тип',
      acad_th_date: 'Дата',
      acad_th_groups: 'Классы и группы',
      acad_th_rules: 'Веса и пороги',

      acad_olymp_kicker: 'ОЛИМПИАДНАЯ ПОДГОТОВКА',
      acad_olymp_title: 'Этапы олимпиад в лицее',
      acad_olymp_desc: 'В конце 7 класса ученики выбирают профильный предмет для дополнительной подготовки в малых группах с преподавателями и тренерами.',
      acad_o1_t: 'ҚБО-1, ҚБО-2 и ҚБО-3 (ноябрь – апрель)',
      acad_o1_d: 'Внутренняя олимпиада сети лицеев «Білім-Инновация» в три этапа с общим рейтингом и отбором на сборы.',
      acad_o2_t: 'Областной и республиканский этапы, проекты «Жас Ғалым»',
      acad_o2_d: 'Участие в республиканской олимпиаде, Жаутыковской олимпиаде, Президентской олимпиаде и защите научных проектов.',
      acad_o3_t: 'Международные олимпиады (IMO, IPhO, IChO, IOI, IBO)',
      acad_o3_d: 'Подготовка кандидатов в национальную сборную Казахстана по математике, физике, химии, информатике и биологии.',

      /* Campus Page */
      camp_kicker: 'О ЛИЦЕЕ · РАСПОРЯДОК · КОНТАКТЫ',
      camp_title: 'Распорядок дня, кружки и контакты Костанайского БИЛ',
      camp_desc: 'Режим учебного дня с 08:30, список основных школьных кружков, адрес лицея в Костанае, телефон приёмной и электронная почта.',
      camp_btn_contacts: 'Адрес и контакты',
      camp_btn_clubs: 'Школьные кружки',

      camp_day_kicker: 'ОДНА СМЕНА · С 08:30',
      camp_day_title: 'Распорядок дня',
      camp_day_desc: 'Учебные занятия проходят в первую смену с 08:30. После обеда работают кружки и олимпиадные группы, вечером в пансионе проходит самоподготовка.',
      camp_d1_t: 'Основные уроки (1–8 пары, 08:30–15:30)',
      camp_d1_d: 'Занятия по расписанию: 8 уроков по 45 минут, перемены 5–10 минут, лабораторные работы и языковые уроки.',
      camp_d2_t: 'Обед, кружки и олимпиадные занятия (15:30–18:00)',
      camp_d2_d: 'Подготовка к ҚБО, робототехника KIOT, дебаты, шахматы, домбыра, футбол и волейбол.',
      camp_d3_t: 'Вечерняя самоподготовка в пансионе (19:00–21:00)',
      camp_d3_d: 'Выполнение домашних заданий и чтение в читальных залах общежития с дежурными воспитателями.',

      camp_clubs_kicker: 'ВНЕУРОЧНЫЕ ЗАНЯТИЯ',
      camp_clubs_title: 'Кружки и секции',
      camp_c1_t: 'KIOT Robotics и программирование',
      camp_c1_d: 'Arduino, электроника, спортивное программирование на C++ и Python, командные проекты.',
      camp_c2_t: 'Zhas Galym (научные проекты)',
      camp_c2_d: 'Исследовательские работы по химии, физике, биологии и экологии для областных и республиканских конкурсов.',
      camp_c3_t: 'Дебаты, домбыра и спорт',
      camp_c3_d: 'Школьный дебатный клуб, ансамбль домбры, книжный клуб Kitap Time, футбол, баскетбол и волейбол.',

      camp_contact_kicker: 'КОСТАНАЙ · РАЙОН КСК',
      camp_contact_title: 'Адрес и контакты лицея',
      camp_addr_lbl: 'Адрес',
      camp_addr_full: 'г. Костанай, проспект Кобыланды батыра, 31 (район КСК)',
      camp_btn_copy: 'Скопировать адрес',
      camp_btn_copy_phone: 'Скопировать телефон',
      camp_btn_map: 'Открыть в Google Maps ↗',
      camp_phone_lbl: 'Телефон приёмной',
      camp_email_lbl: 'Электронная почта',

      camp_hours_kicker: 'РЕЖИМ РАБОТЫ И ССЫЛКИ',
      camp_hours_title: 'Информация для учеников и родителей',
      camp_h1_lbl: 'Учебная неделя',
      camp_h1_val: 'Понедельник – Суббота, 1 смена с 08:30',
      camp_h2_lbl: 'Звонки 1–8 уроков',
      camp_h2_val: '08:30 · 09:20 · 10:15 · 11:10 · 12:05 · 13:00 · 13:55 · 14:45 (по 45 мин)',
      camp_h3_lbl: 'Прямая связь',
      camp_h3_val: 'По учебным и организационным вопросам звоните в приёмную или пишите на официальную почту лицея.',
      camp_link_bil: 'Открыть bil.org.kz ↗',
      camp_link_edu: 'Открыть EduPage ↗',

      /* Footer */
      ft_about: 'КГУ «Лицей-интернат «БІЛІМ-ИННОВАЦИЯ» для одарённых детей» Костанайской области.',
      ft_nav: 'Разделы',
      ft_portals: 'Платформы БИЛ',
      ft_contacts: 'Контакты',
      ft_addr: 'г. Костанай, пр. Кобыланды батыра, 31'
    },

    kz: {
      /* Shell & Navigation */
      brand_name: 'Қостанай БИЛ',
      brand_sub: '«Білім-Инновация» лицей-интернаты',
      nav_home: 'Басты бет',
      nav_hub: 'Күнделік және бағалар',
      nav_academics: 'Емтихандар',
      nav_campus: 'Лицей туралы',
      btn_signin: 'Профиль',

      /* Home Page */
      hero_kicker: 'ҚОСТАНАЙ · 7–11 СЫНЫПТАР · 08:30 БІР АУЫСЫМ',
      hero_title: 'Қостанай «Білім-Инновация» лицей-интернаты',
      hero_desc: 'Математика, физика, химия, биология және информатиканы ағылшын тілінде тереңдетіп оқыту, БТС пен ҚБО емтихандар кестесі, 08:30 қоңырау кестесі және оқушының веб-күнделігі.',
      hero_cta_hub: 'Күнделік пен бағаларды ашу',
      hero_cta_acad: 'Емтихандар кестесі',
      bell_live_kicker: 'ҚОҢЫРАУ КЕСТЕСІ · 1 АУЫСЫМ (08:30)',
      cal_title: 'BIL Platform күнтізбесі',
      cal_today: 'Бүгін',
      cal_upcoming: 'Лицей іс-шаралары',

      m1_val: '7–11',
      m1_lbl: 'Оқу сыныптары',
      m1_sub: 'Қазақ және орыс топтары, оқу 08:30-дан бір ауысымда',
      m2_val: '08:30–15:30',
      m2_lbl: 'Бір ауысым',
      m2_sub: '45 минуттан 8 сабақ, түстен кейін — үйірмелер мен дайындық',
      m3_val: 'ҚБО · БТС · PET · TSS',
      m3_lbl: 'Емтихандар және олимпиадалар',
      m3_sub: 'Оқу жылында 4 БТС сынағы, ҚБО-ның 3 кезеңі және тіл емтихандары',
      m4_val: '4 тіл',
      m4_lbl: 'Қазақ · Рус · Eng · Tür',
      m4_sub: 'Жаратылыстану-математика пәндері ағылшын тілінде оқытылады',

      home_story_kicker: 'ОҚУ ҮДЕРІСІ ТУРАЛЫ',
      home_story_title: 'Сабақтар, зертханалар және жатақхана бір кампуста',
      home_story_desc: 'Лицейде оқу корпусы, физика, химия, информатика кабинеттері және сырттан келген оқушыларға арналған жатақхана бір аумақта орналасқан. Сабақтар 08:30-да бір ауысымда басталады.',
      home_p1_t: '1. Жаратылыстану-математика пәндері ағылшын тілінде',
      home_p1_d: 'Алгебра, геометрия, физика, химия, биология және информатика ағылшын терминологиясы мен оқулықтары бойынша оқытылады.',
      home_p2_t: '2. Тұрақты БТС, ҚБО, PET және TSS емтихандары',
      home_p2_d: 'Жылына төрт Білім Тексеру Сынағы, Қазақстан Білім Олимпиадасының үш кезеңі және Cambridge PET / Turkish TSS тілдік емтихандары.',
      home_p3_t: '3. Үйірмелер, спорт және кешкі дайындық',
      home_p3_d: 'KIOT робототехникасы, Zhas Galym ғылыми жобалары, дебат, домбыра, спорт секциялары және жатақханадағы кешкі этюд.',

      home_hub_kicker: 'ОҚУШЫ КҮНДЕЛІГІ',
      home_hub_title: '08:30 сабақ кестесі, баға есептегіш және БИЛ емтихан калькуляторы',
      home_hub_desc: '«Күнделік және бағалар» бөлімінде лицей қоңырауы бойынша өз кестеңізді жүргізуге, 25% ФО / 25% БЖБ / 50% ТЖБ формуласымен тоқсандық бағаны есептеуге, BilimClass немесе BilimOS деректерін импорттауға және БТС, ҚБО, PET, TSS балдарын тексеруге болады.',
      home_hub_btn: 'Күнделік пен бағаларды ашу',
      home_hub_btn2: 'БИЛ емтихандар кестесі',
      home_hub_card_head: 'Оқушы кабинетінде не бар',
      home_hub_card_badge: 'Браузерде сақталады',
      home_hub_f1_t: 'Қоңырау кестесі (08:30–15:30)',
      home_hub_f1_d: '1–8 сабақтарға өз пәндеріңізді қосу және BilimClass / BilimOS JSON импорты',
      home_hub_f1_b: 'Дс–Сн',
      home_hub_f2_t: 'BilimClass баға калькуляторы',
      home_hub_f2_d: '25% ФО + 25% БЖБ + 50% ТЖБ формуласы және «4» пен «5»-ке қажетті ТЖБ ұпайы',
      home_hub_f2_b: '25/25/50%',
      home_hub_f3_t: 'БТС, ҚБО, PET және TSS калькуляторы',
      home_hub_f3_d: '7-сынып (20/40/40%) және 8–11 сынып (30/35/35%) ҚБО салмақтары, A2–B2 деңгейлері',
      home_hub_f3_b: 'bil.org.kz',

      eco_kicker: 'РЕСМИ ПЛАТФОРМАЛАР',
      eco_title: 'Оқушылар мен ата-аналарға арналған негізгі сайттар',

      /* Student Hub */
      hub_kicker: 'ОҚУШЫ КҮНДЕЛІГІ · 08:30 АУЫСЫМ',
      hub_tab_schedule: 'Сабақ кестесі',
      hub_tab_grades: 'Бағалар және калькулятор',
      hub_tab_exams: 'БИЛ емтихандары',
      hub_tab_tasks: 'Үй тапсырмасы және таймер',
      hub_tab_hw: 'Үй тапсырмалары',

      /* Academics Page */
      acad_kicker: 'ОҚУ БАҒДАРЛАМАСЫ ЖӘНЕ ЕМТИХАНДАР',
      acad_title: 'Төрт тіл және БИЛ емтихандар кестесі',
      acad_desc: 'BIL Platform (bil.org.kz) деректері бойынша ҚБО, БТС, Cambridge PET және Turkish TSS өткізу мерзімдері, ресми коэффициенттер мен шекті балдар.',
      acad_btn_calc: 'ҚБО / PET калькуляторы',
      acad_btn_table: 'Емтихандар кестесіне өту',
      acad_lang_kicker: 'KZ · RU · EN · TR',
      acad_lang_title: 'Төрт тілде оқыту',
      acad_l1_t: 'Қазақ тілі және гуманитарлық пәндер',
      acad_l1_d: 'Қазақ тілі мен әдебиеті, Қазақстан тарихы, география, сынып сағаттары және республикалық жобалар.',
      acad_l2_t: 'Ағылшын тіліндегі нақты ғылымдар және Cambridge PET',
      acad_l2_d: 'Алгебра, геометрия, физика, химия, биология және информатика ағылшын тілінде. 8-сыныпта PET-1 және PET-2 (A2–B2 деңгейлері) тапсырылады.',
      acad_l3_t: 'Орыс тілі және бейіндік топтар',
      acad_l3_d: 'Орыс тілі мен әдебиеті, академиялық жазылым және қазақ пен орыс топтарында ҰБТ-ға дайындық.',
      acad_l4_t: 'Түрік тілі және TSS емтиханы',
      acad_l4_d: 'Ауызша және жазбаша тәжірибе, 8–9 сыныптарға арналған жыл сайынғы Türkçe Seviye Sınavı (TSS-1) деңгейлік емтиханы.',

      acad_exams_kicker: 'BIL.ORG.KZ ДЕРЕКТЕРІ · 2025–2027',
      acad_exams_title: 'Емтихандар тізілімі (ҚБО · БТС · PET · TSS)',
      acad_f_all: 'Барлығы (9)',
      acad_f_kbo: 'ҚБО (Олимпиада)',
      acad_f_bts: 'БТС (Сынақтар)',
      acad_f_lang: 'PET және TSS (Тілдер)',
      acad_th_exam: 'Емтихан',
      acad_th_type: 'Түрі',
      acad_th_date: 'Күні',
      acad_th_groups: 'Сыныптар мен топтар',
      acad_th_rules: 'Салмақтар мен шектер',

      acad_olymp_kicker: 'ОЛИМПИАДАЛЫҚ ДАЙЫНДЫҚ',
      acad_olymp_title: 'Лицейдегі олимпиада кезеңдері',
      acad_olymp_desc: '7-сыныптың соңында оқушылар бейіндік пәнді таңдап, мұғалімдер мен жаттықтырушылармен шағын топтарда қосымша дайындалады.',
      acad_o1_t: 'ҚБО-1, ҚБО-2 және ҚБО-3 (қараша – сәуір)',
      acad_o1_d: '«Білім-Инновация» лицейлері желісінің үш кезеңдік ішкі олимпиадасы, ортақ рейтинг және оқу-жаттығу жиындарына іріктеу.',
      acad_o2_t: 'Облыстық және республикалық кезеңдер, «Жас Ғалым» жобалары',
      acad_o2_d: 'Республикалық олимпиадаға, Жәутіков олимпиадасына, Президенттік олимпиадаға және ғылыми жобалар қорғауға қатысу.',
      acad_o3_t: 'Халықаралық олимпиадалар (IMO, IPhO, IChO, IOI, IBO)',
      acad_o3_d: 'Математика, физика, химия, информатика және биология бойынша Қазақстан құрамасына үміткерлерді дайындау.',

      /* Campus Page */
      camp_kicker: 'ЛИЦЕЙ ТУРАЛЫ · КҮН ТӘРТІБІ · БАЙЛАНЫС',
      camp_title: 'Қостанай БИЛ күн тәртібі, үйірмелері және байланыс деректері',
      camp_desc: '08:30-дан басталатын оқу күнінің кестесі, негізгі үйірмелер тізімі, Қостанайдағы мекенжай, қабылдау бөлімінің телефоны және электрондық пошта.',
      camp_btn_contacts: 'Мекенжай және байланыс',
      camp_btn_clubs: 'Мектеп үйірмелері',

      camp_day_kicker: 'БІР АУЫСЫМ · 08:30-ДАН',
      camp_day_title: 'Күн тәртібі',
      camp_day_desc: 'Оқу сабақтары 08:30-дан бірінші ауысымда өтеді. Түскі астан кейін үйірмелер мен олимпиада топтары жұмыс істейді, кешке жатақханада өзіндік дайындық өтеді.',
      camp_d1_t: 'Негізгі сабақтар (1–8 сабақ, 08:30–15:30)',
      camp_d1_d: 'Кесте бойынша 45 минуттан 8 сабақ, 5–10 минут үзіліс, зертханалық жұмыстар мен тіл сабақтары.',
      camp_d2_t: 'Түскі ас, үйірмелер және олимпиада дайындығы (15:30–18:00)',
      camp_d2_d: 'ҚБО-ға дайындық, KIOT робототехникасы, дебат, шахмат, домбыра, футбол және волейбол.',
      camp_d3_t: 'Жатақханадағы кешкі дайындық (19:00–21:00)',
      camp_d3_d: 'Кезекші тәрбиешілердің қадағалауымен жатақхана оқу залдарында үй тапсырмасын орындау және кітап оқу.',

      camp_clubs_kicker: 'САБАҚТАН ТЫС ҚЫЗМЕТ',
      camp_clubs_title: 'Үйірмелер мен секциялар',
      camp_c1_t: 'KIOT Robotics және бағдарламалау',
      camp_c1_d: 'Arduino, электроника, C++ және Python тілдерінде спорттық бағдарламалау, командалық жобалар.',
      camp_c2_t: 'Zhas Galym (ғылыми жобалар)',
      camp_c2_d: 'Облыстық және республикалық байқауларға арналған химия, физика, биология және экология зерттеулері.',
      camp_c3_t: 'Дебат, домбыра және спорт',
      camp_c3_d: 'Мектеп дебат клубы, домбыра ансамблі, Kitap Time кітап клубы, футбол, баскетбол және волейбол.',

      camp_contact_kicker: 'ҚОСТАНАЙ · КСК АУДАНЫ',
      camp_contact_title: 'Лицейдің мекенжайы мен байланысы',
      camp_addr_lbl: 'Мекенжай',
      camp_addr_full: 'Қостанай қ., Қобыланды батыр даңғылы, 31 (КСК ауданы)',
      camp_btn_copy: 'Мекенжайды көшіру',
      camp_btn_copy_phone: 'Телефонды көшіру',
      camp_btn_map: 'Google Maps-та ашу ↗',
      camp_phone_lbl: 'Қабылдау телефоны',
      camp_email_lbl: 'Электрондық пошта',

      camp_hours_kicker: 'ЖҰМЫС КЕСТЕСІ ЖӘНЕ СІЛТЕМЕЛЕР',
      camp_hours_title: 'Оқушылар мен ата-аналарға ақпарат',
      camp_h1_lbl: 'Оқу аптасы',
      camp_h1_val: 'Дүйсенбі – Сенбі, 08:30-дан 1 ауысым',
      camp_h2_lbl: '1–8 сабақ қоңыраулары',
      camp_h2_val: '08:30 · 09:20 · 10:15 · 11:10 · 12:05 · 13:00 · 13:55 · 14:45 (45 мин)',
      camp_h3_lbl: 'Тікелей байланыс',
      camp_h3_val: 'Оқу және ұйымдастыру сұрақтары бойынша қабылдау бөліміне қоңырау шалыңыз немесе ресми поштаға жазыңыз.',
      camp_link_bil: 'bil.org.kz ашу ↗',
      camp_link_edu: 'EduPage ашу ↗',

      /* Footer */
      ft_about: 'Қостанай облысының «Дарынды балаларға арналған «БІЛІМ-ИННОВАЦИЯ» лицей-интернаты» КММ.',
      ft_nav: 'Бөлімдер',
      ft_portals: 'БИЛ платформалары',
      ft_contacts: 'Байланыс',
      ft_addr: 'Қостанай қ., Қобыланды батыр даңғылы, 31'
    },

    en: {
      /* Shell & Navigation */
      brand_name: 'Kostanay BIL',
      brand_sub: 'Bilim-Innovation Boarding Lyceum',
      nav_home: 'Home',
      nav_hub: 'Diary & Grades',
      nav_academics: 'Exams',
      nav_campus: 'About',
      btn_signin: 'Profile',

      /* Home Page */
      hero_kicker: 'KOSTANAY · GRADES 7–11 · SINGLE SHIFT AT 08:30',
      hero_title: 'Kostanay Bilim-Innovation Boarding Lyceum',
      hero_desc: 'English-medium mathematics, physics, chemistry, biology, and computer science, BTS and KBO exam schedule, 08:30 bell timetable, and the student diary.',
      hero_cta_hub: 'Open Diary & Grades',
      hero_cta_acad: 'Exam Schedule',
      bell_live_kicker: 'BELL SCHEDULE · SINGLE SHIFT (08:30)',
      cal_title: 'BIL Platform Calendar',
      cal_today: 'Today',
      cal_upcoming: 'School Events',

      m1_val: '7–11',
      m1_lbl: 'Grade Levels',
      m1_sub: 'Kazakh and Russian tracks, single shift starting at 08:30',
      m2_val: '08:30–15:30',
      m2_lbl: 'Single Shift',
      m2_sub: '8 periods of 45 minutes, followed by clubs and study hours',
      m3_val: 'KBO · BTS · PET · TSS',
      m3_lbl: 'Exams & Olympiads',
      m3_sub: '4 BTS exams, 3 KBO Olympiad rounds, and language exams per year',
      m4_val: '4 Languages',
      m4_lbl: 'Kaz · Rus · Eng · Tur',
      m4_sub: 'Science and mathematics subjects are taught in English',

      home_story_kicker: 'HOW SCHOOL WORKS',
      home_story_title: 'Classes, labs, and boarding on one campus',
      home_story_desc: 'The campus includes the main classroom building, physics, chemistry, and computer labs, and the boarding residence for students from across Kostanay Region. All classes run in a single shift from 08:30.',
      home_p1_t: '1. STEM subjects taught in English',
      home_p1_d: 'Algebra, geometry, physics, chemistry, biology, and computer science use English textbooks and terminology.',
      home_p2_t: '2. Regular BTS, KBO, PET, and TSS exams',
      home_p2_d: 'Four BTS diagnostic exams per year, three KBO Olympiad rounds, and Cambridge PET / Turkish TSS language exams.',
      home_p3_t: '3. Clubs, sports, and evening study',
      home_p3_d: 'KIOT Robotics, Zhas Galym research projects, debate, dombyra, sports teams, and supervised evening study in the boarding house.',

      home_hub_kicker: 'STUDENT DIARY',
      home_hub_title: '08:30 timetable, grade calculator, and BIL exam scores',
      home_hub_desc: 'Use Diary & Grades to keep your 08:30-shift timetable, calculate quarter grades using the 25% FO / 25% BJB / 50% TJB formula, import BilimClass or BilimOS data, and check BTS, KBO, PET, and TSS scores.',
      home_hub_btn: 'Open Diary & Grades',
      home_hub_btn2: 'BIL Exam Schedule',
      home_hub_card_head: 'Included student tools',
      home_hub_card_badge: 'Saved locally in browser',
      home_hub_f1_t: 'Bell schedule (08:30–15:30)',
      home_hub_f1_d: 'Add your own lessons for periods 1–8 or import JSON from BilimClass / BilimOS',
      home_hub_f1_b: 'Mon–Sat',
      home_hub_f2_t: 'BilimClass grade calculator',
      home_hub_f2_d: '25% FO + 25% BJB + 50% TJB formula and TJB points needed for 4 or 5',
      home_hub_f2_b: '25/25/50%',
      home_hub_f3_t: 'BTS, KBO, PET & TSS calculator',
      home_hub_f3_d: 'KBO weights for Grade 7 (20/40/40%) and Grades 8–11 (30/35/35%), A2–B2 levels',
      home_hub_f3_b: 'bil.org.kz',

      eco_kicker: 'OFFICIAL PLATFORMS',
      eco_title: 'Core portals for students and parents',

      /* Student Hub */
      hub_kicker: 'STUDENT DIARY · 08:30 SHIFT',
      hub_tab_schedule: 'Timetable',
      hub_tab_grades: 'Grades & Calculator',
      hub_tab_exams: 'BIL Exams',
      hub_tab_tasks: 'Homework & Timer',
      hub_tab_hw: 'Homework',

      /* Academics Page */
      acad_kicker: 'CURRICULUM & EXAMS',
      acad_title: 'Four languages and official BIL exam schedule',
      acad_desc: 'Official dates for KBO, BTS, Cambridge PET, and Turkish TSS from BIL Platform (bil.org.kz), including stage weights and passing thresholds.',
      acad_btn_calc: 'KBO / PET Calculator',
      acad_btn_table: 'Jump to exam table',
      acad_lang_kicker: 'KZ · RU · EN · TR',
      acad_lang_title: 'Four languages of instruction',
      acad_l1_t: 'Kazakh language and humanities',
      acad_l1_d: 'Kazakh language and literature, History of Kazakhstan, geography, homeroom sessions, and national projects.',
      acad_l2_t: 'English-medium sciences and Cambridge PET',
      acad_l2_d: 'Algebra, geometry, physics, chemistry, biology, and computer science in English. Grade 8 students take PET-1 and PET-2 (A2–B2).',
      acad_l3_t: 'Russian language and tracks',
      acad_l3_d: 'Russian language and literature, academic writing, and UNT preparation across Kazakh and Russian tracks.',
      acad_l4_t: 'Turkish language and TSS exam',
      acad_l4_d: 'Speaking and writing practice plus the annual Türkçe Seviye Sınavı (TSS-1) proficiency exam in Grades 8–9.',

      acad_exams_kicker: 'BIL.ORG.KZ DATA · 2025–2027',
      acad_exams_title: 'Official exam schedule (KBO · BTS · PET · TSS)',
      acad_f_all: 'All (9)',
      acad_f_kbo: 'KBO (Olympiad)',
      acad_f_bts: 'BTS (Benchmarks)',
      acad_f_lang: 'PET & TSS (Languages)',
      acad_th_exam: 'Exam',
      acad_th_type: 'Type',
      acad_th_date: 'Date',
      acad_th_groups: 'Grades & Groups',
      acad_th_rules: 'Weights & Thresholds',

      acad_olymp_kicker: 'OLYMPIAD TRAINING',
      acad_olymp_title: 'Olympiad stages at the lyceum',
      acad_olymp_desc: 'At the end of Grade 7, students pick a focus subject for small-group training with teachers and Olympiad coaches.',
      acad_o1_t: 'KBO-1, KBO-2, and KBO-3 (November – April)',
      acad_o1_d: 'Three-round internal Olympiad across the Bilim-Innovation school network with unified rankings and camp selection.',
      acad_o2_t: 'Regional & national rounds, Zhas Galym projects',
      acad_o2_d: 'Participation in the National Olympiad, Zhautykov Olympiad, Presidential Olympiad, and science project competitions.',
      acad_o3_t: 'International Olympiads (IMO, IPhO, IChO, IOI, IBO)',
      acad_o3_d: 'Training candidates for Kazakhstan national teams in mathematics, physics, chemistry, informatics, and biology.',

      /* Campus Page */
      camp_kicker: 'ABOUT · DAILY SCHEDULE · CONTACTS',
      camp_title: 'Daily schedule, clubs, and Kostanay BIL contacts',
      camp_desc: 'Single-shift 08:30 daily routine, main student clubs, Kostanay campus address, school reception phone, and official email.',
      camp_btn_contacts: 'Address & Contacts',
      camp_btn_clubs: 'Student Clubs',

      camp_day_kicker: 'SINGLE SHIFT · FROM 08:30',
      camp_day_title: 'Daily schedule',
      camp_day_desc: 'All classes run in one shift starting at 08:30. Clubs and Olympiad groups meet in the afternoon, followed by evening study in the boarding house.',
      camp_d1_t: 'Core classes (Periods 1–8, 08:30–15:30)',
      camp_d1_d: 'Eight 45-minute periods with 5–10 minute breaks, lab sessions, and language classes.',
      camp_d2_t: 'Lunch, clubs, and Olympiad practice (15:30–18:00)',
      camp_d2_d: 'KBO Olympiad training, KIOT robotics, debate, chess, dombyra, football, and volleyball.',
      camp_d3_t: 'Evening study in the boarding house (19:00–21:00)',
      camp_d3_d: 'Quiet homework and reading hours in residence study halls supervised by boarding mentors.',

      camp_clubs_kicker: 'AFTER-SCHOOL ACTIVITIES',
      camp_clubs_title: 'Clubs and sports',
      camp_c1_t: 'KIOT Robotics & Programming',
      camp_c1_d: 'Arduino, electronics, competitive programming in C++ and Python, and team projects.',
      camp_c2_t: 'Zhas Galym (Science Projects)',
      camp_c2_d: 'Research projects in chemistry, physics, biology, and ecology for regional and national fairs.',
      camp_c3_t: 'Debate, Dombyra & Sports',
      camp_c3_d: 'School debate club, dombyra ensemble, Kitap Time reading club, football, basketball, and volleyball.',

      camp_contact_kicker: 'KOSTANAY · KSK DISTRICT',
      camp_contact_title: 'School address and contacts',
      camp_addr_lbl: 'Address',
      camp_addr_full: '31 Kobylandy Batyr Ave, Kostanay (KSK district)',
      camp_btn_copy: 'Copy address',
      camp_btn_copy_phone: 'Copy phone',
      camp_btn_map: 'Open in Google Maps ↗',
      camp_phone_lbl: 'Reception phone',
      camp_email_lbl: 'Email',

      camp_hours_kicker: 'HOURS & QUICK LINKS',
      camp_hours_title: 'Information for students and parents',
      camp_h1_lbl: 'School week',
      camp_h1_val: 'Monday – Saturday, single shift from 08:30',
      camp_h2_lbl: 'Period bells (1–8)',
      camp_h2_val: '08:30 · 09:20 · 10:15 · 11:10 · 12:05 · 13:00 · 13:55 · 14:45 (45 min each)',
      camp_h3_lbl: 'Direct contact',
      camp_h3_val: 'For academic or administrative questions, call school reception or write to the official lyceum email.',
      camp_link_bil: 'Open bil.org.kz ↗',
      camp_link_edu: 'Open EduPage ↗',

      /* Footer */
      ft_about: 'Kostanay Bilim-Innovation Boarding Lyceum for Gifted Students (Kostanay Region).',
      ft_nav: 'Pages',
      ft_portals: 'BIL Platforms',
      ft_contacts: 'Contacts',
      ft_addr: '31 Kobylandy Batyr Ave, Kostanay'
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
