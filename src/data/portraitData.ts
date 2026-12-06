export interface ChapterMeta {
  id: string;
  num: string;
  concept: string;
  title: string;
  theoryAnchor: string;
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'individ',
    num: '01',
    concept: 'Индивид',
    title: 'Биологическая природа',
    theoryAnchor:
      'Единичный представитель вида Homo sapiens — природная и нейробиологическая платформа, на которой строится вся личность.',
  },
  {
    id: 'individuality',
    num: '02',
    concept: 'Индивидуальность',
    title: 'Уникальный синтез',
    theoryAnchor:
      'Неповторимое сочетание характера, когнитивных привычек и творческого языка, отличающее человека в мире.',
  },
  {
    id: 'personality',
    num: '03',
    concept: 'Личность',
    title: 'Социальные роли и вклад',
    theoryAnchor:
      'Человек как субъект общественных отношений, осознанной ответственности и созидательного действия.',
  },
  {
    id: 'temperament',
    num: '04',
    concept: 'Темперамент',
    title: 'Внутренний двигатель',
    theoryAnchor:
      'Устойчивая динамика нервной системы, определяющая скорость реакций, глубину фокуса и баланс энергии.',
  },
  {
    id: 'values',
    num: '05',
    concept: 'Ценности',
    title: 'Внутренний компас',
    theoryAnchor:
      'Фундаментальные жизненные ориентиры, задающие траекторию решений, границ и личного роста.',
  },
  {
    id: 'activity',
    num: '06',
    concept: 'Деятельность',
    title: 'Практика по схеме',
    theoryAnchor:
      'Целенаправленное преобразование замысла в реальный продукт через мотив, цель, средства и результат.',
  },
  {
    id: 'worldview',
    num: '07',
    concept: 'Мировоззрение',
    title: 'Оптика реальности',
    theoryAnchor:
      'Целостная система взглядов на устройство мира, роль разума и логику собственных поступков.',
  },
  {
    id: 'spiritual-culture',
    num: '08',
    concept: 'Духовная культура',
    title: 'Внутреннее богатство',
    theoryAnchor:
      'Нравственные принципы, культура самообразования и интеллектуальная среда, питающая сознание.',
  },
  {
    id: 'art',
    num: '09',
    concept: 'Искусство',
    title: 'Эстетика и артефакты',
    theoryAnchor:
      'Образное осмысление действительности через звук, геометрию, графику и интерактивные формы.',
  },
  {
    id: 'science-education',
    num: '10',
    concept: 'Наука и образование',
    title: 'Интеллект и траектория',
    theoryAnchor:
      'Системное научное знание и образовательный вектор, превращающие идеи в мастерство.',
  },
  {
    id: 'subculture',
    num: '11',
    concept: 'Субкультура',
    title: 'Культурная среда',
    theoryAnchor:
      'Созидательное цифровое инди-сообщество со своим языком, инструментами и культурой авторства.',
  },
];

export const HERO_STATS = [
  { label: 'Практика дизайна', value: 7, suffix: '+', note: 'Лет в Figma, Photoshop и типографике' },
  { label: 'Визуальный архив', value: 300, suffix: '+', note: 'Графических работ и интерфейсов' },
  { label: 'Саунд-каталог', value: 150, suffix: '+', note: 'Авторских треков и саунд-дизайна' },
  { label: 'Вектора синтеза', value: 4, suffix: '', note: 'Дизайн, звук, код и психология' },
];

export interface PortfolioArtwork {
  id: string;
  title: string;
  category: string;
  src: string;
}

