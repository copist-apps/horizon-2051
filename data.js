/* Horizon 2051: dataset. All 2031-2051 values are authored hypotheses, not statistics.
   Task path format: "L0 YEAR:LEVEL YEAR:LEVEL"  = level in 2026, then the year a level starts (base scenario).
   Levels: 0 no AI · 1 augmentation (compute/generation) · 2 partial automation · 3 full replacement. */
window.H = window.H || {};

H.Y0 = 2026;
H.Y1 = 2051;
H.MILESTONES = [2026, 2031, 2036, 2041, 2046, 2051];
H.SCEN = { slow: 0.7, base: 1, fast: 1.4 };

H.LEVELS = [
  { n: 0, name: ["Без ИИ", "No AI"], mean: ["Задачу делает человек. ИИ не применяется.", "A person does the task. No AI involved."], emoji: "⬛" },
  { n: 1, name: ["Усиление", "Augmentation"], mean: ["ИИ помогает: вычисления, подсказки, генерация. Решает и делает человек.", "AI helps with computing, suggestions, generation. A person decides and acts."], emoji: "🟨" },
  { n: 2, name: ["Частичная автоматизация", "Partial automation"], mean: ["Машина делает основное, человек наблюдает и берёт исключения.", "A machine does most of it; a person supervises and handles exceptions."], emoji: "🟪" },
  { n: 3, name: ["Полная замена", "Full replacement"], mean: ["ИИ или робот делает задачу сам. Человека в цикле нет.", "AI or a robot does the task alone. No person in the loop."], emoji: "🟩" }
];

H.CASES = [
  { id: "rice", grp: "food", name: ["Еда: рис от поля до стола", "Food: rice, field to table"], sh: ["Еда: рис", "Food: rice"], linear: true },
  { id: "lvs", grp: "food", name: ["Еда: скот, от генетики до магазина", "Food: livestock, from genetics to the shop"], sh: ["Еда: скот", "Food: livestock"], linear: false },
  { id: "pou", grp: "food", name: ["Еда: птица, от инкубатора до магазина", "Food: poultry, from hatchery to the shop"], sh: ["Еда: птица", "Food: poultry"], linear: false },
  { id: "fish", grp: "food", name: ["Еда: рыба, от лова до магазина", "Food: fish, from catch to the shop"], sh: ["Еда: рыба", "Food: fish"], linear: false },
  { id: "sw", grp: "tech", name: ["ПО, машины и игры: от идеи до релиза", "Software, machines and games: idea to release"], sh: ["ПО, машины, игры", "Software, machines, games"], linear: false },
  { id: "nrg", grp: "tech", name: ["Энергетика: от недр до розетки", "Energy: from the ground to the socket"], sh: ["Энергетика", "Energy"], linear: false },
  { id: "chip", grp: "tech", name: ["Микроэлектроника: от архитектуры до чипа", "Microelectronics: from architecture to chip"], sh: ["Микроэлектроника", "Microelectronics"], linear: false },
  { id: "cons", grp: "tech", name: ["Строительство: от проекта до сдачи", "Construction: from design to handover"], sh: ["Строительство", "Construction"], linear: false },
  { id: "hlt", grp: "people", name: ["Здравоохранение: от приёма до ухода", "Health: from the first visit to long-term care"], sh: ["Здравоохранение", "Health"], linear: false },
  { id: "edu", grp: "people", name: ["Образование: от программы до диплома", "Education: from curriculum to credential"], sh: ["Образование", "Education"], linear: false },
  { id: "fin", grp: "people", name: ["Финансы: от клиента до отчётности", "Finance: from the customer to reporting"], sh: ["Финансы", "Finance"], linear: false },
  { id: "rep", grp: "tech", name: ["Ремонт: от заявки до утилизации", "Repair: from the request to recycling"], sh: ["Ремонт", "Repair"], linear: false }
];
H.GROUPS = [
  { id: "food", name: ["Еда", "Food"] },
  { id: "tech", name: ["Технологии, энергия, стройка", "Tech, energy, building"] },
  { id: "people", name: ["Люди и деньги", "People and money"] }
];

H.INDUSTRIES = [
  { id: "SCI", case: "rice", naics: "54", name: ["Наука и агроконсалтинг", "Science & agri-consulting"], sh: ["Наука", "Science"] },
  { id: "AGR", case: "rice", naics: "11", name: ["Сельское хозяйство", "Agriculture"], sh: ["Сельхоз", "Farming"] },
  { id: "MFG", case: "rice", naics: "311", name: ["Переработка и упаковка", "Processing & packing"], sh: ["Переработка", "Processing"] },
  { id: "TRN", case: "rice", naics: "48–49", name: ["Транспорт, склады, элеваторы", "Transport, warehousing, elevators"], sh: ["Транспорт", "Transport"] },
  { id: "RET", case: "rice", naics: "44–45", name: ["Розничная торговля", "Retail"], sh: ["Торговля", "Retail"] },
  { id: "FSV", case: "rice", naics: "72", name: ["Общепит", "Food service"], sh: ["Общепит", "Food service"] },
  { id: "WST", case: "rice", naics: "56", name: ["Отходы и клининг", "Waste & cleaning"], sh: ["Отходы", "Waste"] },
  { id: "LVS", case: "lvs", naics: "112", name: ["Животноводство", "Livestock farming"], sh: ["Ферма", "Farm"] },
  { id: "VET", case: "lvs", naics: "541940", name: ["Ветеринарные услуги", "Veterinary services"], sh: ["Ветеринария", "Veterinary"] },
  { id: "MEA", case: "lvs", naics: "3115; 3116", name: ["Переработка мяса и молока", "Meat and dairy processing"], sh: ["Мясо и молоко", "Meat and dairy"] },
  { id: "POU", case: "pou", naics: "1123", name: ["Птицеводство", "Poultry and egg production"], sh: ["Птицеферма", "Poultry farm"] },
  { id: "PVT", case: "pou", naics: "541940", name: ["Ветеринарные услуги для птицы", "Veterinary services for poultry"], sh: ["Ветеринар птицы", "Poultry vet"] },
  { id: "PPR", case: "pou", naics: "311615; 4244", name: ["Переработка птицы и яиц", "Poultry and egg processing"], sh: ["Птица: завод", "Poultry plant"] },
  { id: "FSH", case: "fish", naics: "114", name: ["Рыбный промысел", "Commercial fishing"], sh: ["Промысел", "Fishing"] },
  { id: "AQU", case: "fish", naics: "1125", name: ["Аквакультура", "Aquaculture"], sh: ["Аквакультура", "Aquaculture"] },
  { id: "FPR", case: "fish", naics: "3117; 4244", name: ["Порт, переработка и торговля рыбой", "Port, processing and seafood trade"], sh: ["Рыба: порт и завод", "Seafood: port and plant"] },
  { id: "SWD", case: "sw", naics: "5415", name: ["Разработка ПО и ИТ-услуги", "Software development and IT services"], sh: ["ПО и ИТ", "Software and IT"] },
  { id: "MCH", case: "sw", naics: "333", name: ["Станки, роботы и машины: ПО и управление", "Machines and robots: software and controls"], sh: ["Машины", "Machines"] },
  { id: "GAM", case: "sw", naics: "5132", name: ["Игры и развлечения", "Games and entertainment"], sh: ["Игры", "Games"] },
  { id: "EXT", case: "nrg", naics: "211; 213", name: ["Добыча нефти и газа", "Oil and gas extraction"], sh: ["Добыча", "Extraction"] },
  { id: "PWR", case: "nrg", naics: "221", name: ["Электроэнергетика", "Electric power"], sh: ["Электроэнергия", "Electric power"] },
  { id: "ECN", case: "nrg", naics: "237; 5413", name: ["Проектирование и строительство энергообъектов", "Energy facility design and construction"], sh: ["Энергостройка", "Energy build"] },
  { id: "CHD", case: "chip", naics: "5415", name: ["Проектирование чипов", "Chip design"], sh: ["Дизайн чипов", "Chip design"] },
  { id: "SEM", case: "chip", naics: "3344", name: ["Полупроводники и электронные компоненты", "Semiconductors and electronic components"], sh: ["Фабрики", "Fabs"] },
  { id: "SME", case: "chip", naics: "333242", name: ["Оборудование для полупроводниковых фабрик", "Semiconductor machinery"], sh: ["Оборудование", "Fab equipment"] },
  { id: "DSN", case: "cons", naics: "5413", name: ["Проектирование и инженерные изыскания", "Architecture, engineering and surveying"], sh: ["Проект", "Design"] },
  { id: "BLD", case: "cons", naics: "236", name: ["Строительство зданий", "Building construction"], sh: ["Здания", "Buildings"] },
  { id: "CIV", case: "cons", naics: "237", name: ["Дороги, мосты, земляные работы", "Heavy and civil engineering"], sh: ["Дороги и земля", "Civil works"] },
  { id: "TRD", case: "cons", naics: "238", name: ["Специализированные строительные работы", "Specialty trade contractors"], sh: ["Специальные работы", "Specialty trades"] },
  { id: "FAC", case: "cons", naics: "5612", name: ["Эксплуатация зданий", "Facilities support"], sh: ["Эксплуатация", "Facilities"] },
  { id: "AMB", case: "hlt", naics: "621", name: ["Амбулаторная помощь и лаборатории", "Ambulatory care and laboratories"], sh: ["Клиника", "Clinic"] },
  { id: "HOS", case: "hlt", naics: "622", name: ["Больницы", "Hospitals"], sh: ["Больница", "Hospital"] },
  { id: "CAR", case: "hlt", naics: "623", name: ["Стационары длительного ухода", "Nursing and residential care"], sh: ["Уход", "Care"] },
  { id: "PHM", case: "hlt", naics: "3254; 456", name: ["Лекарства: разработка и аптеки", "Medicines: development and pharmacies"], sh: ["Лекарства", "Medicines"] },
  { id: "K12", case: "edu", naics: "6111", name: ["Школы", "Schools"], sh: ["Школы", "Schools"] },
  { id: "HED", case: "edu", naics: "6113", name: ["Университеты", "Colleges and universities"], sh: ["Университеты", "Universities"] },
  { id: "OTH", case: "edu", naics: "6114; 6115; 6116; 6117", name: ["Обучение вне школ", "Other schools and instruction"], sh: ["Вне школ", "Out of school"] },
  { id: "BNK", case: "fin", naics: "522", name: ["Банки и кредит", "Banks and credit"], sh: ["Банки", "Banks"] },
  { id: "SEC", case: "fin", naics: "523", name: ["Ценные бумаги и инвестиции", "Securities and investments"], sh: ["Инвестиции", "Investments"] },
  { id: "INS", case: "fin", naics: "524", name: ["Страхование", "Insurance"], sh: ["Страхование", "Insurance"] },
  { id: "ACC", case: "fin", naics: "5412", name: ["Бухгалтерия, налоги, аудит", "Accounting, tax and audit"], sh: ["Бухгалтерия", "Accounting"] },
  { id: "AUT", case: "rep", naics: "8111", name: ["Ремонт автомобилей", "Automotive repair"], sh: ["Авто", "Cars"] },
  { id: "ELE", case: "rep", naics: "8112; 8114", name: ["Ремонт электроники и бытовых товаров", "Electronics and household goods repair"], sh: ["Техника", "Electronics"] },
  { id: "IND", case: "rep", naics: "8113", name: ["Ремонт промышленного оборудования", "Industrial machinery repair"], sh: ["Ремонт станков", "Machinery repair"] },
  { id: "HOM", case: "rep", naics: "5617; 238", name: ["Ремонт жилья по вызову", "Home repair on call"], sh: ["Дом по вызову", "Home call-outs"] },
  { id: "PRT", case: "rep", naics: "4231; 4413; 562", name: ["Запчасти, гарантия, переработка", "Parts, warranty and recycling"], sh: ["Запчасти и утилизация", "Parts and recycling"] }
];

H.STAGES = [
  { id: "field", case: "rice", name: ["1 · Поле и наука", "1 · Field and science"] },
  { id: "road", case: "rice", name: ["2 · Хранение, переработка, дорога", "2 · Storage, processing, transport"] },
  { id: "table", case: "rice", name: ["3 · Магазин и кухня", "3 · Shop and kitchen"] },
  { id: "after", case: "rice", name: ["4 · После стола", "4 · After the meal"] },
  { id: "l1", case: "lvs", name: ["1 · Генетика, корма, здоровье", "1 · Genetics, feed, health"] },
  { id: "l2", case: "lvs", name: ["2 · Ферма", "2 · The farm"] },
  { id: "l3", case: "lvs", name: ["3 · Перевозка и переработка", "3 · Transport and processing"] },
  { id: "p1", case: "pou", name: ["1 · Племенное дело, корма, здоровье", "1 · Breeding, feed, health"] },
  { id: "p2", case: "pou", name: ["2 · Птичник", "2 · The poultry house"] },
  { id: "p3", case: "pou", name: ["3 · Вылов, переработка, яйцо", "3 · Catching, processing, eggs"] },
  { id: "f1", case: "fish", name: ["1 · Запасы, флот, мальки", "1 · Stocks, fleet, fry"] },
  { id: "f2", case: "fish", name: ["2 · Лов и разведение", "2 · Catching and farming"] },
  { id: "f3", case: "fish", name: ["3 · Порт, переработка, рынок", "3 · Port, processing, market"] },
  { id: "plan", case: "sw", name: ["1 · Замысел и проект", "1 · Idea and design"] },
  { id: "build", case: "sw", name: ["2 · Разработка (дорожки идут параллельно)", "2 · Building (tracks run in parallel)"] },
  { id: "ship", case: "sw", name: ["3 · Проверка, запуск, поддержка", "3 · Testing, release, support"] },
  { id: "e1", case: "nrg", name: ["1 · Разведка и проект", "1 · Exploration and design"] },
  { id: "e2", case: "nrg", name: ["2 · Добыча, стройка, генерация", "2 · Extraction, construction, generation"] },
  { id: "e3", case: "nrg", name: ["3 · Сети, рынок, потребитель", "3 · Grid, market, customer"] },
  { id: "c1", case: "chip", name: ["1 · Проект чипа", "1 · Chip design"] },
  { id: "c2", case: "chip", name: ["2 · Фабрика", "2 · The fab"] },
  { id: "c3", case: "chip", name: ["3 · Оборудование и поставки", "3 · Equipment and supply"] },
  { id: "k1", case: "cons", name: ["1 · Проект и подготовка", "1 · Design and preparation"] },
  { id: "k2", case: "cons", name: ["2 · Площадка", "2 · On site"] },
  { id: "k3", case: "cons", name: ["3 · Инженерные системы, отделка, сдача", "3 · Systems, finishing, handover"] },
  { id: "h1", case: "hlt", name: ["1 · Приём и диагностика", "1 · Visit and diagnosis"] },
  { id: "h2", case: "hlt", name: ["2 · Лечение", "2 · Treatment"] },
  { id: "h3", case: "hlt", name: ["3 · Уход, лекарства, система", "3 · Care, medicines, system"] },
  { id: "u1", case: "edu", name: ["1 · Программа и подготовка", "1 · Curriculum and preparation"] },
  { id: "u2", case: "edu", name: ["2 · Занятие", "2 · Teaching"] },
  { id: "u3", case: "edu", name: ["3 · Оценка и наука", "3 · Assessment and research"] },
  { id: "m1", case: "fin", name: ["1 · Клиент и советы", "1 · Customer and advice"] },
  { id: "m2", case: "fin", name: ["2 · Решения и рынок", "2 · Decisions and markets"] },
  { id: "m3", case: "fin", name: ["3 · Контроль, учёт, отчётность", "3 · Control, accounting, reporting"] },
  { id: "r1", case: "rep", name: ["1 · Заявка и диспетчеризация", "1 · Request and dispatch"] },
  { id: "r2", case: "rep", name: ["2 · Ремонт", "2 · The repair"] },
  { id: "r3", case: "rep", name: ["3 · Запчасти, знания, правила", "3 · Parts, knowledge, rules"] }
];

H.TECH = {
  LLM: { kind: "compute", name: ["Языковые модели и ассистенты", "Language models & assistants"] },
  ML: { kind: "compute", name: ["Прогнозы и оптимизация (ML)", "Prediction & optimization (ML)"] },
  CV: { kind: "compute", name: ["Компьютерное зрение", "Computer vision"] },
  BIO: { kind: "compute", name: ["Геномика и биодизайн", "Genomics & bio-design"] },
  IOT: { kind: "mixed", name: ["Датчики и IoT", "Sensors & IoT"] },
  POS: { kind: "mixed", name: ["Самообслуживание и платежи", "Self-service & payments"] },
  UAV: { kind: "embodied", name: ["Дроны", "Drones"] },
  ARM: { kind: "embodied", name: ["Роботы-манипуляторы", "Robot arms"] },
  MOB: { kind: "embodied", name: ["Мобильные и полевые роботы", "Mobile & field robots"] },
  AV: { kind: "embodied", name: ["Автономный транспорт", "Autonomous vehicles, trains, ships"] },
  AGT: { kind: "compute", name: ["ИИ-агенты, работающие самостоятельно", "Autonomous AI agents"] },
  GEN: { kind: "compute", name: ["Генерация изображений, звука, видео", "Generative images, audio, video"] },
  SIM: { kind: "compute", name: ["Симуляция и цифровые двойники", "Simulation and digital twins"] }
};

H.TYPES = {
  CR: ["Когнитивная рутинная", "Cognitive routine"],
  CN: ["Когнитивная нестандартная", "Cognitive non-routine"],
  PR: ["Физическая рутинная", "Physical routine"],
  PN: ["Физическая нестандартная", "Physical non-routine"]
};

