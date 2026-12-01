import { Language } from "@/providers/LanguageProvider";

export interface PlanetNode {
  id: string;
  name: string;
  role: string;
  category: string;
  headline: string;
  details: string[];
  description: string;
}

export interface LanguageItem {
  language: string;
  level: string;
}

export interface DownloadItem {
  label: string;
  file: string;
}

export interface ContactData {
  name: string;
  headline: string;
  location: string;
  contacts: {
    email: string;
    phone: string;
    telegram: string;
    github: string;
    linkedin: string;
  };
  languages: LanguageItem[];
  downloads: DownloadItem[];
}

export const solarSystemDataByLang: Record<Language, PlanetNode[]> = {
  en: [
    {
      id: "sun",
      name: "Sun",
      role: "Core Identity",
      category: "Identity & Profile",
      headline: "Humoyun Ruzimuratov",
      details: [
        "AI-Powered Fullstack Developer",
        "Tashkent, Uzbekistan",
        "Next.js, NestJS, AI Systems & Automation",
      ],
      description:
        "High-impact Fullstack Engineer specializing in scalable backend architectures, responsive user interfaces, and autonomous LLM-driven automation pipelines.",
    },
    {
      id: "mercury",
      name: "Mercury",
      role: "Education",
      category: "Computer Science & AI",
      headline: "Tashkent University of Information Technologies (TUIT)",
      details: [
        "B.S. in Artificial Intelligence & Computer Science (2023–2027)",
        "Data Structures, Advanced Algorithms & Discrete Mathematics",
        "Machine Learning Systems, Neural Networks & Computer Vision",
      ],
      description:
        "Rigorous Computer Science and Artificial Intelligence curriculum focused on core systems engineering, algorithmic problem solving, and modern AI architectures.",
    },
    {
      id: "venus",
      name: "Venus",
      role: "Bootcamps",
      category: "Intensive Training",
      headline: "Najot Ta'lim",
      details: [
        "Bootcamp FullStack: Node.js & React.js (2025–2026)",
        "Bootcamp Foundation: Python, C/C++, Algorithms & Problem Solving (2024–2025)",
      ],
      description:
        "Intensive hands-on engineering immersion spanning core algorithmic foundations to full-lifecycle modern web application development.",
    },
    {
      id: "earth",
      name: "Earth",
      role: "Frontend",
      category: "Frontend Architecture",
      headline: "Frontend Ecosystem & FSD",
      details: [
        "React 19, Next.js (App Router), Vue.js",
        "Feature-Sliced Design (FSD), TypeScript, Zustand",
        "Tailwind CSS, Framer Motion, 3D WebGL (Three.js)",
      ],
      description:
        "Architecting scalable, modular frontend applications using Feature-Sliced Design (FSD), fluid micro-animations, and high-performance WebGL graphics.",
    },
    {
      id: "mars",
      name: "Mars",
      role: "Core Backend",
      category: "Backend Architecture",
      headline: "Backend & Systems",
      details: [
        "Node.js, NestJS, TypeScript, Python (FastAPI)",
        "RESTful APIs, GraphQL, WebSocket, Microservices",
        "Event-Driven (RabbitMQ), Redis Caching, RBAC Guards",
      ],
      description:
        "Engineering resilient server-side APIs, zero-trust role-based access control (RBAC), and message-broker queues for high-concurrency systems.",
    },
    {
      id: "jupiter",
      name: "Jupiter",
      role: "AI & LLM",
      category: "Artificial Intelligence",
      headline: "AI Systems & Agents",
      details: [
        "LLM Architectures, OpenAI API, Prompt Engineering",
        "Autonomous AI Agents, RAG Pipelines & Semantic Search",
        "Intelligent Document Classification & Automation Workflows",
      ],
      description:
        "Embedding generative AI models, autonomous multi-agent systems, and production RAG pipelines into enterprise software architecture.",
    },
    {
      id: "saturn",
      name: "Saturn",
      role: "Data Engineering",
      category: "Data Mining & Storage",
      headline: "Data Core & Mining",
      details: [
        "PostgreSQL, MySQL, MongoDB, Vector DBs (pgvector)",
        "Data Mining, ETL Pipelines & Preprocessing (Pandas, NumPy)",
        "Prisma ORM, TypeORM, Index Tuning & Query Optimization",
      ],
      description:
        "Architecting relational & vector database schemas, data mining pipelines, and high-performance querying for AI systems and enterprise workloads.",
    },
    {
      id: "uranus",
      name: "Uranus",
      role: "DevOps & Cloud",
      category: "Cloud Infrastructure",
      headline: "DevOps & Environment",
      details: [
        "Linux (Ubuntu/Debian), Docker & Containerization",
        "Git, GitHub Actions, Automated CI/CD Pipelines",
        "AWS Cloud Services, Nginx, SSL & System Hardening",
      ],
      description:
        "Containerizing enterprise microservices, building resilient CI/CD deployment pipelines, and securing Linux production environments.",
    },
    {
      id: "neptune",
      name: "Neptune",
      role: "Experience & Awards",
      category: "Milestones",
      headline: "Experience & Honors",
      details: [
        "1st Place Winner — TUIT University AI Cup (1st Place in Artificial Intelligence)",
        "Social Media Group — Fullstack Intern (AI-recruiter bot, accelerated screening by ~40%)",
        "TechHub — Backend Intern (NestJS, RBAC guards, voice command integration)",
      ],
      description:
        "Production-proven teamwork and competitive excellence, capped by 1st place in the TUIT University AI Cup for advanced artificial intelligence architecture.",
    },
  ],

  uz: [
    {
      id: "sun",
      name: "Quyosh",
      role: "Asosiy Shaxsiyat",
      category: "Shaxsiyat va Profil",
      headline: "Humoyun Ro'zimurotov",
      details: [
        "AI-Powered Fullstack Dasturchi",
        "Toshkent, O'zbekiston",
        "Next.js, NestJS, AI Tizimlari va Avtomatlashtirish",
      ],
      description:
        "Masshtablanuvchi backend arxitekturasi, tezkor foydalanuvchi interfeyslari hamda mustaqil LLM avtomatlashtirish tizimlariga ixtisoslashgan tajribali Fullstack muhandisi.",
    },
    {
      id: "mercury",
      name: "Merkuriy",
      role: "Ta'lim",
      category: "Kompyuter Fanlari va AI",
      headline: "Toshkent Axborot Texnologiyalari Universiteti (TATU)",
      details: [
        "Sun'iy Intellekt va Kompyuter Fanlari bakalavriati (2023–2027)",
        "Ma'lumotlar tuzilmalari, murakkab algoritmlar va diskret matematika",
        "Mashinali o'rganish, neyron tarmoqlar va intellektual tizimlar",
      ],
      description:
        "Tizimli kompyuter injiniringi, murakkab algoritmik yechimlar va zamonaviy Sun'iy Intellekt arxitekturalariga qaratilgan fundamental akademik ta'lim.",
    },
    {
      id: "venus",
      name: "Venera",
      role: "Butkemplar",
      category: "Intensiv Amaliyot",
      headline: "Najot Ta'lim",
      details: [
        "Bootcamp FullStack: Node.js & React.js (2025–2026)",
        "Bootcamp Foundation: Python, C/C++, Algoritmlar va Masala yechish (2024–2025)",
      ],
      description:
        "Kuchli algoritmik poydevordan tortib to'liq hayotiy siklga ega zamonaviy veb-ilovalarni yaratishgacha bo'lgan intensiv amaliy muhandislik tajribasi.",
    },
    {
      id: "earth",
      name: "Yer",
      role: "Frontend",
      category: "Frontend Arxitekturasi",
      headline: "Frontend Ekotizimi va FSD",
      details: [
        "React 19, Next.js (App Router), Vue.js",
        "Feature-Sliced Design (FSD), TypeScript, Zustand",
        "Tailwind CSS, Framer Motion, 3D WebGL (Three.js)",
      ],
      description:
        "Feature-Sliced Design (FSD) modulli arxitekturasi, silliq Framer Motion animatsiyalari va Three.js WebGL grafikasi orqali interfeyslarni loyihalash.",
    },
    {
      id: "mars",
      name: "Mars",
      role: "Asosiy Backend",
      category: "Backend Arxitekturasi",
      headline: "Backend va Tizimlar",
      details: [
        "Node.js, NestJS, TypeScript, Python (FastAPI)",
        "RESTful API, GraphQL, WebSocket, Mikroxizmatlar",
        "Event-Driven (RabbitMQ), Redis kesh, RBAC himoyasi",
      ],
      description:
        "Yuqori yuklamali tizimlar uchun chidamli server API'lari, nol-ishonchli rolli xavfsizlik (RBAC) va xabarlar navbatini (message broker) loyihalash.",
    },
    {
      id: "jupiter",
      name: "Yupiter",
      role: "AI va LLM",
      category: "Sun'iy Intellekt",
      headline: "AI Tizimlari va Agentlar",
      details: [
        "LLM Arxitekturalari, OpenAI API, Prompt Engineering",
        "Avtonom AI Agentlar, RAG tizimlari va Semantik qidiruv",
        "Aqlli hujjat tasnifi va avtomatlashtirilgan ish oqimlari",
      ],
      description:
        "Generativ AI modellari, avtonom ko'p agentli tizimlar va korporativ RAG konveyerlarini ishlab chiqarish dasturiy ta'minotiga joriy etish.",
    },
    {
      id: "saturn",
      name: "Saturn",
      role: "Ma'lumotlar Muhandisligi",
      category: "Data Mining va DB",
      headline: "Ma'lumotlar Yadrosi & Mining",
      details: [
        "PostgreSQL, MySQL, MongoDB, Vektorli DB (pgvector)",
        "Data Mining, ETL konveyerlari va tahlil (Pandas, NumPy)",
        "Prisma ORM, TypeORM, Indekslash va So'rovlar optimallashtirish",
      ],
      description:
        "Sun'iy intellekt va korporativ tizimlar uchun relyatsion hamda vektorli bazalar, data mining va ma'lumotlarni qayta ishlash (ETL) arxitekturasini loyihalash.",
    },
    {
      id: "uranus",
      name: "Uran",
      role: "DevOps va Bulut",
      category: "Bulutli Infratuzilma",
      headline: "DevOps va Muhit",
      details: [
        "Linux (Ubuntu/Debian), Docker va Konteynerlash",
        "Git, GitHub Actions, Avtomatlashtirilgan CI/CD quvurlari",
        "AWS Bulut Xizmatlari, Nginx, SSL va Tizim xavfsizligi",
      ],
      description:
        "Korporativ mikroxizmatlarni konteynerlash, ishonchli CI/CD deployment quvurlarini qurish va Linux server muhitini himoyalash.",
    },
    {
      id: "neptune",
      name: "Neptun",
      role: "Tajriba va Yutuqlar",
      category: "Bosqichlar",
      headline: "Tajriba va Sovrinlar",
      details: [
        "1-o'rin G'olibi — TATU Universitet Kubogi (Sun'iy Intellekt bo'yicha 1-o'rin)",
        "Social Media Group — Fullstack Amaliyotchi (AI-rekruter bot, saralashni ~40% ga tezlashtirdi)",
        "TechHub — Backend Amaliyotchi (NestJS, RBAC tizimi, ovozli buyruqlar integratsiyasi)",
      ],
      description:
        "TATU Universitet Kubogida Sun'iy Intellekt yo'nalishi bo'yicha 1-o'rin g'olibligi hamda real ishlab chiqarishda sinalgan samarali jamoaviy muhandislik faoliyati.",
    },
  ],

  ru: [
    {
      id: "sun",
      name: "Солнце",
      role: "Главный Профиль",
      category: "Идентичность и Профиль",
      headline: "Хумоюн Рузимуратов",
      details: [
        "AI-Powered Fullstack Разработчик",
        "Ташкент, Узбекистан",
        "Next.js, NestJS, Системы ИИ и Автоматизация",
      ],
      description:
        "Fullstack-инженер, специализирующийся на масштабируемых бэкенд-архитектурах, современных интерфейсах и автономных пайплайнах автоматизации на базе LLM.",
    },
    {
      id: "mercury",
      name: "Меркурий",
      role: "Образование",
      category: "Компьютерные Науки и ИИ",
      headline: "Ташкентский Университет Информационных Технологий (ТУИТ)",
      details: [
        "Бакалавр: Искусственный Интеллект и Компьютерные Науки (2023–2027)",
        "Структуры данных, алгоритмы и дискретная математика",
        "Системы машинного обучения, нейросети и прикладной ИИ",
      ],
      description:
        "Фундаментальное инженерное образование в области компьютерных наук с углубленным изучением алгоритмов, системного анализа и архитектуры искусственного интеллекта.",
    },
    {
      id: "venus",
      name: "Венера",
      role: "Буткемпы",
      category: "Интенсивная Подготовка",
      headline: "Najot Ta'lim",
      details: [
        "Bootcamp FullStack: Node.js & React.js (2025–2026)",
        "Bootcamp Foundation: Python, C/C++, Алгоритмы и решение задач (2024–2025)",
      ],
      description:
        "Интенсивная практическая подготовка от фундаментальных алгоритмов до полного жизненного цикла разработки современных веб-приложений.",
    },
    {
      id: "earth",
      name: "Земля",
      role: "Фронтенд",
      category: "Архитектура Фронтенда",
      headline: "Экосистема Фронтенда и FSD",
      details: [
        "React 19, Next.js (App Router), Vue.js",
        "Feature-Sliced Design (FSD), TypeScript, Zustand",
        "Tailwind CSS, Framer Motion, 3D WebGL (Three.js)",
      ],
      description:
        "Проектирование масштабируемых интерфейсов на базе Feature-Sliced Design (FSD), микроанимаций Framer Motion и Three.js WebGL.",
    },
    {
      id: "mars",
      name: "Марс",
      role: "Основной Бэкенд",
      category: "Архитектура Бэкенда",
      headline: "Бэкенд и Системы",
      details: [
        "Node.js, NestJS, TypeScript, Python (FastAPI)",
        "RESTful API, GraphQL, WebSocket, Микросервисы",
        "Event-Driven (RabbitMQ), Redis кэш, RBAC Guards",
      ],
      description:
        "Разработка отказоустойчивых серверных API, ролевой системы безопасности (RBAC) и очередей сообщений для высоконагруженных систем.",
    },
    {
      id: "jupiter",
      name: "Юпитер",
      role: "ИИ и LLM",
      category: "Искусственный Интеллект",
      headline: "Системы ИИ и Агенты",
      details: [
        "Архитектура LLM, OpenAI API, Prompt Engineering",
        "Автономные ИИ-агенты, RAG-пайплайны и семантический поиск",
        "Интеллектуальная обработка документов и автоматизация",
      ],
      description:
        "Внедрение генеративных моделей ИИ, мультиагентных систем и продакшен RAG-пайплайнов в корпоративную архитектуру.",
    },
    {
      id: "saturn",
      name: "Сатурн",
      role: "Инженерия Данных",
      category: "Data Mining и СУБД",
      headline: "Ядро Данных и Data Mining",
      details: [
        "PostgreSQL, MySQL, MongoDB, Векторные БД (pgvector)",
        "Data Mining, ETL-пайплайны и обработка данных (Pandas, NumPy)",
        "Prisma ORM, TypeORM, Индексация и Оптимизация запросов",
      ],
      description:
        "Проектирование реляционных и векторных баз данных, пайплайнов data mining (ETL) и высокопроизводительных схем для ИИ-систем.",
    },
    {
      id: "uranus",
      name: "Уран",
      role: "DevOps и Облако",
      category: "Облачная Инфраструктура",
      headline: "DevOps и Окружение",
      details: [
        "Linux (Ubuntu/Debian), Docker и контейнеризация",
        "Git, GitHub Actions, Автоматизированные пайплайны CI/CD",
        "Облачные сервисы AWS, Nginx, SSL и безопасность систем",
      ],
      description:
        "Контейнеризация микросервисов с Docker, автоматизация пайплайнов CI/CD и развертывание надежного окружения на базе Linux.",
    },
    {
      id: "neptune",
      name: "Нептун",
      role: "Опыт и Награды",
      category: "Достижения",
      headline: "Опыт и Достижения",
      details: [
        "1-е место — Университетский Кубок ТУИТ по Искусственному Интеллекту",
        "Social Media Group — Fullstack-стажер (AI-бот рекрутер, ускорение отбора на ~40%)",
        "TechHub — Backend-стажер (NestJS, RBAC-защита, голосовые команды)",
      ],
      description:
        "1-е место на Университетском Кубке ТУИТ по искусственному интеллекту и проверенный в продакшене командный инженерный опыт.",
    },
  ],
};