export const PORTFOLIO_ARTWORKS: PortfolioArtwork[] = [
  {
    id: 'cloudly',
    title: 'CLOUDLY',
    category: 'Цифровая графика · Кибер-эстетика',
    src: 'https://simonflows.github.io/%D0%94%D0%B8%D0%B7%D0%B0%D0%B9%D0%BD/photo_2026-11-15_21-51-16.jpg',
  },
  {
    id: 'stability',
    title: 'STABILITY',
    category: 'Типографика и композиция',
    src: 'https://simonflows.github.io/%D0%94%D0%B8%D0%B7%D0%B0%D0%B9%D0%BD/photo_2026-11-15_21-52-31.jpg',
  },
  {
    id: 'peroxide',
    title: 'PEROXIDE',
    category: 'Архитектурный постер',
    src: 'https://simonflows.github.io/%D0%94%D0%B8%D0%B7%D0%B0%D0%B9%D0%BD/photo_2026-11-15_21-53-23.jpg',
  },
  {
    id: 'illumination',
    title: 'ILLUMINATION',
    category: 'Кинетический свет',
    src: 'https://simonflows.github.io/%D0%94%D0%B8%D0%B7%D0%B0%D0%B9%D0%BD/photo_2026-11-15_21-52-45.jpg',
  },
  {
    id: 'product',
    title: 'PRODUCT',
    category: 'Концептуальный минимализм',
    src: 'https://simonflows.github.io/%D0%94%D0%B8%D0%B7%D0%B0%D0%B9%D0%BD/photo_2026-11-15_21-49-14.jpg',
  },
  {
    id: 'vision',
    title: 'VISION',
    category: 'Пиксель и форма',
    src: 'https://simonflows.github.io/%D0%94%D0%B8%D0%B7%D0%B0%D0%B9%D0%BD/photo_2026-11-15_21-49-16.jpg',
  },
  {
    id: 'alive',
    title: 'БУДЬ ЖИВЫМ',
    category: 'Коллаж и фактура',
    src: 'https://simonflows.github.io/%D0%94%D0%B8%D0%B7%D0%B0%D0%B9%D0%BD/photo_2026-11-15_21-50-49.jpg',
  },
  {
    id: 'aqua-marine',
    title: 'AQUA MARINE',
    category: 'Архитектура и хром',
    src: 'https://simonflows.github.io/%D0%94%D0%B8%D0%B7%D0%B0%D0%B9%D0%BD/photo_2026-11-15_21-53-58.jpg',
  },
];

export interface PortfolioCase {
  id: string;
  title: string;
  tag: string;
  summary: string;
  image: string;
  url: string;
}

export const PORTFOLIO_CASES: PortfolioCase[] = [
  {
    id: 'midis-prompt',
    title: 'MIDiS Prompt Builder',
    tag: 'Interactive EdTech App',
    summary: 'Интерактивный конструктор учебных промптов для студентов МИДиС.',
    image: 'https://simonflows.github.io/%D0%9F%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D1%8B/midis-prompt.png',
    url: 'https://simonflows.github.io/midis-prompt-builder/',
  },
  {
    id: 'ai-labor',
    title: 'AI & Labor Market',
    tag: 'Interactive Data Research',
    summary: 'Веб-исследование о трансформации профессий в эпоху ИИ.',
    image: 'https://simonflows.github.io/%D0%9F%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D1%8B/ai-labor.png',
    url: 'https://simonflows.github.io/ai-labor-market/',
  },
  {
    id: 'ostrovsky',
    title: 'Мир А. Н. Островского',
    tag: 'Cultural Interactive Guide',
    summary: 'Культурологический гид по драматургии и России XIX века.',
    image: 'https://simonflows.github.io/%D0%9F%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D1%8B/ostrovsky.png',
    url: 'https://simonflows.github.io/ostrovsky',
  },
];

export interface ActivitySchemaItem {
  id: string;
  tabLabel: string;
  kind: string;
  subject: string;
  object: string;
  motive: string;
  goal: string;
  means: string;
  actions: string;
  result: string;
}