H.indById = Object.fromEntries(H.INDUSTRIES.map(i => [i.id, i]));
(function () {
  const acts = [];
  const t = (ru, en, type, w, path, tech) => ({ name: [ru, en], type, w, path, tech: tech.split(" ") });
  // A(id, industry, stage, step, [name], [short], naics, soc, [desc], [examples], [new roles], [note]|null, tasks, extra?)
  const A = (id, ind, stage, step, name, sh, naics, soc, desc, ex, roles, note, tasks, extra) =>
    acts.push({ id, ind, stage, step, name, sh, naics, soc, desc, ex, roles, note, tasks, extra: !!extra });

  A("breed", "SCI", "field", 1, ["Селекция", "Plant breeding"], ["Селекция", "Breeding"], "541714", "19-1013",
    ["Выведение новых сортов риса: урожайность, устойчивость к жаре, засухе, соли и болезням.", "Developing new rice varieties for yield and resilience to heat, drought, salt and disease."],
    ["Геномная селекция и фенотипирование с дронами в исследовательских институтах.", "Genomic selection and drone phenotyping at research institutes."],
    ["Инженер геномных моделей, куратор данных фенотипирования", "Genomic-model engineer, phenotyping data steward"], null, [
      t("Анализ геномов и поиск генов признаков", "Genome analysis and trait-gene discovery", "CR", 25, "1 2031:2 2041:3", "BIO ML"),
      t("Проектирование скрещиваний и правок генома", "Designing crosses and genome edits", "CN", 25, "0 2028:1", "BIO LLM"),
      t("Измерение растений на делянках (фенотипирование)", "Measuring plants on trial plots (phenotyping)", "PR", 30, "1 2031:2", "UAV CV MOB"),
      t("Отбор линий, отчёты, регистрация сорта", "Selecting lines, reports, variety registration", "CN", 20, "0 2027:1", "LLM")]);

  A("site", "SCI", "field", 2, ["Выбор места для посадки", "Choosing the planting site"], ["Выбор места", "Site choice"], "541690", "19-1013; 17-2021",
    ["Где сажать: почва, вода, климат, риск наводнений и засухи, права на землю.", "Where to plant: soil, water, climate, flood and drought risk, land rights."],
    ["Спутниковые снимки и модели урожайности для оценки участков.", "Satellite imagery and yield models for assessing parcels."],
    ["Аналитик геоданных и климатических рисков", "Geodata and climate-risk analyst"],
    ["Последнее слово остаётся за людьми, которые отвечают за землю и последствия.", "The final call stays with the people accountable for the land and its consequences."], [
      t("Сбор данных о почве, воде и климате", "Collecting soil, water and climate data", "CR", 20, "1 2029:2 2036:3", "CV IOT ML"),
      t("Моделирование урожайности и рисков", "Modeling yield and risk", "CR", 25, "1 2030:2 2040:3", "ML"),
      t("Осмотр участка, отбор проб, встречи с общиной", "Site visit, sampling, community meetings", "PN", 30, "0 2032:1", "MOB UAV"),
      t("Решение: права на землю, вода, соседи, этика", "Decision: land rights, water, neighbours, ethics", "CN", 25, "1", "LLM")]);

  A("mgmt", "AGR", "field", 3, ["Управление хозяйством", "Farm management"], ["Хозяйство", "Farm mgmt"], "111160", "11-9013",
    ["Решения на сезон: что сажать, чем удобрять, когда продавать.", "Season decisions: what to plant, how to fertilize, when to sell."],
    ["Платформы планирования сезона, прогнозы цен, подсказки на основе ИИ.", "Season-planning platforms, price forecasts, AI suggestions."],
    ["Менеджер цифровой фермы", "Digital-farm manager"], null, [
      t("Планирование сезона, севооборот, закупки", "Season planning, rotation, purchasing", "CN", 25, "1", "LLM ML"),
      t("Финансы, субсидии, страхование, отчётность", "Finance, subsidies, insurance, reporting", "CR", 25, "1 2027:2 2032:3", "LLM"),
      t("Продажа урожая: цена, момент, контракты", "Selling the crop: price, timing, contracts", "CN", 25, "1", "ML LLM"),
      t("Люди и техника: найм, обучение, ремонт", "People and machines: hiring, training, repairs", "PN", 25, "0 2034:1", "LLM MOB")], true);

  A("plant", "AGR", "field", 4, ["Высадка: посев и пересадка", "Planting: sowing and transplanting"], ["Высадка", "Planting"], "111160; 115112", "45-2092; 45-2091",
    ["Подготовка поля, посев семян или пересадка рассады в залитые чеки.", "Preparing the field and sowing seed or transplanting seedlings into flooded paddies."],
    ["Автономная техника для рисовых полей, дроны прямого посева.", "Autonomous rice-field machinery, seeding drones."],
    ["Оператор парка автономных машин и дронов", "Operator of autonomous machine and drone fleets"], null, [
      t("Планировка поля и подготовка чеков", "Land leveling and paddy preparation", "PR", 25, "1 2030:2 2040:3", "AV MOB"),
      t("Посев или пересадка рассады", "Sowing or transplanting seedlings", "PR", 35, "1 2028:2 2038:3", "UAV MOB"),
      t("Подготовка семян и рассады", "Preparing seed and seedlings", "PR", 15, "0 2030:1 2040:2", "ARM CV"),
      t("Планирование сроков и нормы высева", "Planning timing and seeding rate", "CR", 25, "0 2027:1 2036:2", "ML LLM")]);

  A("water", "AGR", "field", 5, ["Полив и управление водой", "Irrigation and water management"], ["Вода и полив", "Irrigation"], "111160", "45-2099; 45-2092",
    ["Держать нужный уровень воды в чеках, экономя воду и снижая выбросы метана.", "Keeping the right water level in paddies while saving water and cutting methane."],
    ["Датчики уровня воды и чередование затопления и осушения (AWD) с удалённым управлением.", "Water-level sensors and alternate wetting and drying (AWD) with remote control."],
    ["Диспетчер умного водораспределения", "Smart water-distribution dispatcher"], null, [
      t("Контроль уровня воды в чеках", "Monitoring paddy water levels", "PR", 30, "1 2029:2 2036:3", "IOT"),
      t("Открытие и закрытие шлюзов и задвижек", "Opening and closing gates and valves", "PR", 25, "0 2029:2 2037:3", "IOT MOB"),
      t("График полива и расход воды", "Irrigation schedule and water budget", "CR", 25, "1 2028:2 2034:3", "ML IOT"),
      t("Ремонт каналов и насосов", "Repairing canals and pumps", "PN", 20, "0 2035:1 2048:2", "MOB UAV")]);

  A("pest", "AGR", "field", 6, ["Защита от вредителей", "Pest control"], ["Вредители", "Pests"], "111160; 115112", "37-3012; 19-1013",
    ["Находить вредителей и болезни и вовремя обрабатывать посевы.", "Detecting pests and disease and treating crops in time."],
    ["Диагностика болезней по фото, дроны-опрыскиватели, точечная обработка.", "Photo-based disease diagnosis, spray drones, targeted spraying."],
    ["Агроном-аналитик, оператор парка дронов, специалист по биоконтролю", "Agronomist-analyst, drone-fleet operator, biocontrol specialist"], null, [
      t("Мониторинг: обход, ловушки, снимки", "Scouting: field walks, traps, imagery", "PN", 30, "1 2028:2 2035:3", "CV UAV IOT"),
      t("Диагноз и выбор меры", "Diagnosis and choosing a treatment", "CN", 20, "1 2030:2 2043:3", "CV LLM"),
      t("Точечная обработка", "Targeted treatment", "PR", 35, "1 2029:2 2036:3", "UAV MOB"),
      t("Стратегия: севооборот, биоконтроль, нормы", "Strategy: rotation, biocontrol, regulations", "CN", 15, "0 2028:1 2040:2", "LLM ML")]);

  A("guard", "AGR", "field", 7, ["Охрана полей и складов", "Security of fields and stores"], ["Охрана", "Security"], "561612", "33-9032",
    ["Защита техники, топлива, воды и урожая от краж, пожара и потрав.", "Protecting machinery, fuel, water and harvest from theft, fire and trespass."],
    ["Камеры с ИИ-распознаванием людей и техники, патрульные дроны и роботы.", "AI cameras that detect people and vehicles, patrol drones and robots."],
    ["Оператор удалённого мониторинга", "Remote monitoring operator"], null, [
      t("Патрулирование территории и складов", "Patrolling grounds and stores", "PR", 35, "0 2029:1 2036:2", "MOB UAV"),
      t("Наблюдение за камерами и датчиками", "Watching cameras and sensors", "CR", 25, "1 2029:2 2034:3", "CV IOT"),
      t("Реагирование на происшествия", "Responding to incidents", "PN", 25, "0 2030:1", "LLM"),
      t("Контроль доступа и журнал", "Access control and logbook", "CR", 15, "0 2027:1 2032:2 2038:3", "CV POS")]);

  A("harvest", "AGR", "field", 8, ["Сбор урожая", "Harvest"], ["Сбор урожая", "Harvest"], "111160; 115113", "45-2091; 45-2092",
    ["Скашивание, обмолот и вывоз зерна с поля.", "Cutting, threshing and hauling grain from the field."],
    ["Комбайны с автопилотом; автономные модели на стадии разработки и первых запусков.", "Combines with autosteer; autonomous models at development and early launch stage."],
    ["Удалённый оператор комбайнов, сервис-инженер агророботов", "Remote combine operator, agri-robot service engineer"],
    ["На мелких террасных полях (Юго-Восточная Азия) механизация идёт медленнее, чем на больших равнинных.", "On small terraced fields (Southeast Asia) mechanization is slower than on large flat farms."], [
      t("Управление комбайном", "Operating the combine", "PR", 35, "1 2030:2 2038:3", "AV MOB"),
      t("Ручная уборка на малых и террасных полях", "Hand harvest on small and terraced fields", "PN", 20, "0 2040:1", "MOB ARM"),
      t("Выбор срока сбора по влажности зерна", "Choosing harvest timing by grain moisture", "CR", 20, "1 2029:2 2036:3", "ML IOT"),
      t("Вывоз зерна с поля к дороге", "Hauling grain from field to roadside", "PR", 25, "1 2031:2 2040:3", "AV MOB")]);

  A("ltrans", "TRN", "road", 9, ["Транспорт местный", "Local transport"], ["Местный транспорт", "Local haul"], "484110", "53-3033",
    ["Перевозка зерна от хозяйства до элеватора и мельницы на короткие расстояния.", "Short hauls of grain from the farm to the elevator and mill."],
    ["Помощь водителю (ADAS) уже массовая; беспилотные грузовики на коротких маршрутах пока в пилотах.", "Driver assistance (ADAS) is common; driverless trucks on short routes are still pilots."],
    ["Удалённый диспетчер автономных грузовиков", "Remote dispatcher for autonomous trucks"], null, [
      t("Вождение по дорогам", "Driving on roads", "PN", 50, "1 2034:2 2046:3", "AV"),
      t("Маршруты и диспетчеризация", "Routing and dispatch", "CR", 15, "1 2028:2 2033:3", "ML"),
      t("Погрузка, крепление, документы на месте", "Loading, securing, on-site paperwork", "PN", 20, "0 2035:1 2045:2", "ARM LLM"),
      t("Приём и сдача груза, нестандартные ситуации", "Hand-offs and exceptions", "CN", 15, "0 2032:1", "LLM")]);

  A("elev", "TRN", "road", 10, ["Элеватор: хранение зерна", "Grain elevator: storage"], ["Элеватор", "Elevator"], "493130", "53-7062; 51-9061",
    ["Приём, сушка, хранение и отгрузка зерна.", "Receiving, drying, storing and shipping grain."],
    ["Датчики температуры и влажности в силосах, автоматические пробоотборники.", "Temperature and moisture sensors in silos, automatic probe samplers."],
    ["Оператор цифрового элеватора, аналитик качества зерна", "Digital-elevator operator, grain-quality analyst"], null, [
      t("Приёмка и отбор проб", "Receiving and sampling", "PR", 20, "1 2029:2", "CV IOT ARM"),
      t("Контроль температуры, влажности и вредителей", "Monitoring temperature, moisture and pests in storage", "CR", 25, "1 2028:2 2034:3", "IOT ML"),
      t("Перемещение зерна: конвейеры, нории, отгрузка", "Moving grain: conveyors, bucket lifts, loading out", "PR", 20, "2 2032:3", "MOB IOT"),
      t("Учёт, документы, диспетчеризация", "Records, paperwork, dispatch", "CR", 15, "1 2029:2 2036:3", "LLM"),
      t("Обслуживание оборудования и безопасность (пыль, огнеопасность)", "Equipment upkeep and safety (dust, fire risk)", "PN", 20, "0 2032:1 2044:2", "MOB IOT")]);

  A("mill", "MFG", "road", 11, ["Рисовая мельница", "Rice mill"], ["Мельница", "Mill"], "311212", "51-3099",
    ["Шелушение, шлифовка и полировка зерна: получение белого риса.", "Husking, whitening and polishing grain into milled rice."],
    ["Оптические сортировщики по цвету и дефектам давно работают на мельницах.", "Optical colour and defect sorters have long run in rice mills."],
    ["Техник по данным линии, специалист по сервису оптики", "Line data technician, optics service specialist"], null, [
      t("Управление линией шелушения и шлифовки", "Running the husking and milling line", "PR", 35, "2 2034:3", "IOT ML"),
      t("Оптическая сортировка по цвету и дефектам", "Optical sorting by colour and defects", "PR", 20, "2 2031:3", "CV"),
      t("Настройка и обслуживание оборудования", "Setup and maintenance", "PN", 25, "0 2030:1 2040:2", "ML MOB"),
      t("Планирование партий и спроса", "Batch and demand planning", "CR", 20, "1 2029:2 2036:3", "ML LLM")], true);

  A("qc", "MFG", "road", 12, ["Контроль качества и сертификация", "Quality control and certification"], ["Качество", "Quality"], "541380", "45-2011; 51-9061",
    ["Проверка партии на влажность, примеси, токсины и соответствие стандартам.", "Checking a lot for moisture, impurities, toxins and standards."],
    ["Оценка зерна по снимкам, лабораторные анализы на металлы и микотоксины, цифровая прослеживаемость.", "Image-based grain grading, lab tests for metals and mycotoxins, digital traceability."],
    ["Аудитор данных прослеживаемости", "Traceability data auditor"], null, [
      t("Лабораторный анализ: влажность, токсины, металлы", "Lab analysis: moisture, toxins, metals", "PR", 30, "1 2030:2", "ARM IOT"),
      t("Визуальная оценка зерна и партии", "Visual grading of grain and lots", "PR", 20, "1 2028:2 2034:3", "CV"),
      t("Прослеживаемость и сертификаты", "Traceability and certificates", "CR", 25, "1 2028:2 2035:3", "LLM ML"),
      t("Решения по спорным партиям и аудит", "Disputed lots and audits", "CN", 25, "0 2030:1 2045:2", "LLM")], true);

  A("pack", "MFG", "road", 13, ["Фасовка и упаковка", "Packing"], ["Упаковка", "Packing"], "311212", "51-9111; 53-7064",
    ["Дозирование риса в пакеты, маркировка, укладка на паллеты.", "Dosing rice into bags, labelling and palletizing."],
    ["Фасовочные линии и роботы-паллетайзеры стали стандартом на крупных фабриках.", "Bagging lines and palletizing robots are standard in large plants."],
    ["Техник роботизированной линии", "Robotic line technician"], null, [
      t("Дозирование и фасовка", "Dosing and bagging", "PR", 35, "2 2029:3", "IOT"),
      t("Маркировка, этикетки, штрихкоды", "Labelling and barcodes", "PR", 15, "2 2028:3", "CV"),
      t("Укладка в коробки и на паллеты", "Boxing and palletizing", "PR", 30, "2 2030:3", "ARM"),
      t("Переналадка и устранение сбоев", "Changeover and clearing jams", "PN", 20, "0 2031:1 2041:2", "ML MOB")], true);

  A("load", "TRN", "road", 14, ["Грузчик", "Loader / material handler"], ["Грузчик", "Loader"], "493110", "53-7062; 53-7051",
    ["Погрузка и разгрузка мешков, паллет и контейнеров на складах, станциях и в портах.", "Loading and unloading sacks, pallets and containers at warehouses, stations and ports."],
    ["Роботы для разгрузки фур, автономные погрузчики, складские роботы.", "Truck-unloading robots, autonomous forklifts, warehouse robots."],
    ["Оператор парка складских роботов, техник", "Warehouse-robot fleet operator, technician"], null, [
      t("Погрузка и разгрузка паллет и мешков", "Loading and unloading pallets and sacks", "PR", 35, "1 2028:2", "ARM MOB AV"),
      t("Перемещение по складу", "Moving goods inside the warehouse", "PR", 25, "1 2028:2 2034:3", "MOB AV"),
      t("Комплектация заказов", "Order picking", "PR", 20, "1 2029:2", "ARM CV"),
      t("Проверка, маркировка, учёт", "Checking, labelling, stock counts", "CR", 20, "1 2027:2 2033:3", "CV IOT")]);

  const lawNote = ["Закон, страхование и общественное доверие задают темп не меньше, чем технология.", "Law, insurance and public trust set the pace as much as technology does."];

  A("truck", "TRN", "road", 15, ["Транспорт общий: дальнобойщик", "Long-haul trucking"], ["Дальнобойщик", "Trucker"], "484121", "53-3032",
    ["Междугородние и международные рейсы с грузом.", "Intercity and international freight runs."],
    ["Беспилотные грузовики возят грузы без водителя на отдельных маршрутах.", "Driverless trucks haul freight on selected routes."],
    ["Оператор терминала-хаба, удалённый помощник ИИ-водителей, техник", "Hub-terminal operator, remote assistant for AI drivers, technician"], lawNote, [
      t("Вождение по магистралям", "Highway driving", "PR", 55, "1 2027:2 2036:3", "AV"),
      t("Въезд на терминал, парковка, первая и последняя миля", "Terminal entry, parking, first and last mile", "PN", 15, "0 2031:1 2038:2 2048:3", "AV MOB"),
      t("Осмотр, ремонт в пути, контроль груза", "Inspection, roadside repairs, cargo checks", "PN", 15, "0 2034:1 2045:2", "IOT MOB"),
      t("Маршрут, часы вождения, документы", "Routing, hours of service, paperwork", "CR", 15, "1 2027:2 2032:3", "ML LLM")]);

  A("train", "TRN", "road", 16, ["Транспорт общий: грузовой поезд", "Freight train"], ["Поезд", "Train"], "482111", "53-4011",
    ["Перевозка зерна по железной дороге.", "Hauling grain by rail."],
    ["Беспилотные грузовые поезда уже ходят по закрытым рудным линиям.", "Driverless freight trains already run on closed ore lines."],
    ["Оператор центра управления движением", "Traffic-control centre operator"], lawNote, [
      t("Ведение поезда", "Driving the train", "PR", 40, "1 2028:2 2038:3", "AV"),
      t("Осмотр пути, сигналов и препятствий", "Inspecting track, signals and obstacles", "CR", 20, "1 2029:2 2035:3", "CV UAV"),
      t("Маневры, сцепка и расцепка вагонов", "Shunting, coupling and uncoupling", "PN", 20, "0 2032:1 2042:2", "MOB ARM"),
      t("Расписание и диспетчеризация", "Timetabling and dispatch", "CR", 20, "1 2028:2 2034:3", "ML")]);

  A("ship", "TRN", "road", 17, ["Транспорт общий: морское судно", "Sea freight ship"], ["Судно", "Ship"], "483111", "53-5021; 53-5011",
    ["Морская перевозка зерна навалом и в контейнерах.", "Sea freight of grain in bulk and in containers."],
    ["Международные правила для автономных судов (IMO MASS) ещё готовятся; пилотные проекты есть.", "International rules for autonomous ships (IMO MASS) are still being drafted; pilot projects exist."],
    ["Оператор берегового центра управления судами", "Shore-control-centre operator"], lawNote, [
      t("Навигация и управление судном в море", "Navigation and ship handling at sea", "PR", 40, "1 2035:2", "AV CV"),
      t("Швартовка, проход портов, лоцманская проводка", "Docking, port passage, pilotage", "PN", 20, "0 2034:1 2045:2", "AV MOB"),
      t("Обслуживание и ремонт на борту", "Onboard maintenance and repair", "PN", 25, "0 2036:1 2048:2", "MOB IOT"),
      t("Планирование рейса: погода, топливо, правила", "Voyage planning: weather, fuel, rules", "CR", 15, "1 2028:2 2035:3", "ML LLM")]);

  A("retail", "RET", "table", 18, ["Магазин: полка и склад", "Grocery store: shelves and stock"], ["Магазин", "Store"], "445110", "41-2031; 53-7065",
    ["Полка с рисом: выкладка, заказ, цена, консультация.", "The rice aisle: stocking, ordering, pricing, advice."],
    ["Роботы-сканеры полок, электронные ценники, автозаказ по прогнозу спроса.", "Shelf-scanning robots, electronic price tags, forecast-based auto-ordering."],
    ["Аналитик ассортимента, техник роботов магазина", "Assortment analyst, store-robot technician"], null, [
      t("Выкладка и инвентаризация полок", "Stocking and shelf counts", "PR", 30, "0 2029:1 2036:2", "MOB CV ARM"),
      t("Заказ и пополнение запаса", "Ordering and replenishment", "CR", 25, "1 2028:2 2034:3", "ML"),
      t("Консультации и жалобы покупателей", "Customer advice and complaints", "CN", 20, "1", "LLM"),
      t("Цены, акции, планограммы", "Pricing, promotions, planograms", "CR", 25, "1 2028:2 2035:3", "ML")], true);

  A("cook", "FSV", "table", 19, ["Повар", "Cook"], ["Повар", "Cook"], "722511; 722513", "35-2014; 35-1011",
    ["Приготовить блюдо из риса: от промывки до подачи.", "Preparing the rice dish, from rinsing to plating."],
    ["Робот на фритюре, автосборка боулов (Sweetgreen, технологию теперь развивает Wonder), роботы для риса и суши.", "A fry-station robot, automated bowl assembly (Sweetgreen; the technology is now developed by Wonder), rice and sushi robots."],
    ["Шеф-разработчик рецептов, оператор кухонных роботов", "Recipe-developing chef, kitchen-robot operator"],
    ["Фастфуд автоматизируется быстрее, авторская кухня остаётся ручной дольше.", "Fast food automates faster; chef-driven cuisine stays manual longer."], [
      t("Подготовка риса: мойка, отмер, варка", "Preparing rice: rinsing, measuring, cooking", "PR", 25, "2 2030:3", "IOT ARM"),
      t("Приготовление и сборка блюда", "Cooking and assembling the dish", "PN", 30, "1 2030:2", "ARM CV"),
      t("Меню, закупки, себестоимость, списания", "Menu, purchasing, costing, waste logs", "CR", 20, "1 2027:2 2034:3", "LLM ML"),
      t("Вкус, творчество, гигиена", "Taste, creativity, hygiene", "CN", 25, "0 2029:1", "LLM CV")]);

  A("waiter", "FSV", "table", 20, ["Официант", "Waiter"], ["Официант", "Waiter"], "722511", "35-3031",
    ["Принять заказ, донести блюдо, позаботиться о госте.", "Taking the order, carrying the dish, looking after the guest."],
    ["Роботы-подносы, заказ через QR и киоски.", "Tray robots, QR and kiosk ordering."],
    ["Хост зала, оператор парка роботов-подносов", "Hospitality host, tray-robot fleet operator"], null, [
      t("Приём заказа: QR, киоск, голос", "Taking the order: QR, kiosk, voice", "CR", 25, "1 2028:2 2034:3", "LLM POS"),
      t("Донести блюдо до стола", "Carrying food to the table", "PR", 30, "1 2029:2", "MOB"),
      t("Советы, аллергены, особые просьбы", "Advice, allergens, special requests", "CN", 20, "0 2027:1 2040:2", "LLM"),
      t("Гостеприимство и разрешение конфликтов", "Hospitality and resolving conflicts", "CN", 25, "0 2032:1", "LLM")]);

  A("deliv", "FSV", "table", 21, ["Доставка готового блюда", "Meal delivery"], ["Доставка", "Delivery"], "492110; 722513", "53-3031; 53-3033",
    ["Довезти горячий рис до двери клиента.", "Getting hot rice to the customer's door."],
    ["Тротуарные роботы (Serve Robotics) и дроны в городских пилотах.", "Sidewalk robots (Serve Robotics) and drones in city pilots."],
    ["Оператор удалённой помощи роботам-курьерам", "Remote-assist operator for delivery robots"], null, [
      t("Распределение заказов и маршруты", "Order allocation and routing", "CR", 15, "1 2027:2 2031:3", "ML"),
      t("Перевозка по городу", "Moving through the city", "PR", 35, "1 2030:2 2040:3", "AV UAV MOB"),
      t("Последние метры: подъезд, этаж, дверь", "The last metres: building, floor, door", "PN", 35, "0 2030:1 2040:2", "MOB"),
      t("Связь с клиентом, проблемы с заказом", "Customer contact and order problems", "CN", 15, "0 2028:1 2038:2", "LLM")]);

  A("cash", "FSV", "table", 22, ["Кассир", "Cashier"], ["Кассир", "Cashier"], "722513", "41-2011",
    ["Принять оплату и выдать заказ.", "Taking payment and handing over the order."],
    ["Киоски самообслуживания, магазины без касс (Amazon Just Walk Out: теперь в основном у сторонних ритейлеров).", "Self-service kiosks, checkout-free stores (Amazon Just Walk Out: now mostly at third-party retailers)."],
    ["Консультант в зале, оператор киосков", "Floor assistant, kiosk operator"], null, [
      t("Приём оплаты: карта, QR, чек", "Taking payment: card, QR, receipt", "CR", 40, "1 2027:2 2031:3", "POS"),
      t("Ввод заказа и сверка", "Entering and checking the order", "CR", 20, "1 2027:2 2031:3", "POS CV"),
      t("Наличные, инкассация, закрытие смены", "Cash handling and closing the shift", "PR", 15, "1 2030:2 2040:3", "ARM POS"),
      t("Помощь клиенту, возвраты, споры", "Helping customers, refunds, disputes", "CN", 25, "0 2028:1 2040:2", "LLM")]);

  A("dish", "FSV", "after", 23, ["Посудомойка", "Dishwasher"], ["Посуда", "Dishes"], "722511", "35-9021",
    ["Собрать, вымыть и вернуть на кухню посуду.", "Collecting, washing and returning dishes to the kitchen."],
    ["Конвейерные посудомоечные машины давно привычны; роботы загрузки и разбора посуды пока в пилотах.", "Conveyor dishwashers are long established; loading and unloading robots are still pilots."],
    ["Техник посудомоечных роботов", "Dish-robot technician"], null, [
      t("Сбор и сортировка посуды", "Collecting and sorting dishes", "PR", 25, "0 2030:1 2037:2", "CV ARM"),
      t("Мойка в машине", "Machine washing", "PR", 30, "2 2030:3", "IOT"),
      t("Загрузка и разбор машины", "Loading and unloading the machine", "PR", 25, "0 2030:1 2036:2", "ARM CV"),
      t("Санитарный контроль, химия, учёт воды", "Hygiene checks, chemicals, water logs", "CR", 20, "1 2028:2 2035:3", "IOT")]);

  A("clean", "FSV", "after", 24, ["Уборщик", "Cleaner"], ["Уборка", "Cleaning"], "722511; 561720", "37-2011",
    ["Поддерживать чистоту зала, кухни и санузлов.", "Keeping the dining room, kitchen and restrooms clean."],
    ["Роботы-полотёры и мойщики полов в больших помещениях.", "Floor-scrubbing robots in large venues."],
    ["Оператор парка роботов-уборщиков, санитарный контролёр", "Cleaning-robot fleet operator, sanitation inspector"], null, [
      t("Уборка полов", "Floor cleaning", "PR", 35, "1 2029:2 2037:3", "MOB"),
      t("Уборка столов и зала между гостями", "Clearing tables and the dining room", "PN", 25, "0 2033:1 2042:2", "MOB ARM"),
      t("Санузлы и санитария", "Restrooms and sanitation", "PN", 25, "0 2034:1 2046:2", "MOB ARM"),
      t("Контроль запасов и качества уборки", "Supplies and cleaning quality checks", "CR", 15, "0 2028:1 2034:2", "IOT CV")]);

  A("waste", "WST", "after", 25, ["Вывоз мусора", "Waste collection"], ["Вывоз мусора", "Waste"], "562111", "53-7081; 53-3032",
    ["Забрать отходы кухни и зала, отвезти и разделить по видам.", "Collecting kitchen and dining-room waste, hauling and sorting it."],
    ["ИИ-сортировка на перерабатывающих заводах, умные контейнеры с датчиками.", "AI sorting at recycling plants, smart bins with fill sensors."],
    ["Оператор автономных мусоровозов, техник сортировочной линии", "Autonomous-truck operator, sorting-line technician"], null, [
      t("Вождение мусоровоза по маршруту", "Driving the collection route", "PR", 30, "1 2030:2 2043:3", "AV"),
      t("Загрузка контейнеров", "Lifting bins into the truck", "PR", 30, "1 2028:2", "ARM CV"),
      t("Сортировка отходов", "Sorting waste", "PR", 25, "2 2030:3", "CV ARM"),
      t("Маршруты, график, жалобы", "Routes, schedule, complaints", "CR", 15, "1 2028:2 2034:3", "ML IOT")]);

  /* ===== Branch 2: software, machines and games (idea to release). Levels are AI-suggested options. ===== */
  const secNote = ["ИИ помогает и защите, и атаке, поэтому спрос на живых экспертов может не падать.", "AI helps both defenders and attackers, so demand for human experts may not fall."];

  A("pm", "SWD", "plan", 1, ["Управление продуктом и проектом", "Product and project management"], ["Продукт и проект", "Product and project"], "541611", "11-3021; 13-1082",
    ["Решить, что строить и когда, и довести команду до результата.", "Deciding what to build and when, and getting the team to the result."],
    ["ИИ ведёт бэклог, пишет статусы и протоколы встреч; решения и отношения с людьми остаются за менеджером.", "AI keeps the backlog and writes status reports and meeting notes; decisions and relationships stay with the manager."],
    ["Владелец продукта, который ставит задачи ИИ-командам", "Product owner who sets goals for AI-driven teams"], null, [
      t("Планирование, оценки сроков, бэклог", "Planning, estimates, backlog", "CR", 25, "1 2027:2 2034:3", "LLM ML"),
      t("Статусы, отчёты, протоколы встреч", "Status reports, minutes, updates", "CR", 20, "1 2027:2 2031:3", "LLM"),
      t("Люди: мотивация, конфликты, найм", "People: motivation, conflicts, hiring", "CN", 30, "1", "LLM"),
      t("Стратегия продукта, выбор рынка, отказ от функций", "Product strategy, market choice, cutting features", "CN", 25, "1", "LLM ML")]);

  A("req", "SWD", "plan", 2, ["Сбор и анализ требований", "Requirements gathering and analysis"], ["Требования", "Requirements"], "541512", "15-1211",
    ["Выяснить, что нужно людям на самом деле, и записать так, чтобы это можно было построить.", "Finding out what people really need and writing it down so it can be built."],
    ["ИИ-ассистенты конспектируют встречи и превращают заметки в пользовательские истории.", "AI assistants transcribe meetings and turn notes into user stories."],
    ["Аналитик-переводчик между бизнесом и ИИ-командой", "Analyst who translates between the business and AI-driven teams"], null, [
      t("Интервью и встречи с заказчиками и пользователями", "Interviews and meetings with customers and users", "CN", 25, "1 2043:2", "LLM"),
      t("Запись и структурирование требований, пользовательские истории", "Writing and structuring requirements and user stories", "CR", 25, "1 2027:2 2033:3", "LLM"),
      t("Приоритеты, компромиссы, договорённости с бизнесом", "Priorities, trade-offs, agreements with the business", "CN", 30, "1", "LLM"),
      t("Проверка требований на противоречия и полноту", "Checking requirements for conflicts and gaps", "CR", 20, "1 2028:2 2035:3", "LLM AGT")]);

  A("arch", "SWD", "plan", 3, ["Проектирование архитектуры", "Architecture design"], ["Архитектура", "Architecture"], "541512", "15-1252; 15-1241",
    ["Выбрать, из каких частей состоит система и как они связаны: цена, риск, команда, срок.", "Choosing the parts of a system and how they connect: cost, risk, team, timeline."],
    ["Ассистенты предлагают схемы и пишут проектные документы; выбор и ответственность остаются за архитектором.", "Assistants propose diagrams and draft design documents; the choice and accountability stay with the architect."],
    ["Архитектор, отвечающий за решения ИИ-команд", "Architect accountable for decisions of AI-driven teams"], null, [
      t("Выбор архитектуры и компромиссов", "Choosing architecture and trade-offs", "CN", 30, "1", "LLM"),
      t("Документация, диаграммы, записи решений", "Documentation, diagrams, decision records", "CR", 20, "1 2027:2 2032:3", "LLM"),
      t("Моделирование нагрузки и стоимости", "Load and cost modelling", "CR", 20, "1 2029:2 2036:3", "ML SIM"),
      t("Ревью проектов и ответственность за решение", "Design review and accountability for the decision", "CN", 30, "1", "LLM")]);

  A("ux", "SWD", "plan", 4, ["UX/UI-дизайн", "UX/UI design"], ["UX/UI", "UX/UI"], "541430", "15-1255; 27-1024",
    ["Придумать, как человек будет пользоваться продуктом, и нарисовать экраны.", "Designing how a person will use the product and drawing the screens."],
    ["Инструменты генерируют экраны по описанию, дизайн-системы заполняются автоматически.", "Tools generate screens from a description; design systems fill in automatically."],
    ["Дизайнер-куратор, задающий вкус и правила ИИ", "Design curator who sets taste and rules for AI"], null, [
      t("Исследование пользователей: интервью, тесты", "User research: interviews, tests", "CN", 25, "1 2040:2", "LLM"),
      t("Прототипы и макеты экранов", "Prototypes and screen mock-ups", "CR", 30, "1 2027:2 2033:3", "GEN LLM"),
      t("Дизайн-система и адаптация под экраны", "Design system and screen adaptation", "CR", 20, "1 2028:2 2033:3", "GEN"),
      t("Вкус, бренд, доступность, этика интерфейса", "Taste, brand, accessibility, interface ethics", "CN", 25, "1 2045:2", "LLM")]);

  A("front", "SWD", "build", 5, ["Фронтенд и мобильные приложения", "Front-end and mobile apps"], ["Фронтенд", "Front-end"], "541511", "15-1254; 15-1252",
    ["Код того, что человек видит и нажимает: сайты и приложения.", "The code behind what a person sees and taps: sites and apps."],
    ["Ассистенты и агенты пишут экраны по макету; человек проверяет.", "Assistants and agents write screens from a mock-up; a person reviews."],
    ["Инженер, управляющий ИИ-разработкой интерфейсов", "Engineer who directs AI-driven interface development"], null, [
      t("Вёрстка и типовые экраны по макету", "Layout and standard screens from a mock-up", "CR", 30, "1 2027:2 2032:3", "LLM AGT GEN"),
      t("Состояние приложения и связь с серверной частью", "App state and integration with the back end", "CR", 25, "1 2027:2", "LLM AGT"),
      t("Скорость, доступность, ошибки на разных устройствах", "Performance, accessibility, device-specific bugs", "CN", 25, "1 2040:2", "LLM"),
      t("Ревью кода и согласование с дизайном", "Code review and alignment with design", "CN", 20, "1 2030:2", "LLM AGT")]);

  A("back", "SWD", "build", 6, ["Бэкенд и базы данных", "Back-end and databases"], ["Бэкенд и БД", "Back-end"], "541511", "15-1252; 15-1242; 15-1243",
    ["Серверная часть: бизнес-логика, интеграции, хранение и защита данных.", "The server side: business logic, integrations, storing and protecting data."],
    ["Агенты пишут типовые сервисы и миграции; человек отвечает за систему и данные.", "Agents write routine services and migrations; a person answers for the system and the data."],
    ["Инженер надёжности и владелец системы, который проверяет работу ИИ", "Reliability engineer and system owner who verifies AI's work"],
    ["Профессия не исчезает, а смещается от написания кода к постановке задач, проверке и ответственности. Остальное предложено ИИ и спорно.", "The profession does not vanish: it shifts from writing code to specifying, verifying and owning risk. Everything else is AI-suggested and debatable."], [
      t("Типовые сервисы и API: CRUD, интеграции", "Routine services and APIs: CRUD, integrations", "CR", 25, "1 2027:2 2033:3", "LLM AGT"),
      t("Схемы БД, миграции, оптимизация запросов", "DB schemas, migrations, query tuning", "CR", 15, "1 2028:2 2036:3", "LLM ML"),
      t("Границы сервисов, согласованность, отказоустойчивость", "Service boundaries, consistency, fault tolerance", "CN", 20, "1 2040:2", "LLM SIM"),
      t("Разбор аварий в проде и поиск причин", "Production incidents and root-cause analysis", "CN", 20, "1 2038:2", "LLM AGT ML"),
      t("Ответственность: безопасность данных, закон, последствия", "Accountability: data security, law, consequences", "CN", 20, "1", "LLM")]);

  A("ml", "SWD", "build", 7, ["Данные и ML-модели", "Data and ML models"], ["Данные и ML", "Data and ML"], "541511", "15-2051; 15-1221",
    ["Готовить данные, обучать и запускать модели.", "Preparing data, training and running models."],
    ["AutoML и агенты запускают эксперименты и чистят данные.", "AutoML and agents run experiments and clean data."],
    ["Специалист по постановке задач и оценке моделей", "Specialist in framing problems and evaluating models"], null, [
      t("Очистка данных и пайплайны", "Data cleaning and pipelines", "CR", 25, "1 2027:2 2036:3", "AGT ML"),
      t("Обучение, подбор моделей, эксперименты", "Training, model selection, experiments", "CR", 25, "1 2027:2 2033:3", "AGT ML"),
      t("Постановка задачи, метрики, смещения и риски", "Problem framing, metrics, bias and risk", "CN", 30, "1 2040:2", "LLM"),
      t("Запуск и мониторинг моделей", "Deploying and monitoring models", "CR", 20, "1 2028:2", "ML AGT")]);

  A("embed", "MCH", "build", 8, ["Встраиваемое ПО и прошивки", "Embedded software and firmware"], ["Прошивки", "Firmware"], "3345; 541330", "17-2061; 15-1252",
    ["Программы внутри станков, роботов и приборов: управляют железом в реальном времени.", "Programs inside machines, robots and devices that control hardware in real time."],
    ["Ассистенты пишут драйверы и тесты; отладка на живой плате по-прежнему требует человека.", "Assistants write drivers and tests; debugging on a live board still needs a person."],
    ["Инженер, который проверяет код ИИ на железе", "Engineer who validates AI-written code on real hardware"], null, [
      t("Драйверы и прошивки типовых узлов", "Drivers and firmware for standard components", "CR", 30, "1 2028:2 2036:3", "LLM AGT"),
      t("Отладка на плате: осциллограф, провода, замеры", "Board debugging: oscilloscope, wires, measurements", "PN", 25, "0 2031:1 2043:2", "ARM MOB"),
      t("Реальное время, память, функциональная безопасность", "Real time, memory limits, functional safety", "CN", 25, "1 2042:2", "LLM SIM"),
      t("Тесты на симуляторе и цифровом двойнике", "Tests on a simulator and digital twin", "CR", 20, "1 2028:2 2034:3", "SIM")]);

  A("cnc", "MCH", "build", 9, ["Программирование станков с ЧПУ", "CNC machine programming"], ["Станки ЧПУ", "CNC"], "333517; 332710", "51-9162",
    ["Превратить чертёж в программу, по которой станок режет деталь.", "Turning a drawing into the program a machine tool cuts a part from."],
    ["Системы CAM уже строят траектории; человек задаёт режимы и проверяет первую деталь.", "CAM systems already build toolpaths; a person sets conditions and checks the first part."],
    ["Технолог-оператор, отвечающий за качество первой детали", "Process engineer accountable for the first part"], null, [
      t("Управляющая программа по чертежу или 3D-модели", "Control program from a drawing or 3D model", "CR", 35, "2 2032:3", "LLM SIM"),
      t("Выбор инструмента, режимов резания, оснастки", "Choosing tools, cutting conditions, fixtures", "CN", 20, "1 2029:2 2040:3", "ML"),
      t("Проверка в симуляции: столкновения, ошибки", "Simulation check: collisions, errors", "CR", 20, "2 2030:3", "SIM"),
      t("Первая деталь: наладка и подстройка у станка", "First part: setup and tuning at the machine", "PN", 25, "0 2031:1 2042:2", "MOB ARM IOT")]);

  A("robo", "MCH", "build", 10, ["Программирование и симуляция роботов", "Robot programming and simulation"], ["Роботы", "Robots"], "3339; 541330", "17-2199; 17-3024",
    ["Научить промышленного или мобильного робота выполнять задачу безопасно рядом с людьми.", "Teaching an industrial or mobile robot to do a task safely near people."],
    ["Обучение в симуляторе и перенос на реального робота; траектории пишут ассистенты.", "Training in simulation and transfer to the real robot; assistants write trajectories."],
    ["Инженер по применению роботов и безопасности", "Robot applications and safety engineer"], null, [
      t("Траектории и сценарии задач", "Trajectories and task scripts", "CR", 25, "1 2027:2 2034:3", "LLM SIM"),
      t("Симуляция и обучение политик, перенос на реального робота", "Simulation, policy training, sim-to-real transfer", "CR", 20, "1 2027:2 2036:3", "SIM ML"),
      t("Подключение захватов и датчиков, безопасность людей рядом", "Connecting grippers and sensors, safety around people", "PN", 30, "0 2030:1 2044:2", "ARM IOT"),
      t("Выбор решения для нового применения, расчёт окупаемости", "Choosing a solution for a new use, payback analysis", "CN", 25, "1 2045:2", "LLM")]);

  A("gdes", "GAM", "build", 11, ["Геймдизайн", "Game design"], ["Геймдизайн", "Game design"], "513210", "15-1255",
    ["Придумать правила, механики и баланс, чтобы в игру было интересно играть.", "Inventing rules, mechanics and balance so the game is fun to play."],
    ["ИИ набрасывает идеи, пишет описания и прогоняет баланс в симуляции; ощущение «весело» остаётся за людьми.", "AI sketches ideas, writes descriptions and runs balance in simulation; the sense of «fun» stays with people."],
    ["Дизайнер впечатлений, который направляет ИИ-инструменты", "Experience designer who steers AI tools"], null, [
      t("Идеи, механики, прототипы", "Ideas, mechanics, prototypes", "CN", 30, "1 2040:2", "LLM GEN"),
      t("Баланс и внутриигровая экономика", "Balance and in-game economy", "CR", 20, "1 2029:2 2036:3", "ML SIM"),
      t("Документы, описания заданий и предметов", "Documents, quest and item descriptions", "CR", 20, "1 2027:2 2032:3", "LLM"),
      t("Видение: что делает игру весёлой, ритм, эмоции", "Vision: what makes the game fun, pacing, emotion", "CN", 30, "1", "LLM")]);

  A("gart", "GAM", "build", 12, ["Арт и анимация", "Art and animation"], ["Арт и анимация", "Art and animation"], "513210; 512110", "27-1014; 27-1024",
    ["Персонажи, окружение, эффекты и движение.", "Characters, environments, effects and motion."],
    ["Генеративные модели делают эскизы и текстуры; спор об авторских правах и занятости идёт.", "Generative models make sketches and textures; the debate on copyright and jobs is ongoing."],
    ["Арт-директор, куратор и редактор ИИ-ассетов", "Art director, curator and editor of AI assets"],
    ["Здесь юридические и культурные ограничения могут задержать перемены.", "Legal and cultural limits here may slow change."], [
      t("Концепт-арт и эскизы", "Concept art and sketches", "CN", 20, "1 2027:2", "GEN"),
      t("2D/3D-ассеты, текстуры, окружение", "2D/3D assets, textures, environments", "CR", 30, "1 2027:2 2034:3", "GEN"),
      t("Анимация персонажей и риггинг", "Character animation and rigging", "CR", 25, "1 2034:2", "GEN SIM"),
      t("Арт-дирекция, единый стиль, авторский вкус", "Art direction, consistent style, authorial taste", "CN", 25, "1", "GEN")]);

  A("gnar", "GAM", "build", 13, ["Сюжет, диалоги и звук", "Story, dialogue and sound"], ["Сюжет и звук", "Story and sound"], "513210; 512250", "27-3043; 27-4014",
    ["Мир, персонажи, реплики, озвучка и музыка.", "World, characters, lines, voice-over and music."],
    ["Диалоги персонажей генерируются на лету, голоса синтезируются.", "Character dialogue is generated on the fly, voices are synthesised."],
    ["Нарративный редактор и звукорежиссёр ИИ-контента", "Narrative editor and sound director for AI content"], null, [
      t("Сюжет, мир, персонажи", "Story, world, characters", "CN", 25, "1 2040:2", "LLM"),
      t("Массовые реплики, описания, локализация", "Bulk lines, descriptions, localisation", "CR", 25, "1 2027:2 2031:3", "LLM"),
      t("Озвучка и музыка", "Voice-over and music", "PR", 30, "0 2028:1 2036:2", "GEN"),
      t("Звуковой дизайн и микс: ощущение сцены", "Sound design and mix: feel of the scene", "CN", 20, "1 2045:2", "GEN")]);

  A("gcode", "GAM", "build", 14, ["Игровой код и движок", "Game code and engine"], ["Игровой код", "Game code"], "513210", "15-1252",
    ["Программы, которые превращают дизайн в игру: логика, физика, сеть, инструменты.", "The programs that turn a design into a game: logic, physics, networking, tools."],
    ["Агенты пишут скрипты геймплея и инструменты для художников; тонкая настройка скорости остаётся сложной.", "Agents write gameplay scripts and tools for artists; fine performance tuning stays hard."],
    ["Инженер игр, который направляет агентов и отвечает за скорость", "Game engineer who directs agents and owns performance"], null, [
      t("Логика геймплея, скрипты, интерфейс", "Gameplay logic, scripts, UI", "CR", 25, "1 2027:2 2034:3", "LLM AGT"),
      t("Физика, графика, оптимизация под устройства", "Physics, graphics, device optimisation", "CN", 30, "1 2040:2", "LLM SIM"),
      t("Сеть, серверная часть, защита от читеров", "Networking, server side, anti-cheat", "CN", 25, "1 2042:2", "LLM"),
      t("Инструменты для художников и дизайнеров", "Tools for artists and designers", "CR", 20, "1 2028:2 2036:3", "LLM AGT")]);

  A("qa", "SWD", "ship", 15, ["Тестирование ПО", "Software testing"], ["Тестирование", "Testing"], "541511", "15-1253",
    ["Найти ошибки до пользователей и решить, можно ли выпускать.", "Finding bugs before users do and deciding whether to ship."],
    ["Агенты пишут автотесты и воспроизводят ошибки; решение о выпуске пока остаётся за людьми.", "Agents write automated tests and reproduce bugs; the go/no-go decision still sits with people."],
    ["Инженер качества, который проектирует проверки для ИИ-кода", "Quality engineer who designs checks for AI-written code"], null, [
      t("Тест-кейсы и автотесты", "Test cases and automated tests", "CR", 25, "1 2027:2 2032:3", "AGT LLM"),
      t("Исследовательское тестирование руками", "Manual exploratory testing", "CN", 25, "1 2038:2", "LLM CV"),
      t("Поиск и воспроизведение ошибок, анализ логов", "Finding and reproducing bugs, log analysis", "CR", 25, "1 2027:2 2034:3", "AGT ML"),
      t("Критерии качества, риски выпуска, решение «готово»", "Quality criteria, release risk, the go/no-go call", "CN", 25, "1 2042:2", "LLM")]);

  A("hil", "MCH", "ship", 16, ["Испытания систем управления машин", "Machine control system testing"], ["Испытания машин", "Machine testing"], "541330; 3345", "17-2071; 17-3023",
    ["Проверить, что программа управляет реальной машиной безопасно: стенд, пусконаладка, допуск.", "Checking that the software drives a real machine safely: test bench, commissioning, certification."],
    ["Стенды с имитацией железа и автоматические тест-планы; пусконаладка на объекте остаётся ручной.", "Hardware-in-the-loop benches and automated test plans; commissioning on site stays manual."],
    ["Инженер пусконаладки и сертификации безопасности", "Commissioning and safety certification engineer"], null, [
      t("Сценарии испытаний и тест-планы", "Test scenarios and plans", "CR", 25, "1 2028:2 2035:3", "LLM SIM"),
      t("Прогон на стенде с имитацией железа", "Runs on a hardware-in-the-loop bench", "PR", 25, "1 2028:2 2036:3", "SIM IOT"),
      t("Пусконаладка на объекте, работа с реальной машиной", "On-site commissioning with the real machine", "PN", 30, "0 2033:1 2046:2", "MOB ARM"),
      t("Сертификация безопасности, отчёты, допуски", "Safety certification, reports, approvals", "CN", 20, "1 2045:2", "LLM")]);

  A("play", "GAM", "ship", 17, ["Плейтест и баланс", "Playtesting and balance"], ["Плейтест", "Playtest"], "513210", "15-1253",
    ["Проверить игру на ошибки и на то, интересно ли в неё играть.", "Checking the game for bugs and for whether it is fun."],
    ["Боты-тестировщики ищут сломанные места; живые игроки нужны для оценки удовольствия.", "Bot testers find broken spots; live players are still needed to judge enjoyment."],
    ["Исследователь игрового опыта", "Player-experience researcher"], null, [
      t("Прогон ботами: поиск ошибок и сломанных мест", "Bot runs: finding bugs and broken spots", "CR", 30, "1 2028:2 2038:3", "AGT SIM"),
      t("Тесты на устройствах и платформах", "Device and platform testing", "PR", 20, "1 2028:2", "ARM CV MOB"),
      t("Живые игроки: наблюдение, эмоции, «весело ли»", "Live players: observation, emotion, «is it fun»", "CN", 30, "1", "LLM CV"),
      t("Анализ телеметрии и отзывов", "Telemetry and review analysis", "CR", 20, "1 2027:2 2032:3", "ML LLM")]);

  A("ops", "SWD", "ship", 18, ["DevOps, релиз и эксплуатация", "DevOps, release and operations"], ["DevOps", "DevOps"], "518210; 541513", "15-1244; 15-1252",
    ["Выкатывать программы в облако и держать их работающими.", "Shipping programs to the cloud and keeping them running."],
    ["Агенты пишут конфигурации и сами чинят типовые сбои; решения о рисках остаются за людьми.", "Agents write configurations and fix routine failures themselves; risk decisions stay with people."],
    ["Инженер платформы, отвечающий за границы автономии ИИ", "Platform engineer who sets limits on AI autonomy"], null, [
      t("Конвейеры сборки и выкладки", "Build and deployment pipelines", "CR", 25, "1 2027:2 2032:3", "AGT"),
      t("Инфраструктура как код, настройка облаков", "Infrastructure as code, cloud setup", "CR", 25, "1 2027:2 2034:3", "AGT LLM"),
      t("Мониторинг, дежурство, реакция на аварии", "Monitoring, on-call, incident response", "CN", 30, "1 2029:2", "AGT ML"),
      t("Ёмкость, затраты, отказоустойчивость", "Capacity, cost, resilience", "CR", 20, "1 2028:2 2035:3", "ML")]);

  A("sec", "SWD", "ship", 19, ["Кибербезопасность", "Cybersecurity"], ["Безопасность", "Security"], "541512; 541519", "15-1212",
    ["Защищать системы и данные от взлома и утечек.", "Protecting systems and data from intrusion and leaks."],
    ["ИИ ищет уязвимости в коде и аномалии в трафике (например, Google Big Sleep).", "AI finds vulnerabilities in code and anomalies in traffic (for example Google Big Sleep)."],
    ["Специалист по ИИ-угрозам и расследованиям", "AI-threat and investigations specialist"], secNote, [
      t("Поиск уязвимостей в коде и настройках", "Finding vulnerabilities in code and configuration", "CR", 25, "1 2027:2 2033:3", "AGT LLM"),
      t("Наблюдение за атаками и реагирование", "Attack monitoring and response", "CN", 30, "1 2028:2", "ML AGT"),
      t("Расследования, атрибуция, работа с властями", "Investigations, attribution, working with authorities", "CN", 20, "1 2042:2", "LLM"),
      t("Политики, обучение людей, аудит", "Policies, staff training, audit", "CN", 25, "1 2040:2", "LLM")]);

  A("supp", "SWD", "ship", 20, ["Поддержка пользователей", "User support"], ["Поддержка", "Support"], "561422; 541513", "15-1232",
    ["Помогать людям, у которых что-то не работает.", "Helping people when something does not work."],
    ["Чат-боты (например, Intercom Fin) решают типовые обращения; сложные и эмоциональные случаи передаются людям.", "Chatbots (for example Intercom Fin) resolve routine tickets; hard and emotional cases are handed to people."],
    ["Специалист по сложным случаям и обучению ИИ-ответчика", "Specialist for hard cases and for training the AI responder"], null, [
      t("Ответы на типовые вопросы в чате и почте", "Answering routine questions in chat and email", "CR", 40, "2 2030:3", "LLM"),
      t("Диагностика проблемы вместе с пользователем", "Diagnosing the problem with the user", "CN", 25, "1 2028:2 2036:3", "LLM"),
      t("Сложные и эмоциональные случаи", "Hard and emotional cases", "CN", 20, "1 2042:2", "LLM"),
      t("База знаний и обратная связь разработчикам", "Knowledge base and feedback to developers", "CR", 15, "1 2027:2 2032:3", "LLM")]);

  /* ===== Branch 3: energy (resource to socket). AI-suggested options. ===== */
  A("ngeo", "EXT", "e1", 1, ["Разведка и геология", "Exploration and geology"], ["Разведка", "Exploration"], "541360; 213112", "19-2042; 17-2171",
    ["Найти, где есть нефть и газ, и оценить запасы.", "Finding where oil and gas are and estimating reserves."],
    ["ИИ разбирает сейсмоданные и строит модели пласта; решение, где бурить, принимают люди.", "AI interprets seismic data and builds reservoir models; people decide where to drill."],
    ["Геолог, который проверяет модели ИИ и принимает решение о риске", "Geologist who checks AI models and owns the risk decision"], null, [
      t("Обработка и интерпретация сейсмоданных", "Processing and interpreting seismic data", "CR", 30, "1 2027:2 2033:3", "ML SIM"),
      t("Моделирование пласта и оценка запасов", "Reservoir modelling and reserve estimates", "CR", 20, "1 2028:2 2036:3", "ML SIM"),
      t("Полевые съёмки и работа на местности", "Field surveys and work on site", "PN", 25, "0 2031:1 2040:2", "UAV MOB"),
      t("Решение, где бурить: риск, деньги, договорённости", "Where to drill: risk, money, agreements", "CN", 25, "1", "LLM")]);

  A("neng", "ECN", "e1", 2, ["Проектирование энергообъектов", "Energy facility design"], ["Проект объекта", "Facility design"], "541330; 237130", "17-2071; 17-2081; 17-2141",
    ["Спроектировать станцию, линию или подстанцию: расчёты, схема, согласования.", "Designing a plant, line or substation: calculations, layout, approvals."],
    ["Расчёты и схемы ускоряют ассистенты и симуляторы; площадка, риски и согласие жителей остаются за людьми.", "Assistants and simulators speed up calculations and layouts; site, risks and community consent stay with people."],
    ["Главный инженер проекта, отвечающий за решения ИИ-расчётов", "Chief project engineer accountable for AI-assisted calculations"], null, [
      t("Расчёты и электрические схемы", "Calculations and electrical layouts", "CR", 25, "1 2027:2 2033:3", "SIM LLM"),
      t("Выбор площадки, трассы и точки подключения к сети", "Choosing the site, route and grid connection", "CN", 20, "1 2030:2", "ML"),
      t("Документация и согласования", "Documentation and approvals", "CR", 25, "1 2027:2 2032:3", "LLM"),
      t("Риски, экология и согласие местных жителей", "Risks, environment and local consent", "CN", 20, "1 2028:2 2044:2", "LLM"),
      t("Авторский надзор и приёмка на площадке", "Site supervision and acceptance", "PN", 10, "0 2034:1 2046:2", "UAV CV")]);

  A("ndrill", "EXT", "e2", 3, ["Бурение скважин", "Drilling wells"], ["Бурение", "Drilling"], "213111; 211120", "47-5011; 47-5012; 53-7072",
    ["Пробурить скважину в нужную точку и не допустить аварии.", "Drilling a well to the right spot without accidents."],
    ["Системы автоматического бурения держат режим и траекторию; роботы уже работают с трубами (например, Nabors); человек остаётся на аварии.", "Automated drilling systems hold the regime and trajectory; robots already handle pipes (for example Nabors); a person handles emergencies."],
    ["Оператор бурения, который управляет несколькими установками издалека", "Drilling operator who runs several rigs remotely"], null, [
      t("Управление бурением: скорость, давление, траектория", "Controlling drilling: speed, pressure, trajectory", "PR", 25, "1 2027:2 2033:3", "ML AGT"),
      t("Сборка колонны, работа на буровой площадке", "Pipe handling and work on the rig floor", "PN", 30, "0 2032:1 2042:2", "ARM MOB"),
      t("Аварийные ситуации: выброс, прихват, отказ", "Emergencies: blowout, stuck pipe, failure", "CN", 20, "0 2029:1 2045:2", "ML"),
      t("Планирование скважины и траектории", "Well planning and trajectory", "CR", 15, "1 2027:2 2034:3", "SIM ML"),
      t("Подготовка площадки и логистика", "Site preparation and logistics", "PN", 10, "0 2033:1 2044:2", "MOB")]);

  A("nops", "EXT", "e2", 4, ["Добыча и промысловые операции", "Production and field operations"], ["Добыча", "Production"], "211120; 213112", "51-8093; 53-7071",
    ["Держать скважины и трубопроводы в работе: давление, поток, утечки.", "Keeping wells and pipelines running: pressure, flow, leaks."],
    ["Датчики и модели следят за скважинами; роботы-собаки и дроны обходят площадки (например, Boston Dynamics Spot).", "Sensors and models watch wells; robot dogs and drones patrol sites (for example Boston Dynamics Spot)."],
    ["Диспетчер промысла и инженер по надёжности", "Field dispatcher and reliability engineer"], null, [
      t("Удалённый мониторинг скважин и давлений", "Remote monitoring of wells and pressures", "CR", 30, "1 2027:2 2032:3", "IOT ML"),
      t("Обход и осмотр оборудования", "Rounds and equipment inspection", "PN", 25, "0 2030:1 2036:2", "MOB UAV CV"),
      t("Ремонт и замена узлов", "Repairs and part replacement", "PN", 25, "0 2033:1 2045:2", "ARM MOB"),
      t("Утечки метана, экология, отчёты", "Methane leaks, environment, reporting", "CR", 20, "1 2027:2 2032:3", "CV UAV ML")]);

  A("nbuild", "ECN", "e2", 5, ["Строительство линий, станций и подстанций", "Building lines, plants and substations"], ["Стройка", "Construction"], "237130; 237990", "47-2111; 47-2061; 47-2073",
    ["Построить энергообъект на местности: земля, опоры, монтаж, подключение.", "Building the facility on site: earthwork, towers, installation, connection."],
    ["Планирование и контроль ускоряют программы; на площадке ИИ-техника появляется медленно, потому что каждая площадка своя.", "Planning and control get faster with software; AI machines arrive slowly on site because every site is different."],
    ["Руководитель работ с парком ИИ-техники и дронов", "Site manager with a fleet of AI machines and drones"],
    ["Физический нестандартный труд, поэтому перемены идут позже, чем в офисных видах работы.", "Physical non-routine work, so change comes later than in office tasks."], [
      t("Земляные работы, фундаменты, техника", "Earthwork, foundations, machinery", "PN", 25, "0 2031:1 2040:2", "AV MOB"),
      t("Монтаж опор, ферм и кабелей", "Erecting towers, trusses and cables", "PN", 30, "0 2036:1 2048:2", "ARM MOB"),
      t("Электромонтаж и подключение", "Electrical installation and connection", "PN", 20, "0 2038:1 2050:2", "ARM"),
      t("Планирование работ, закупки, графики", "Work planning, procurement, schedules", "CR", 15, "1 2027:2 2033:3", "LLM ML"),
      t("Контроль качества и безопасность на площадке", "Quality control and site safety", "CN", 10, "1 2040:2", "CV")]);

  A("npp", "PWR", "e2", 6, ["Эксплуатация электростанций (тепловых, атомных, гидро)", "Running power plants (thermal, nuclear, hydro)"], ["Станции", "Power plants"], "221112; 221113; 221111", "51-8013; 51-8011",
    ["Держать станцию в работе: режимы, топливо, безопасность, ремонт.", "Keeping a plant running: modes, fuel, safety, maintenance."],
    ["ИИ подсказывает оптимальные режимы и ловит отклонения; право решать в штатной и аварийной ситуации остаётся за оператором.", "AI suggests optimal modes and catches deviations; the right to decide in normal and emergency situations stays with the operator."],
    ["Оператор-инженер с ИИ-помощником, отвечающий за безопасность", "Operator-engineer with an AI assistant, accountable for safety"], null, [
      t("Мониторинг режимов и показаний", "Monitoring modes and readings", "CR", 30, "1 2027:2", "ML IOT"),
      t("Оптимизация режима: нагрузка, топливо, КПД", "Mode optimisation: load, fuel, efficiency", "CR", 20, "1 2027:2 2038:3", "ML SIM"),
      t("Обходы, осмотры, мелкий ремонт", "Rounds, inspections, minor repairs", "PN", 20, "0 2032:1 2044:2", "MOB CV"),
      t("Пуск, остановка, аварии: решения оператора", "Start-up, shutdown, emergencies: operator decisions", "CN", 20, "1 2038:2", "ML"),
      t("Регуляторика, отчёты, допуски", "Regulation, reports, permits", "CR", 10, "1 2030:2 2040:3", "LLM")]);

  A("nsol", "PWR", "e2", 7, ["Солнечные и ветровые станции", "Solar and wind farms"], ["Солнце и ветер", "Solar and wind"], "221114; 221115", "49-9081; 47-2231",
    ["Эксплуатация ветряков и солнечных полей: диагностика, осмотр, ремонт.", "Running wind and solar farms: diagnostics, inspection, repair."],
    ["Дроны и камеры осматривают лопасти и панели; подъём на высоту и замена частей ещё требуют человека.", "Drones and cameras inspect blades and panels; climbing and replacing parts still need a person."],
    ["Техник, управляющий парком дронов и роботов-ремонтников", "Technician who runs a fleet of drones and repair robots"], null, [
      t("Мониторинг и диагностика панелей и турбин", "Monitoring and diagnosing panels and turbines", "CR", 25, "1 2027:2 2031:3", "ML IOT CV"),
      t("Осмотр дронами и роботами: лопасти, панели", "Drone and robot inspection: blades, panels", "PR", 20, "1 2027:2", "UAV CV"),
      t("Замена деталей, подъём на высоту, ремонт", "Part replacement, climbing, repair", "PN", 30, "0 2033:1 2044:2", "ARM MOB UAV"),
      t("Прогноз выработки и продажа", "Output forecasts and sales", "CR", 15, "1 2027:2 2033:3", "ML"),
      t("Земля, разрешения, отношения с жителями", "Land, permits, relations with residents", "CN", 10, "1", "LLM")]);

  A("ndisp", "PWR", "e3", 8, ["Диспетчеризация сети", "Grid dispatch"], ["Диспетчер сети", "Grid dispatch"], "221121; 221122", "51-8012",
    ["В каждую секунду держать баланс: сколько станции дают и сколько берут потребители.", "Keeping the balance every second: how much plants supply and customers draw."],
    ["Алгоритмы уже подбирают, кому и сколько генерировать; в аварии и при каскадных отключениях решение остаётся за диспетчером.", "Algorithms already choose who generates how much; in an emergency or a cascading outage the dispatcher decides."],
    ["Диспетчер, управляющий сетью с ИИ-подсказками и проверяющий их", "Dispatcher who runs the grid with AI suggestions and checks them"], null, [
      t("Баланс генерации и потребления в реальном времени", "Balancing supply and demand in real time", "CR", 35, "1 2027:2 2036:3", "ML SIM AGT"),
      t("Переключения и изоляция аварий", "Switching and isolating faults", "CR", 20, "1 2028:2", "ML AGT"),
      t("Решения при каскадных авариях", "Decisions during cascading failures", "CN", 25, "1 2040:2", "SIM LLM"),
      t("Координация с бригадами и соседними сетями", "Coordination with crews and neighbouring grids", "CN", 20, "1 2032:2", "LLM")]);

  A("nline", "PWR", "e3", 9, ["Обслуживание линий и подстанций", "Line and substation maintenance"], ["Линии", "Power lines"], "221121; 221122; 237130", "49-9051; 49-2095",
    ["Обходить и ремонтировать линии и подстанции, в том числе после бурь.", "Patrolling and repairing lines and substations, including after storms."],
    ["Дроны и камеры находят дефекты; работа на опорах и под напряжением остаётся физической и опасной, роботы приходят медленно.", "Drones and cameras find defects; work on towers and live lines stays physical and dangerous, robots arrive slowly."],
    ["Бригадир, работающий вместе с дронами и роботами-монтёрами", "Crew lead working with drones and robot linemen"], null, [
      t("Инспекция линий дронами и камерами", "Line inspection with drones and cameras", "PR", 20, "1 2027:2 2033:3", "UAV CV"),
      t("Планирование ремонтов и обходов по данным", "Planning repairs and patrols from data", "CR", 15, "1 2027:2 2033:3", "ML"),
      t("Работа на опорах и под напряжением", "Work on towers and live lines", "PN", 35, "0 2035:1 2046:2", "ARM MOB UAV"),
      t("Ремонт после бурь и аварий", "Repairs after storms and faults", "PN", 20, "0 2036:1 2048:2", "MOB"),
      t("Охрана труда, допуски, наряды", "Safety rules, permits, work orders", "CR", 10, "1 2028:2 2034:3", "LLM")]);

  A("nstor", "PWR", "e3", 10, ["Накопители и умные сети", "Storage and smart grids"], ["Накопители", "Storage"], "221122; 335910", "17-2071; 17-2199",
    ["Заряжать и разряжать батареи и управлять нагрузкой, когда солнце и ветер непредсказуемы.", "Charging and discharging batteries and shaping load when sun and wind are unpredictable."],
    ["Алгоритмы сами решают, когда копить и когда отдавать; монтаж и обслуживание остаются физическими.", "Algorithms decide when to store and release; installation and maintenance stay physical."],
    ["Инженер умной сети и рынка мощности", "Smart-grid and capacity-market engineer"], null, [
      t("Заряд и разряд, управление нагрузкой", "Charge, discharge and load control", "CR", 35, "1 2027:2 2031:3", "ML AGT"),
      t("Подбор мощностей и мест для накопителей", "Sizing and siting storage", "CR", 25, "1 2028:2", "ML SIM"),
      t("Монтаж и обслуживание батарей", "Installing and maintaining batteries", "PN", 25, "0 2034:1 2044:2", "ARM MOB"),
      t("Договоры, тарифы, регулирование", "Contracts, tariffs, regulation", "CN", 15, "1 2045:2", "LLM")]);

  A("nfcst", "PWR", "e3", 11, ["Прогноз спроса и торговля энергией", "Demand forecasting and energy trading"], ["Прогноз и торговля", "Forecast and trading"], "221122; 5231", "41-3031; 13-2051",
    ["Предсказать, сколько энергии понадобится, и продать выработку по лучшей цене.", "Predicting how much energy will be needed and selling output at the best price."],
    ["Модели прогнозируют потребление и погоду; ИИ-агенты выставляют заявки на рынке; риски и отношения с регулятором остаются людям.", "Models forecast demand and weather; AI agents place orders on the market; risk and regulator relations stay with people."],
    ["Аналитик рисков и торговый стратег", "Risk analyst and trading strategist"], null, [
      t("Прогноз потребления и выработки", "Demand and output forecasting", "CR", 30, "1 2027:2 2031:3", "ML"),
      t("Заявки на рынке энергии", "Orders on the energy market", "CR", 25, "1 2027:2", "ML AGT"),
      t("Оценка рисков и хеджирование", "Risk assessment and hedging", "CN", 25, "1 2034:2", "ML"),
      t("Работа с регулятором и крупными клиентами", "Dealing with the regulator and large customers", "CN", 20, "1 2044:2", "LLM")]);

  A("nmeter", "PWR", "e3", 12, ["Клиенты, счётчики и биллинг", "Customers, meters and billing"], ["Клиенты", "Customers"], "221122", "43-4051; 43-3021; 43-5041",
    ["Подключить дом, снять показания, выставить счёт, ответить на вопрос.", "Connecting a home, reading the meter, issuing the bill, answering a question."],
    ["Умные счётчики уже сами передают показания; чат-боты отвечают на типовые вопросы; выезды к клиентам остаются людям.", "Smart meters already report on their own; chatbots answer routine questions; visits to customers stay with people."],
    ["Специалист по сложным обращениям и уязвимым клиентам", "Specialist for hard cases and vulnerable customers"], null, [
      t("Показания счётчиков и выставление счетов", "Meter readings and billing", "CR", 25, "2 2028:3", "IOT LLM"),
      t("Обращения: вопросы, споры, подключение", "Customer contacts: questions, disputes, connection", "CR", 35, "1 2027:2 2031:3", "LLM"),
      t("Выезды: подключение, замена счётчиков", "Visits: connecting and replacing meters", "PN", 20, "0 2034:1 2044:2", "MOB"),
      t("Выявление потерь и хищений", "Detecting losses and theft", "CR", 20, "1 2027:2 2032:3", "ML")]);

  A("nsafe", "PWR", "e3", 13, ["Промышленная безопасность и аварийные службы", "Industrial safety and emergency response"], ["Безопасность", "Safety"], "221; 561612; 922160", "19-5011; 33-2011; 33-9032",
    ["Следить, чтобы люди не пострадали, и действовать, если что-то случилось.", "Making sure nobody gets hurt and acting when something goes wrong."],
    ["Камеры и датчики следят за зонами и защитой; тушение и спасение в опасной среде остаются людям, роботы там пока вспомогательные.", "Cameras and sensors watch zones and protective gear; firefighting and rescue in hazardous areas stay with people, robots only assist there."],
    ["Специалист по безопасности и управляющий роботами-разведчиками", "Safety specialist who directs scout robots"], null, [
      t("Видеонаблюдение и охрана периметра", "Video monitoring and perimeter security", "CR", 25, "1 2027:2 2031:3", "CV ML"),
      t("Контроль защитной одежды и опасных зон", "Checking protective gear and hazard zones", "CR", 20, "1 2027:2 2033:3", "CV"),
      t("Проверки и расследования происшествий", "Inspections and incident investigations", "CN", 25, "1 2028:2 2042:2", "LLM"),
      t("Тушение, спасение, работа в опасной среде", "Firefighting, rescue, work in hazardous areas", "PN", 20, "0 2038:1 2048:2", "MOB ARM"),
      t("Обучение и культура безопасности", "Training and safety culture", "CN", 10, "1", "LLM")]);

  /* ===== Branch 4: microelectronics (chip architecture to chip). AI-suggested options. ===== */
  A("cspec", "CHD", "c1", 1, ["Архитектура и требования к чипу", "Chip architecture and requirements"], ["Архитектура чипа", "Chip architecture"], "5415; 334413", "17-2061",
    ["Решить, что чип должен уметь, и выбрать, как его построить.", "Deciding what the chip must do and how to build it."],
    ["Модели и симуляторы перебирают варианты и оценивают скорость и энергию; выбор архитектуры остаётся за людьми.", "Models and simulators explore options and estimate speed and power; people choose the architecture."],
    ["Архитектор чипа, который ставит цели ИИ-инструментам", "Chip architect who sets goals for AI tools"],
    ["Код NAICS для проектирования чипов неоднозначен: фирмы без своей фабрики попадают в разные разделы (производство 3344, инженерные и ИТ-услуги 5413 и 5415).", "The NAICS code for chip design is ambiguous: fabless firms fall into different sectors (manufacturing 3344, engineering and IT services 5413 and 5415)."], [
      t("Выбор архитектуры, баланс мощности и скорости", "Choosing architecture, power versus speed", "CN", 35, "1 2040:2", "SIM ML LLM"),
      t("Анализ рынка и требований заказчика", "Market and customer requirement analysis", "CN", 20, "1 2034:2", "LLM"),
      t("Модели производительности, перебор вариантов", "Performance models and design-space exploration", "CR", 25, "1 2027:2 2034:3", "SIM ML"),
      t("Документация спецификации", "Specification documents", "CR", 20, "1 2027:2 2032:3", "LLM")]);

  A("crtl", "CHD", "c1", 2, ["Логическое проектирование (RTL)", "Logic design (RTL)"], ["RTL", "RTL"], "5415; 334413", "17-2061; 17-2072",
    ["Описать работу чипа на языке аппаратуры (Verilog, VHDL).", "Describing how the chip works in a hardware language (Verilog, VHDL)."],
    ["Модели пишут код RTL по описанию; человек отвечает за решения и проверяет результат.", "Models write RTL from a description; a person owns the decisions and checks the result."],
    ["Инженер-проектировщик, который проверяет ИИ-код аппаратуры", "Design engineer who verifies AI-written hardware code"], null, [
      t("Код RTL по спецификации", "RTL code from a spec", "CR", 40, "1 2027:2 2038:3", "LLM AGT"),
      t("Интеграция блоков и интерфейсов", "Integrating blocks and interfaces", "CR", 25, "1 2028:2", "AGT"),
      t("Оптимизация по скорости, энергии, площади", "Optimising for speed, power, area", "CN", 25, "1 2029:2", "ML SIM"),
      t("Ревью и ответственность за решения", "Review and accountability for decisions", "CN", 10, "1", "LLM")]);

  A("cver", "CHD", "c1", 3, ["Верификация чипа", "Chip verification"], ["Верификация", "Verification"], "5415; 334413", "17-2061",
    ["Проверить проект до отправки на фабрику, пока ошибку ещё можно исправить дёшево.", "Checking the design before sending it to the fab, while a bug is still cheap to fix."],
    ["Верификация занимает до половины времени проекта; агенты пишут тесты и разбирают ошибки; решение «отправляем» остаётся людям.", "Verification takes up to half of a project; agents write tests and triage failures; the «go» decision stays with people."],
    ["Инженер верификации, который решает, когда чип готов", "Verification engineer who decides when the chip is ready"], null, [
      t("Тестовые окружения и сценарии", "Test benches and scenarios", "CR", 35, "1 2027:2", "LLM AGT"),
      t("Запуск тестов, поиск и разбор ошибок", "Running tests, finding and triaging bugs", "CR", 30, "1 2027:2 2031:3", "AGT ML"),
      t("Формальная верификация", "Formal verification", "CR", 15, "1 2028:2 2036:3", "ML SIM"),
      t("Решение «можно отправлять на фабрику»", "The «send to the fab» decision", "CN", 20, "1 2042:2", "LLM")]);

  A("cphys", "CHD", "c1", 4, ["Физическое проектирование: размещение и трассировка", "Physical design: placement and routing"], ["Топология", "Physical design"], "5415; 334413", "17-2072",
    ["Расположить миллиарды элементов и проложить связи между ними.", "Placing billions of elements and routing the wires between them."],
    ["Системы с обучением (например, Synopsys DSO.ai, Cadence Cerebrus, Google AlphaChip) уже помогают размещать блоки; сложные участки доводят вручную.", "Learning-based tools (for example Synopsys DSO.ai, Cadence Cerebrus, Google AlphaChip) already help place blocks; hard parts are finished by hand."],
    ["Инженер топологии, который ведёт сложные блоки", "Layout engineer who handles the hard blocks"], null, [
      t("Размещение блоков и трассировка", "Block placement and routing", "CR", 40, "2 2029:3", "ML SIM"),
      t("Анализ времён, питания, нагрева", "Timing, power and thermal analysis", "CR", 25, "2", "SIM"),
      t("Ручная доводка критичных блоков", "Hand-finishing critical blocks", "CN", 25, "1 2033:2", "ML"),
      t("Подготовка к производству по правилам фабрики", "Preparing for manufacturing under fab rules", "CR", 10, "1 2027:2", "LLM")]);

  A("cproc", "SEM", "c2", 5, ["Техпроцесс и выход годных", "Process and yield engineering"], ["Техпроцесс", "Process and yield"], "334413", "17-2199; 17-3026",
    ["Настроить производство так, чтобы чипов без брака было как можно больше.", "Tuning production so as many chips as possible come out defect-free."],
    ["Модели ищут причины брака по данным с линии; новые техпроцессы по-прежнему требуют экспериментов и людей.", "Models find causes of defects from line data; new processes still need experiments and people."],
    ["Инженер выхода годных, управляющий моделями фабрики", "Yield engineer who runs the fab's models"], null, [
      t("Анализ данных фабрики, поиск причин брака", "Fab data analysis, finding causes of defects", "CR", 30, "1 2027:2 2033:3", "ML AGT"),
      t("Настройка параметров техпроцесса", "Tuning process parameters", "CR", 25, "1 2027:2", "ML SIM"),
      t("Внедрение нового техпроцесса: опыты на линии", "Introducing a new process: line experiments", "CN", 30, "1 2036:2", "ML SIM"),
      t("Согласование с заказчиками и поставщиками", "Alignment with customers and suppliers", "CN", 15, "1 2045:2", "LLM")]);

  A("cfab", "SEM", "c2", 6, ["Работа на фабрике: пластины и линия", "Fab floor: wafers and the line"], ["Фабрика", "Fab floor"], "334413", "51-9141; 51-9061",
    ["Вести кремниевые пластины через сотни операций в чистой комнате.", "Moving silicon wafers through hundreds of steps in a clean room."],
    ["Транспорт пластин на современных фабриках уже автоматический; людей в чистой зоне становится всё меньше.", "Wafer transport in modern fabs is already automatic; fewer people work in the clean zone."],
    ["Оператор линии, который следит за десятками станков по экранам", "Line operator who watches dozens of tools on screens"], null, [
      t("Перевозка пластин между станками", "Moving wafers between tools", "PR", 25, "3", "MOB IOT"),
      t("Загрузка и запуск оборудования по рецепту", "Loading tools and starting recipes", "PR", 30, "2 2030:3", "IOT ML"),
      t("Контроль и мелкая помощь в чистой комнате", "Checks and small hands-on help in the clean room", "PN", 20, "1 2032:2 2044:3", "MOB CV"),
      t("Реакция на остановки и сбои", "Responding to stoppages and faults", "PN", 15, "0 2030:1 2040:2", "ML MOB"),
      t("Чистота, безопасность, химия", "Cleanliness, safety, chemicals", "PR", 10, "1 2029:2 2036:3", "IOT CV")]);

  A("cinsp", "SEM", "c2", 7, ["Контроль дефектов и измерения", "Defect inspection and metrology"], ["Контроль", "Inspection"], "334413; 3345", "17-3023; 51-9061",
    ["Находить дефекты на пластине и измерять размеры в нанометрах.", "Finding defects on the wafer and measuring sizes in nanometres."],
    ["Системы технического зрения (например, KLA) осматривают пластины и классифицируют дефекты; решение о браке партии остаётся людям.", "Machine-vision systems (for example KLA) inspect wafers and classify defects; scrapping a lot is still a human call."],
    ["Инженер контроля качества, который калибрует ИИ-осмотр", "Quality engineer who calibrates AI inspection"], null, [
      t("Автоматический осмотр пластин, поиск дефектов", "Automatic wafer inspection and defect search", "CR", 40, "2 2029:3", "CV ML"),
      t("Классификация дефектов и причины", "Defect classification and causes", "CR", 25, "1 2027:2", "ML"),
      t("Измерение размеров и слоёв", "Measuring sizes and layers", "CR", 20, "2", "IOT ML"),
      t("Решение о браке партии", "Scrapping a lot decision", "CN", 15, "1 2040:2", "ML")]);

  A("cmaint", "SEM", "c2", 8, ["Обслуживание оборудования на фабрике", "Fab equipment maintenance"], ["Обслуживание", "Maintenance"], "334413; 811310", "49-9041; 49-2094",
    ["Чинить и калибровать станки стоимостью в десятки миллионов долларов, не нарушая чистоты.", "Repairing and calibrating tools that cost tens of millions of dollars without breaking cleanliness."],
    ["Прогнозы поломок и диагностика сильно сокращают простои; сам ремонт в чистой зоне остаётся ручным.", "Failure forecasts and diagnostics cut downtime a lot; the repair itself in the clean zone stays manual."],
    ["Инженер по сервису, работающий по ИИ-диагнозу", "Service engineer working from an AI diagnosis"], null, [
      t("Прогноз поломок и план обслуживания", "Failure forecasts and maintenance plans", "CR", 25, "1 2027:2 2032:3", "ML IOT"),
      t("Диагностика сбоев", "Fault diagnosis", "CR", 20, "1 2028:2 2036:3", "ML AGT"),
      t("Ремонт и замена узлов в чистой зоне", "Repair and part swaps in the clean zone", "PN", 40, "0 2034:1 2046:2", "ARM MOB"),
      t("Калибровка и настройка", "Calibration and tuning", "PN", 15, "0 2032:1 2044:2", "ARM")]);

  A("cpack", "SEM", "c2", 9, ["Упаковка и тестирование чипов", "Chip packaging and testing"], ["Упаковка и тест", "Packaging and test"], "334413; 334419", "51-9141; 17-3023",
    ["Нарезать пластину, посадить кристаллы в корпус и проверить каждый чип.", "Dicing the wafer, putting dies in packages and testing every chip."],
    ["Сборка и тестирование идут на автоматических линиях; людям остаются проекты тестов и разбор отказов.", "Assembly and testing run on automated lines; people keep test design and failure analysis."],
    ["Инженер тестирования, который разбирает отказы", "Test engineer who analyses failures"], null, [
      t("Резка, посадка кристаллов, корпусирование", "Dicing, die attach, packaging", "PR", 35, "2 2029:3", "ARM CV"),
      t("Тест готовых чипов", "Testing finished chips", "CR", 30, "2 2028:3", "ML IOT"),
      t("Сортировка, маркировка, упаковка", "Sorting, marking, packing", "PR", 15, "2 2028:3", "ARM CV"),
      t("Проектирование тестов и разбор отказов", "Test design and failure analysis", "CN", 20, "1 2033:2", "ML")]);

  A("cdes", "SME", "c3", 10, ["Проектирование оборудования для фабрик", "Fab equipment design"], ["Дизайн оборудования", "Equipment design"], "333242; 541330", "17-2141; 17-2199",
    ["Придумать станки для фабрик: литографы, осаждение, травление.", "Designing fab tools: lithography, deposition, etching."],
    ["Расчёты и симуляции идут быстрее; физика процесса и новые решения остаются за людьми; опытные образцы собирают руками.", "Calculations and simulations get faster; process physics and new ideas stay with people; prototypes are built by hand."],
    ["Инженер-исследователь, работающий с ИИ-симуляторами", "Research engineer working with AI simulators"], null, [
      t("Расчёты, симуляции, CAD", "Calculations, simulation, CAD", "CR", 30, "1 2027:2 2034:3", "SIM LLM"),
      t("Оптика, механика, физика процесса: новые решения", "Optics, mechanics, process physics: new ideas", "CN", 30, "1 2045:2", "SIM ML"),
      t("Прототипы и опытные образцы", "Prototypes and test units", "PN", 25, "0 2034:1 2046:2", "ARM MOB"),
      t("Документация, согласования, патенты", "Documentation, approvals, patents", "CR", 15, "1 2027:2 2033:3", "LLM")]);

  A("csvc", "SME", "c3", 11, ["Сервис оборудования у заказчика", "Field service for fab tools"], ["Полевой сервис", "Field service"], "333242; 811310", "49-9041; 17-3024",
    ["Выезжать на фабрики заказчиков, запускать и чинить станки.", "Travelling to customers' fabs to install and repair tools."],
    ["Удалённая диагностика и обновления сокращают выезды; физическая работа с оборудованием остаётся людям.", "Remote diagnostics and updates reduce visits; hands-on work with the tools stays with people."],
    ["Полевой инженер с ИИ-диагностикой", "Field engineer with AI diagnostics"], null, [
      t("Удалённая диагностика и обновления", "Remote diagnostics and updates", "CR", 30, "1 2027:2 2033:3", "ML AGT"),
      t("Выезд, замена узлов, пусконаладка", "Site visits, part swaps, commissioning", "PN", 40, "0 2035:1 2046:2", "ARM MOB"),
      t("Обучение персонала, консультации", "Staff training and consulting", "CN", 15, "1 2036:2", "LLM"),
      t("Заявки, запасные части, логистика", "Tickets, spare parts, logistics", "CR", 15, "1 2027:2 2032:3", "LLM")]);

  A("csup", "SEM", "c3", 12, ["Материалы, поставки и планирование", "Materials, supply and planning"], ["Поставки", "Supply"], "334413; 4234", "13-1081; 11-3071",
    ["Обеспечить фабрику кремнием, газами и химией и распределить загрузку линий.", "Supplying the fab with silicon, gases and chemicals and scheduling line loads."],
    ["Планирование и закупки уже идут с помощью моделей; политические и санкционные риски решают люди.", "Planning and purchasing already use models; political and sanctions risks are decided by people."],
    ["Менеджер цепочки поставок и геополитических рисков", "Supply chain and geopolitical risk manager"], null, [
      t("Планирование выпуска и расписание линий", "Production planning and line scheduling", "CR", 30, "1 2027:2 2033:3", "ML AGT"),
      t("Закупки материалов и газов, контракты", "Buying materials and gases, contracts", "CN", 20, "1 2036:2", "LLM"),
      t("Склад и перевозка материалов", "Warehouse and material transport", "PR", 25, "1 2029:2", "MOB AV"),
      t("Риски: санкции, дефицит, геополитика", "Risks: sanctions, shortages, geopolitics", "CN", 25, "1 2045:2", "LLM")]);

  /* ===== Branch: livestock (cows and pigs). AI-suggested options. ===== */
  A("lgen", "LVS", "l1", 1, ["Селекция и воспроизводство", "Breeding and reproduction"], ["Селекция скота", "Livestock breeding"], "115210; 541714", "19-1011; 45-2093",
    ["Выбрать, какие животные дадут потомство, и организовать осеменение.", "Choosing which animals breed and organising insemination."],
    ["Геномные оценки и датчики охоты помогают подбирать пары; решение о целях селекции остаётся за людьми.", "Genomic scores and heat sensors help match pairs; breeding goals stay a human decision."],
    ["Селекционер, который ставит цели ИИ-моделям", "Breeder who sets goals for AI models"], null, [
      t("Геномная оценка и подбор пар", "Genomic scoring and pair selection", "CR", 30, "1 2027:2 2033:3", "BIO ML"),
      t("Выявление охоты, осеменение, отёл", "Heat detection, insemination, calving", "PN", 30, "0 2033:1 2045:2", "IOT ARM"),
      t("Учёт родословных и данных стада", "Pedigree and herd records", "CR", 20, "1 2027:2 2032:3", "ML"),
      t("Цели селекции: что ценится, этика, породы", "Breeding goals: what is valued, ethics, breeds", "CN", 20, "1", "LLM")]);

  A("lfeed", "LVS", "l1", 2, ["Корма и кормление", "Feed and feeding"], ["Корма", "Feed"], "112120; 112210; 311119", "45-2093; 19-1011",
    ["Составить рацион и вовремя накормить животных.", "Formulating the ration and feeding animals on time."],
    ["Программы считают рацион по цене и составу; автоматические кормораздатчики уже работают на крупных фермах.", "Software formulates rations by price and composition; automatic feeders already run on large farms."],
    ["Зоотехник-аналитик, проверяющий рекомендации модели", "Animal-nutrition analyst who checks the model's advice"], null, [
      t("Составление рациона по цене и составу", "Ration formulation by price and composition", "CR", 25, "1 2027:2", "ML"),
      t("Раздача корма, подталкивание корма, смешивание", "Feed delivery, push-up and mixing", "PR", 30, "2 2030:3", "ARM MOB IOT"),
      t("Закупка и хранение: зерно, силос, цены", "Buying and storing: grain, silage, prices", "CN", 25, "1 2036:2", "ML LLM"),
      t("Контроль качества корма на ферме", "Feed quality checks on the farm", "PN", 20, "0 2031:1 2040:2", "CV IOT")]);

  A("lvet", "VET", "l1", 3, ["Ветеринария и здоровье животных", "Veterinary care and animal health"], ["Ветеринар", "Veterinary"], "541940", "29-1131; 31-9096",
    ["Лечить животных, ставить диагноз, вести профилактику.", "Treating animals, diagnosing, preventing disease."],
    ["Диагностика по снимкам и данным датчиков ускоряется; операции и лечение остаются ручными.", "Diagnosis from images and sensor data gets faster; surgery and treatment stay manual."],
    ["Ветеринар, ведущий здоровье стада по данным", "Vet who manages herd health from data"], null, [
      t("Диагностика по снимкам, анализам и данным датчиков", "Diagnosis from images, tests and sensor data", "CR", 25, "1 2027:2 2034:3", "ML CV"),
      t("Осмотр, лечение, операции", "Examination, treatment, surgery", "PN", 35, "0 2036:1 2048:2", "ARM"),
      t("План здоровья стада и профилактика", "Herd health plan and prevention", "CN", 20, "1 2040:2", "ML LLM"),
      t("Записи, рецепты, общение с владельцами", "Records, prescriptions, talking to owners", "CR", 20, "1 2027:2 2032:3", "LLM")]);

  A("lmgmt", "LVS", "l1", 4, ["Управление фермой и рынком", "Farm and market management"], ["Управление", "Management"], "112", "11-9013; 13-1021",
    ["Решить, сколько животных держать, когда продавать и чем рисковать.", "Deciding how many animals to keep, when to sell and what to risk."],
    ["Учёт, отчётность и прогноз цен идут через программы; решения о рисках и людях остаются за владельцем.", "Accounting, reporting and price forecasts run through software; risk and people decisions stay with the owner."],
    ["Фермер-менеджер, управляющий данными фермы", "Farmer-manager who runs the farm's data"], null, [
      t("Учёт, отчётность, субсидии, бумаги", "Accounting, reporting, subsidies, paperwork", "CR", 30, "1 2027:2 2033:3", "LLM"),
      t("Прогноз цен, продажа, хеджирование", "Price forecasts, selling, hedging", "CN", 25, "1 2034:2", "ML"),
      t("Люди: наём, обучение, договорённости", "People: hiring, training, agreements", "CN", 25, "1", "LLM"),
      t("Решения о размере стада, инвестициях и риске", "Herd size, investment and risk decisions", "CN", 20, "1 2042:2", "LLM")]);

  A("lmilk", "LVS", "l2", 5, ["Молочная ферма: доение и стадо", "Dairy farm: milking and herd"], ["Молочная ферма", "Dairy farm"], "112120", "45-2093; 11-9013",
    ["Доить коров, следить за здоровьем и надоем, убирать стойла.", "Milking cows, watching health and yield, cleaning stalls."],
    ["Доильные роботы уже работают на многих фермах Европы; датчики на шее следят за здоровьем; отёл и перегон остаются людям.", "Milking robots already work on many European farms; neck sensors watch health; calving and herding stay with people."],
    ["Фермер-оператор, работающий по подсказкам системы", "Farmer-operator working from the system's alerts"], null, [
      t("Доение", "Milking", "PR", 30, "2 2030:3", "ARM IOT"),
      t("Мониторинг здоровья и надоя по датчикам", "Health and yield monitoring from sensors", "CR", 25, "1 2027:2", "IOT ML"),
      t("Уборка навоза и стойл", "Cleaning manure and stalls", "PR", 15, "1 2028:2 2034:3", "MOB"),
      t("Отёл, лечение и перегон скота", "Calving, treatment and herding", "PN", 20, "0 2036:1 2046:2", "MOB UAV"),
      t("Решения по каждой корове: выбраковка, лечение", "Per-cow decisions: culling, treatment", "CN", 10, "1 2040:2", "ML")]);

  A("lbeef", "LVS", "l2", 6, ["Мясное скотоводство: пастбище", "Beef cattle: pasture"], ["Пастбище", "Pasture"], "112111", "11-9013; 45-2093",
    ["Пасти скот, следить за водой, оградами и травой.", "Grazing cattle, watching water, fences and grass."],
    ["Метки GPS, дроны и виртуальные ограды помогают пасти скот; клеймение, прививки и перегон остаются ручной работой.", "GPS tags, drones and virtual fences help graze cattle; branding, vaccination and mustering stay manual."],
    ["Пастух-оператор дронов и датчиков", "Rancher who operates drones and sensors"], null, [
      t("Слежение за стадом: метки GPS, дроны, камеры", "Tracking the herd: GPS tags, drones, cameras", "CR", 25, "1 2027:2 2034:3", "IOT UAV CV"),
      t("Перегон, ограды, вода", "Mustering, fences, water", "PN", 30, "0 2033:1 2044:2", "UAV MOB"),
      t("Прививки, клеймение, взвешивание", "Vaccination, branding, weighing", "PN", 20, "0 2036:1 2046:2", "ARM IOT"),
      t("Управление пастбищем: трава, засуха, нагрузка", "Pasture management: grass, drought, stocking rate", "CN", 25, "1 2038:2", "ML SIM")]);

  A("lpig", "LVS", "l2", 7, ["Свиноводство: свинарники", "Pig farming: barns"], ["Свинарник", "Pig barn"], "112210", "45-2093; 11-9013",
    ["Выращивать свиней в закрытых помещениях: климат, корм, здоровье, чистота.", "Raising pigs indoors: climate, feed, health, cleanliness."],
    ["Климат и кормление в свинарниках уже во многом автоматические; камеры следят за поведением; опорос и биозащита требуют людей.", "Climate and feeding in barns are already largely automatic; cameras watch behaviour; farrowing and biosecurity need people."],
    ["Оператор свинарника и специалист по биозащите", "Barn operator and biosecurity specialist"], null, [
      t("Климат, вентиляция, кормление", "Climate, ventilation, feeding", "PR", 25, "2 2029:3", "IOT ML"),
      t("Наблюдение за поведением и болезнями по камерам и звуку", "Watching behaviour and disease via cameras and sound", "CR", 25, "1 2027:2", "CV ML"),
      t("Опорос, уход за поросятами, лечение", "Farrowing, piglet care, treatment", "PN", 25, "0 2036:1 2048:2", "ARM"),
      t("Мойка и дезинфекция", "Washing and disinfection", "PR", 10, "1 2029:2 2036:3", "MOB ARM"),
      t("Биозащита и контроль болезней (например, африканская чума)", "Biosecurity and disease control (for example African swine fever)", "CN", 15, "1 2042:2", "ML LLM")]);

  A("lhaul", "LVS", "l3", 8, ["Перевозка животных", "Transporting animals"], ["Перевозка скота", "Animal transport"], "484230; 484220", "53-3032",
    ["Довезти живых животных до бойни или рынка, не навредив им.", "Delivering live animals to the abattoir or market without harming them."],
    ["Автономные грузовики появятся раньше в обычных перевозках; живой груз требует присмотра, поэтому перемены здесь медленнее.", "Autonomous trucks will arrive earlier in ordinary freight; live cargo needs attendance, so change is slower here."],
    ["Диспетчер, отвечающий за благополучие животных в пути", "Dispatcher responsible for animal welfare in transit"],
    ["Живые животные: смена режима и присмотр человека могут держать этот вид дольше на втором уровне.", "Live animals: climate control and human attendance can keep this at level 2 longer."], [
      t("Вождение по маршруту", "Driving the route", "PR", 35, "1 2030:2", "AV"),
      t("Погрузка и разгрузка животных", "Loading and unloading animals", "PN", 25, "0 2034:1 2046:2", "MOB"),
      t("Наблюдение за животными в пути: жара, стресс, травмы", "Watching animals in transit: heat, stress, injuries", "CR", 20, "1 2028:2", "IOT CV"),
      t("Маршрут, документы, остановки и отдых", "Route, paperwork, stops and rest", "CR", 20, "1 2027:2 2033:3", "ML LLM")]);

  A("lslaug", "MEA", "l3", 9, ["Забой и разделка", "Slaughter and cutting"], ["Разделка", "Meat processing"], "311611; 311612", "51-3023; 51-3022",
    ["Забой, разделка туш, обвалка и упаковка мяса.", "Slaughter, carcass cutting, deboning and packing meat."],
    ["Зрение и сортировка уже работают на линиях; разделка туши остаётся трудной для роботов, потому что каждая туша разная.", "Vision and sorting already run on lines; cutting a carcass is hard for robots because every carcass is different."],
    ["Технолог линии и оператор роботизированных станций", "Line technologist and robotic-cell operator"],
    ["Физический нестандартный труд: перемены идут медленнее, чем в упаковке.", "Physical non-routine work: change is slower than in packing."], [
      t("Разделка и обвалка туш", "Carcass cutting and deboning", "PN", 35, "0 2032:1 2042:2", "ARM CV"),
      t("Оценка туши и контроль качества по снимкам", "Carcass grading and quality control from images", "PR", 20, "1 2028:2 2034:3", "CV ML"),
      t("Забой и обработка на линии (гуманно)", "Slaughter and line processing (humane)", "PN", 15, "1 2035:2", "ARM IOT"),
      t("Упаковка, взвешивание, маркировка", "Packing, weighing, labelling", "PR", 20, "2 2028:3", "ARM CV"),
      t("Мойка и санитария линии", "Washing and line sanitation", "PN", 10, "1 2030:2 2038:3", "MOB")]);

  A("ldairy", "MEA", "l3", 10, ["Молочный завод", "Dairy plant"], ["Молочный завод", "Dairy plant"], "311511; 311512; 311513", "51-3092; 51-9012",
    ["Переработать молоко в напитки, сыр, масло и упаковать.", "Turning milk into drinks, cheese and butter and packing it."],
    ["Линии с автоматическим управлением и безразборной мойкой работают давно; люди остаются на лаборатории, наладке и разработке продуктов.", "Lines with automatic control and clean-in-place washing have run for a long time; people stay in the lab, setup and product development."],
    ["Технолог молочного производства и оператор линии", "Dairy technologist and line operator"], null, [
      t("Управление пастеризацией и сепарацией", "Controlling pasteurisation and separation", "PR", 30, "2 2028:3", "IOT ML"),
      t("Упаковка и палетирование", "Packing and palletising", "PR", 25, "2 2028:3", "ARM CV"),
      t("Лаборатория: анализы качества", "Lab: quality testing", "CR", 15, "1 2027:2 2033:3", "ML"),
      t("Безразборная мойка и санитария", "Clean-in-place and sanitation", "PR", 15, "2 2028:3", "IOT"),
      t("Разработка новых продуктов", "New product development", "CN", 15, "1 2040:2", "LLM GEN")]);

  A("lqc", "MEA", "l3", 11, ["Безопасность и прослеживаемость мяса и молока", "Meat and milk safety and traceability"], ["Безопасность", "Safety"], "541380; 311611", "45-2011; 19-1012",
    ["Проверить, что продукт безопасен, и знать, откуда каждая партия.", "Checking a product is safe and knowing where each batch came from."],
    ["Метки и базы данных связывают партию с фермой; лабораторные анализы и аудиты остаются за людьми.", "Tags and databases link a batch to its farm; lab tests and audits stay with people."],
    ["Инспектор безопасности пищевых продуктов, работающий с данными", "Food safety inspector working with data"], null, [
      t("Прослеживаемость партий: метки и записи", "Batch traceability: tags and records", "CR", 30, "1 2027:2 2033:3", "IOT ML"),
      t("Лабораторные анализы и выявление отклонений", "Lab tests and anomaly detection", "CR", 25, "1 2027:2", "ML CV"),
      t("Инспекции, аудиты, работа с нарушениями", "Inspections, audits, handling violations", "CN", 30, "0 2029:1 2044:2", "LLM"),
      t("Отзыв продукции и коммуникация", "Recalls and communication", "CN", 15, "1", "LLM")]);

  /* ===== Branch: poultry (chickens and turkeys). AI-suggested options. ===== */
  A("pgen", "POU", "p1", 1, ["Племенное дело и инкубатор", "Breeding and hatchery"], ["Инкубатор", "Hatchery"], "112340; 541714", "19-1011; 45-2093",
    ["Вывести племенных птиц, заложить яйца в инкубатор и вырастить здоровых цыплят и индюшат.", "Breeding parent flocks, setting eggs and hatching healthy chicks and poults."],
    ["Инкубаторы с автоматическим поворотом яиц и камерами давно работают; сортировка яиц и вакцинация цыплят автоматизируются, а цели селекции остаются за людьми.", "Incubators with automatic egg turning and cameras have run for a long time; egg sorting and chick vaccination are being automated, while breeding goals stay a human decision."],
    ["Селекционер и технолог инкубатора, работающие с данными", "Breeder and hatchery technologist who work with data"], null, [
      t("Геномная оценка и подбор линий", "Genomic scoring and line selection", "CR", 25, "1 2027:2 2034:3", "BIO ML"),
      t("Закладка яиц, овоскопирование, управление инкубатором", "Egg setting, candling, incubator control", "PR", 30, "2 2029:3", "CV IOT"),
      t("Сортировка цыплят, вакцинация, упаковка в ящики", "Chick sorting, vaccination, boxing", "PR", 25, "1 2030:2 2040:3", "ARM CV"),
      t("Цели селекции: здоровье, благополучие, продуктивность", "Breeding goals: health, welfare, productivity", "CN", 20, "1", "LLM")]);

  A("pfeed", "POU", "p1", 2, ["Корма и кормление птицы", "Poultry feed and feeding"], ["Корма", "Feed"], "311119; 112320", "45-2093; 19-1011",
    ["Составить рацион для птицы и вовремя накормить её.", "Formulating the ration for birds and feeding them on time."],
    ["Программы считают рацион по цене и составу, линии кормления в птичниках уже автоматические; закупка и качество зерна остаются за людьми.", "Software formulates rations by price and composition and feeding lines in poultry houses are already automatic; buying and grain quality stay with people."],
    ["Зоотехник-нутрициолог, проверяющий рекомендации модели", "Nutritionist who checks the model's advice"], null, [
      t("Составление рациона по цене и составу", "Ration formulation by price and composition", "CR", 30, "1 2027:2", "ML"),
      t("Кормление: линии, бункеры, поилки", "Feeding: lines, hoppers, drinkers", "PR", 30, "2 2028:3", "IOT"),
      t("Закупка зерна и добавок, цены", "Buying grain and additives, prices", "CN", 20, "1 2036:2", "ML LLM"),
      t("Контроль качества корма: влажность, микотоксины", "Feed quality control: moisture, mycotoxins", "PN", 20, "0 2031:1 2040:2", "CV IOT")]);

  A("pvet", "PVT", "p1", 3, ["Ветеринар и биозащита птицы", "Poultry vet and biosecurity"], ["Ветеринар", "Vet"], "541940", "29-1131; 31-9096",
    ["Следить за здоровьем стада, вакцинировать и не пустить болезни на ферму.", "Watching flock health, vaccinating and keeping disease off the farm."],
    ["Камеры и микрофоны улавливают кашель и вялость птицы раньше человека; решения при вспышке птичьего гриппа, включая уничтожение стада, принимают люди и власти.", "Cameras and microphones pick up coughing and listlessness before a person does; decisions during an avian flu outbreak, including culling a flock, are made by people and authorities."],
    ["Ветеринар птицефабрики, ведущий здоровье стада по данным", "Poultry vet who manages flock health from data"],
    ["Птичий грипп: решения об уничтожении стада регулируются и остаются на втором уровне.", "Avian flu: culling decisions are regulated and stay at level 2."], [
      t("Выявление болезней по камерам, звуку и данным датчиков", "Detecting disease from cameras, sound and sensor data", "CR", 30, "1 2027:2 2034:3", "CV ML IOT"),
      t("Вакцинация стада и взятие проб", "Flock vaccination and sampling", "PN", 25, "0 2034:1 2046:2", "ARM MOB"),
      t("Биозащита: дезинфекция, зонирование, контроль доступа", "Biosecurity: disinfection, zoning, access control", "PN", 20, "1 2030:2", "MOB CV"),
      t("Вспышка болезни: решения, карантин, уничтожение стада", "Outbreak: decisions, quarantine, culling", "CN", 15, "1 2042:2", "ML LLM"),
      t("Записи, рецепты, отчёты", "Records, prescriptions, reports", "CR", 10, "1 2027:2 2032:3", "LLM")]);

  A("pmgmt", "POU", "p1", 4, ["Управление птицефабрикой и договоры", "Poultry farm management and contracts"], ["Управление", "Management"], "1123", "11-9013; 13-1021",
    ["Решить, сколько птицы растить, по каким договорам и как управлять рисками.", "Deciding how many birds to raise, under which contracts, and how to manage risk."],
    ["Учёт, отчётность и прогноз цен на яйцо и мясо идут через программы; договоры с переработчиком и решения о рисках остаются за владельцем.", "Accounting, reporting and egg and meat price forecasts run through software; contracts with the processor and risk decisions stay with the owner."],
    ["Руководитель фермы, управляющий данными и договорами", "Farm manager who runs data and contracts"], null, [
      t("Учёт, отчётность, ветеринарные и налоговые бумаги", "Accounting, reporting, vet and tax paperwork", "CR", 30, "1 2027:2 2033:3", "LLM"),
      t("Прогноз цен на яйцо и мясо, план партий", "Egg and meat price forecasts, flock planning", "CN", 25, "1 2034:2", "ML"),
      t("Люди и договоры: смены, переработчик, торговые сети", "People and contracts: shifts, processor, retailers", "CN", 25, "1", "LLM"),
      t("Решения об инвестициях и расширении", "Investment and expansion decisions", "CN", 20, "1 2042:2", "LLM")]);

  A("pbroil", "POU", "p2", 5, ["Бройлеры: птичник", "Broilers: the poultry house"], ["Бройлеры", "Broilers"], "112320", "45-2093; 11-9013",
    ["Вырастить мясных цыплят за 5–7 недель: климат, корм, вода, чистота.", "Raising meat chickens in 5–7 weeks: climate, feed, water, cleanliness."],
    ["Климат, корм и вода в больших птичниках уже управляются автоматически; камеры следят за весом и поведением; уборка падежа и подстилки в основном ручная.", "Climate, feed and water in large houses are already controlled automatically; cameras track weight and behaviour; removing dead birds and litter is mostly manual."],
    ["Оператор птичника, работающий по подсказкам системы", "Poultry-house operator working from the system's alerts"], null, [
      t("Климат, вентиляция, свет, кормление, вода", "Climate, ventilation, lighting, feeding, water", "PR", 30, "2 2029:3", "IOT ML"),
      t("Наблюдение: вес, поведение, болезни по камерам и звуку", "Monitoring: weight, behaviour, disease via cameras and sound", "CR", 25, "1 2027:2", "CV ML"),
      t("Обход птичника, уборка падежа", "Walking the house, removing dead birds", "PN", 20, "0 2032:1 2042:2", "MOB CV"),
      t("Подстилка и уборка после партии", "Litter and clean-out between flocks", "PR", 15, "1 2030:2 2038:3", "MOB ARM"),
      t("Решения по партии: сроки, вывоз, корректировки", "Flock decisions: timing, pick-up, adjustments", "CN", 10, "1 2040:2", "ML")]);

  A("player", "POU", "p2", 6, ["Несушки: яйцо", "Laying hens: eggs"], ["Несушки", "Layers"], "112310", "45-2093; 11-9013",
    ["Содержать кур-несушек и собирать яйца: клетки или свободное содержание, свет, корм, здоровье.", "Keeping laying hens and collecting eggs: cages or free-range, light, feed, health."],
    ["Сбор яиц на конвейер и климат уже автоматизированы; при напольном и свободном содержании птице нужно больше ухода; выбор системы зависит от закона и покупателей.", "Egg collection onto a belt and climate are already automated; floor and free-range systems need more care; the choice of housing depends on law and buyers."],
    ["Технолог яичной фермы и оператор систем", "Egg-farm technologist and systems operator"],
    ["Система содержания (клетки, напольное, свободный выгул) задаёт, сколько работы остаётся людям.", "The housing system (cages, floor, free-range) sets how much work stays with people."], [
      t("Сбор яиц на конвейер", "Collecting eggs onto the belt", "PR", 30, "2 2028:3", "IOT ARM"),
      t("Климат, свет, корм, вода", "Climate, light, feed, water", "PR", 20, "2 2029:3", "IOT ML"),
      t("Здоровье и яйценоскость по данным", "Health and lay rate from data", "CR", 20, "1 2027:2", "CV ML"),
      t("Уборка помёта, обход при напольном содержании", "Manure removal, rounds in floor systems", "PN", 20, "1 2032:2", "MOB"),
      t("Решения: система содержания, обновление стада", "Decisions: housing system, flock renewal", "CN", 10, "1 2042:2", "ML LLM")]);

  A("pturk", "POU", "p2", 7, ["Индейки: выращивание и осеменение", "Turkeys: growing and insemination"], ["Индейки", "Turkeys"], "112330", "45-2093; 11-9013",
    ["Растить индеек до большого веса; племенных индеек осеменяют вручную.", "Raising turkeys to a large weight; breeder turkeys are inseminated by hand."],
    ["Птицы тяжелее и крупнее кур, и работа с ними сложнее: автоматизация климата и кормления близка к куриной, а осеменение и обращение с живой птицей остаются ручными.", "Birds are heavier and larger than chickens and harder to handle: climate and feeding automation is close to chicken houses, while insemination and handling live birds stay manual."],
    ["Оператор индюшатника и специалист по размножению", "Turkey-house operator and breeding specialist"],
    ["Тяжёлая живая птица: ручной труд замещается медленнее, чем у кур.", "Heavy live birds: manual work is replaced more slowly than with chickens."], [
      t("Климат, вентиляция, кормление, вода", "Climate, ventilation, feeding, water", "PR", 25, "2 2030:3", "IOT ML"),
      t("Наблюдение за здоровьем и весом", "Monitoring health and weight", "CR", 20, "1 2027:2", "CV ML"),
      t("Искусственное осеменение племенных индеек", "Artificial insemination of breeder turkeys", "PN", 20, "0 2040:1 2050:2", "ARM CV"),
      t("Обращение с тяжёлой птицей: осмотр, сортировка", "Handling heavy birds: checks, sorting", "PN", 20, "0 2036:1 2046:2", "MOB ARM"),
      t("Подстилка и уборка", "Litter and clean-out", "PR", 15, "1 2030:2 2038:3", "MOB")]);

  A("pcatch", "POU", "p3", 8, ["Вылов и перевозка птицы", "Catching and hauling birds"], ["Вылов", "Catching"], "115210; 484230", "45-2093; 53-3032",
    ["Выловить птицу ночью, посадить в ящики и довезти до завода без травм.", "Catching birds at night, crating them and delivering them to the plant without injury."],
    ["Машины для вылова уже есть на крупных фермах, но на многих работают бригады; автономные грузовики придут раньше, чем автоматизация посадки.", "Catching machines already exist on large farms, but crews still do the work on many; autonomous trucks will arrive before loading is automated."],
    ["Оператор машины для вылова и диспетчер перевозки живой птицы", "Catching-machine operator and live-bird transport dispatcher"],
    ["Живая птица: присмотр за условиями в пути и благополучием может держать вид на втором уровне.", "Live birds: watching conditions and welfare in transit can keep this at level 2."], [
      t("Вылов и посадка в ящики", "Catching and crating", "PN", 35, "0 2031:1 2042:2", "ARM MOB"),
      t("Вождение по маршруту", "Driving the route", "PR", 30, "1 2030:2", "AV"),
      t("Контроль птицы в пути: жара, стресс, травмы", "Watching birds in transit: heat, stress, injuries", "CR", 15, "1 2028:2", "IOT CV"),
      t("Маршрут, окна приёма, документы", "Route, receiving slots, paperwork", "CR", 20, "1 2027:2 2033:3", "ML LLM")]);

  A("pslaug", "PPR", "p3", 9, ["Забой и разделка птицы", "Poultry slaughter and cutting"], ["Забой и разделка", "Slaughter and cutting"], "311615", "51-3022; 51-3023",
    ["Принять птицу, забить, ощипать, разделать на части и упаковать.", "Receiving birds, slaughter, plucking, cutting into parts and packing."],
    ["Сильно механизированные линии работают давно; зрение сортирует и оценивает тушки; подвеска живой птицы и обвалка остаются тяжёлой ручной работой.", "Highly mechanised lines have run for a long time; vision sorts and grades carcasses; shackling live birds and deboning remain hard manual work."],
    ["Технолог линии и оператор роботизированных станций", "Line technologist and robotic-cell operator"],
    ["Физический нестандартный труд: обвалка бедра и крыла остаётся ручной дольше, чем упаковка.", "Physical non-routine work: deboning thighs and wings stays manual longer than packing."], [
      t("Подвеска птицы, оглушение, забой", "Shackling, stunning, slaughter", "PN", 20, "0 2034:1 2046:2", "ARM CV"),
      t("Обвалка и разделка на части", "Deboning and cutting into parts", "PN", 30, "0 2030:1 2040:2", "ARM CV"),
      t("Оценка тушки и контроль качества по снимкам", "Carcass grading and quality control from images", "PR", 20, "1 2027:2 2033:3", "CV ML"),
      t("Упаковка, взвешивание, маркировка", "Packing, weighing, labelling", "PR", 20, "2 2028:3", "ARM CV"),
      t("Мойка и санитария линии", "Washing and line sanitation", "PN", 10, "1 2030:2 2038:3", "MOB")]);

  A("peggs", "PPR", "p3", 10, ["Яйцо: сортировка и упаковка", "Eggs: grading and packing"], ["Яйцо", "Eggs"], "424440; 311999", "45-2041; 53-7062",
    ["Помыть яйца, просветить, отсортировать по весу и качеству и упаковать.", "Washing eggs, candling, sorting by weight and quality, and packing."],
    ["Линии сортировки и упаковки яиц автоматизированы много лет; камеры находят трещины и пятна; люди работают на наладке и в лаборатории.", "Egg grading and packing lines have been automated for many years; cameras find cracks and stains; people work on setup and in the lab."],
    ["Оператор линии сортировки и контролёр качества", "Grading-line operator and quality controller"], null, [
      t("Мойка, овоскопия, сортировка по весу и качеству", "Washing, candling, grading by weight and quality", "PR", 35, "2 2027:3", "CV IOT"),
      t("Упаковка и палетирование", "Packing and palletising", "PR", 30, "2 2028:3", "ARM CV"),
      t("Лаборатория: анализы, сальмонелла", "Lab tests, salmonella", "CR", 15, "1 2027:2 2033:3", "ML"),
      t("Наладка, уход за линией, санитария", "Line setup, care and sanitation", "PN", 20, "1 2031:2", "MOB")]);

  A("pqc", "PPR", "p3", 11, ["Безопасность и прослеживаемость птицы и яиц", "Poultry and egg safety and traceability"], ["Безопасность", "Safety"], "541380; 311615", "45-2011; 19-1012",
    ["Проверить, что мясо птицы и яйца безопасны, и знать, откуда каждая партия.", "Checking that poultry meat and eggs are safe and knowing where each batch came from."],
    ["Метки партий и базы данных связывают продукт с птичником; анализы на сальмонеллу и кампилобактер и инспекции остаются за людьми.", "Batch tags and databases link a product to its poultry house; salmonella and campylobacter tests and inspections stay with people."],
    ["Инспектор безопасности пищевых продуктов, работающий с данными", "Food safety inspector working with data"], null, [
      t("Прослеживаемость партий: метки и записи", "Batch traceability: tags and records", "CR", 30, "1 2027:2 2033:3", "IOT ML"),
      t("Лабораторные анализы и выявление отклонений", "Lab tests and anomaly detection", "CR", 25, "1 2027:2", "ML CV"),
      t("Инспекции, аудиты, работа с нарушениями", "Inspections, audits, handling violations", "CN", 30, "0 2029:1 2044:2", "LLM"),
      t("Отзыв продукции и коммуникация", "Recalls and communication", "CN", 15, "1", "LLM")]);

  /* ===== Branch: fish (tuna, pollock, aquaculture). AI-suggested options. ===== */
  A("fstock", "FSH", "f1", 1, ["Оценка запасов и квоты", "Stock assessment and quotas"], ["Запасы и квоты", "Stocks and quotas"], "541690; 924110", "19-1023; 19-2041",
    ["Понять, сколько рыбы в море, и решить, сколько можно ловить.", "Working out how much fish is in the sea and how much may be caught."],
    ["Спутники, акустика и модели улучшают оценку запасов; квоты это политическое решение.", "Satellites, acoustics and models improve stock estimates; quotas are a political decision."],
    ["Научный консультант по запасам и контролю промысла", "Scientific adviser on stocks and fishery control"], null, [
      t("Анализ данных съёмок, спутников и акустики", "Analysing survey, satellite and acoustic data", "CR", 30, "1 2027:2 2034:3", "ML SIM"),
      t("Научные рейсы и взятие проб", "Survey voyages and sampling", "PN", 20, "0 2032:1 2042:2", "UAV AV"),
      t("Выявление незаконного промысла по судам и снимкам", "Spotting illegal fishing from vessel tracks and images", "CR", 20, "1 2027:2 2032:3", "CV ML"),
      t("Квоты: переговоры, политика, интересы", "Quotas: negotiation, politics, interests", "CN", 30, "1", "LLM")]);

  A("fplan", "FSH", "f1", 2, ["Планирование рейса: где ловить", "Trip planning: where to fish"], ["Где ловить", "Where to fish"], "114111", "45-3031; 53-5021",
    ["Выбрать место, время и маршрут, чтобы поймать больше и потратить меньше топлива.", "Choosing place, time and route to catch more for less fuel."],
    ["Прогноз по температуре воды, течениям и спутникам подсказывает, где рыба; капитан принимает решение.", "Forecasts from water temperature, currents and satellites suggest where the fish are; the captain decides."],
    ["Капитан, работающий с ИИ-прогнозом", "Captain working with an AI forecast"], null, [
      t("Прогноз мест лова по спутникам и течениям", "Forecasting fishing grounds from satellites and currents", "CR", 35, "1 2027:2 2034:3", "ML SIM"),
      t("Маршрут, погода, топливо", "Route, weather, fuel", "CR", 25, "1 2027:2", "ML"),
      t("Решение капитана: куда идти и когда возвращаться", "Captain's call: where to go and when to return", "CN", 25, "1 2040:2", "LLM"),
      t("Квоты, разрешения и документы", "Quotas, permits and paperwork", "CR", 15, "1 2027:2 2032:3", "LLM")]);

  A("fvessel", "FSH", "f1", 3, ["Судовые операции и обслуживание", "Vessel operations and maintenance"], ["Судно", "Vessel"], "114111; 336611", "53-5031; 53-5011",
    ["Держать судно на ходу: навигация, машины, безопасность, ремонт.", "Keeping the vessel running: navigation, engines, safety, repair."],
    ["Помощь в навигации и мониторинг машин ускоряются; в открытом море остаются живая вахта и ремонт.", "Navigation aids and engine monitoring improve; a live watch and repairs remain at sea."],
    ["Механик и штурман с ИИ-мониторингом", "Engineer and mate with AI monitoring"], null, [
      t("Навигация и несение вахты", "Navigation and watchkeeping", "PR", 30, "1 2029:2 2038:3", "AV CV"),
      t("Мониторинг двигателей и прогноз поломок", "Engine monitoring and failure forecasts", "CR", 25, "1 2027:2", "IOT ML"),
      t("Ремонт, покраска, обслуживание на борту", "Repairs, painting, maintenance on board", "PN", 30, "0 2036:1 2048:2", "ARM MOB"),
      t("Безопасность экипажа и аварийные действия", "Crew safety and emergency response", "CN", 15, "0 2030:1 2046:2", "LLM")]);

  A("fhatch", "AQU", "f1", 4, ["Мальки: инкубаторы и селекция", "Hatcheries and fry"], ["Инкубатор", "Hatchery"], "112511", "19-1011; 45-2093",
    ["Вырастить мальков для садков и бассейнов и отобрать лучших.", "Raising fry for pens and tanks and picking the best."],
    ["Подсчёт икры и мальков по камерам и геномный отбор уже используются; уход за живой икрой остаётся тонкой работой.", "Counting eggs and fry by camera and genomic selection are already in use; handling live eggs stays delicate work."],
    ["Специалист по селекции и биозащите", "Breeding and biosecurity specialist"], null, [
      t("Подсчёт и сортировка икры и мальков по камерам", "Counting and sorting eggs and fry by camera", "PR", 30, "2 2029:3", "CV ARM"),
      t("Геномный отбор производителей", "Genomic selection of broodstock", "CR", 25, "1 2027:2", "BIO ML"),
      t("Уход за икрой, кормление, контроль воды", "Egg care, feeding, water control", "PN", 25, "0 2032:1 2042:2", "IOT ARM"),
      t("Болезни и биозащита", "Disease and biosecurity", "CN", 20, "1 2038:2", "ML LLM")]);

  A("ftuna", "FSH", "f2", 5, ["Лов тунца (ярус, кошельковый невод)", "Tuna fishing (longline, purse seine)"], ["Тунец", "Tuna"], "114111", "45-3031; 53-5021; 53-5011",
    ["Найти косяки в открытом океане и поймать тунца, не поймав лишнего.", "Finding schools in the open ocean and catching tuna without catching extras."],
    ["Буи с эхолотом, спутники и камеры помогают находить косяки и считать прилов; постановка и выборка снасти остаются тяжёлым ручным трудом.", "Echo-sounder buoys, satellites and cameras help find schools and count bycatch; setting and hauling gear remains heavy manual work."],
    ["Капитан-аналитик, отвечающий за прилов и снасти", "Captain-analyst accountable for bycatch and gear"], null, [
      t("Поиск косяков: буи, спутники, эхолоты", "Finding schools: buoys, satellites, echo sounders", "CR", 25, "1 2027:2 2038:3", "IOT ML"),
      t("Постановка и выборка снасти", "Setting and hauling gear", "PN", 30, "0 2034:1 2046:2", "ARM MOB"),
      t("Заморозка и сортировка улова на борту", "Freezing and sorting the catch on board", "PR", 20, "1 2031:2", "ARM CV"),
      t("Контроль прилова и отчёты электронным мониторингом", "Bycatch control and electronic-monitoring reports", "CR", 15, "1 2028:2 2040:3", "CV ML"),
      t("Решения капитана на ловле", "Captain's decisions while fishing", "CN", 10, "1 2040:2", "LLM")]);

  A("fpoll", "FSH", "f2", 6, ["Лов минтая (тралы)", "Pollock fishing (trawls)"], ["Минтай", "Pollock"], "114111", "45-3031; 53-5021",
    ["Тралить косяки минтая и перерабатывать улов прямо на судне.", "Trawling pollock schools and processing the catch right on board."],
    ["Датчики на трале и анализ эхолота помогают держать нужный горизонт; фабрика на борту (филе, сурими) уже в основном автоматическая.", "Trawl sensors and echo-sounder analysis help hold the right depth; the on-board factory (fillets, surimi) is already mostly automatic."],
    ["Капитан-технолог и оператор судовой фабрики", "Captain-technologist and factory operator"], null, [
      t("Управление тралом по эхолоту и датчикам", "Steering the trawl from echo sounder and sensors", "PR", 25, "1 2028:2", "IOT ML"),
      t("Выборка трала и палубные работы", "Hauling the trawl and deck work", "PN", 25, "0 2034:1 2044:2", "ARM MOB"),
      t("Судовая фабрика: филе, сурими, заморозка", "On-board factory: fillets, surimi, freezing", "PR", 30, "2 2029:3", "ARM CV"),
      t("Контроль квоты и прилова", "Quota and bycatch control", "CR", 20, "1 2027:2", "CV ML")]);

  A("faqu", "AQU", "f2", 7, ["Аквакультура: садки и бассейны", "Aquaculture: pens and tanks"], ["Аквакультура", "Aquaculture"], "112511; 112512", "45-2093; 19-1011",
    ["Выращивать лосось, креветку и другую рыбу в садках и бассейнах.", "Raising salmon, shrimp and other fish in pens and tanks."],
    ["Камеры и датчики управляют кормлением, подводные дроны осматривают сети, система находит морских вшей; сбор и ремонт остаются ручными.", "Cameras and sensors run feeding, underwater drones inspect nets and a system finds sea lice; harvesting and repairs stay manual."],
    ["Оператор фермы, ведущий её по экранам и данным", "Farm operator who runs it from screens and data"], null, [
      t("Кормление по камерам и аппетиту рыбы", "Feeding guided by cameras and fish appetite", "PR", 25, "2 2029:3", "CV ML IOT"),
      t("Контроль воды и кислорода", "Water and oxygen control", "CR", 20, "1 2027:2", "IOT ML"),
      t("Осмотр сетей и садков подводными дронами", "Inspecting nets and pens with underwater drones", "PN", 20, "1 2030:2", "AV CV"),
      t("Болезни, вши, подсчёт рыбы по камерам", "Disease, lice, counting fish by camera", "CR", 20, "1 2027:2 2036:3", "CV ML"),
      t("Вылов, сортировка, перевозка", "Harvesting, sorting, transport", "PN", 15, "0 2036:1 2046:2", "ARM MOB")]);

  A("fland", "FPR", "f3", 8, ["Разгрузка, порт, холодная цепь", "Landing, port, cold chain"], ["Порт", "Port"], "488310; 424460", "53-7062; 53-7051; 13-1021",
    ["Выгрузить улов, оценить качество, продать и довезти в холоде.", "Unloading the catch, grading, selling and keeping it cold."],
    ["Зрение оценивает свежесть и размер, датчики следят за температурой; погрузка и аукцион ещё частично ручные.", "Vision grades freshness and size, sensors track temperature; loading and auctions are still partly manual."],
    ["Диспетчер холодной цепи и покупатель по данным", "Cold-chain dispatcher and data-driven buyer"], null, [
      t("Разгрузка и перегрузка", "Unloading and transfer", "PN", 30, "0 2033:1 2044:2", "MOB ARM"),
      t("Оценка свежести и размера по снимкам", "Freshness and size grading from images", "PR", 20, "1 2027:2 2034:3", "CV ML"),
      t("Торги, цены, договоры", "Auction, prices, contracts", "CN", 25, "1 2038:2", "ML AGT"),
      t("Холодная цепь: температура, пломбы, маршруты", "Cold chain: temperature, seals, routes", "CR", 25, "1 2027:2 2032:3", "IOT ML")]);

  A("fproc", "FPR", "f3", 9, ["Переработка: филе, сурими, консервы", "Processing: fillets, surimi, cans"], ["Переработка рыбы", "Fish processing"], "311710", "51-3022; 51-9061",
    ["Разделать рыбу, сделать филе, сурими или консервы и упаковать.", "Filleting, making surimi or cans, and packing."],
    ["Рентген находит кости, камеры ведут разделку, линии упаковки полностью автоматические; форма рыбы разная, поэтому часть разделки остаётся ручной.", "X-ray finds bones, cameras guide cutting, packing lines are fully automatic; fish vary in shape, so some cutting stays manual."],
    ["Технолог линии и оператор роботизированных станций", "Line technologist and robotic-cell operator"], null, [
      t("Разделка и филе по камерам и струе воды", "Cutting and filleting guided by cameras and water jets", "PN", 30, "1 2028:2", "CV ARM"),
      t("Поиск костей и дефектов рентгеном", "Bone and defect detection by X-ray", "PR", 20, "2 2029:3", "CV ML"),
      t("Линии сурими и консервов", "Surimi and canning lines", "PR", 25, "2 2028:3", "IOT ARM"),
      t("Упаковка и палетирование", "Packing and palletising", "PR", 15, "2 2028:3", "ARM CV"),
      t("Мойка и санитария", "Washing and sanitation", "PN", 10, "1 2030:2 2040:3", "MOB")]);

  A("ftrace", "FPR", "f3", 10, ["Прослеживаемость и сертификация", "Traceability and certification"], ["Прослеживаемость", "Traceability"], "541380; 541690", "13-1041; 45-2011",
    ["Знать, где и чем пойман каждый килограмм, и не дать подделать этикетку.", "Knowing where and how every kilogram was caught and stopping false labels."],
    ["Электронные уловные журналы, метки и анализ ДНК связывают партию с судном; сертификацию и споры решают люди.", "Electronic catch logs, tags and DNA tests link a batch to a vessel; certification and disputes are settled by people."],
    ["Инспектор происхождения и сертификации", "Origin and certification inspector"], null, [
      t("Электронные журналы улова и метки партий", "Electronic catch logs and batch tags", "CR", 30, "1 2027:2 2033:3", "IOT ML"),
      t("Выявление подделок и неверных этикеток", "Detecting fraud and mislabelling", "CR", 25, "1 2027:2", "ML CV"),
      t("Аудиты и сертификация", "Audits and certification", "CN", 30, "1 2044:2", "LLM"),
      t("Работа с торговыми партнёрами и спорами", "Working with trading partners and disputes", "CN", 15, "1", "LLM")]);

  // parse paths and assign ids
  /* ===== Branch: health (intake to care). AI-suggested options, no product names. ===== */
  A("hintake", "AMB", "h1", 1, ["Запись, регистратура, предварительный опрос", "Booking, front desk and pre-visit intake"], ["Регистратура", "Front desk"], "621111", "43-4171; 29-1141",
    ["Записать на приём, собрать жалобы до визита, понять, насколько срочно нужна помощь.", "Booking the visit, collecting complaints beforehand, judging how urgent the need is."],
    ["Голосовые и чат-ассистенты записывают пациентов и собирают симптомы; срочность по-прежнему проверяет медсестра.", "Voice and chat assistants book patients and collect symptoms; a nurse still checks urgency."],
    ["Куратор цифрового приёма", "Digital intake coordinator"],
    ["Пока ошибка в оценке срочности опасна, решение остаётся за человеком.", "While a wrong urgency call is dangerous, the decision stays with a person."], [
      t("Запись, переносы, напоминания", "Booking, rescheduling, reminders", "CR", 35, "1 2027:2 2031:3", "LLM AGT"),
      t("Сбор жалоб и истории до визита", "Collecting complaints and history before the visit", "CR", 25, "1 2028:2 2036:3", "LLM"),
      t("Оценка срочности (триаж)", "Judging urgency (triage)", "CN", 25, "0 2028:1 2038:2", "LLM ML"),
      t("Встреча пациента и помощь тем, кто не справляется с цифрой", "Greeting patients and helping those who cannot use the digital tools", "CN", 15, "0 2034:1", "LLM")]);

  A("hdoc", "AMB", "h1", 2, ["Приём врача: беседа, осмотр, решение", "Doctor visit: talk, exam, decision"], ["Приём врача", "Doctor visit"], "621111", "29-1215; 29-1216",
    ["Врач выслушивает, осматривает, ставит диагноз и назначает лечение.", "The doctor listens, examines, makes the diagnosis and prescribes treatment."],
    ["Ассистенты предлагают версии диагноза и назначения, а осмотр руками и ответственность остаются у врача.", "Assistants suggest diagnoses and orders, while the hands-on exam and accountability stay with the doctor."],
    ["Врач, работающий с клиническим ИИ; куратор качества ИИ-подсказок", "Doctor working with clinical AI; quality curator of AI suggestions"],
    ["Ответственность за диагноз закон оставляет человеку, поэтому цвет не поднимается выше второго уровня.", "The law leaves accountability for a diagnosis with a person, so the level stays at 2 or below."], [
      t("Сбор истории и беседа", "Taking the history and talking", "CN", 25, "1 2030:2", "LLM"),
      t("Осмотр руками", "Hands-on physical exam", "PN", 25, "0 2038:1", "IOT"),
      t("Версии диагноза и подсказки по назначению", "Diagnostic hypotheses and prescribing suggestions", "CN", 30, "1 2029:2", "LLM ML"),
      t("Объяснение пациенту и решение вместе", "Explaining to the patient and deciding together", "CN", 20, "0 2034:1", "LLM")]);

  A("himg", "AMB", "h1", 3, ["Чтение снимков и препаратов", "Reading scans and tissue slides"], ["Снимки", "Imaging"], "621512; 621511", "29-1224; 29-1222",
    ["Рентген, КТ, МРТ, срезы тканей: найти патологию и написать заключение.", "X-ray, CT, MRI, tissue slides: find the pathology and write the report."],
    ["Алгоритмы уже размечают снимки и предлагают черновик заключения; подпись ставит врач.", "Algorithms already mark up scans and draft a report; a doctor signs it."],
    ["Врач-диагност с ИИ, куратор алгоритмов", "Imaging doctor with AI, algorithm curator"], null, [
      t("Отбор: норма или подозрение, приоритет очереди", "Sorting: normal or suspicious, queue priority", "CR", 25, "2 2029:3", "CV ML"),
      t("Описание типовых снимков при скрининге", "Reporting routine screening scans", "CR", 30, "1 2028:2 2037:3", "CV LLM"),
      t("Сложные и редкие случаи, сопоставление с историей", "Complex and rare cases, comparison with history", "CN", 25, "1 2034:2", "CV LLM"),
      t("Подпись заключения и консилиум", "Signing the report and case conference", "CN", 20, "0 2032:1", "LLM")]);

  A("hlab", "AMB", "h1", 4, ["Лаборатория: пробы и анализы", "Laboratory: samples and tests"], ["Лаборатория", "Laboratory"], "621511", "29-2011; 31-9097",
    ["Взять кровь и пробы, провести анализ, выдать результат.", "Drawing blood and samples, running the test, returning the result."],
    ["Анализаторы и линии пробирок автоматизированы давно; забор крови остаётся ручным.", "Analyzers and tube lines have long been automated; drawing blood stays manual."],
    ["Инженер лабораторной автоматизации", "Lab automation engineer"], null, [
      t("Забор крови и проб", "Drawing blood and samples", "PN", 25, "0 2034:1 2046:2", "ARM MOB"),
      t("Транспорт и сортировка пробирок", "Transporting and sorting tubes", "PR", 20, "2 2029:3", "ARM MOB"),
      t("Измерения на анализаторах", "Measurements on analyzers", "PR", 30, "2 2030:3", "ARM IOT"),
      t("Контроль качества и разбор сомнительных результатов", "Quality control and review of doubtful results", "CN", 25, "1 2030:2", "ML LLM")]);

  A("hsurg", "HOS", "h2", 5, ["Операция", "Surgery"], ["Операция", "Surgery"], "622110", "29-1249; 29-1141",
    ["Вмешательство в операционной: разрез, шов, остановка кровотечения.", "The procedure in the operating room: incision, suturing, stopping bleeding."],
    ["Хирургические роботы дают точность и видеоанализ, но операцию ведёт хирург.", "Surgical robots add precision and video analysis, but the surgeon runs the operation."],
    ["Хирург-оператор роботизированных систем, ИИ-ассистент по планированию", "Surgeon operating robotic systems, AI planning assistant"],
    ["Самостоятельная хирургия машины это самая далёкая цель: этика и ответственность. Цвет не выше второго уровня.", "Machine-led surgery is the most distant goal because of ethics and liability. The level stays at 2 or below."], [
      t("Планирование: модель органа и маршрут операции", "Planning: organ model and surgical route", "CN", 20, "1 2029:2", "SIM ML"),
      t("Точные движения: разрез и шов", "Precise movements: incision and suturing", "PN", 30, "1 2031:2", "ARM"),
      t("Подготовка зала, инструменты, стерильность", "Preparing the room, instruments, sterility", "PR", 20, "0 2032:1 2040:2", "ARM MOB"),
      t("Решения по ходу, осложнения", "Decisions during the case, complications", "CN", 30, "0 2030:1", "CV LLM")]);

  A("hicu", "HOS", "h2", 6, ["Интенсивная терапия и мониторинг", "Intensive care and monitoring"], ["Реанимация", "Intensive care"], "622110", "29-1141; 29-1229",
    ["Следить за тяжёлыми пациентами, ловить ухудшение, корректировать терапию.", "Watching critical patients, catching deterioration, adjusting therapy."],
    ["Модели раннего предупреждения читают мониторы и сигналят о сепсисе и остановке сердца; решения принимает команда.", "Early-warning models read the monitors and flag sepsis and cardiac arrest; the team makes the decisions."],
    ["Куратор ИИ-тревог", "AI alert curator"],
    ["Цена ошибки высокая, поэтому решения о терапии не уходят выше второго уровня.", "The cost of error is high, so therapy decisions stay at level 2 or below."], [
      t("Непрерывный мониторинг показателей", "Continuous monitoring of vital signs", "CR", 30, "2 2030:3", "IOT ML"),
      t("Раннее предупреждение: сепсис, остановка сердца", "Early warning: sepsis, cardiac arrest", "CR", 25, "1 2027:2", "IOT ML"),
      t("Корректировка терапии и доз", "Adjusting therapy and doses", "CN", 25, "0 2029:1 2038:2", "ML LLM"),
      t("Разговор с семьёй, решения о границах лечения", "Talking to the family, decisions on limits of care", "CN", 20, "0 2034:1", "LLM")]);

  A("hnurse", "HOS", "h2", 7, ["Сестринский уход в палате", "Bedside nursing"], ["Медсестра", "Nurse"], "622110", "29-1141; 31-1131",
    ["Раздать лекарства, сделать перевязки, помочь двигаться, наблюдать и поговорить.", "Giving medication, dressing wounds, helping patients move, observing and talking."],
    ["Роботы возят вещи и помогают с подъёмом, остальное остаётся человеческим трудом.", "Robots carry supplies and help with lifting; the rest stays human work."],
    ["Медсестра по цифровым системам ухода", "Nurse for digital care systems"],
    ["Руки и присутствие человека заменить трудно: цвет не выше второго уровня.", "Human hands and presence are hard to replace, so the level stays at 2 or below."], [
      t("Записи в карту и передача смены", "Charting and shift handover", "CR", 20, "1 2027:2 2033:3", "LLM"),
      t("Раздача лекарств и проверка назначений", "Giving medication and checking orders", "CR", 20, "1 2030:2", "CV ARM"),
      t("Перевязки, уколы, катетеры", "Dressings, injections, catheters", "PN", 25, "0 2040:1 2051:2", "ARM"),
      t("Помощь с движением, гигиена, перемещение пациентов", "Help with movement, hygiene, moving patients", "PN", 20, "0 2036:1 2048:2", "ARM MOB"),
      t("Наблюдение, общение, поддержка", "Observation, conversation, support", "CN", 15, "0 2032:1", "LLM")]);

  A("hmental", "AMB", "h2", 8, ["Психотерапия и ментальная помощь", "Therapy and mental health care"], ["Психотерапия", "Mental health"], "621330; 621420", "29-1223; 19-3033; 21-1014",
    ["Разговор, оценка состояния, терапия.", "Conversation, assessment of the condition, therapy."],
    ["Чат-ассистенты дают первую помощь и упражнения между встречами; терапевтическая связь остаётся человеческой.", "Chat assistants give first aid and exercises between sessions; the therapeutic bond stays human."],
    ["Терапевт с ИИ-дневником; модератор безопасности ассистентов", "Therapist with an AI journal; safety moderator for assistants"],
    ["В кризисе нужен человек, поэтому цвет не выше второго уровня.", "A crisis needs a person, so the level stays at 2 or below."], [
      t("Первичный опрос и скрининг", "Initial questionnaire and screening", "CR", 20, "1 2027:2 2034:3", "LLM"),
      t("Упражнения и самопомощь между встречами", "Exercises and self-help between sessions", "CR", 25, "1 2027:2 2034:3", "LLM"),
      t("Терапевтическая сессия", "The therapy session", "CN", 40, "0 2031:1 2044:2", "LLM"),
      t("Работа с кризисом и рисками", "Handling crisis and risk", "CN", 15, "0 2032:1", "LLM")]);

  A("helder", "CAR", "h3", 9, ["Уход за пожилыми и на дому", "Elder and home care"], ["Уход на дому", "Home care"], "623110; 621610", "31-1122; 31-1131",
    ["Помочь человеку жить дома: движение, гигиена, питание, наблюдение, общение.", "Helping a person live at home: movement, hygiene, meals, observation, company."],
    ["Датчики и напоминания уже помогают; помощь телом и присутствие остаются человеческой работой.", "Sensors and reminders already help; physical help and presence remain human work."],
    ["Координатор ухода с датчиками", "Care coordinator using sensors"],
    ["Один из самых «человеческих» видов деятельности на карте. Цвет не выше второго уровня.", "One of the most human activities on the map. The level stays at 2 or below."], [
      t("Напоминания, наблюдение за здоровьем, датчики", "Reminders, health monitoring, sensors", "CR", 20, "1 2028:2 2035:3", "IOT ML"),
      t("Помощь с движением, мытьём, переодеванием", "Help with moving, washing, dressing", "PN", 30, "0 2038:1 2051:2", "MOB ARM"),
      t("Готовка, уборка, покупки", "Cooking, cleaning, shopping", "PN", 20, "0 2033:1 2043:2", "MOB ARM"),
      t("Присутствие, разговор, забота", "Presence, conversation, care", "CN", 30, "0 2030:1", "LLM")]);

  A("hpharm", "PHM", "h3", 10, ["Аптека и выдача лекарств", "Pharmacy and dispensing"], ["Аптека", "Pharmacy"], "456110", "29-1051; 29-2052",
    ["Проверить рецепт, собрать и выдать лекарство, объяснить, как принимать.", "Checking the prescription, filling and handing out the medicine, explaining how to take it."],
    ["Роботы комплектуют рецепты, а проверку взаимодействий делают алгоритмы; консультацию даёт фармацевт.", "Robots fill prescriptions and algorithms check interactions; the pharmacist gives the advice."],
    ["Фармацевт-консультант", "Pharmacist-advisor"], null, [
      t("Комплектация и выдача рецептов", "Filling and dispensing prescriptions", "PR", 35, "2 2029:3", "ARM CV"),
      t("Проверка рецептов, взаимодействий, доз", "Checking prescriptions, interactions, doses", "CR", 25, "1 2028:2", "ML LLM"),
      t("Консультация пациента", "Patient counselling", "CN", 25, "0 2030:1 2040:2", "LLM"),
      t("Заказы, склад, страховые вопросы", "Orders, stock, insurance matters", "CR", 15, "1 2027:2 2032:3", "AGT")]);

  A("hdrug", "PHM", "h3", 11, ["Разработка лекарств", "Drug discovery and trials"], ["Новые лекарства", "Drug development"], "541714; 3254", "19-1021; 19-1042",
    ["Найти мишень и молекулу, проверить в лаборатории, провести испытания, получить разрешение.", "Finding a target and molecule, testing in the lab, running trials, gaining approval."],
    ["Модели предлагают молекулы и предсказывают свойства; испытания на людях и разрешение остаются долгими.", "Models propose molecules and predict properties; human trials and approval remain slow."],
    ["Специалист по ИИ-дизайну молекул, куратор данных испытаний", "AI molecule-design specialist, trial data steward"],
    ["Испытания на людях и регулятор не ускоряются вместе с ИИ: цвет не выше второго уровня.", "Human trials and regulators do not speed up with AI, so the level stays at 2 or below."], [
      t("Поиск мишеней и молекул-кандидатов", "Finding targets and candidate molecules", "CR", 30, "1 2027:2", "BIO ML SIM"),
      t("Эксперименты в лаборатории", "Laboratory experiments", "PN", 25, "1 2032:2", "ARM BIO"),
      t("Клинические испытания: набор, наблюдение, анализ", "Clinical trials: recruitment, follow-up, analysis", "CN", 25, "0 2029:1 2038:2", "ML LLM"),
      t("Регуляторные документы и отчёты", "Regulatory documents and reports", "CR", 20, "1 2027:2 2033:3", "LLM")]);

  A("hnote", "AMB", "h3", 12, ["Медицинская документация и кодирование", "Clinical notes and coding"], ["Документация", "Documentation"], "621111; 622110", "43-6013; 29-2072",
    ["Записать приём, закодировать диагнозы и услуги для оплаты, составить выписки и направления.", "Writing up the visit, coding diagnoses and services for payment, drafting discharge notes and referrals."],
    ["Ассистенты слушают приём и пишут черновик записи; врач проверяет и подписывает.", "Assistants listen to the visit and draft the note; the doctor reviews and signs."],
    ["Куратор клинической документации", "Clinical documentation curator"], null, [
      t("Запись приёма по разговору", "Writing the visit note from the conversation", "CR", 35, "1 2027:2 2031:3", "LLM AGT"),
      t("Кодирование диагнозов и услуг", "Coding diagnoses and services", "CR", 30, "1 2027:2 2032:3", "LLM"),
      t("Выписки и направления", "Discharge summaries and referrals", "CR", 20, "1 2027:2 2033:3", "LLM"),
      t("Проверка и подпись врача", "Doctor's review and signature", "CN", 15, "0 2032:1", "LLM")]);

  A("hadmin", "AMB", "h3", 13, ["Страховка и выставление счетов", "Insurance and billing"], ["Счета и страховка", "Billing and insurance"], "621111; 524114", "43-3021; 43-9041",
    ["Проверить покрытие, выставить счёт, добиться оплаты, оспорить отказ.", "Checking coverage, issuing the bill, getting paid, appealing a denial."],
    ["Агенты проверяют покрытие и сверяют платежи, а страховщики используют свои алгоритмы: идёт гонка алгоритмов.", "Agents check coverage and reconcile payments while insurers run their own algorithms: an arms race of algorithms."],
    ["Специалист по спорам с ИИ-страховщиками", "Dispute specialist against AI-driven insurers"], null, [
      t("Проверка покрытия и предварительные согласования", "Checking coverage and prior authorizations", "CR", 30, "1 2027:2 2032:3", "AGT LLM"),
      t("Выставление счетов и сверка платежей", "Billing and payment reconciliation", "CR", 30, "2 2029:3", "AGT"),
      t("Оспаривание отказов страховщика", "Appealing insurer denials", "CN", 25, "1 2029:2", "LLM AGT"),
      t("Разговор с пациентом о долге и рассрочке", "Talking to the patient about debt and instalments", "CN", 15, "0 2030:1", "LLM")]);

  /* ===== Branch: construction (design to handover). AI-suggested options, no product names. ===== */
  A("kdesign", "DSN", "k1", 1, ["Архитектурное проектирование и информационная модель здания", "Architectural design and building information model"], ["Проект здания", "Building design"], "541310", "17-1011; 17-3011",
    ["Эскизы, планы, 3D-модель здания и чертежи.", "Sketches, plans, the 3D model of the building and drawings."],
    ["Генеративные инструменты предлагают варианты планировок и проверяют нормы; архитектор выбирает.", "Generative tools propose layouts and check codes; the architect chooses."],
    ["Архитектор-куратор вариантов", "Architect-curator of options"], null, [
      t("Варианты планировки и фасадов", "Layout and facade options", "CN", 25, "1 2027:2", "GEN SIM"),
      t("Чертежи и спецификации", "Drawings and specifications", "CR", 25, "1 2027:2 2033:3", "LLM GEN"),
      t("Проверка на нормы и пересечения систем", "Checking codes and clashes between systems", "CR", 25, "1 2027:2 2032:3", "ML SIM"),
      t("Разговор с заказчиком, выбор решений", "Talking with the client, choosing solutions", "CN", 25, "0 2030:1", "LLM")]);

  A("kstruct", "DSN", "k1", 2, ["Расчёт конструкций и согласования", "Structural calculation and approvals"], ["Расчёт", "Structure"], "541330", "17-2051; 17-3022",
    ["Рассчитать нагрузки, подобрать сечения и пройти экспертизу.", "Calculating loads, sizing members and passing the review."],
    ["Расчёт и моделирование ускоряются; подпись инженера и ответственность за безопасность остаются у человека.", "Calculation and simulation speed up; the engineer's signature and safety liability stay with a person."],
    ["Инженер-конструктор с ИИ-проверкой", "Structural engineer with AI checking"],
    ["Безопасность людей не передают машине без человека: цвет не выше второго уровня.", "People's safety is not handed to a machine alone, so the level stays at 2 or below."], [
      t("Расчёт нагрузок и подбор сечений", "Calculating loads and sizing members", "CR", 35, "1 2027:2 2036:3", "ML SIM"),
      t("Моделирование ветра, землетрясения, пожара", "Modelling wind, earthquake, fire", "CR", 20, "1 2028:2", "SIM ML"),
      t("Согласование с экспертизой и надзором", "Approvals with reviewers and regulators", "CN", 25, "0 2029:1 2040:2", "LLM"),
      t("Подпись и ответственность за безопасность", "Signature and responsibility for safety", "CN", 20, "0", "LLM")]);

  A("ksurvey", "DSN", "k1", 3, ["Геодезия и обследование участка", "Surveying and site investigation"], ["Геодезия", "Surveying"], "541370", "17-1022; 17-3031",
    ["Снять рельеф, границы и существующие сооружения.", "Capturing terrain, boundaries and existing structures."],
    ["Дроны и лазерное сканирование строят карту участка за часы; юридическую привязку делает человек.", "Drones and laser scanning map a site in hours; a person does the legal boundary work."],
    ["Оператор съёмочных систем и аналитик облаков точек", "Survey-system operator and point-cloud analyst"], null, [
      t("Съёмка с дронов и лазерное сканирование", "Drone capture and laser scanning", "PR", 35, "1 2027:2 2031:3", "UAV MOB"),
      t("Обработка облаков точек и карта рельефа", "Point-cloud processing and terrain maps", "CR", 30, "1 2027:2 2031:3", "CV ML"),
      t("Разметка границ и вынос точек на местность", "Marking boundaries and staking out points", "PN", 20, "0 2031:1 2040:2", "MOB"),
      t("Юридическая привязка и согласование границ", "Legal boundary reconciliation", "CN", 15, "0 2032:1", "LLM")]);

  A("kcost", "BLD", "k1", 4, ["Смета, тендеры, закупки", "Estimating, tenders, procurement"], ["Смета", "Estimating"], "236220", "13-1051; 13-1023",
    ["Посчитать объёмы и цену, собрать тендер, закупить материалы.", "Quantifying work and price, assembling the tender, buying materials."],
    ["Объёмы считаются прямо по модели здания, документы собираются ассистентом; переговоры остаются людям.", "Quantities come straight from the building model and an assistant builds the documents; negotiation stays with people."],
    ["Сметчик с ИИ-расчётом", "Estimator with AI takeoff"], null, [
      t("Подсчёт объёмов по модели", "Quantity takeoff from the model", "CR", 30, "1 2027:2 2031:3", "ML LLM"),
      t("Расчёт цены и сметы", "Pricing and the estimate", "CR", 25, "1 2027:2 2033:3", "ML"),
      t("Тендерные документы", "Tender documents", "CR", 20, "1 2027:2 2032:3", "LLM"),
      t("Переговоры с поставщиками и субподрядчиками", "Negotiating with suppliers and subcontractors", "CN", 25, "0 2031:1 2042:2", "LLM AGT")]);

  A("kpm", "BLD", "k2", 5, ["Управление стройкой и график", "Site management and schedule"], ["Прораб и график", "Site manager"], "236220", "11-9021; 47-1011",
    ["Держать график, бригады, материалы и людей на площадке.", "Keeping the schedule, crews, materials and people on site in order."],
    ["Планирование и контроль по фото и дронам ускоряются; решения на месте остаются у прораба.", "Planning and progress tracking from photos and drones speed up; on-site decisions stay with the foreman."],
    ["Прораб с цифровой моделью стройки", "Site manager with a digital twin of the build"], null, [
      t("График и ресурсы", "Schedule and resources", "CR", 25, "1 2027:2", "ML"),
      t("Контроль хода работ по фото, дронам и датчикам", "Progress tracking from photos, drones and sensors", "CR", 25, "1 2027:2 2033:3", "CV UAV"),
      t("Координация бригад и решения на месте", "Coordinating crews and on-site decisions", "CN", 35, "0 2031:1", "LLM"),
      t("Отчёты, заявки, документы", "Reports, requests, paperwork", "CR", 15, "1 2027:2 2032:3", "LLM")]);

  A("kearth", "CIV", "k2", 6, ["Земляные работы и тяжёлая техника", "Earthworks and heavy machinery"], ["Экскаватор", "Excavation"], "237310; 238910", "47-2073",
    ["Копать, двигать грунт, готовить площадку.", "Digging, moving soil, preparing the site."],
    ["Экскаваторы и бульдозеры с автопилотом работают по цифровому проекту на размеченных площадках.", "Excavators and bulldozers on autopilot work to a digital plan on marked sites."],
    ["Оператор парка автономных машин", "Operator of an autonomous machine fleet"], null, [
      t("Работа машины по проекту", "Running the machine to the plan", "PR", 35, "1 2027:2 2038:3", "AV MOB"),
      t("Планирование маршрута и объёма работ", "Planning route and volume of work", "CR", 15, "1 2028:2 2034:3", "ML"),
      t("Работа в тесных и опасных местах", "Working in tight and dangerous places", "PN", 30, "0 2034:1 2046:2", "AV"),
      t("Безопасность людей рядом с техникой", "Safety of people near the machines", "CN", 20, "0 2030:1 2042:2", "CV")]);

  A("kconc", "TRD", "k2", 7, ["Бетон, арматура, каркас", "Concrete, rebar, framing"], ["Бетон и каркас", "Concrete and frame"], "238110; 238120", "47-2051; 47-2171; 47-2061",
    ["Вязать арматуру, ставить опалубку, заливать бетон, собирать каркас.", "Tying rebar, setting formwork, pouring concrete, assembling the frame."],
    ["Роботы вяжут арматуру и печатают бетоном; сборные элементы лучше всего делать на заводе.", "Robots tie rebar and print with concrete; prefabricated parts are best made in a factory."],
    ["Оператор строительных роботов", "Construction robot operator"], null, [
      t("Вязка арматуры", "Tying rebar", "PR", 25, "0 2030:1 2038:2", "ARM MOB"),
      t("Укладка и заливка бетона", "Placing and pouring concrete", "PN", 30, "0 2033:1 2044:2", "MOB ARM"),
      t("Опалубка и монтаж каркаса", "Formwork and frame assembly", "PN", 25, "0 2036:1 2049:2", "ARM"),
      t("Сборные элементы на заводе", "Prefabricated elements in a factory", "PR", 20, "1 2029:2 2038:3", "ARM")]);

  A("kbrick", "TRD", "k2", 8, ["Кладка и монтаж стен и панелей", "Masonry and wall panel installation"], ["Кладка и панели", "Masonry and panels"], "238140; 238310", "47-2021; 47-2081",
    ["Класть кирпич и блоки, монтировать готовые панели и модули.", "Laying brick and block, installing finished panels and modules."],
    ["Кладочные роботы и краны с камерами работают на ровных площадках, а подгонка на месте остаётся ручной.", "Bricklaying robots and cranes with cameras work on even sites, while on-site fitting stays manual."],
    ["Монтажник модульных систем", "Modular systems installer"], null, [
      t("Кладка кирпича и блоков", "Laying brick and block", "PN", 35, "0 2031:1 2042:2", "ARM"),
      t("Монтаж панелей и модулей краном", "Installing panels and modules by crane", "PN", 25, "0 2034:1 2046:2", "ARM AV"),
      t("Резка и подготовка материалов на заводе", "Cutting and preparing materials in a factory", "PR", 20, "1 2028:2 2036:3", "ARM"),
      t("Подгонка и отделка швов на месте", "On-site fitting and joint finishing", "PN", 20, "0 2040:1 2051:2", "ARM")]);

  A("kroad", "CIV", "k2", 9, ["Дороги и мосты", "Roads and bridges"], ["Дороги и мосты", "Roads and bridges"], "237310; 237990", "47-2071; 47-4051",
    ["Строить, осматривать и чинить дороги и мосты.", "Building, inspecting and repairing roads and bridges."],
    ["Дроны и камеры находят трещины быстрее инспектора; укладка асфальта идёт с машинным управлением.", "Drones and cameras find cracks faster than an inspector; paving runs with machine guidance."],
    ["Инспектор инфраструктуры с аналитикой дронов", "Infrastructure inspector with drone analytics"], null, [
      t("Осмотр дорог и мостов дронами и камерами", "Inspecting roads and bridges with drones and cameras", "CR", 25, "1 2027:2 2032:3", "CV UAV"),
      t("Укладка асфальта и разметка", "Paving and line marking", "PR", 35, "1 2031:2", "AV MOB"),
      t("Ямочный ремонт и заделка трещин", "Pothole repair and crack sealing", "PN", 20, "0 2032:1 2043:2", "MOB ARM"),
      t("Безопасность движения в рабочих зонах", "Traffic safety in work zones", "CN", 20, "0 2031:1", "CV")]);

  A("kmep", "TRD", "k3", 10, ["Электрика, сантехника, вентиляция", "Electrical, plumbing, HVAC"], ["Инженерные системы", "Building systems"], "238210; 238220", "47-2111; 47-2152; 49-9021",
    ["Проложить кабели и трубы, подключить оборудование, найти неисправность.", "Running cables and pipes, connecting equipment, finding the fault."],
    ["Подбор трасс и оборудования делает программа; работа в тесных помещениях требует рук и сообразительности.", "Software picks routes and equipment; work in tight spaces still needs hands and ingenuity."],
    ["Монтажник с цифровой инструкцией и AR-очками", "Installer with digital instructions and AR glasses"], null, [
      t("Проект трасс и подбор оборудования", "Routing design and equipment selection", "CR", 20, "1 2027:2 2033:3", "ML SIM"),
      t("Прокладка труб и кабелей на месте", "Running pipes and cables on site", "PN", 30, "0 2038:1 2051:2", "MOB ARM"),
      t("Подключение, пайка, герметизация", "Connecting, soldering, sealing", "PN", 25, "0 2040:1", "ARM"),
      t("Поиск неисправностей в нестандартных условиях", "Troubleshooting in unusual conditions", "CN", 25, "0 2029:1 2042:2", "CV LLM")]);

  A("kfinish", "TRD", "k3", 11, ["Отделка: покраска, плитка, полы", "Finishing: painting, tiling, flooring"], ["Отделка", "Finishing"], "238320; 238330; 238340", "47-2141; 47-2044; 47-2042",
    ["Покрасить, уложить плитку и пол, подогнать мелочи.", "Painting, laying tile and floors, fitting the small things."],
    ["Малярные роботы работают на больших плоскостях; плитка, углы и мелочи остаются ручными.", "Painting robots handle large surfaces; tile, corners and small items stay manual."],
    ["Оператор отделочных роботов", "Finishing robot operator"], null, [
      t("Покраска стен и потолков", "Painting walls and ceilings", "PR", 25, "0 2030:1 2037:2 2047:3", "ARM MOB"),
      t("Укладка плитки и полов", "Laying tile and flooring", "PN", 30, "0 2033:1 2043:2", "ARM"),
      t("Шпаклёвка, подгонка, мелкие работы", "Plastering, fitting, small jobs", "PN", 25, "0 2038:1 2049:2", "ARM"),
      t("Проверка качества и согласование с заказчиком", "Quality check and sign-off with the client", "CN", 20, "0 2029:1 2040:2", "CV LLM")]);

  A("kqa", "BLD", "k3", 12, ["Контроль качества и безопасность", "Quality control and site safety"], ["Контроль и безопасность", "QA and safety"], "236220; 541350", "47-4011; 19-5011",
    ["Сверить построенное с проектом, найти нарушения и риски.", "Comparing what is built with the design, finding violations and hazards."],
    ["Сканы сравниваются с моделью автоматически, камеры ищут нарушения охраны труда; приёмка скрытых работ остаётся людям.", "Scans are compared with the model automatically and cameras look for safety violations; hidden work is still inspected by people."],
    ["Инспектор с ИИ-сравнением модели и скана", "Inspector with AI model-to-scan comparison"],
    ["Ответственность за приёмку и безопасность остаётся у человека.", "Responsibility for acceptance and safety stays with a person."], [
      t("Сравнение построенного с моделью по сканам", "Comparing as-built scans with the model", "CR", 25, "1 2027:2 2033:3", "CV UAV"),
      t("Нарушения охраны труда по камерам", "Safety violations from cameras", "CR", 25, "1 2027:2 2034:3", "CV"),
      t("Инспекция скрытых работ и приёмка", "Inspecting hidden work and acceptance", "PN", 30, "0 2032:1 2044:2", "MOB UAV"),
      t("Ответственность за безопасность и приёмку", "Responsibility for safety and acceptance", "CN", 20, "0", "LLM")]);

  A("kmaint", "FAC", "k3", 13, ["Эксплуатация и ремонт здания", "Building operations and maintenance"], ["Эксплуатация", "Operations"], "561210; 561720", "49-9071; 37-2011",
    ["Следить за климатом, лифтами и энергией, чинить, убирать.", "Watching climate, lifts and energy, repairing, cleaning."],
    ["Датчики и модели управляют климатом и предсказывают поломки; роботы-уборщики работают на больших площадях.", "Sensors and models manage climate and predict failures; cleaning robots work in large spaces."],
    ["Диспетчер умного здания", "Smart-building dispatcher"], null, [
      t("Мониторинг климата, лифтов, энергии", "Monitoring climate, lifts, energy", "CR", 30, "1 2027:2 2033:3", "IOT ML"),
      t("Плановое обслуживание и профилактика", "Planned maintenance and prevention", "CR", 20, "1 2028:2 2036:3", "IOT ML"),
      t("Мелкий ремонт и замены", "Small repairs and replacements", "PN", 30, "0 2037:1 2049:2", "MOB ARM"),
      t("Уборка помещений", "Cleaning the premises", "PR", 20, "1 2029:2 2036:3", "MOB")]);

  /* ===== Branch: education (curriculum to credential). AI-suggested options, no product names. ===== */
  A("ucurr", "K12", "u1", 1, ["Программа и учебные материалы", "Curriculum and learning materials"], ["Программа", "Curriculum"], "6111; 611710", "25-9031; 25-2031",
    ["Решить, чему и как учить, и подготовить тексты, задачи, видео.", "Deciding what and how to teach, and preparing texts, tasks and videos."],
    ["Ассистенты пишут тексты, задачи и иллюстрации за минуты; выбор целей и проверка качества остаются людям.", "Assistants write texts, tasks and illustrations in minutes; choosing goals and checking quality stays with people."],
    ["Методист с ИИ-инструментами", "Curriculum designer with AI tools"], null, [
      t("Структура курса и цели обучения", "Course structure and learning goals", "CN", 25, "1 2027:2", "LLM"),
      t("Тексты, задачи, презентации, видео", "Texts, tasks, slides, videos", "CR", 35, "1 2027:2 2031:3", "LLM GEN"),
      t("Адаптация под уровень и язык ученика", "Adapting to a learner's level and language", "CR", 20, "1 2027:2 2033:3", "LLM"),
      t("Выбор, чему учить, и согласование со стандартами", "Choosing what to teach and aligning with standards", "CN", 20, "0 2030:1", "LLM")]);

  A("uprep", "K12", "u1", 2, ["Подготовка к уроку", "Lesson preparation"], ["Подготовка", "Lesson prep"], "6111", "25-2021; 25-2031",
    ["План урока, раздатка, примеры и задания по классу.", "The lesson plan, handouts, examples and tasks for the class."],
    ["Один из самых быстрых переходов: учителя уже используют ассистентов для планов и раздатки.", "One of the fastest shifts: teachers already use assistants for plans and handouts."],
    ["Учитель, сосредоточенный на работе с детьми", "Teacher focused on working with children"], null, [
      t("План урока и раздаточные материалы", "Lesson plan and handouts", "CR", 50, "1 2027:2 2031:3", "LLM GEN"),
      t("Подбор примеров и заданий по классу", "Choosing examples and tasks for the class", "CR", 25, "1 2027:2 2033:3", "LLM"),
      t("Подготовка помещения и оборудования", "Preparing the room and equipment", "PR", 10, "0 2040:1", "MOB"),
      t("Размышление о классе: кому что трудно", "Thinking about the class: who struggles with what", "CN", 15, "0 2029:1 2040:2", "ML LLM")]);

  A("uadmin", "K12", "u1", 3, ["Школьное администрирование", "School administration"], ["Администрация", "Administration"], "6111; 6113", "43-6014; 11-9032; 43-4161",
    ["Расписание, заявления, документы, связь с родителями, бюджет.", "Timetables, applications, paperwork, contact with parents, budget."],
    ["Ассистенты и агенты берут на себя расписание, документы и ответы родителям; решения директора остаются людям.", "Assistants and agents take timetables, documents and replies to parents; the head's decisions stay with people."],
    ["Администратор цифровой школы", "Digital school administrator"], null, [
      t("Расписание, замены, учёт посещаемости", "Timetables, substitutions, attendance", "CR", 30, "1 2027:2 2031:3", "ML AGT"),
      t("Приём заявлений и документы", "Applications and paperwork", "CR", 30, "1 2027:2 2032:3", "AGT LLM"),
      t("Связь с родителями", "Communication with parents", "CR", 20, "1 2028:2 2034:3", "LLM"),
      t("Решения директора: бюджет, наём, конфликты", "Head's decisions: budget, hiring, conflicts", "CN", 20, "0 2031:1", "LLM")]);

  A("ulect", "K12", "u2", 4, ["Объяснение материала", "Explaining the material"], ["Урок и лекция", "Lesson and lecture"], "6111; 6113", "25-2021; 25-2031; 25-1199",
    ["Объяснить новое, показать, ответить на вопросы, провести обсуждение.", "Explaining the new, showing it, answering questions, leading discussion."],
    ["Ассистенты объясняют на любом языке и в любом темпе, а видеолекции записываются один раз; живой урок остаётся.", "Assistants explain in any language and at any pace and video lectures are recorded once; the live lesson stays."],
    ["Учитель-фасилитатор", "Teacher as facilitator"],
    ["Живой класс и внимание взрослого заменить сложно: цвет не выше второго уровня.", "A live class and an adult's attention are hard to replace, so the level stays at 2 or below."], [
      t("Объяснение нового материала", "Explaining new material", "CN", 35, "0 2028:1 2038:2", "LLM GEN"),
      t("Опыты, демонстрации, практика", "Experiments, demonstrations, practice", "PN", 20, "0 2036:1", "SIM ARM"),
      t("Диалог с классом, вопросы, обсуждение", "Dialogue with the class, questions, discussion", "CN", 30, "0 2034:1", "LLM"),
      t("Видеолекции и онлайн-курсы без живого преподавателя", "Video lectures and online courses without a live teacher", "CR", 15, "1 2027:2 2030:3", "GEN")]);

  A("ututor", "OTH", "u2", 5, ["Репетитор и практика", "Tutoring and practice"], ["Репетитор", "Tutor"], "611691; 611710", "25-3041; 25-3099",
    ["Отработать навык, разобрать ошибки, поддержать ученика.", "Practicing a skill, reviewing mistakes, supporting the learner."],
    ["ИИ-репетиторы дают подсказки и тренировку в любом темпе круглосуточно; мотивация и режим остаются человеческими.", "AI tutors give hints and practice at any pace around the clock; motivation and routine stay human."],
    ["Наставник и тренер мотивации", "Mentor and motivation coach"], null, [
      t("Отработка навыков и задач с подсказками", "Practising skills and tasks with hints", "CR", 35, "1 2027:2 2031:3", "LLM"),
      t("Разбор ошибок в удобном темпе", "Reviewing mistakes at a comfortable pace", "CN", 25, "1 2027:2 2034:3", "LLM"),
      t("Мотивация, режим, поддержка ученика", "Motivation, routine, learner support", "CN", 25, "0 2032:1 2043:2", "LLM"),
      t("Подбор программы по результатам", "Choosing the programme from the results", "CR", 15, "1 2027:2 2032:3", "ML")]);

  A("uclass", "K12", "u2", 6, ["Управление классом и поведение", "Classroom management and behaviour"], ["Класс", "Classroom"], "6111", "25-2021; 25-2031",
    ["Удерживать внимание, порядок и безопасность детей.", "Holding attention, order and children's safety."],
    ["Камеры и датчики могут отмечать происходящее, но отвечать за детей и группу остаётся взрослый.", "Cameras and sensors can flag events, but an adult remains responsible for the children and the group."],
    ["Педагог по культуре класса", "Classroom culture teacher"],
    ["Этика и закон оставляют ответственность за детей людям: цвет не выше первого уровня.", "Ethics and law leave responsibility for children to people, so the level stays at 1."], [
      t("Внимание и дисциплина", "Attention and discipline", "CN", 40, "0 2036:1", "CV"),
      t("Безопасность детей на уроке и перемене", "Children's safety in class and at break", "PN", 25, "0 2034:1", "CV MOB"),
      t("Групповая работа, конфликты, атмосфера", "Group work, conflicts, atmosphere", "CN", 25, "0 2040:1", "LLM"),
      t("Учёт и отметки поведения", "Behaviour records and marks", "CR", 10, "1 2028:2 2033:3", "CV")]);

  A("usupport", "K12", "u2", 7, ["Особые потребности и поддержка ученика", "Special needs and learner support"], ["Поддержка", "Support"], "6111", "25-2057; 21-1012",
    ["Заметить трудности, подобрать помощь, говорить с семьёй.", "Spotting difficulties, arranging help, talking with the family."],
    ["Алгоритмы замечают признаки трудностей с чтением и вниманием; прямую помощь ребёнку оказывает человек.", "Algorithms flag signs of reading and attention difficulties; a person gives the child direct help."],
    ["Специалист по адаптивным технологиям обучения", "Adaptive learning technology specialist"],
    ["Самая человеческая часть образования: цвет не выше первого уровня.", "The most human part of education, so the level stays at 1."], [
      t("Выявление трудностей: чтение, внимание, речь", "Spotting difficulties: reading, attention, speech", "CR", 20, "1 2028:2 2036:3", "ML CV"),
      t("Индивидуальный план и адаптированные материалы", "Individual plan and adapted materials", "CN", 25, "1 2027:2", "LLM"),
      t("Прямая помощь ребёнку", "Direct help to the child", "PN", 35, "0 2040:1", "ARM LLM"),
      t("Разговор с семьёй и поддержка", "Talking with the family and support", "CN", 20, "0 2032:1", "LLM")]);

  A("uvoc", "OTH", "u2", 8, ["Практическое обучение: мастерские и лаборатории", "Hands-on training: workshops and labs"], ["Практика", "Hands-on"], "6115; 6114", "25-2032; 25-1194",
    ["Научить руками: станок, инструмент, лабораторный стол.", "Teaching by hand: machine, tool, lab bench."],
    ["Тренажёры и виртуальная практика берут на себя начальные упражнения; приёмы и безопасность показывает человек.", "Simulators and virtual practice take over starter exercises; a person shows the techniques and safety."],
    ["Мастер-наставник с тренажёрами", "Master mentor with simulators"], null, [
      t("Показ приёмов вживую", "Live demonstration of techniques", "PN", 30, "0 2036:1", "SIM"),
      t("Тренажёры и виртуальная практика", "Simulators and virtual practice", "PR", 25, "1 2028:2 2036:3", "SIM GEN"),
      t("Разбор работ учеников у станка и стола", "Reviewing students' work at the machine and bench", "PN", 25, "0 2034:1 2046:2", "CV"),
      t("Безопасность в мастерской", "Workshop safety", "CN", 20, "0 2030:1", "CV")]);

  A("ugrade", "K12", "u3", 9, ["Проверка работ и оценка", "Marking and assessment"], ["Проверка", "Marking"], "6111; 6113", "25-2031; 25-1199",
    ["Проверить работы, дать обратную связь, поставить оценку.", "Marking the work, giving feedback, setting the grade."],
    ["Тесты проверяются автоматически уже сейчас, эссе и проекты оценивает ИИ по критериям; спорные оценки решает человек.", "Tests are already graded automatically, essays and projects are scored by AI against criteria; a person settles disputed grades."],
    ["Учитель-аналитик успеваемости", "Teacher as learning analyst"], null, [
      t("Автоматическая проверка тестов и задач", "Automatic checking of tests and tasks", "CR", 30, "2 2029:3", "ML LLM"),
      t("Оценка эссе и проектов по критериям", "Scoring essays and projects against criteria", "CR", 30, "1 2027:2", "LLM"),
      t("Обратная связь ученику", "Feedback to the learner", "CN", 25, "1 2028:2", "LLM"),
      t("Итоговое решение об оценке и апелляции", "Final grade decision and appeals", "CN", 15, "0 2031:1 2044:2", "LLM")]);

  A("ucred", "OTH", "u3", 10, ["Экзамены и сертификация", "Exams and certification"], ["Экзамены", "Exams"], "611710", "25-9099",
    ["Составить, провести и проверить экзамен, выдать документ.", "Setting, running and marking an exam, issuing the credential."],
    ["Задания генерируются, дистанционный прокторинг идёт по камере; гонка между списыванием с ИИ и его обнаружением.", "Questions are generated and remote proctoring runs on camera; an arms race between cheating with AI and detecting it."],
    ["Специалист по честности оценивания", "Assessment-integrity specialist"], null, [
      t("Составление экзаменационных заданий", "Writing exam questions", "CR", 25, "1 2027:2 2032:3", "LLM"),
      t("Дистанционный прокторинг по камере", "Remote proctoring by camera", "CR", 25, "1 2027:2 2031:3", "CV"),
      t("Очные экзамены в аудитории", "In-person exams in a hall", "PN", 20, "0 2035:1 2046:2", "CV MOB"),
      t("Проверка на списывание и ИИ-тексты, апелляции", "Checking for cheating and AI text, appeals", "CN", 30, "1 2028:2", "LLM ML")]);

  A("ures", "HED", "u3", 11, ["Исследования и руководство дипломами", "Research and thesis supervision"], ["Наука и дипломы", "Research and theses"], "6113; 541715", "25-1199",
    ["Искать литературу, ставить вопросы, анализировать данные, наставлять студентов.", "Searching the literature, framing questions, analysing data, mentoring students."],
    ["Агенты ищут и обобщают литературу; выбор вопроса и наставничество остаются ключевыми человеческими задачами.", "Agents search and summarise the literature; choosing the question and mentoring remain key human tasks."],
    ["Исследователь с ИИ-ассистентом", "Researcher with an AI assistant"], null, [
      t("Поиск литературы и обзоры", "Literature search and reviews", "CR", 25, "1 2027:2 2033:3", "LLM AGT"),
      t("Анализ данных и подготовка статей", "Data analysis and writing papers", "CR", 25, "1 2027:2", "LLM AGT"),
      t("Постановка вопросов и выбор направления", "Framing questions and choosing direction", "CN", 30, "0 2030:1 2040:2", "LLM"),
      t("Руководство студентом, наставничество", "Supervising and mentoring the student", "CN", 20, "0 2034:1", "LLM")]);

  /* ===== Branch: finance (client to reporting). AI-suggested options, no product names. ===== */
  A("mkyc", "BNK", "m1", 1, ["Открытие счёта и проверка клиента (KYC)", "Account opening and customer checks (KYC)"], ["KYC", "KYC"], "522110", "43-4041; 13-1041",
    ["Принять документы, проверить личность и источник денег.", "Taking documents, verifying identity and the source of funds."],
    ["Распознавание документов и проверка по спискам автоматизированы; подозрительное смотрит человек.", "Document recognition and list screening are automated; a person looks at the suspicious cases."],
    ["Аналитик по проверке клиентов", "Customer-due-diligence analyst"], null, [
      t("Приём документов и сверка данных", "Taking documents and cross-checking data", "CR", 35, "1 2027:2 2031:3", "CV AGT"),
      t("Проверка по спискам санкций и публичных лиц", "Screening against sanctions and PEP lists", "CR", 25, "2 2029:3", "ML"),
      t("Ручная проверка подозрительных случаев", "Manual review of suspicious cases", "CN", 25, "1 2029:2", "ML LLM"),
      t("Помощь клиенту с трудностями: нет документов, язык", "Helping customers with problems: missing documents, language", "CN", 15, "0 2031:1", "LLM")]);

  A("mcall", "BNK", "m1", 2, ["Поддержка клиентов и колл-центр", "Customer support and call centre"], ["Поддержка", "Support"], "522110; 561422", "43-4051",
    ["Отвечать на вопросы, решать проблемы с картами и платежами.", "Answering questions, solving card and payment problems."],
    ["Голосовые и чат-агенты закрывают типовые обращения; люди остаются для трудных и эмоциональных разговоров.", "Voice and chat agents close routine requests; people stay for hard and emotional conversations."],
    ["Специалист по сложным обращениям", "Complex-case specialist"], null, [
      t("Типовые вопросы: баланс, карта, статус", "Routine questions: balance, card, status", "CR", 45, "2 2028:3", "LLM AGT"),
      t("Решение проблем с платежами и блокировками", "Solving payment and block problems", "CR", 25, "1 2027:2 2032:3", "LLM AGT"),
      t("Трудные разговоры: жалобы, горе, мошенничество", "Hard conversations: complaints, grief, fraud", "CN", 20, "0 2030:1 2040:2", "LLM"),
      t("Эскалация и передача специалисту", "Escalation and handover to a specialist", "CR", 10, "1 2027:2 2031:3", "AGT")]);

  A("mcash", "BNK", "m1", 3, ["Отделение, кассир, наличные", "Branch, teller, cash"], ["Отделение", "Branch"], "522110", "43-3071",
    ["Принять и выдать наличные, помочь у стойки.", "Taking and handing out cash, helping at the counter."],
    ["Банкоматы и терминалы заменили большую часть операций; отделения остаются для тех, кому нужна помощь человека.", "ATMs and terminals have taken most operations; branches remain for people who need a human."],
    ["Консультант отделения", "Branch consultant"], null, [
      t("Приём и выдача наличных", "Taking and paying out cash", "PR", 35, "2 2029:3", "POS ARM"),
      t("Консультация у стойки", "Advice at the counter", "CN", 25, "1 2028:2", "LLM POS"),
      t("Инкассация и доставка наличных", "Cash collection and delivery", "PN", 15, "0 2036:1 2046:2", "AV"),
      t("Безопасность отделения", "Branch security", "CR", 10, "1 2028:2", "CV"),
      t("Помощь тем, кто не пользуется приложением", "Helping those who do not use the app", "CN", 15, "0 2034:1", "LLM")]);

  A("madvis", "SEC", "m1", 4, ["Личные финансы и инвестиционные советы", "Personal finance and investment advice"], ["Советник", "Adviser"], "523940", "13-2052",
    ["Подобрать вложения под цель и риск, помочь с планами.", "Choosing investments for the goal and risk, helping with plans."],
    ["Роботы-консультанты уже ведут типовые портфели; доверие и разговор в плохие времена остаются человеческими.", "Robo-advisers already run standard portfolios; trust and the conversation in bad times stay human."],
    ["Финансовый коуч", "Financial coach"],
    ["Это не инвестиционная рекомендация: карта показывает только сценарии труда.", "This is not investment advice: the map shows only labour scenarios."], [
      t("Подбор портфеля по цели и риску", "Building a portfolio for goal and risk", "CR", 30, "2 2031:3", "ML"),
      t("Планирование: пенсия, налоги, цели", "Planning: retirement, taxes, goals", "CN", 30, "1 2027:2", "LLM"),
      t("Разговор в стрессе рынка и жизненных событиях", "Conversation in market stress and life events", "CN", 25, "0 2031:1", "LLM"),
      t("Отчёты и документы клиенту", "Reports and documents for the client", "CR", 15, "1 2027:2 2031:3", "LLM")]);

  A("mloan", "BNK", "m2", 5, ["Кредитное решение", "Credit decision"], ["Кредит", "Credit"], "522110; 522291", "13-2072",
    ["Решить, давать ли кредит, на каких условиях.", "Deciding whether to lend and on what terms."],
    ["Скоринг стандартных заявок автоматизирован давно; сложные и бизнес-кредиты разбирают люди, спорные отказы подлежат пересмотру.", "Scoring of standard applications has long been automated; complex and business loans are reviewed by people and disputed denials are re-examined."],
    ["Аналитик моделей и справедливости решений", "Model and fairness analyst"], null, [
      t("Скоринг стандартных заявок", "Scoring standard applications", "CR", 35, "2 2028:3", "ML"),
      t("Проверка документов и доходов", "Checking documents and income", "CR", 25, "1 2027:2", "CV LLM"),
      t("Сложные случаи и бизнес-кредиты", "Complex cases and business loans", "CN", 25, "1 2030:2", "ML LLM"),
      t("Объяснение отказа и спор с клиентом", "Explaining a denial and disputes with the client", "CN", 15, "0 2029:1 2038:2", "LLM")]);

  A("minsur", "INS", "m2", 6, ["Андеррайтинг и тарифы страхования", "Insurance underwriting and pricing"], ["Андеррайтинг", "Underwriting"], "524126; 524210", "13-2053",
    ["Оценить риск и назначить цену полиса.", "Assessing the risk and setting the policy price."],
    ["Алгоритмы оценивают стандартные риски; крупные и необычные риски остаются за андеррайтером.", "Algorithms rate standard risks; large and unusual risks stay with the underwriter."],
    ["Андеррайтер сложных рисков", "Complex-risk underwriter"], null, [
      t("Оценка риска стандартных полисов", "Rating standard policies", "CR", 35, "2 2028:3", "ML"),
      t("Сбор данных: датчики, снимки, истории", "Gathering data: sensors, images, histories", "CR", 25, "1 2027:2", "CV IOT"),
      t("Сложные и крупные риски", "Complex and large risks", "CN", 25, "1 2030:2", "ML LLM"),
      t("Тарифы и правила продукта", "Pricing and product rules", "CN", 15, "0 2030:1 2040:2", "ML")]);

  A("mclaim", "INS", "m2", 7, ["Страховые выплаты и урегулирование", "Claims handling"], ["Выплаты", "Claims"], "524291", "13-1031; 43-9041",
    ["Принять заявление, оценить ущерб, выплатить или отказать.", "Taking the claim, assessing damage, paying or denying."],
    ["Фото и видео оцениваются алгоритмами, простые случаи платятся автоматически; споры остаются людям.", "Photos and videos are assessed by algorithms and simple claims are paid automatically; disputes remain with people."],
    ["Урегулировщик сложных споров", "Complex-dispute adjuster"], null, [
      t("Приём заявления и снимков повреждений", "Taking the claim and damage photos", "CR", 25, "1 2027:2 2031:3", "CV AGT"),
      t("Оценка ущерба по фото и видео", "Assessing damage from photos and video", "CR", 25, "1 2027:2 2032:3", "CV"),
      t("Спорные и крупные случаи, переговоры", "Disputed and large claims, negotiation", "CN", 30, "0 2030:1 2040:2", "LLM"),
      t("Решение о выплате или отказе", "The pay or deny decision", "CR", 20, "1 2027:2", "AGT")]);

  A("mtrade", "SEC", "m2", 8, ["Торговля и маркет-мейкинг", "Trading and market making"], ["Торговля", "Trading"], "523150; 523160", "13-2051; 41-3031",
    ["Покупать и продавать, держать рынок ликвидным, управлять позицией.", "Buying and selling, keeping the market liquid, managing the position."],
    ["Исполнение заявок и котирование уже почти целиком автоматические; люди ставят цели и лимиты.", "Order execution and quoting are already almost fully automatic; people set goals and limits."],
    ["Квант-исследователь, куратор торговых агентов", "Quant researcher, trading-agent supervisor"],
    ["Не инвестиционная рекомендация: сценарий труда, а не прогноз рынка.", "Not investment advice: a labour scenario, not a market forecast."], [
      t("Исполнение заявок и котирование", "Order execution and quoting", "CR", 35, "2 2027:3", "ML"),
      t("Поиск стратегий и сигналов", "Searching for strategies and signals", "CN", 25, "1 2027:2", "ML AGT"),
      t("Управление риском позиций", "Position risk management", "CR", 20, "2 2030:3", "ML"),
      t("Отношения с клиентами и крупные сделки", "Client relationships and large deals", "CN", 20, "0 2032:1", "LLM")]);

  A("mrisk", "BNK", "m3", 9, ["Риск-аналитика и стресс-тесты", "Risk analytics and stress tests"], ["Риски", "Risk"], "522110; 523910", "13-2054; 15-2051",
    ["Считать риски, строить сценарии, отвечать регулятору.", "Measuring risk, building scenarios, answering the regulator."],
    ["Сбор данных и расчёты быстро автоматизируются; сценарии и решения по лимитам остаются экспертными.", "Data collection and calculations automate quickly; scenarios and limit decisions remain expert work."],
    ["Аналитик ИИ-моделей риска", "AI risk-model analyst"], null, [
      t("Сбор данных и расчёт показателей", "Collecting data and computing indicators", "CR", 30, "1 2027:2 2033:3", "ML AGT"),
      t("Модели кредитного и рыночного риска", "Credit and market risk models", "CR", 25, "1 2027:2", "ML"),
      t("Сценарии и стресс-тесты", "Scenarios and stress tests", "CN", 25, "1 2029:2", "SIM LLM"),
      t("Решения о лимитах и ответ регулятору", "Limit decisions and replies to the regulator", "CN", 20, "0 2031:1", "LLM")]);

  A("mfraud", "BNK", "m3", 10, ["Выявление мошенничества и отмывания денег", "Fraud and money-laundering detection"], ["Мошенничество", "Fraud"], "522110; 561611", "13-2099; 13-1041",
    ["Находить подозрительные операции и останавливать их.", "Finding suspicious transactions and stopping them."],
    ["Поиск аномалий и блокировка работают в реальном времени; расследование и работа с жертвами остаются людям. Мошенники тоже используют ИИ.", "Anomaly detection and blocking run in real time; investigation and work with victims remain with people. Fraudsters use AI too."],
    ["Следователь по финансовым преступлениям", "Financial-crime investigator"], null, [
      t("Автоматический поиск аномальных операций", "Automatic detection of anomalous transactions", "CR", 35, "2 2029:3", "ML"),
      t("Разбор срабатываний и расследование", "Reviewing alerts and investigating", "CN", 30, "1 2028:2", "ML LLM"),
      t("Блокировка карт и счетов в реальном времени", "Blocking cards and accounts in real time", "CR", 20, "2 2028:3", "ML"),
      t("Работа с правоохранителями и жертвами", "Working with law enforcement and victims", "CN", 15, "0 2031:1", "LLM")]);

  A("macct", "ACC", "m3", 11, ["Бухгалтерский учёт и сверки", "Bookkeeping and reconciliation"], ["Бухучёт", "Bookkeeping"], "541211; 541219", "43-3031; 13-2011",
    ["Ввести документы, сверить банк, закрыть период.", "Entering documents, reconciling the bank, closing the period."],
    ["Распознавание документов и автоматические проводки берут на себя рутину; главный бухгалтер подписывает.", "Document recognition and automatic entries take the routine; the chief accountant signs off."],
    ["Бухгалтер-аналитик", "Accountant-analyst"], null, [
      t("Ввод первичных документов, сверка банка", "Entering source documents, bank reconciliation", "CR", 35, "1 2027:2 2030:3", "CV AGT"),
      t("Проводки и закрытие периода", "Journal entries and period close", "CR", 30, "1 2027:2 2033:3", "AGT"),
      t("Аналитика и советы руководству", "Analysis and advice to management", "CN", 20, "1 2028:2", "LLM"),
      t("Ответственность и подпись главного бухгалтера", "Responsibility and the chief accountant's signature", "CN", 15, "0 2032:1", "LLM")]);

  A("mtax", "ACC", "m3", 12, ["Налоги и аудит", "Tax and audit"], ["Налоги и аудит", "Tax and audit"], "541213; 541211", "13-2082; 13-2011",
    ["Подготовить декларации, проверить отчётность, спорить с налоговой.", "Preparing returns, auditing statements, disputing with the tax office."],
    ["Типовые декларации готовит ассистент, аудит переходит от выборки к проверке всего массива; заключение даёт человек.", "An assistant prepares standard returns and audit moves from sampling to checking everything; a person gives the opinion."],
    ["Аудитор с ИИ-проверкой всего массива", "Auditor with full-population AI testing"], null, [
      t("Типовые налоговые декларации", "Standard tax returns", "CR", 35, "1 2027:2 2031:3", "LLM AGT"),
      t("Налоговое планирование и структура сделок", "Tax planning and deal structuring", "CN", 20, "0 2029:1 2038:2", "LLM"),
      t("Аудит: выборка, тесты, аномалии", "Audit: sampling, tests, anomalies", "CR", 25, "1 2027:2", "ML AGT"),
      t("Заключение аудитора и спор с налоговой", "Audit opinion and tax disputes", "CN", 20, "0 2032:1", "LLM")]);

  A("mcomp", "BNK", "m3", 13, ["Комплаенс и отчётность регуляторам", "Compliance and regulatory reporting"], ["Комплаенс", "Compliance"], "522110; 541611", "13-1041",
    ["Следить за правилами, готовить отчётность, общаться с регулятором.", "Tracking the rules, preparing reports, dealing with the regulator."],
    ["Ассистенты отслеживают новые правила и собирают отчёты; решения по исключениям и разговор с регулятором остаются людям.", "Assistants track new rules and assemble reports; exceptions and the conversation with the regulator stay with people."],
    ["Офицер по ИИ-комплаенсу", "AI compliance officer"], null, [
      t("Отслеживание новых правил", "Tracking new rules", "CR", 25, "1 2027:2", "LLM AGT"),
      t("Подготовка регуляторной отчётности", "Preparing regulatory reports", "CR", 35, "1 2027:2 2031:3", "AGT"),
      t("Внутренний контроль и проверка политик", "Internal control and policy checks", "CR", 20, "1 2028:2", "ML LLM"),
      t("Взаимодействие с регулятором, решения об исключениях", "Dealing with the regulator, exception decisions", "CN", 20, "0 2032:1", "LLM")]);

  /* ===== Branch: repair (request to recycling). AI-suggested options, no product names. ===== */
  A("rtriage", "ELE", "r1", 1, ["Приём заявки и диагностика по описанию и фото", "Request intake and diagnosis from description and photos"], ["Заявка и диагноз", "Intake and diagnosis"], "811210; 811490", "43-4051; 49-9071",
    ["Понять, что сломалось, во что обойдётся и стоит ли чинить.", "Working out what is broken, what it will cost and whether it is worth fixing."],
    ["Ассистенты разбирают описание, фото и видео и предлагают версию неисправности; мастер подтверждает на месте.", "Assistants read the description, photos and video and suggest a fault; the technician confirms on site."],
    ["Диагност удалённого приёма", "Remote intake diagnostician"], null, [
      t("Описание проблемы по тексту, голосу, фото и видео", "Understanding the problem from text, voice, photos and video", "CR", 30, "1 2027:2 2031:3", "LLM CV"),
      t("Диагноз: причина и вероятная поломка", "Diagnosis: cause and likely fault", "CN", 30, "1 2028:2", "ML LLM"),
      t("Оценка стоимости и срока", "Estimating cost and time", "CR", 20, "1 2027:2 2032:3", "ML"),
      t("Разговор с клиентом: что чинить и стоит ли", "Talking with the customer: what to fix and whether it is worth it", "CN", 20, "0 2030:1", "LLM")]);

  A("rdisp", "HOM", "r1", 2, ["Диспетчеризация и маршрут мастера", "Dispatch and technician routing"], ["Диспетчер", "Dispatch"], "561790", "43-5032; 43-4051",
    ["Выбрать мастера, время и маршрут и предупредить клиента.", "Picking the technician, time and route and warning the customer."],
    ["Алгоритмы подбирают мастера по навыкам, району и наличию запчастей и строят маршрут дня.", "Algorithms match a technician by skills, area and parts availability and plan the day's route."],
    ["Координатор службы выездов", "Field-service coordinator"], null, [
      t("Подбор мастера по навыкам, району, запчастям", "Matching a technician by skills, area and parts", "CR", 35, "1 2027:2 2031:3", "ML AGT"),
      t("Маршрут и расписание на день", "Route and schedule for the day", "CR", 30, "2 2029:3", "ML"),
      t("Предупреждение клиента, перенос, жалобы", "Notifying the customer, rescheduling, complaints", "CR", 20, "1 2027:2 2032:3", "LLM AGT"),
      t("Срочные случаи: протечка, газ", "Urgent cases: leaks, gas", "CN", 15, "0 2029:1 2040:2", "LLM")]);

  A("rcar", "AUT", "r2", 3, ["Автомобиль: механика и кузов", "Car: mechanics and body"], ["Авто: механика и кузов", "Car mechanics and body"], "811111; 811121", "49-3023; 49-3021",
    ["Найти неисправность, заменить узлы, выправить кузов, покрасить.", "Finding the fault, replacing parts, straightening the body, painting."],
    ["Сканеры и данные автомобиля подсказывают причину, а разборка и кузовные работы остаются ручными.", "Scanners and vehicle data suggest the cause, while disassembly and body work stay manual."],
    ["Автомастер с цифровой диагностикой", "Technician with digital diagnostics"], null, [
      t("Диагностика по сканеру и данным автомобиля", "Diagnosis from the scanner and vehicle data", "CR", 25, "1 2027:2 2033:3", "ML IOT"),
      t("Разборка, замена узлов", "Disassembly, replacing parts", "PN", 30, "0 2038:1 2051:2", "ARM"),
      t("Кузовной ремонт и покраска", "Body repair and painting", "PN", 25, "0 2034:1 2046:2", "ARM CV"),
      t("Проверка, приёмка, разговор с владельцем", "Checking, handover, talking to the owner", "CN", 20, "0 2032:1", "LLM")]);

  A("rev", "AUT", "r2", 4, ["Электромобиль, батареи и бортовое ПО", "Electric cars, batteries and onboard software"], ["Электромобили", "Electric cars"], "811114; 811111", "49-3023; 49-2096",
    ["Диагностика батареи и электроники, обновление программ, замена силовых узлов.", "Diagnosing the battery and electronics, updating software, replacing power parts."],
    ["Многие неисправности лечатся обновлением по сети; работа с высоким напряжением требует допуска и рук.", "Many faults are cured by an over-the-air update; high-voltage work needs certification and hands."],
    ["Специалист по высоковольтным системам", "High-voltage systems specialist"], null, [
      t("Диагностика батареи и электроники по данным", "Diagnosing battery and electronics from data", "CR", 30, "1 2027:2 2034:3", "ML IOT"),
      t("Обновление и настройка бортового ПО по сети", "Updating and configuring onboard software over the air", "CR", 20, "1 2027:2 2031:3", "AGT"),
      t("Замена батарей и силовых узлов", "Replacing batteries and power parts", "PN", 30, "0 2036:1 2048:2", "ARM MOB"),
      t("Безопасность и допуск к высокому напряжению", "Safety and high-voltage authorization", "CN", 20, "0 2031:1", "LLM")]);

  A("rappl", "ELE", "r2", 5, ["Бытовая техника", "Household appliances"], ["Бытовая техника", "Appliances"], "811412", "49-9031",
    ["Починить стиральную машину, холодильник, плиту.", "Fixing a washing machine, fridge, oven."],
    ["Коды ошибок и инструкции в очках ускоряют диагностику; замена деталей остаётся ручной, и часто проще заменить прибор.", "Error codes and instructions in glasses speed up diagnosis; replacing parts stays manual, and it is often easier to replace the appliance."],
    ["Мастер по умной технике", "Smart-appliance technician"], null, [
      t("Поиск неисправности по коду и симптомам", "Finding the fault from a code and symptoms", "CR", 25, "1 2027:2 2033:3", "LLM ML"),
      t("Замена модулей и деталей", "Replacing modules and parts", "PN", 35, "0 2036:1 2048:2", "ARM"),
      t("Ремонт на уровне платы", "Board-level repair", "PN", 20, "0 2034:1 2046:2", "ARM CV"),
      t("Решение: чинить или заменить", "Decision: repair or replace", "CN", 20, "0 2030:1 2040:2", "LLM")]);

  A("rphone", "ELE", "r2", 6, ["Смартфоны, компьютеры, электроника", "Phones, computers and electronics"], ["Смартфоны и ПК", "Phones and PCs"], "811210", "49-2011; 49-2094",
    ["Заменить экран, батарею, разъём, восстановить данные.", "Replacing the screen, battery, connector, recovering data."],
    ["Программная диагностика и перенос данных автоматизированы; микроремонт платы остаётся тонкой ручной работой.", "Software diagnostics and data transfer are automated; board micro-repair stays delicate manual work."],
    ["Мастер по микроремонту", "Micro-repair technician"], null, [
      t("Программная диагностика и тесты", "Software diagnostics and tests", "CR", 25, "2 2029:3", "ML AGT"),
      t("Замена экрана, батареи, разъёма", "Replacing the screen, battery, connector", "PN", 30, "0 2034:1 2044:2", "ARM"),
      t("Пайка и микроремонт платы", "Soldering and board micro-repair", "PN", 25, "0 2036:1 2048:2", "ARM CV"),
      t("Перенос данных, настройка, восстановление", "Data transfer, setup, recovery", "CR", 20, "1 2027:2 2032:3", "LLM AGT")]);

  A("rhome", "HOM", "r2", 7, ["Ремонт жилья по вызову", "Home repair on call"], ["Ремонт жилья", "Home repair"], "561790; 238220", "49-9071; 47-2152",
    ["Течёт кран, не работает розетка, сломан замок: приехать и починить.", "A leaking tap, a dead socket, a broken lock: arriving and fixing it."],
    ["Оценка по фото и видео ускоряется, а работа в чужой квартире остаётся человеческой: каждый случай нестандартный.", "Estimating from photos and video speeds up, while work inside someone's home stays human: every case is different."],
    ["Мастер с AR-инструкцией", "Handyman with AR guidance"],
    ["Нестандартная физическая работа в неизвестной среде: цвет не выше второго уровня.", "Non-routine physical work in an unknown setting, so the level stays at 2 or below."], [
      t("Осмотр и оценка работ по фото и видео", "Inspecting and estimating from photos and video", "CR", 20, "1 2027:2 2033:3", "CV LLM"),
      t("Ремонт на месте: трубы, розетки, замки, мелочи", "On-site repair: pipes, sockets, locks, small jobs", "PN", 40, "0 2040:1 2051:2", "MOB ARM"),
      t("Общение с жильцом, доступ в квартиру, доверие", "Talking with the resident, access to the home, trust", "CN", 20, "0 2036:1", "LLM"),
      t("Оценка безопасности: газ, электрика", "Safety assessment: gas, electrics", "CN", 20, "0 2032:1", "CV")]);

  A("rroof", "HOM", "r2", 8, ["Кровля и фасад", "Roofs and facades"], ["Кровля и фасад", "Roof and facade"], "238160; 561790", "47-2181; 47-2141",
    ["Найти протечку, починить кровлю, помыть и покрасить фасад.", "Finding the leak, repairing the roof, washing and painting the facade."],
    ["Дроны осматривают крышу без лестницы; работа на высоте остаётся опасной и ручной.", "Drones inspect a roof without a ladder; work at height stays dangerous and manual."],
    ["Оператор дронов-инспекторов", "Inspection drone operator"], null, [
      t("Осмотр дроном и камерами", "Inspection with drones and cameras", "CR", 25, "1 2027:2 2031:3", "UAV CV"),
      t("Ремонт кровли и фасада на высоте", "Roof and facade repair at height", "PN", 40, "0 2038:1 2050:2", "ARM UAV"),
      t("Мойка и покраска фасадов", "Washing and painting facades", "PR", 15, "1 2030:2 2040:3", "UAV MOB"),
      t("Безопасность работ на высоте", "Safety of work at height", "CN", 20, "0 2030:1", "CV")]);

  A("rindus", "IND", "r2", 9, ["Промышленное оборудование", "Industrial machinery"], ["Оборудование", "Machinery"], "811310", "49-9041; 49-9044",
    ["Следить за состоянием станков и линий, находить отказ, менять узлы.", "Watching the condition of machines and lines, finding the failure, replacing parts."],
    ["Датчики предсказывают отказ заранее; сложные поломки и работа внутри машин остаются за мастером.", "Sensors predict failure ahead of time; complex breakdowns and work inside machines stay with the technician."],
    ["Инженер надёжности оборудования", "Equipment reliability engineer"], null, [
      t("Мониторинг состояния и прогноз отказов", "Condition monitoring and failure prediction", "CR", 30, "2 2029:3", "IOT ML"),
      t("Диагностика сложного отказа", "Diagnosing a complex failure", "CN", 25, "1 2028:2", "ML LLM"),
      t("Разборка, замена и настройка узлов", "Disassembly, replacement and adjustment of parts", "PN", 30, "0 2035:1 2048:2", "ARM MOB"),
      t("Безопасность, остановка линии, допуски", "Safety, line stoppage, permits", "CN", 15, "0 2030:1", "LLM")]);

  A("rar", "IND", "r3", 10, ["Удалённая помощь мастеру и обучение", "Remote assistance and technician training"], ["Помощь и обучение", "Assistance and training"], "811310; 611519", "49-1011; 25-3099",
    ["Подсказать мастеру, научить новых, вести документацию.", "Guiding the technician, training newcomers, keeping documentation."],
    ["Инструкции по конкретной модели видны прямо в очках, а удалённый эксперт смотрит глазами мастера.", "Instructions for the exact model appear right in glasses and a remote expert sees through the technician's eyes."],
    ["Удалённый эксперт по ремонту", "Remote repair expert"], null, [
      t("Инструкции по модели оборудования в очках", "Model-specific instructions in glasses", "CR", 30, "1 2027:2 2032:3", "LLM GEN"),
      t("Удалённый эксперт смотрит и подсказывает", "A remote expert watches and advises", "CN", 25, "1 2028:2", "LLM CV"),
      t("Обучение новых мастеров и допуск", "Training new technicians and certification", "CN", 25, "0 2029:1 2040:2", "SIM LLM"),
      t("Ремонтная документация и схемы", "Repair documentation and diagrams", "CR", 20, "1 2027:2 2031:3", "LLM")]);

  A("rparts", "PRT", "r3", 11, ["Запчасти: поиск, склад, доставка", "Parts: search, stock, delivery"], ["Запчасти", "Parts"], "4231; 4413", "41-2022; 43-5071",
    ["Найти нужную деталь, привезти мастеру, иногда напечатать.", "Finding the right part, getting it to the technician, sometimes printing it."],
    ["Подбор по модели и дефекту, склады-роботы и доставка дронами ускоряются; редкие детали требуют человека.", "Matching by model and defect, robot warehouses and drone delivery are accelerating; rare parts need a person."],
    ["Специалист по поиску редких запчастей", "Rare-parts sourcing specialist"], null, [
      t("Поиск и заказ запчасти по модели и дефекту", "Finding and ordering the part by model and defect", "CR", 30, "1 2027:2 2030:3", "ML AGT"),
      t("Склад и прогноз потребности", "Warehouse and demand forecasting", "CR", 25, "2 2029:3", "ML ARM"),
      t("Доставка запчасти до мастера", "Delivering the part to the technician", "PR", 25, "1 2029:2 2038:3", "AV MOB"),
      t("Редкая деталь: аналоги, 3D-печать", "A rare part: substitutes, 3D printing", "CN", 20, "0 2031:1 2040:2", "GEN ML")]);

  A("rright", "PRT", "r3", 12, ["Гарантия, право на ремонт и утилизация", "Warranty, right to repair and recycling"], ["Гарантия и утилизация", "Warranty and recycling"], "562920; 811490", "43-4051; 53-7081",
    ["Решить, кто платит, можно ли чинить самому и что делать с негодным.", "Deciding who pays, whether it may be repaired by anyone and what to do with the scrap."],
    ["Сортировка и разборка для переработки идут к автоматизации, а право на ремонт решают законы и договоры.", "Sorting and dismantling for recycling are moving to automation, while the right to repair is settled by laws and contracts."],
    ["Специалист по ремонтопригодности и переработке", "Repairability and recycling specialist"],
    ["Здесь решает не технология, а правила: доступ к запчастям и диагностике.", "Here rules decide rather than technology: access to parts and diagnostics."], [
      t("Проверка гарантии и обращений", "Checking warranty and claims", "CR", 30, "1 2027:2 2031:3", "AGT LLM"),
      t("Доступ к запчастям и диагностике: правила и споры", "Access to parts and diagnostics: rules and disputes", "CN", 25, "0", "LLM"),
      t("Сортировка и разборка для переработки", "Sorting and dismantling for recycling", "PR", 25, "1 2031:2", "ARM CV"),
      t("Решение: чинить, продать, утилизировать", "Decision: repair, sell, recycle", "CN", 20, "0 2030:1", "ML LLM")]);

  acts.forEach(a => {
    a.tasks.forEach((tk, i) => {
      tk.id = a.id + "_" + (i + 1);
      const p = tk.path.split(" ");
      tk.steps = [[0, +p[0]]];
      for (let k = 1; k < p.length; k++) { const [y, l] = p[k].split(":").map(Number); tk.steps.push([y, l]); }
    });
  });

  /* ---------- Calibration of the 2026 baseline to survey data ----------
     Source: Census Bureau BTOS, revised question "AI in any business function", Nov 2025 to Jan 2026 (CES-WP-26-25).
     [firm-weighted %, employment-weighted %]. Top-five firm values are quoted in the paper's text; the other values are read
     off its Figure 2 and are approximate (about 2 points). Sector 11 has no employment-weighted value (suppressed).
     "sw" is the Stack Overflow Developer Survey 2025: 79% of developers use AI tools. */
  H.BTOS = {
    "51": [38, 54], "54": [34, 45], "61": [31, 40], "52": [30, 41], "62": [21, 26], "56": [17, 22], "42": [14, 21], "22": [14, 29],
    "44-45": [13, 15], "31-33": [13, 18], "81": [10, 19], "23": [10, 17], "72": [8.5, 12], "21": [8, 12], "48-49": [8, 26], "11": [5.5, null], "sw": [78.5, null]
  };
  H.BTOS_NAMES = {
    "51": ["Информация", "Information"], "54": ["Профессиональные услуги", "Professional services"], "61": ["Образование", "Education"], "52": ["Финансы и страхование", "Finance and insurance"],
    "62": ["Здравоохранение", "Health care"], "56": ["Административные услуги и отходы", "Administrative and waste services"], "42": ["Оптовая торговля", "Wholesale trade"], "22": ["Коммунальные услуги", "Utilities"],
    "44-45": ["Розничная торговля", "Retail trade"], "31-33": ["Производство", "Manufacturing"], "81": ["Прочие услуги (включая ремонт)", "Other services (incl. repair)"], "23": ["Строительство", "Construction"],
    "72": ["Гостиницы и общепит", "Accommodation and food"], "21": ["Добыча", "Mining and oil and gas"], "48-49": ["Транспорт и склады", "Transportation and warehousing"], "11": ["Сельское хозяйство и рыболовство", "Agriculture and fishing"],
    "sw": ["Разработчики ПО (Stack Overflow)", "Software developers (Stack Overflow)"]
  };
  /* [firm value quoted in the paper's text, employment value quoted in the text]; everything else is read off the figure */
  H.BTOS_EXACT = { "51": [true, true], "54": [true, false], "61": [true, false], "52": [true, false], "sw": [true, false] };
  H.CAL = { pace: { slow: 3, base: 6, fast: 12 }, target: 50, from: 2026 }; /* pace: percentage points a year */
  const SEC = { SCI: "54", AGR: "11", MFG: "31-33", TRN: "48-49", RET: "44-45", FSV: "72", WST: "56", LVS: "11", VET: "54", MEA: "31-33", POU: "11", PVT: "54", PPR: "31-33", FSH: "11", AQU: "11", FPR: "42",
    SWD: "sw", MCH: "31-33", GAM: "51", EXT: "21", PWR: "22", ECN: "23", CHD: "54", SEM: "31-33", SME: "31-33", DSN: "54", BLD: "23", CIV: "23", TRD: "23", FAC: "56",
    AMB: "62", HOS: "62", CAR: "62", PHM: "31-33", K12: "61", HED: "61", OTH: "61", BNK: "52", SEC: "52", INS: "52", ACC: "54", AUT: "81", ELE: "81", IND: "81", HOM: "23", PRT: "42" };
  const AIK = ["LLM", "ML", "CV", "BIO", "GEN", "AGT", "SIM"];
  /* Years until a sector reaches the target share, for one pace scenario. At least one year for a sector
     still below the target: the 2026 picture is survey data and must not depend on the future pace. */
  H.calLag = (rate, scen) => rate >= H.CAL.target ? 0 : Math.max(1, Math.round((H.CAL.target - rate) / H.CAL.pace[scen]));
  H.INDUSTRIES.forEach(i => {
    const sec = SEC[i.id], v = H.BTOS[sec];
    if (!v) throw new Error("no BTOS sector for " + i.id);
    const vals = v.filter(x => x != null), rate = vals.reduce((p, c) => p + c, 0) / vals.length;
    i.cal = { sec, rate: Math.round(rate * 10) / 10 };
    Object.keys(H.CAL.pace).forEach(sc => {
      const lag = H.calLag(rate, sc);
      i.cal[sc] = { lag, half: Math.ceil(lag / 2), enter: H.CAL.from + lag };
    });
  });
  /* tk.steps: the original path (base scenario). tk.adj[scenario]: the path after the survey adjustment, in calendar
     years; missing when the rule does not touch the task. The scenario speed is applied to the original years first,
     the sector delay is added after that, so the pace is not counted twice. */
  acts.forEach(a => {
    const cal = H.indById[a.ind].cal;
    a.tasks.forEach(tk => {
      const s0 = tk.steps[0][1];
      tk.adj = {};
      if (s0 >= 2 || !tk.tech.some(k => AIK.includes(k))) return;
      Object.keys(H.CAL.pace).forEach(sc => {
        const c = cal[sc];
        if (!c.lag) return;
        let prev = H.CAL.from;
        const out = [[0, 0]];
        if (s0 === 1) { out.push([c.enter, 1]); prev = c.enter; }
        for (let k = 1; k < tk.steps.length; k++) {
          const own = H.CAL.from + Math.ceil((tk.steps[k][0] - H.CAL.from) / H.SCEN[sc] - 1e-9);
          const y = Math.max(own + c.half, prev + 1, c.enter); /* never before the sector itself gets there */
          out.push([y, tk.steps[k][1]]); prev = y;
        }
        tk.adj[sc] = out;
      });
    });
  });
  acts.forEach(a => (a.case = H.indById[a.ind].case));
  const caseIx = id => H.CASES.findIndex(c => c.id === id);
  acts.sort((a, b) => caseIx(a.case) - caseIx(b.case) || a.step - b.step);
  H.ACTS = acts;
  H.byId = Object.fromEntries(acts.map(a => [a.id, a]));
})();
