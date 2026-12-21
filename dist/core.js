/* Horizon 2051: state, language, calculations, exports. */
(function () {
  /* Language: ?lang=ru|en in the address wins, else the first browser language (ru, otherwise en). Nothing is stored. */
  /* The 2026 adjustment is always on; ?cal=off shows the original estimates (nothing is stored). */
  H.calOn = () => {
    try { return !/^(off|0|no|false)$/i.test(new URLSearchParams(location.search).get("cal") || ""); } catch (e) { return true; }
  };
  H.detectLang = () => {
    try {
      const q = (new URLSearchParams(location.search).get("lang") || "").toLowerCase().slice(0, 2);
      if (q === "ru" || q === "en") return q;
    } catch (e) { /* no address available */ }
    const l = ((navigator.languages && navigator.languages[0]) || navigator.language || "en").toLowerCase();
    return l.slice(0, 2) === "ru" ? "ru" : "en";
  };
  H.syncLangUrl = lang => {
    try {
      const u = new URL(location.href);
      u.searchParams.set("lang", lang);
      history.replaceState(null, "", u);
    } catch (e) { /* sandboxed frame: the language still changes, the address does not */ }
  };
  const S = (H.S = {
    lang: H.detectLang(), year: 2036, scen: "base",
    levels: new Set([0, 1, 2, 3]), inds: new Set(H.INDUSTRIES.map(i => i.id)), cases: new Set(H.CASES.map(c => c.id)),
    kind: "all", q: "", extras: true, patterns: false, cal: H.calOn(),
    view: "cards", view2: "matrix", compare: false,
    sel: null, expand: false, sort: "chain"
  });

  /* ---------- strings ---------- */
  H.I = {
    title: ["Horizon 2051", "Horizon 2051"],
    sub: ["Как ИИ и роботы меняют труд людей", "How AI and robots are changing human work"],
    lead: ["Где к 2051 году ИИ помогает людям, где машины работают с ними вместе, а где заменяют их.",
      "Where AI helps people by 2051, where machines work alongside them, and where they replace them."],
    howto: ["Как читать карту", "How to read the map"],
    h1: ["Цвет и цифра показывают, на каком уровне вид деятельности в выбранном году. Это уровень, на котором оказывается середина рабочего времени.", "Colour and digit show the level of an activity in the chosen year: the level where the middle of its working time falls."],
    h2: ["Цвет никогда не единственный признак: рядом всегда стоит цифра 0–3. Для чёрно-белой печати включите узоры в «Фильтрах».", "Colour is never the only cue: a digit 0–3 always sits beside it. For black-and-white printing, turn on patterns under Filters."],
    h3: ["Оценки на 2031–2051 это варианты, предложенные ИИ. Это не прогноз и не статистика. Коды NAICS и SOC реальные, но выбор кода для вида деятельности приблизительный.", "Estimates for 2031–2051 are options suggested by AI. They are not a forecast or statistics. NAICS and SOC codes are real, but matching a code to an activity is approximate."],
    h4: ["Нажмите на вид деятельности, чтобы увидеть задачи, технологии и новые роли.", "Click an activity to see its tasks, technologies and new roles."],
    year: ["Год", "Year"], play: ["Пуск", "Play"], stop: ["Стоп", "Pause"],
    scen: ["Темп перемен", "Pace of change"], slow: ["Медленный", "Slow"], base: ["Базовый", "Base"], fast: ["Быстрый", "Fast"],
    scenHint: ["Меняет две вещи. Внедрение ИИ в отраслях: 3, 6 или 12 пунктов в год. Скорость остальных перемен: ×0,7, ×1 или ×1,4.", "Changes two things. AI adoption by sector: 3, 6 or 12 points a year. Speed of all other changes: ×0.7, ×1 or ×1.4."],
    inds: ["Сектор NAICS", "NAICS sector"], branch: ["Отрасль", "Branch"], kind: ["Тип ИИ", "AI type"],
    kAll: ["Любой", "Any"], kCompute: ["Вычисления и генерация", "Compute and generation"], kEmb: ["Машины и роботы", "Machines and robots"],
    search: ["Поиск: вид деятельности, задача, код, технология", "Search: activity, task, code, technology"],
    extras: ["Показать мои дополнения к рису", "Show my rice additions"], extrasHint: ["пять видов сверх вашего списка", "five activities beyond your list"],
    patterns: ["Узоры вместо одного цвета", "Patterns as well as colour"],
    drCal: ["Поправка 2026", "2026 adjustment"],
    compare: ["Сравнить два вида рядом", "Compare two views side by side"], left: ["Слева", "Left"], right: ["Справа", "Right"],
    allInds: ["Все", "All"], grpTip: ["Показать только эту группу; ещё раз: показать все", "Show only this group; click again to show all"], filters: ["Фильтры", "Filters"], reset: ["Сбросить фильтры", "Reset filters"],
    dyn: ["Как меняется рабочее время", "How working time shifts"],
    dynHint: ["Доля рабочего времени по уровням для выбранных видов деятельности. Нажмите на график, чтобы выбрать год.", "Share of working time by level for the selected activities. Click the chart to pick a year."],
    of: ["из", "of"], acts: ["видов деятельности", "activities"],
    aiTakes: ["ИИ и машины берут", "AI and machines take"],
    aiHint: ["Условная оценка: усиление 20%, частичная автоматизация 65%, полная замена 95% часов.", "Rough index: augmentation 20%, partial automation 65%, full replacement 95% of hours."],
    vCards: ["Карточки", "Cards"], vChain: ["Цепочка", "Chain"], vMatrix: ["Матрица", "Matrix"], vSun: ["Солнце", "Sunburst"], vTree: ["Плитки", "Treemap"], vGraph: ["Созвездия", "Constellations"],
    hCards: ["Отрасли и виды деятельности как карточки: проще всего читать, хорошо для первого знакомства.", "Industries and activities as cards: easiest to read, good for a first look."],
    hChain: ["Путь от начала до конца: видно, где цепочка уже автоматизирована, а где нет. Где дорожки внутри стадии идут параллельно (все цепочки кроме риса), стрелок нет.", "The path from start to finish: shows where the chain is already automated and where it is not. Where tracks inside a stage run in parallel (all chains except rice), there are no arrows."],
    hMatrix: ["Таблица по годам: удобно сравнивать, сортировать и раскрывать до задач.", "A table by year: easy to compare, sort and expand to tasks."],
    hSun: ["Кольца: отрасль, вид деятельности, задача. Видно состав и доли внутри каждого вида.", "Rings: industry, activity, task. Shows composition and shares inside each activity."],
    hTree: ["Площадь равна доле рабочего времени задачи: сразу видно, сколько труда в каждом цвете.", "Area equals the task's share of working time: shows how much labour sits in each colour."],
    hGraph: ["Каждое созвездие это цепочка, каждая звезда это вид деятельности. Нажмите «Пуск»: звёзды загораются, когда в работу приходит ИИ.", "Each constellation is a chain, each star is an activity. Press Play: stars light up as AI enters the work."],
    hGraphTip: ["Чем выше уровень, тем ярче звезда. Сплошная линия соединяет работы, которые идут друг за другом, пунктир ведёт в другую цепочку. Расстояния ничего не значат. Звезду можно потянуть, а нажатие на название созвездия приближает его. Масштаб: кнопки или Ctrl и колесо мыши.", "The higher the level, the brighter the star. A solid line joins jobs that follow each other, a dashed one leads to another chain. Distances mean nothing. Pull a star, or click a constellation's name to zoom in. Zoom: the buttons, or Ctrl and the mouse wheel."],
    skyTech: ["Где работает технология", "Where a technology works"], skyZoom: ["Приблизить или вернуться ко всему небу", "Zoom in, or back to the whole sky"],
    skyIn: ["Приблизить", "Zoom in"], skyOut: ["Отдалить", "Zoom out"], skyAll: ["Всё небо", "Whole sky"],
    colAct: ["Вид деятельности", "Activity"], colNow: ["В выбранном году", "In chosen year"], sort: ["Порядок", "Order"],
    sChain: ["По цепочке", "Along the chain"], sIdx: ["По доле ИИ", "By AI share"], sName: ["По названию", "By name"],
    tasksToggle: ["Показать задачи", "Show tasks"],
    none: ["Ничего не найдено. Ослабьте фильтры.", "Nothing found. Loosen the filters."],
    drTasks: ["Задачи", "Tasks"], drPath: ["Путь 2026–2051", "Path 2026–2051"], drShare: ["Доля рабочего времени в выбранном году", "Share of working time in the chosen year"],
    drEx: ["Что есть сегодня", "What exists today"], drRoles: ["Новые роли", "New roles"], drNote: ["Оговорка", "Caveat"], drClose: ["Закрыть", "Close"],
    drCodes: ["Коды", "Codes"], drCopy: ["Скопировать этот вид", "Copy this activity"],
    time: ["времени", "of time"], then: ["затем", "then"], stays: ["остаётся", "stays"],
    exportBtn: ["Экспорт и копирование", "Export and copy"], exportTitle: ["Экспорт и копирование", "Export and copy"],
    scope: ["Что выгрузить", "What to export"], scopeSel: ["Текущая выборка", "Current selection"], scopeAll: ["Весь набор", "Whole dataset"],
    withTasks: ["Детализировать до задач", "Include tasks"],
    copy: ["Скопировать", "Copy"], copied: ["Скопировано", "Copied"], copyFail: ["Не удалось. Выделите текст и нажмите Ctrl+C.", "Could not copy. Select the text and press Ctrl+C."],
    download: ["Скачать файл", "Download file"],
    fCsv: ["CSV", "CSV"], fMd: ["Markdown", "Markdown"], fMmC: ["Mermaid: цепочка", "Mermaid: chain"], fMmT: ["Mermaid: иерархия", "Mermaid: hierarchy"], fJson: ["JSON", "JSON"], fCy: ["Cypher (Neo4j)", "Cypher (Neo4j)"],
    uCsv: ["Вставьте в Excel, Google Таблицы или загрузите в Python.", "Paste into Excel or Google Sheets, or load it in Python."],
    uMd: ["Для Notion, GitHub, Obsidian, Telegram-постов и отчётов.", "For Notion, GitHub, Obsidian and reports."],
    uMmC: ["Вставьте на mermaid.live или в блок mermaid в GitHub, Notion, Obsidian.", "Paste into mermaid.live or a mermaid block in GitHub, Notion, Obsidian."],
    uMmT: ["Дерево отрасль → вид деятельности → задача с цветами уровней.", "Tree: industry → activity → task, coloured by level."],
    uJson: ["Для кода и для загрузки в любую базу.", "For code and for loading into any database."],
    uCy: ["Скрипт для графовой базы Neo4j: узлы Industry, Activity, Task, Tech и связи между ними.", "A script for the Neo4j graph database: Industry, Activity, Task and Tech nodes with their relationships."],
    ghRepo: ["Репозиторий на GitHub", "Repository on GitHub"],
    ghAuthor: ["Автор: pvolyntsev", "Author: pvolyntsev"],
    foot: ["Horizon 2051 · учебная симуляция. Значения после 2026 года это варианты, предложенные ИИ.", "Horizon 2051 · a learning simulation. Values after 2026 are options suggested by AI."],
    introTitle: ["Сначала прочитайте", "Read this first"],
    introP1: ["Перед изучением результатов загляните в дисклеймер.", "Before you study the results, check the disclaimer."],
    introP2: ["Главное: все цифры выглядят логично, но это вымысел. Оценки после 2026 года придумал ИИ, за ними нет данных. Исследование носит скорее развлекательный характер.", "The main thing: every number looks logical, but it is fiction. The estimates after 2026 were made up by AI and have no data behind them. This study is closer to entertainment."],
    introOpen: ["Открыть дисклеймер", "Open the disclaimer"], introClose: ["Закрыть", "Close"],
    disBtn: ["Дисклеймер", "Disclaimer"], disTitle: ["Дисклеймер", "Disclaimer"],
    extraTag: ["дополнение", "addition"],
    stageOf: ["Этап", "Stage"],
    techActive: ["работает в задачах", "active in tasks"], techWhere: ["Где применяется", "Where used"],
    legendTip: ["Нажмите, чтобы показать или скрыть уровень", "Click to show or hide this level"]
  };
  H.DIS = [
    { h: ["Что это", "What this is"], p: ["Учебная симуляция. Она показывает, как могло бы выглядеть распределение труда между людьми, ИИ и роботами к 2051 году. Это не прогноз и не исследование. Примеры: двенадцать цепочек: «рис», «скот», «птица», «рыба», «ПО, машины и игры», «энергетика», «микроэлектроника», «строительство», «ремонт», «здравоохранение», «образование» и «финансы».", "A learning simulation. It shows how work might be split between people, AI and robots by 2051. It is not a forecast or a study. The examples are twelve chains: rice, livestock, poultry, fish, software with machines and games, energy, microelectronics, construction, repair, health, education and finance."] },
    { h: ["Откуда цифры", "Where the numbers come from"], p: ["Все оценки после 2026 года, то есть уровни, доли времени и годы переходов, предложены ИИ (Claude) и не проверены экспертами. Исключение одно: старт 2026 года поправлен по опросам, и это сдвигает часть следующих переходов (см. «Поправка 2026 по данным опросов» ниже). Остальное не опирается на статистику занятости или отраслевые отчёты. Названия компаний и продуктов в разделе «Что есть сегодня» сверены с открытыми источниками в декабре 2026 года, но быстро устаревают. Это не реклама.", "All estimates after 2026, meaning levels, time shares and transition years, were suggested by AI (Claude) and have not been checked by experts. There is one exception: the 2026 starting point is adjusted to surveys, which also moves some later transitions (see “How the 2026 start is adjusted” below). The rest is not based on employment statistics or industry reports. Company and product names under “What exists today” were checked against public sources in December 2026, but they go out of date quickly. This is not advertising."] },
    { h: ["Как читать уровни", "How to read the levels"], p: ["0 без ИИ, 1 усиление, 2 частичная автоматизация, 3 полная замена. Уровень вида деятельности равен уровню, на котором оказывается середина его рабочего времени. Показатель «ИИ и машины берут» условный: усиление считается как 20%, частичная автоматизация как 65%, полная замена как 95% часов.", "0 no AI, 1 augmentation, 2 partial automation, 3 full replacement. An activity's level is the level where the middle of its working time falls. “AI and machines take” is a rough index: augmentation counts as 20%, partial automation as 65%, full replacement as 95% of hours."] },
    { h: ["Поправка 2026 по данным опросов", "How the 2026 start is adjusted"], cal: true, p: [
      "Опрос Census (BTOS, ноябрь 2025 — январь 2026) спросил фирмы, используют ли они ИИ хоть в какой-то функции бизнеса. В среднем ответили «да» около 18%, но по секторам разброс большой: от 38% в информации до 5–10% в сельском хозяйстве и добыче. Поэтому в отстающих секторах ИИ-инструменты, которые я сначала ставил уже на 2026 год, появляются позже: чем ниже доля, тем больше задержка (таблица ниже). Следующие переходы этих задач сдвигаются на половину задержки. Правило касается только задач с языковыми моделями, прогнозами, зрением и генерацией; роботов и давно работающую автоматику оно не меняет. Для разработки ПО взят опрос Stack Overflow 2025 (ИИ уже используют около 79% участников), сдвига там нет. Темп зависит от переключателя «Темп перемен»: 3 пункта в год в медленном сценарии, 6 в базовом, 12 в быстром. Эти темпы и порог 50% это мои допущения, данными они не подтверждены. Сравните сценарии, чтобы увидеть, насколько выводы от них зависят. Чтобы увидеть исходные оценки без поправки, добавьте к адресу страницы ?cal=off.",
      "The Census survey (BTOS, Nov 2025 to Jan 2026) asked firms whether they use AI in any business function. On average about 18% said yes, but sectors differ a lot: from 38% in information to 5–10% in agriculture and mining. So in lagging sectors the AI tools I first placed already in 2026 appear later: the lower the share, the longer the delay (table below). Later transitions of these tasks move by half the delay. The rule only affects tasks driven by language models, forecasting, vision and generation; robots and long-established automation are not changed. For software development the Stack Overflow 2025 survey is used (about 79% of respondents already use AI), so there is no delay there. The pace follows the “Pace of change” switch: 3 points a year in the slow scenario, 6 in the base one, 12 in the fast one. These paces and the 50% threshold are my assumptions and are not confirmed by data. Compare the scenarios to see how much the conclusions depend on them. To see the original estimates without the adjustment, add ?cal=off to the page address."],
      links: [
      { t: ["Census: The Microstructure of AI Diffusion (CES-WP-26-25)", "Census: The Microstructure of AI Diffusion (CES-WP-26-25)"], u: "https://www.census.gov/library/working-papers/2026/adrm/CES-WP-26-25.html", n: ["доли фирм по секторам после смены вопроса", "firm shares by sector after the question change"] },
      { t: ["Stack Overflow Developer Survey 2025: ИИ", "Stack Overflow Developer Survey 2025: AI"], u: "https://survey.stackoverflow.co/2025/ai", n: ["ежедневно 47,1%, еженедельно 17,7%, реже 13,7%: в сумме 78,5% участников", "daily 47.1%, weekly 17.7%, less often 13.7%: 78.5% of respondents in total"] }] },
    { h: ["Что упрощено", "What is simplified"], p: ["Переключатель «Темп перемен» меняет темп внедрения ИИ в отраслях и растягивает или сжимает сроки остальных перемен (×0,7 или ×1,4). На деле отрасли могут меняться рывками, а не ровно. Все виды деятельности в «плитках» и «солнце» равны по размеру, потому что данных о числе занятых нет. Страны, размеры хозяйств, законы и цены не учитываются, хотя они сильно влияют на скорость перемен.", "The “Pace of change” switch sets how fast sectors adopt AI and stretches or compresses the timing of other changes (×0.7 or ×1.4). In reality sectors may change in jumps rather than evenly. All activities in the treemap and sunburst are equal in size because there is no headcount data. Countries, farm sizes, laws and prices are not modelled, although they strongly affect the pace."] },
    { h: ["О чём карта не говорит", "What the map does not cover"], p: ["Карта не отвечает, на что люди будут жить: в ней нет зарплат, доходов, налогов, пособий и числа рабочих мест. Полная замена означает, что задачу могут выполнять машины, а не что людей уволят или что работа станет необязательной.", "The map does not answer how people will earn a living: it has no wages, incomes, taxes, benefits or job counts. Full replacement means machines can do the task, not that people will be laid off or that work will become optional."] },
    { h: ["Коды NAICS и SOC", "NAICS and SOC codes"], p: ["Каждый код проверен по официальным таблицам NAICS 2022 и SOC 2018 (Census Bureau): такой код существует. Но выбор кода для вида деятельности — суждение ИИ и может быть спорным. Для проектирования чипов классификация неоднозначна. Проверяйте, если используете в работе.", "Every code was checked against the official NAICS 2022 and SOC 2018 tables (Census Bureau): the code exists. But matching a code to an activity is an AI judgement and can be debatable. For chip design the classification is ambiguous. Check them before using them in your work."] },
    { h: ["Исследования, которые я нашёл", "Studies I found"], p: ["Эти работы я нашёл поиском в декабре 2026 года и использую в основном для сверки. В расчёт карты вошли только опрос Census и опрос Stack Overflow, и только для поправки 2026 года. Известны также работы Фрея и Осборна (2013) и Элоунду с соавторами (2023), но их я не открывал, ссылок нет.", "I found these through a web search in December 2026 and use them mostly as a cross-check. Only the Census and Stack Overflow surveys feed into the map, and only for the 2026 adjustment. The work of Frey and Osborne (2013) and of Eloundou and co-authors (2023) is also well known, but I did not open it, so there are no links."], links: [
      { t: ["Census: использование ИИ в бизнесе (опрос BTOS)", "Census: AI use in business (BTOS survey)"], u: "https://census.gov/library/stories/2026/05/ai-use-businesses.html", n: ["доля фирм с ИИ по секторам и размеру", "share of firms using AI by sector and size"] },
      { t: ["Stack Overflow Developer Survey 2025: ИИ", "Stack Overflow Developer Survey 2025: AI"], u: "https://survey.stackoverflow.co/2025/ai", n: ["доля разработчиков, использующих ИИ-инструменты", "share of developers using AI tools"] },
      { t: ["IFR World Robotics 2026", "IFR World Robotics 2026"], u: "https://ifr.org/ifr-press-releases/news/five-million-robots-now-operate-in-factories-globally/27154", n: ["парк промышленных роботов в 2025 году: 5 млн, +9% за год", "industrial robots in operation in 2025: 5 million, up 9% in a year"] },
      { t: ["Anthropic Economic Index, январь 2026", "Anthropic Economic Index, January 2026"], u: "https://www.anthropic.com/research/anthropic-economic-index-january-2026-report", n: ["использование Claude по задачам O*NET: усиление и автоматизация", "Claude usage by O*NET task: augmentation and automation"] },
      { t: ["WEF Future of Jobs Report 2025", "WEF Future of Jobs Report 2025"], u: "https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/", n: ["опрос работодателей: создание и исчезновение рабочих мест до 2030 года", "employer survey: jobs created and displaced to 2030"] }
    ] },
    { h: ["Мнения для сравнения", "Opinions to compare with"], p: ["Это прогнозы и мнения, а не данные: в расчёт карты они не входят.", "These are forecasts and opinions, not data: they do not feed into the map."], links: [
      { t: ["Элад Гил: AI 10X acceleration in 2027 (X, декабрь 2026)", "Elad Gil: AI 10X acceleration in 2027 (X, December 2026)"], u: "https://x.com/eladgil/status/2133665154470683001", n: ["возможности ИИ растут быстрее, чем его внедрение; автор инвестирует в компании, которые приводит в пример", "AI capabilities grow faster than adoption; the author invests in companies he uses as examples"] },
      { t: ["The Broken Globe: Илон Маск о необязательной работе (Facebook, ноябрь 2026)", "The Broken Globe: Elon Musk on work becoming optional (Facebook, November 2026)"], u: "https://www.facebook.com/thebrokenglobe/posts/pfbid02Bgtku5oPNAioG1RZ8Pa33id2wVgiS4PsZirUbhm1YuVHWNkZSzUnSe9WFT63h1ool", n: ["пересказ интервью; Маск называет срок 10–20 лет и сам выпускает роботов и ИИ", "a retelling of interviews; Musk gives 10–20 years and makes robots and AI himself"] }
    ] },
    { h: ["Чем проверены коды и названия", "What the codes and names were checked against"], p: ["Существование кодов проверено по официальным таблицам. Названия компаний и продуктов сверены с этими открытыми страницами; они быстро устаревают.", "The existence of the codes was checked against the official tables. Company and product names were checked against these public pages; they go out of date quickly."], links: [
      { t: ["NAICS 2022: таблица кодов (Census)", "NAICS 2022: code table (Census)"], u: "https://www.census.gov/naics/2022NAICS/2-6%20digit_2022_Codes.xlsx", n: ["проверка существования кодов NAICS", "existence check for NAICS codes"] },
      { t: ["SOC 2018: список профессий (Census)", "SOC 2018: occupation list (Census)"], u: "https://www2.census.gov/programs-surveys/demo/guidance/industry-occupation/2018-occupation-code-list-and-crosswalk.xlsx", n: ["проверка существования кодов SOC", "existence check for SOC codes"] },
      { t: ["Sweetgreen продал Spyce компании Wonder", "Sweetgreen sells Spyce to Wonder"], u: "https://www.restaurantdive.com/news/sweetgreen-sells-spyce-wonder-186-million/804959/", n: ["", ""] },
      { t: ["Amazon убрала Just Walk Out из магазинов Fresh", "Amazon removes Just Walk Out from Fresh stores"], u: "https://fortune.com/2024/04/03/amazon-removing-cashierless-just-walk-out-system-fresh-grocery-stores/", n: ["", ""] },
      { t: ["Serve Robotics", "Serve Robotics"], u: "https://serverobotics.com/info", n: ["", ""] },
      { t: ["Google: агент Big Sleep находит уязвимости", "Google: the Big Sleep agent finds vulnerabilities"], u: "https://blog.google/technology/safety-security/cybersecurity-updates-summer-2025/", n: ["", ""] },
      { t: ["Intercom Fin", "Intercom Fin"], u: "https://intercom.com/fin", n: ["", ""] },
      { t: ["Cadence: ИИ в проектировании чипов", "Cadence: AI in chip design"], u: "https://www.cadence.com/en_US/home/explore/ai-chip-design.html", n: ["", ""] },
      { t: ["Synopsys DSO.ai: более 100 чипов (Tom’s Hardware)", "Synopsys DSO.ai: over 100 chips (Tom’s Hardware)"], u: "https://www.tomshardware.com/uk/news/ai-chip-layout-tool-has-helped-design-over-100-chips", n: ["", ""] },
      { t: ["Nabors: автоматизация буровой площадки", "Nabors: rig-floor automation"], u: "https://www.nabors.com/nabors-fully-automates-existing-land-rig/", n: ["", ""] },
      { t: ["Boston Dynamics: энергетика и добыча", "Boston Dynamics: energy and natural resources"], u: "https://bostondynamics.com/industry/energy-natural-resources/", n: ["", ""] },
      { t: ["KLA: контроль дефектов на пластинах", "KLA: wafer defect inspection"], u: "https://kla.com/products/wafer-manufacturing/wafer-defect-inspection-review", n: ["", ""] }
    ] },
    { h: ["Как не использовать", "What not to use it for"], p: ["Не принимайте по этой карте решений о найме, увольнении, выборе профессии или инвестициях.", "Do not use this map to decide on hiring, layoffs, career choice or investments."] }
  ];
  H.li = () => (S.lang === "ru" ? 0 : 1);
  H.nActs = n => {
    if (S.lang !== "ru") return n + (n === 1 ? " activity" : " activities");
    const m10 = n % 10, m100 = n % 100;
    return n + (m10 === 1 && m100 !== 11 ? " вид деятельности" : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? " вида деятельности" : " видов деятельности");
  };
  H.filtersOn = () => S.cases.size < H.CASES.length || S.levels.size < 4 || S.inds.size < H.INDUSTRIES.length || S.kind !== "all" || S.q.trim() !== "" || !S.extras;
  H.t = k => H.I[k][H.li()];
  H.x = p => (Array.isArray(p) ? p[H.li()] : p);
  H.K = () => H.SCEN[S.scen];

  /* ---------- calculations ---------- */
  H.levelAt = (task, y) => {
    const adj = S.cal && task.adj[S.scen];                         /* adjusted path: already in calendar years */
    const st = adj || task.steps, ye = adj ? y : H.Y0 + (y - H.Y0) * H.K();
    let l = st[0][1];
    for (let i = 1; i < st.length; i++) if (st[i][0] <= ye + 1e-9) l = st[i][1];
    return l;
  };
  H.shares = (a, y) => {
    const s = [0, 0, 0, 0];
    a.tasks.forEach(t => (s[H.levelAt(t, y)] += t.w));
    return s;
  };
  H.headline = s => {
    let c = 0;
    for (let l = 0; l < 4; l++) { c += s[l]; if (c >= 50) return l; }
    return 3;
  };
  H.aiShare = s => (0.2 * s[1] + 0.65 * s[2] + 0.95 * s[3]);
  H.hl = (a, y) => H.headline(H.shares(a, y == null ? S.year : y));
  H.firstYear = (task, min) => {
    for (let y = H.Y0; y <= H.Y1; y++) if (H.levelAt(task, y) >= min) return y;
    return null;
  };
  H.hlTimeline = a => {
    const out = []; let prev = -1;
    for (let y = H.Y0; y <= H.Y1; y++) { const l = H.hl(a, y); if (l !== prev) { out.push({ year: y, level: l }); prev = l; } }
    return out;
  };
  H.taskTimeline = t => {
    const out = []; let prev = -1;
    for (let y = H.Y0; y <= H.Y1; y++) { const l = H.levelAt(t, y); if (l !== prev) { out.push({ year: y, level: l }); prev = l; } }
    return out;
  };
  H.matchKind = a => {
    if (S.kind === "all") return true;
    return a.tasks.some(t => t.tech.some(k => { const kd = H.TECH[k].kind; return kd === "mixed" || kd === (S.kind === "compute" ? "compute" : "embodied"); }));
  };
  H.hay = a => {
    if (a._hay) return a._hay;
    const parts = [a.name.join(" "), a.sh.join(" "), a.naics, a.soc, a.desc.join(" "), a.roles.join(" "), H.indById[a.ind].name.join(" ")];
    a.tasks.forEach(t => { parts.push(t.name.join(" ")); t.tech.forEach(k => parts.push(k + " " + H.TECH[k].name.join(" "))); });
    return (a._hay = parts.join(" ").toLowerCase());
  };
  H.matchQ = a => { const q = S.q.trim().toLowerCase(); return !q || q.split(/\s+/).every(w => H.hay(a).includes(w)); };
  H.visible = applyLevel =>
    H.ACTS.filter(a => (S.extras || !a.extra) && S.cases.has(a.case) && S.inds.has(a.ind) && H.matchKind(a) && H.matchQ(a) && (!applyLevel || S.levels.has(H.hl(a))));

  /* ---------- html helpers ---------- */
  H.esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  H.badge = (l, cls) => `<span class="badge lv${l} ${cls || ""}" aria-hidden="true">${l}</span>`;
  H.lname = l => H.x(H.LEVELS[l].name);
  H.bar = (s, big) => {
    const tot = s[0] + s[1] + s[2] + s[3] || 1;
    return `<span class="bar${big ? " big" : ""}" role="img" aria-label="${s.map((v, i) => H.lname(i) + " " + Math.round((v * 100) / tot) + "%").join(", ")}">` +
      s.map((v, i) => (v ? `<i class="lv${i}" style="width:${(v * 100) / tot}%"></i>` : "")).join("") + `</span>`;
  };
  H.strip = (fn, cur) => {
    let h = '<span class="strip" aria-hidden="true">';
    for (let y = H.Y0; y <= H.Y1; y++) h += `<i class="lv${fn(y)}${y === cur ? " cur" : ""}" title="${y}"></i>`;
    return h + "</span>";
  };
  H.aiPct = a => Math.round(H.aiShare(H.shares(a, S.year)));

  H.SW_EDGES = [["pm", "req"], ["req", "arch"], ["req", "ux"], ["req", "gdes"], ["arch", "front"], ["arch", "back"], ["arch", "ml"], ["arch", "embed"], ["ux", "front"],
    ["gdes", "gart"], ["gdes", "gcode"], ["gdes", "gnar"], ["embed", "cnc"], ["embed", "robo"], ["embed", "hil"], ["cnc", "hil"], ["robo", "hil"],
    ["front", "qa"], ["back", "qa"], ["ml", "qa"], ["gcode", "play"], ["gart", "play"], ["gnar", "play"], ["qa", "ops"], ["hil", "ops"], ["play", "ops"], ["ops", "sec"], ["ops", "supp"],
    ["ngeo", "ndrill"], ["ngeo", "neng"], ["neng", "nbuild"], ["ndrill", "nops"], ["nbuild", "npp"], ["nbuild", "nsol"], ["nops", "npp"], ["npp", "ndisp"], ["nsol", "ndisp"], ["nstor", "ndisp"],
    ["ndisp", "nline"], ["ndisp", "nfcst"], ["nfcst", "nmeter"], ["nline", "nmeter"], ["npp", "nsafe"], ["nline", "nsafe"],
    ["cspec", "crtl"], ["crtl", "cver"], ["crtl", "cphys"], ["cver", "cphys"], ["cphys", "cfab"], ["cproc", "cfab"], ["csup", "cfab"], ["cdes", "cfab"], ["cfab", "cinsp"], ["cfab", "cmaint"],
    ["cinsp", "cpack"], ["cfab", "cpack"], ["cdes", "csvc"], ["csvc", "cmaint"],
    /* links between branches */ ["cpack", "embed"], ["ndisp", "ops"], ["ndisp", "cfab"],
    ["lgen", "lmilk"], ["lgen", "lbeef"], ["lgen", "lpig"], ["lfeed", "lmilk"], ["lfeed", "lbeef"], ["lfeed", "lpig"], ["lvet", "lmilk"], ["lvet", "lbeef"], ["lvet", "lpig"],
    ["lmgmt", "lfeed"], ["lmilk", "ldairy"], ["lbeef", "lhaul"], ["lpig", "lhaul"], ["lhaul", "lslaug"], ["lslaug", "lqc"], ["ldairy", "lqc"],
    ["fstock", "fplan"], ["fplan", "ftuna"], ["fplan", "fpoll"], ["fvessel", "ftuna"], ["fvessel", "fpoll"], ["fhatch", "faqu"], ["ftuna", "fland"], ["fpoll", "fland"], ["faqu", "fland"], ["fland", "fproc"], ["fproc", "ftrace"],
    /* shared tail with the rice branch */ ["pgen", "pbroil"], ["pgen", "player"], ["pgen", "pturk"], ["pfeed", "pbroil"], ["pfeed", "player"], ["pfeed", "pturk"], ["pvet", "pbroil"], ["pvet", "player"], ["pvet", "pturk"],
    ["pmgmt", "pfeed"], ["pbroil", "pcatch"], ["pturk", "pcatch"], ["pcatch", "pslaug"], ["pslaug", "pqc"], ["player", "peggs"], ["peggs", "pqc"],
    /* poultry joins the shared tail */ ["pslaug", "truck"], ["peggs", "truck"], ["pqc", "retail"], ["lvet", "pvet"],
    ["lslaug", "truck"], ["ldairy", "truck"], ["lqc", "retail"], ["fland", "truck"], ["fproc", "ship"], ["ftrace", "retail"],
    ["hintake", "hdoc"], ["hdoc", "himg"], ["hdoc", "hlab"], ["hlab", "himg"], ["hdoc", "hsurg"], ["himg", "hsurg"], ["hdoc", "hmental"], ["hsurg", "hicu"], ["hicu", "hnurse"], ["hnurse", "helder"],
    ["hdoc", "hpharm"], ["hdrug", "hpharm"], ["hdoc", "hnote"], ["hnote", "hadmin"],
    ["ksurvey", "kdesign"], ["kdesign", "kstruct"], ["kdesign", "kcost"], ["kstruct", "kpm"], ["kcost", "kpm"], ["kpm", "kearth"], ["kpm", "kroad"], ["kearth", "kconc"], ["kconc", "kbrick"],
    ["kbrick", "kmep"], ["kmep", "kfinish"], ["kfinish", "kqa"], ["kroad", "kqa"], ["kpm", "kqa"], ["kqa", "kmaint"],
    ["ucurr", "uprep"], ["uadmin", "ulect"], ["uprep", "ulect"], ["ulect", "ututor"], ["ulect", "uclass"], ["ulect", "uvoc"], ["uclass", "usupport"], ["ulect", "ugrade"], ["ututor", "ugrade"],
    ["uvoc", "ucred"], ["ugrade", "ucred"], ["ures", "ucurr"],
    ["mkyc", "mloan"], ["mkyc", "mfraud"], ["mcall", "mfraud"], ["mcash", "mloan"], ["madvis", "mtrade"], ["mloan", "mrisk"], ["minsur", "mclaim"], ["minsur", "mrisk"], ["mtrade", "mrisk"],
    ["mclaim", "mfraud"], ["mrisk", "mcomp"], ["mfraud", "mcomp"], ["macct", "mtax"], ["mcomp", "mtax"], ["mloan", "macct"],
    /* more links between branches */ ["hadmin", "minsur"], ["nbuild", "kpm"], ["kmaint", "ndisp"],
    ["rtriage", "rdisp"], ["rdisp", "rcar"], ["rdisp", "rev"], ["rdisp", "rappl"], ["rdisp", "rphone"], ["rdisp", "rhome"], ["rdisp", "rroof"], ["rdisp", "rindus"],
    ["rcar", "rparts"], ["rev", "rparts"], ["rappl", "rparts"], ["rphone", "rparts"], ["rindus", "rparts"], ["rindus", "rar"], ["rparts", "rright"],
    ["kmaint", "rhome"], ["csvc", "rindus"]];
  H.edges = acts => {
    const ids = new Set(acts.map(a => a.id)), out = [];
    H.CASES.forEach(c => {
      if (c.linear) { const ord = acts.filter(a => a.case === c.id).sort((a, b) => a.step - b.step); for (let i = 0; i + 1 < ord.length; i++) out.push([ord[i].id, ord[i + 1].id]); }
      
    });
    H.SW_EDGES.forEach(e => { if (ids.has(e[0]) && ids.has(e[1])) out.push(e); });
    return out;
  };

  /* ---------- exports ---------- */
  const EX = (H.exp = {});
  const csvq = v => { const s = v == null ? "" : String(v); return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  const csvRows = rows => rows.map(r => r.map(csvq).join(",")).join("\n");
  const grpB = acts => H.CASES.map(c => ({ c, inds: H.INDUSTRIES.filter(i => i.case === c.id).map(i => ({ ind: i, acts: acts.filter(a => a.ind === i.id) })).filter(g => g.acts.length) })).filter(b => b.inds.length);
  const grp = acts => H.INDUSTRIES.map(i => ({ ind: i, acts: acts.filter(a => a.ind === i.id) })).filter(g => g.acts.length);
  const E = l => H.LEVELS[l].emoji;
  const mmq = s => String(s).replace(/"/g, "'");
  const cyq = s => "'" + String(s).replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "'";

  EX.csv = (acts, o) => {
    const L = H.li(), ms = H.MILESTONES;
    if (o.tasks) {
      const head = ["branch_id", "industry_id", "industry", "naics_sector", "activity_id", "activity", "naics", "soc", "task_id", "task", "task_type", "weight_pct", "tech"]
        .concat(ms.map(y => "lvl_" + y), ["year_reaches_1", "year_reaches_2", "year_reaches_3", "scenario"]);
      const rows = [head];
      acts.forEach(a => a.tasks.forEach(t => rows.push([a.case, a.ind, H.indById[a.ind].name[L], H.indById[a.ind].naics, a.id, a.name[L], a.naics, a.soc, t.id, t.name[L], t.type, t.w, t.tech.join("|")]
        .concat(ms.map(y => H.levelAt(t, y)), [1, 2, 3].map(m => H.firstYear(t, m) || ""), [S.scen]))));
      return csvRows(rows);
    }
    const head = ["branch_id", "industry_id", "industry", "naics_sector", "activity_id", "activity", "naics", "soc", "chain_step", "is_addition"]
      .concat(ms.map(y => "lvl_" + y), ms.map(y => "ai_share_pct_" + y), ["scenario"]);
    const rows = [head];
    acts.forEach(a => rows.push([a.case, a.ind, H.indById[a.ind].name[L], H.indById[a.ind].naics, a.id, a.name[L], a.naics, a.soc, a.step, a.extra ? 1 : 0]
      .concat(ms.map(y => H.hl(a, y)), ms.map(y => Math.round(H.aiShare(H.shares(a, y)))), [S.scen])));
    return csvRows(rows);
  };

  EX.md = (acts, o) => {
    const L = H.li(), ms = H.MILESTONES, ru = L === 0;
    const out = [];
    out.push(`# Horizon 2051 · ${H.t("sub")}`, "");
    out.push(`${ru ? "Темп перемен" : "Pace"}: **${H.t(S.scen)}**${S.cal ? (ru ? ` (внедрение ИИ: ${H.CAL.pace[S.scen]} п. в год)` : ` (AI adoption: ${H.CAL.pace[S.scen]} points a year)`) : ""} · ${ru ? "год среза" : "snapshot year"}: **${S.year}**`, "");
    out.push(H.LEVELS.map(l => `${l.emoji} ${l.n} ${l.name[L]}`).join(" · "), "");
    out.push(`> ${H.t("h3")}`, "");
    grpB(acts).forEach(b => { out.push(`## ${b.c.name[L]}`, ""); b.inds.forEach(g => {
      out.push(`### ${g.ind.name[L]} (NAICS ${g.ind.naics})`, "");
      out.push(`| ${H.t("colAct")} | NAICS | SOC | ${ms.join(" | ")} | ${H.t("aiTakes")} ${S.year} |`);
      out.push(`|${"---|".repeat(ms.length + 4)}`);
      g.acts.forEach(a => out.push(`| ${a.name[L]}${a.extra ? " *" : ""} | ${a.naics} | ${a.soc} | ${ms.map(y => E(H.hl(a, y)) + " " + H.hl(a, y)).join(" | ")} | ${H.aiPct(a)}% |`));
      out.push("");
      if (o.tasks) g.acts.forEach(a => {
        out.push(`#### ${a.name[L]}`, "", `| ${H.t("drTasks")} | ${ru ? "Тип" : "Type"} | % | ${ms.join(" | ")} |`, `|${"---|".repeat(ms.length + 3)}`);
        a.tasks.forEach(t => out.push(`| ${t.name[L]} | ${H.TYPES[t.type][L]} | ${t.w} | ${ms.map(y => E(H.levelAt(t, y)) + " " + H.levelAt(t, y)).join(" | ")} |`));
        out.push("");
      });
    }); });
    if (acts.some(a => a.extra)) out.push(`\\* ${ru ? "дополнение к исходному списку" : "addition to the original list"}`, "");
    return out.join("\n");
  };

  const mmDefs = [
    "  classDef L0 fill:#16181C,stroke:#000,color:#fff",
    "  classDef L1 fill:#F5C400,stroke:#7a6200,color:#14171B",
    "  classDef L2 fill:#7B3FE4,stroke:#4b1fa8,color:#fff",
    "  classDef L3 fill:#0E8F52,stroke:#06592f,color:#fff"
  ];
  EX.mmChain = acts => {
    const L = H.li(), out = ["flowchart LR", `  %% ${H.t("sub")} · ${S.year} · ${H.t(S.scen)}`].concat(mmDefs);
    grp(acts).forEach(g => {
      out.push(`  subgraph ${g.ind.id}["${mmq(g.ind.name[L])} · NAICS ${g.ind.naics}"]`);
      g.acts.forEach(a => out.push(`    n_${a.id}["${mmq(a.sh[L])} · ${H.hl(a)}"]:::L${H.hl(a)}`));
      out.push("  end");
    });
    H.edges(acts).forEach(e => out.push(`  n_${e[0]} --> n_${e[1]}`));
    return out.join("\n");
  };
  EX.mmTree = (acts, o) => {
    const L = H.li(), out = ["flowchart LR", `  %% ${H.t("sub")} · ${S.year} · ${H.t(S.scen)}`].concat(mmDefs);
    out.push(`  root(["${mmq(H.t("sub"))}"])`);
    grpB(acts).forEach(b => out.push(`  root --> br_${b.c.id}["${mmq(b.c.sh[L])}"]`));
    grp(acts).forEach(g => {
      out.push(`  br_${g.ind.case} --> ${g.ind.id}["${mmq(g.ind.sh[L])}"]`);
      g.acts.forEach(a => {
        out.push(`  ${g.ind.id} --> n_${a.id}["${mmq(a.sh[L])} · ${H.hl(a)}"]:::L${H.hl(a)}`);
        if (o.tasks) a.tasks.forEach(t => out.push(`  n_${a.id} --> n_${t.id}["${mmq(t.name[L])} · ${H.levelAt(t, S.year)}"]:::L${H.levelAt(t, S.year)}`));
      });
    });
    return out.join("\n");
  };

  EX.json = (acts, o) => JSON.stringify({
    meta: { title: "Horizon 2051", topic: H.t("sub"), calibration: S.cal ? { source: "Census BTOS, Nov 2025 to Jan 2026 (CES-WP-26-25); Stack Overflow Developer Survey 2025 for software", pace_points_per_year: H.CAL.pace[S.scen], pace_by_scenario: H.CAL.pace, target_share: H.CAL.target, sectors: Object.fromEntries(H.INDUSTRIES.map(i => [i.id, { sector: i.cal.sec, rate: i.cal.rate, ...i.cal[S.scen] }])) } : null, scenario: S.scen, speed: H.K(), year: S.year, years: H.MILESTONES, levels: H.LEVELS.map(l => ({ n: l.n, name: l.name[H.li()] })), note: H.t("h3") },
    industries: grp(acts).map(g => ({
      id: g.ind.id, branch: g.ind.case, naics: g.ind.naics, name: g.ind.name[H.li()],
      activities: g.acts.map(a => {
        const r = { id: a.id, name: a.name[H.li()], naics: a.naics, soc: a.soc, chain_step: a.step, addition: a.extra, levels: Object.fromEntries(H.MILESTONES.map(y => [y, H.hl(a, y)])), roles: a.roles[H.li()] };
        if (o.tasks) r.tasks = a.tasks.map(t => ({ id: t.id, name: t.name[H.li()], type: t.type, weight_pct: t.w, tech: t.tech, levels: Object.fromEntries(H.MILESTONES.map(y => [y, H.levelAt(t, y)])) }));
        return r;
      })
    }))
  }, null, 2);

  EX.cypher = acts => {
    const L = H.li(), ms = H.MILESTONES, out = [];
    out.push("// Horizon 2051: Neo4j import (generated). Estimates after 2026 are AI-suggested options, not a forecast.",
      "// Model: (Branch)-[:HAS_INDUSTRY]->(Industry)-[:CONTAINS]->(Activity)-[:HAS_TASK]->(Task)-[:USES]->(Tech); (Activity)-[:NEXT]->(Activity)", "",
      "CREATE CONSTRAINT branch_id IF NOT EXISTS FOR (n:Branch) REQUIRE n.id IS UNIQUE;",
      "CREATE CONSTRAINT industry_id IF NOT EXISTS FOR (n:Industry) REQUIRE n.id IS UNIQUE;",
      "CREATE CONSTRAINT activity_id IF NOT EXISTS FOR (n:Activity) REQUIRE n.id IS UNIQUE;",
      "CREATE CONSTRAINT task_id IF NOT EXISTS FOR (n:Task) REQUIRE n.id IS UNIQUE;",
      "CREATE CONSTRAINT tech_id IF NOT EXISTS FOR (n:Tech) REQUIRE n.id IS UNIQUE;", "");
    const techs = new Set();
    grpB(acts).forEach(b => out.push(`MERGE (:Branch {id:${cyq(b.c.id)}, name:${cyq(b.c.name[L])}});`));
    grp(acts).forEach(g => {
      out.push(`MATCH (b:Branch {id:${cyq(g.ind.case)}}) MERGE (i:Industry {id:${cyq(g.ind.id)}}) SET i.naics=${cyq(g.ind.naics)}, i.name=${cyq(g.ind.name[L])} MERGE (b)-[:HAS_INDUSTRY]->(i);`);
    });
    acts.forEach(a => {
      out.push(`MATCH (i:Industry {id:${cyq(a.ind)}}) MERGE (a:Activity {id:${cyq(a.id)}}) SET a.name=${cyq(a.name[L])}, a.naics=${cyq(a.naics)}, a.soc=${cyq(a.soc)}, a.step=${a.step}, a.addition=${a.extra} MERGE (i)-[:CONTAINS]->(a);`);
      a.tasks.forEach(t => {
        const props = ms.map(y => `t.lvl${y}=${H.levelAt(t, y)}`).join(", ");
        out.push(`MATCH (a:Activity {id:${cyq(a.id)}}) MERGE (t:Task {id:${cyq(t.id)}}) SET t.name=${cyq(t.name[L])}, t.type=${cyq(t.type)}, t.weight=${t.w}, ${props} MERGE (a)-[:HAS_TASK]->(t);`);
        t.tech.forEach(k => { techs.add(k); out.push(`MATCH (t:Task {id:${cyq(t.id)}}) MERGE (g:Tech {id:${cyq(k)}}) SET g.name=${cyq(H.TECH[k].name[L])}, g.kind=${cyq(H.TECH[k].kind)} MERGE (t)-[:USES]->(g);`); });
      });
    });
    H.edges(acts).forEach(e => out.push(`MATCH (a:Activity {id:${cyq(e[0])}}), (b:Activity {id:${cyq(e[1])}}) MERGE (a)-[:NEXT]->(b);`));
    out.push("", "// Example queries",
      "// Tasks fully replaced by 2036:",
      "// MATCH (a:Activity)-[:HAS_TASK]->(t:Task) WHERE t.lvl2036 = 3 RETURN a.name, t.name ORDER BY a.step;",
      "// Which technologies touch the most working time by 2041:",
      "// MATCH (t:Task)-[:USES]->(g:Tech) WHERE t.lvl2041 >= 2 RETURN g.name, sum(t.weight) AS weight ORDER BY weight DESC;");
    return out.join("\n");
  };

  EX.FORMATS = [
    { id: "csv", n: "fCsv", u: "uCsv", ext: "csv", mime: "text/csv", f: EX.csv },
    { id: "md", n: "fMd", u: "uMd", ext: "md", mime: "text/markdown", f: EX.md },
    { id: "mmc", n: "fMmC", u: "uMmC", ext: "mmd", mime: "text/plain", f: EX.mmChain },
    { id: "mmt", n: "fMmT", u: "uMmT", ext: "mmd", mime: "text/plain", f: EX.mmTree },
    { id: "json", n: "fJson", u: "uJson", ext: "json", mime: "application/json", f: EX.json },
    { id: "cy", n: "fCy", u: "uCy", ext: "cypher", mime: "text/plain", f: EX.cypher }
  ];

  H.copyText = async txt => {
    try { await navigator.clipboard.writeText(txt); return true; } catch (e) { /* fall through */ }
    const ta = document.createElement("textarea");
    ta.value = txt; ta.style.cssText = "position:fixed;opacity:0;top:0;left:0";
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  };
})();