export const ACTIVITY_SCHEMAS: ActivitySchemaItem[] = [
  {
    id: 'creative',
    tabLabel: 'Творческая',
    kind: 'Музыкальный продакшн и саунд-дизайн',
    subject: 'Семён Мельников — композитор',
    object: 'Звук, ритм, тембр и атмосфера',
    motive: 'Перевод внутренних идей в чистую звуковую форму',
    goal: 'Создавать цельные треки и концептуальные альбомы',
    means: 'FL Studio, Reaper, живая гитара, синтез',
    actions: 'Аранжировка, саунд-дизайн, сведение и мастеринг',
    result: '150+ авторских треков и альбом Duality',
  },
  {
    id: 'design',
    tabLabel: 'Проектная',
    kind: 'UX/UI, веб-дизайн и графика',
    subject: 'Семён Мельников — дизайнер',
    object: 'Цифровая среда и визуальный порядок',
    motive: 'Стремление к эстетике, ясности и выразительности',
    goal: 'Проектировать стильные и быстрые интерфейсы',
    means: 'Figma, Photoshop, сетки и типографика',
    actions: 'Прототипирование, дизайн-системы, постеры',
    result: '300+ графических работ и интерактивные веб-проекты',
  },
  {
    id: 'engineering',
    tabLabel: 'Инженерная',
    kind: 'Программирование и генеративный код',
    subject: 'Семён Мельников — разработчик',
    object: 'Алгоритмы, нодовые графы и веб',
    motive: 'Создание собственных инструментов вместо шаблонов',
    goal: 'Разрабатывать генеративные движки и веб-сервисы',
    means: 'Python, PyQt6, TypeScript, React, Canvas',
    actions: 'Проектирование архитектуры, код, оптимизация',
    result: 'Собственный open-source визуальный движок и веб-лаборатории',
  },
  {
    id: 'learning',
    tabLabel: 'Учебная',
    kind: 'МИДиС и системное саморазвитие',
    subject: 'Семён Мельников — студент',
    object: 'Гуманитарные и технологические знания',
    motive: 'Интерес к устройству систем и рост мастерства',
    goal: 'Соединять теорию с реальной проектной практикой',
    means: 'Программа МИДиС, база знаний Obsidian (Zettelkasten)',
    actions: 'Анализ, синтез идей, проверка на практике',
    result: 'Цельная система знаний и уверенный профессиональный вектор',
  },
];

export const TEMPERAMENT_METRICS = [
  { label: 'Воображение и образный синтез', value: 94 },
  { label: 'Системный интеллект', value: 94 },
  { label: 'Осторожность и расчёт', value: 87 },
  { label: 'Эмоциональная устойчивость', value: 86 },
  { label: 'Самоэффективность', value: 81 },
  { label: 'Открытость новому опыту', value: 80 },
];

export const ROADMAP_STEPS = [
  {
    period: '2026–2027',
    course: '1 курс',
    stage: 'Фундамент',
    summary: 'База в МИДиС, дисциплина режима и портфолио первого уровня.',
  },
  {
    period: '2027–2028',
    course: '2 курс',
    stage: 'Практика',
    summary: 'Реальные проекты на стыке UX/UI, генеративной графики и разработки.',
  },
  {
    period: '2028–2029',
    course: '3 курс',
    stage: 'Масштаб',
    summary: 'Аудиовизуальные инсталляции, WebGL и международные публикации.',
  },
  {
    period: '2029–2030',
    course: '4 курс',
    stage: 'Автономия',
    summary: 'Дипломный проект и собственная студия дизайна и технологий.',
  },
];

/* --------------------------------------------------------------------------
 * Integrated Psychological Analysis Data (MBTI + Big Five + Eysenck 2D)
 * -------------------------------------------------------------------------- */

export const MBTI_PROFILE = {
  code: 'INFP × INTJ',
  ratio: '50 / 50',
  headline: 'Тонко чувствующий творец и холодный системный стратег в одном контуре',
  axes: [
    { label: 'Интроверсия (I)', left: 'I', right: 'E', score: 75, note: 'Автономное ядро' },
    { label: 'Интуиция (N)', left: 'N', right: 'S', score: 88, note: 'Абстрактные модели' },
    { label: 'Баланс (F / T)', left: 'F', right: 'T', score: 50, note: 'Эстетика × Логика' },
    { label: 'Баланс (P / J)', left: 'P', right: 'J', score: 50, note: 'Свобода × Система' },
  ],
  poles: [
    {
      name: 'Приёмник — INFP (Творец и Эстет)',
      points: [
        'Воображение 94% и художественный вкус 81% — восприятие мира через форму, звук и смысл',
        'Глубокое проживание эмоций и верность личным идеалам без подстройки под моду',
        'Тонкая чувствительность к атмосфере, композиции и искренности людей',
      ],
    },
    {
      name: 'Процессор — INTJ (Стратег и Архитектор)',
      points: [
        'Системный интеллект 94% и расчётливость 87% — отсечение шума и хаоса',
        'Самоэффективность 81% — уверенная опора на собственный ресурс и план',
        'Многоуровневое планирование (Obsidian PKM, алгоритмы, траектория 2026–2030)',
      ],
    },
  ],
};

export interface BigFiveFactor {
  id: string;
  name: string;
  score: number;
  summary: string;
  facets: { name: string; value: number }[];
}