export const contactDataByLang: Record<Language, ContactData> = {
  en: {
    name: "Humoyun Ruzimuratov",
    headline: "Senior Fullstack & AI Systems Engineer",
    location: "Tashkent, Uzbekistan",
    contacts: {
      email: "one.humoyun@gmail.com",
      phone: "+998 77 114 74 07",
      telegram: "https://t.me/vorlun",
      github: "https://github.com/vorlun",
      linkedin: "https://linkedin.com/in/humoyun-vorlun",
    },
    languages: [
      { language: "Uzbek", level: "Native" },
      { language: "Russian", level: "Conversational (B1)" },
      { language: "English", level: "Technical / Elementary (A2)" },
    ],
    downloads: [
      { label: "Download ATS Resume", file: "/cv_ats.pdf" },
      { label: "Download Full Resume", file: "/cv-fs.pdf" },
    ],
  },

  uz: {
    name: "Humoyun Ro'zimurotov",
    headline: "Senior Fullstack & AI Tizimlar Muhandisi",
    location: "Toshkent, O'zbekiston",
    contacts: {
      email: "one.humoyun@gmail.com",
      phone: "+998 77 114 74 07",
      telegram: "https://t.me/vorlun",
      github: "https://github.com/vorlun",
      linkedin: "https://linkedin.com/in/humoyun-vorlun",
    },
    languages: [
      { language: "O'zbekcha", level: "Ona tili" },
      { language: "Ruscha", level: "Erkin so'zlashuv (B1)" },
      { language: "Inglizcha", level: "Texnik / Boshlang'ich (A2)" },
    ],
    downloads: [
      { label: "ATS Rezyumeni yuklab olish", file: "/cv_ats.pdf" },
      { label: "To'liq Rezyumeni yuklab olish", file: "/cv-fs.pdf" },
    ],
  },

  ru: {
    name: "Хумоюн Рузимуратов",
    headline: "Senior Fullstack & AI Systems Engineer",
    location: "Ташкент, Узбекистан",
    contacts: {
      email: "one.humoyun@gmail.com",
      phone: "+998 77 114 74 07",
      telegram: "https://t.me/vorlun",
      github: "https://github.com/vorlun",
      linkedin: "https://linkedin.com/in/humoyun-vorlun",
    },
    languages: [
      { language: "Узбекский", level: "Родной" },
      { language: "Русский", level: "Разговорный (B1)" },
      { language: "Английский", level: "Технический / Базовый (A2)" },
    ],
    downloads: [
      { label: "Скачать ATS Резюме", file: "/cv_ats.pdf" },
      { label: "Скачать Полное Резюме", file: "/cv-fs.pdf" },
    ],
  },
};

export const getSolarSystemData = (lang: Language): PlanetNode[] => {
  return solarSystemDataByLang[lang] || solarSystemDataByLang.en;
};

export const getContactData = (lang: Language): ContactData => {
  return contactDataByLang[lang] || contactDataByLang.en;
};

// Default export for backward compatibility
export const solarSystemData: PlanetNode[] = solarSystemDataByLang.en;
export const contactData: ContactData = contactDataByLang.en;