export const BIG_FIVE_FACTORS: BigFiveFactor[] = [
  {
    id: 'openness',
    name: 'Открытость опыту',
    score: 80,
    summary:
      'Высокая потребность мозга в сложных абстрактных задачах, искусстве и нестандартных связях между дизайном, звуком и кодом.',
    facets: [
      { name: 'Воображение', value: 94 },
      { name: 'Интеллект (Need for Cognition)', value: 94 },
      { name: 'Художественные интересы', value: 81 },
      { name: 'Эмоциональная глубина', value: 81 },
    ],
  },
  {
    id: 'conscientiousness',
    name: 'Добросовестность',
    score: 66,
    summary:
      'Стратегическая точность и осторожность в собственных проектах при неприятии бессмысленной формальной рутины.',
    facets: [
      { name: 'Осторожность и расчёт', value: 87 },
      { name: 'Самоэффективность', value: 81 },
      { name: 'Самодисциплина', value: 69 },
      { name: 'Аккуратность', value: 56 },
    ],
  },
  {
    id: 'agreeableness',
    name: 'Доброжелательность',
    score: 47,
    summary:
      'Прагматичная дипломатия: готовность к равному партнёрству при высокой избирательности к доверию.',
    facets: [
      { name: 'Сотрудничество', value: 75 },
      { name: 'Альтруизм', value: 56 },
      { name: 'Сочувствие', value: 50 },
      { name: 'Избирательность доверия', value: 81 },
    ],
  },
  {
    id: 'extraversion',
    name: 'Экстраверсия',
    score: 45,
    summary:
      'Уверенное интровертное ядро: не тянет к шумной толпе, но свободно держит инициативу в деле.',
    facets: [
      { name: 'Напористость', value: 62 },
      { name: 'Жизнерадостность', value: 62 },
      { name: 'Дружелюбность', value: 50 },
      { name: 'Комфорт вне толпы', value: 81 },
    ],
  },
  {
    id: 'stability',
    name: 'Эмоциональная стабильность',
    score: 64,
    summary:
      'Низкий нейротизм (36%): высокий иммунитет к панике, минимальная вспыльчивость и спокойный самоконтроль.',
    facets: [
      { name: 'Иммунитет к гневу', value: 94 },
      { name: 'Спокойствие без тревоги', value: 69 },
      { name: 'Стрессоустойчивость', value: 63 },
      { name: 'Рефлексия и самосознание', value: 50 },
    ],
  },
];

export interface EysenckQuadrant {
  id: 'phlegmatic' | 'melancholic' | 'choleric' | 'sanguine';
  label: string;
  tag: string;
  description: string;
}

export const EYSENCK_QUADRANTS: EysenckQuadrant[] = [
  {
    id: 'phlegmatic',
    label: 'Флегматик',
    tag: 'ВАШ СЕКТОР · 6/24 × 6/24',
    description:
      'Сильная, уравновешенная, инертная нервная система: глубокая концентрация, невозмутимость в кризис и устойчивый длинный темп работы.',
  },
  {
    id: 'melancholic',
    label: 'Меланхолик',
    tag: 'Интроверсия + чувствительность',
    description:
      'Высокая сензитивность к оттенкам эмоций и быстрая утомляемость от резких внешних перегрузок.',
  },
  {
    id: 'choleric',
    label: 'Холерик',
    tag: 'Экстраверсия + возбудимость',
    description:
      'Импульсивная взрывная энергия, высокая скорость реакций и склонность к резким эмоциональным всплескам.',
  },
  {
    id: 'sanguine',
    label: 'Сангвиник',
    tag: 'Экстраверсия + стабильность',
    description:
      'Лёгкая переключаемость, высокая социальная активность и постоянный поиск ярких внешних впечатлений.',
  },
];

export const PSYCH_TRAITS = [
  {
    code: '01',
    title: 'Автономное ядро',
    text: 'Главное пространство — внутри собственных идей. Тишина нужна для сборки сложных систем и смыслов.',
  },
  {
    code: '02',
    title: 'Суверенитет и границы',
    text: 'Спокойная дипломатия в обычном диалоге и принципиальная независимость от чужого давления.',
  },
  {
    code: '03',
    title: 'Аналитический радар',
    text: 'Быстрое считывание несостыковок, фальши и слабых мест ещё на стадии замысла.',
  },
  {
    code: '04',
    title: 'Циклы гиперфокуса',
    text: 'Накопление наблюдений сменяется мощным творческим рывком, когда проект собирается целиком.',
  },
];
