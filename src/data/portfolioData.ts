import type { LocalizedText } from '@/composables/useLocale';
import type {
  Project,
  SkillGroup,
  SkillMetricCard,
  ExperienceItem,
  NavItem,
  ServiceItem,
  ReasonItem,
  ProcessStep,
} from '@/types/portfolio';

export const NAVIGATION_ITEMS: readonly NavItem[] = [
  { label: { km: 'សំណួរ', en: 'Q&A' }, href: '#about' },
  { label: { km: 'សេវាកម្ម', en: 'Services' }, href: '#services' },
  { label: { km: 'ជំនាញ', en: 'Skills' }, href: '#skills' },
  { label: { km: 'ស្នាដៃ', en: 'Projects' }, href: '#projects' },
  { label: { km: 'បទពិសោធន៍', en: 'Experience' }, href: '#experience' },
  { label: { km: 'ទំនាក់ទំនង', en: 'Contact' }, href: '#contact' },
] as const;

export const HERO_CONTENT = {
  name: 'Try Sereyvichea',
  khmerName: 'ទ្រី សេរីវិជ្ជា',
  eyebrow: {
    km: 'ទទួលធ្វើវេបសាយ និងប្រព័ន្ធ',
    en: 'Available for Web & System Engineering',
  },
  headlineLines: {
    km: ['បង្កើតវេបសាយ', 'និងប្រព័ន្ធទំនើប', 'លឿន ហើយប្រើបានយូរ'],
    en: ['Building clean web apps', 'and reliable systems', 'for real-world use'],
  },
  roleTitle: {
    km: 'Full-Stack Developer',
    en: 'Full-Stack Web & System Developer',
  },
  primaryCta: {
    km: 'មើលស្នាដៃ',
    en: 'Explore Selected Work',
  },
  secondaryCta: {
    km: 'មើល CV',
    en: 'View Resume',
  },
  portraitImage: '/developer-portrait.jpg',
  portraitAlt: {
    km: 'ទ្រី សេរីវិជ្ជា — Full-Stack Developer',
    en: 'Try Sereyvichea — Full-Stack Web & System Developer',
  },
  locationTag: {
    km: 'ភ្នំពេញ',
    en: 'Phnom Penh, Cambodia',
  },
} as const;

export const QA_CONTENT = {
  sectionTag: { km: 'សំណួរ និងចម្លើយ', en: 'Q&A' },
  headline: { km: 'ចង់ដឹងអ្វីខ្លះ?', en: 'What would you like to know?' },
  hint: {
    km: 'វាយសំណួររបស់អ្នក ឬចុចលើសំណួរណាមួយ។',
    en: 'Type your question or tap one.',
  },
  greeting: { km: 'សួស្តី! ចង់សួរអ្វីដែរ?', en: 'Hi! What would you like to ask?' },
  placeholder: { km: 'វាយសំណួរនៅទីនេះ...', en: 'Type a question...' },
  send: { km: 'សួរ', en: 'Ask' },
  listTitle: { km: 'សំណួរដែលគេសួរញឹកញាប់', en: 'Common questions' },
  status: { km: 'ចម្លើយរៀបចំទុកជាស្រេច', en: 'Prepared answers' },
  reset: { km: 'សួរថ្មី', en: 'Start over' },
  fallback: {
    km: 'សុំទោស ខ្ញុំមិនទាន់មានចម្លើយសម្រាប់សំណួរនេះទេ។ សូមចុចសំណួរខាងក្រោម ឬទាក់ទងមកខ្ញុំផ្ទាល់។',
    en: 'Sorry, I do not have an answer for that yet. Pick a question below or contact me directly.',
  },
  // To add a Q&A, copy one item. `keywords` are the words that make a typed question match it.
  items: [
    {
      id: 'services',
      keywords: ['ធ្វើអ្វី', 'ធ្វើបាន', 'សេវា', 'service', 'can you build'],
      question: { km: 'អ្នកធ្វើអ្វីបានខ្លះ?', en: 'What can you build?' },
      answer: {
        km: 'ខ្ញុំបង្កើតវេបសាយ ប្រព័ន្ធពេញលេញ API និង Database ហើយដាក់ឱ្យដំណើរការលើ Server។',
        en: 'Websites, full-stack systems, APIs and databases, deployed to a server.',
      },
      hasCertificate: false,
    },
    {
      id: 'stack',
      keywords: ['បច្ចេកវិទ្យា', 'ប្រើអ្វី', 'ភាសា', 'technolog', 'stack', 'vue', 'node', 'database'],
      question: { km: 'អ្នកប្រើបច្ចេកវិទ្យាអ្វីខ្លះ?', en: 'Which technologies do you use?' },
      answer: {
        km: 'Vue 3, TypeScript, Tailwind CSS, Node.js, PostgreSQL, MongoDB, MySQL និង Docker។',
        en: 'Vue 3, TypeScript, Tailwind CSS, Node.js, PostgreSQL, MongoDB, MySQL and Docker.',
      },
      hasCertificate: false,
    },
    {
      id: 'projects',
      keywords: ['គម្រោង', 'ស្នាដៃ', 'ធ្លាប់', 'project', 'built', 'portfolio'],
      question: { km: 'អ្នកធ្លាប់ធ្វើគម្រោងអ្វីខ្លះ?', en: 'What have you built?' },
      answer: {
        km: 'ប្រព័ន្ធវត្តមាន ITE A3 កម្មវិធីគណនាកាលវិភាគមន្ទីរពេទ្យ និងប្រព័ន្ធសោទ្វារ IoT។',
        en: 'The ITE A3 attendance platform, a hospital schedule solver and an IoT door lock.',
      },
      hasCertificate: false,
    },
    {
      id: 'devices',
      keywords: ['ទូរស័ព្ទ', 'ថេប្លេត', 'កុំព្យូទ័រ', 'អេក្រង់', 'phone', 'mobile', 'tablet'],
      question: { km: 'វេបសាយប្រើលើទូរស័ព្ទបានទេ?', en: 'Does it work on phones?' },
      answer: {
        km: 'បាន។ ខ្ញុំរចនាឱ្យត្រូវនឹងទូរស័ព្ទ ថេប្លេត និងកុំព្យូទ័រ។',
        en: 'Yes. Layouts are designed for phones, tablets and computers.',
      },
      hasCertificate: false,
    },
    {
      id: 'certificate',
      keywords: ['វិញ្ញាបនបត្រ', 'សញ្ញាបត្រ', 'វគ្គ', 'certificate', 'devops', 'tfdevs'],
      question: { km: 'អ្នកមានវិញ្ញាបនបត្រទេ?', en: 'Do you have a certificate?' },
      answer: {
        km: 'មាន។ វិញ្ញាបនបត្រ DevOps Essential ពី TFDevs (លេខ៖ TFD-2026-000054)។',
        en: 'Yes, DevOps Essential from TFDevs (ID: TFD-2026-000054).',
      },
      hasCertificate: true,
    },
    {
      id: 'contact',
      keywords: ['ទាក់ទង', 'អ៊ីមែល', 'contact', 'email', 'message'],
      question: { km: 'ទាក់ទងអ្នកដោយរបៀបណា?', en: 'How can I contact you?' },
      answer: {
        km: 'ផ្ញើសារតាមផ្នែក «ទំនាក់ទំនង» ខាងក្រោម ឬផ្ញើអ៊ីមែលមកខ្ញុំផ្ទាល់។',
        en: 'Use the contact form below or email me directly.',
      },
      hasCertificate: false,
    },
  ],
} as const;

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'frontend',
    title: { km: 'បង្កើត Frontend', en: 'Frontend Development' },
    description: {
      km: 'វេបសាយទំនើប បើកលឿន មើលច្បាស់ ហើយងាយប្រើលើគ្រប់ឧបករណ៍។',
      en: 'Fast, clean, responsive interfaces built for everyday usability across mobile and desktop devices.',
    },
    items: [
      { km: 'ត្រូវនឹងគ្រប់ទំហំអេក្រង់', en: 'Mobile-first responsive layouts' },
      { km: 'កូដ Vue 3 និង TypeScript', en: 'Modular Vue 3 & TypeScript architecture' },
      { km: 'អក្សរខ្មែរ និងអង់គ្លេសច្បាស់ស្អាត', en: 'Crisp bilingual Khmer & English typography' },
    ],
    iconName: 'Layout',
  },
  {
    id: 'backend',
    title: { km: 'បង្កើត Backend និង API', en: 'Backend & API Services' },
    description: {
      km: 'បង្កើតប្រព័ន្ធខាងក្រោយ និង API ដែលមានសុវត្ថិភាព និងរៀបចំច្បាស់លាស់។',
      en: 'Maintainable Node.js and Express APIs with strict input validation and secure session handling.',
    },
    items: [
      { km: 'រចនា REST API ច្បាស់លាស់', en: 'Clean RESTful API design' },
      { km: 'ចូលគណនី និងកំណត់សិទ្ធិ', en: 'JWT auth & role-based permissions' },
      { km: 'ការពារសុវត្ថិភាព និងទិន្នន័យ', en: 'Rate limiting & input sanitization' },
    ],
    iconName: 'Server',
  },
  {
    id: 'fullstack',
    title: { km: 'ប្រព័ន្ធពេញលេញ', en: 'Full-Stack Web Systems' },
    description: {
      km: 'ភ្ជាប់ Frontend, Backend និង Database ជាប្រព័ន្ធតែមួយ។',
      en: 'Complete end-to-end platforms integrating UI workflows, business logic, and persistent data storage.',
    },
    items: [
      { km: 'ប្រព័ន្ធគ្រប់គ្រងសាលា និងអាជីវកម្ម', en: 'Academic & operational management portals' },
      { km: 'ផ្ទាំងទិន្នន័យអាប់ដេតភ្លាមៗ', en: 'Real-time dashboards & live updates' },
      { km: 'រៀបចំ និងដាក់ឱ្យប្រើពិត', en: 'Production bundling & release setup' },
    ],
    iconName: 'Layers',
  },
  {
    id: 'api-database',
    title: { km: 'Database និង Server', en: 'Databases & Deployment' },
    description: {
      km: 'រៀបចំ Database ឱ្យត្រឹមត្រូវ ហើយដាក់ប្រព័ន្ធលើ Server ដោយប្រើ Docker។',
      en: 'Structured schema design, database migrations, and containerized hosting setups.',
    },
    items: [
      { km: 'PostgreSQL, MySQL & MongoDB', en: 'PostgreSQL, MySQL & MongoDB modeling' },
      { km: 'រៀបចំ Docker និង Linux', en: 'Docker & Linux server configuration' },
      { km: 'តាមដានល្បឿន និងស្ថិរភាព', en: 'Performance tuning & uptime checks' },
    ],
    iconName: 'Database',
  },
] as const;

export const REASONS_TO_WORK: readonly ReasonItem[] = [
  {
    id: 'clean-architecture',
    title: { km: 'កូដស្អាត ងាយកែ', en: 'Clean & Maintainable Code' },
    description: {
      km: 'បែងចែកកូដច្បាស់លាស់ និងប្រើ TypeScript ដើម្បីកាត់បន្ថយកំហុស ហើយងាយកែបន្ត។',
      en: 'Modular file organization with strict TypeScript contracts so future updates never break existing screens.',
    },
    actionLabel: { km: 'មើលជំនាញ', en: 'View Technical Stack' },
    targetSection: '#skills',
    iconName: 'Code2',
  },
  {
    id: 'security-speed',
    title: { km: 'សុវត្ថិភាព និងល្បឿនមុនគេ', en: 'Security & Speed First' },
    description: {
      km: 'ពិនិត្យទិន្នន័យ ការពារសិទ្ធិចូលប្រើ និងកាត់បន្ថយទំហំឯកសារ ឱ្យវេបសាយបើកលឿន។',
      en: 'Strict input verification, safe auth flows, and lean asset bundles for fast loading on mobile networks.',
    },
    actionLabel: { km: 'មើលស្នាដៃ', en: 'Inspect Live Projects' },
    targetSection: '#projects',
    iconName: 'ShieldCheck',
  },
  {
    id: 'end-to-end',
    title: { km: 'ទទួលខុសត្រូវពីដើមដល់ចប់', en: 'End-to-End Ownership' },
    description: {
      km: 'ចាប់ពីរៀបចំគម្រោង សរសេរកូដ ដាក់លើ Server រហូតដល់តេស្តលើឧបករណ៍ពិត មុនពេលប្រគល់ការងារ។',
      en: 'From initial planning and interface craft to real deployment and cross-device testing before handoff.',
    },
    actionLabel: { km: 'ទាក់ទងមកខ្ញុំ', en: 'Start a Conversation' },
    targetSection: '#contact',
    iconName: 'Rocket',
  },
] as const;

export const SKILL_METRICS: readonly SkillMetricCard[] = [
  {
    id: 'frontend-eng',
    title: { km: 'Frontend និង UI', en: 'Frontend Engineering' },
    percentage: 92,
    summary: { km: 'Vue 3, TypeScript, Tailwind CSS', en: 'Vue 3, TypeScript, Tailwind CSS' },
  },
  {
    id: 'backend-eng',
    title: { km: 'Server និង REST API', en: 'Backend & API Logic' },
    percentage: 86,
    summary: { km: 'Node.js, Express, JWT Auth', en: 'Node.js, Express, JWT Auth' },
  },
  {
    id: 'database-eng',
    title: { km: 'ការរៀបចំ Database', en: 'Database Architecture' },
    percentage: 84,
    summary: { km: 'PostgreSQL, MongoDB, MySQL', en: 'PostgreSQL, MongoDB, MySQL' },
  },
  {
    id: 'devops-eng',
    title: { km: 'Server និង DevOps', en: 'DevOps & Deployment' },
    percentage: 80,
    summary: { km: 'Docker, Linux, CI/CD, Nginx', en: 'Docker, Linux, CI/CD, Nginx' },
  },
] as const;

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'frontend',
    title: { km: 'ផ្នែកខាងមុខ (Frontend)', en: 'Frontend Engineering' },
    subtitle: {
      km: 'អ្វីដែលប្រើសម្រាប់បង្កើតវេបសាយឱ្យរលូន និងត្រូវនឹងគ្រប់អេក្រង់',
      en: 'Tools for responsive interfaces and structured client state',
    },
    iconName: 'Code2',
    skills: [
      {
        name: 'Vue 3',
        highlight: {
          km: 'ប្រើ Composition API និងបែងចែក Component ឱ្យស្អាត',
          en: 'Composition API architecture with modular reusable components',
        },
        category: 'frontend',
      },
      {
        name: 'TypeScript',
        highlight: {
          km: 'កំណត់ប្រភេទទិន្នន័យច្បាស់ ជួយរកកំហុសមុនពេលដំណើរការ',
          en: 'Strict interface contracts across UI components and API payloads',
        },
        category: 'frontend',
      },
      {
        name: 'JavaScript',
        highlight: {
          km: 'ប្រើ JavaScript ជំនាន់ថ្មី និងគ្រប់គ្រង Async បានល្អ',
          en: 'Modern ESNext standards and clean asynchronous control flow',
        },
        category: 'frontend',
      },
      {
        name: 'Tailwind CSS',
        highlight: {
          km: 'រចនាបានលឿន ហើយមើលទៅដូចគ្នាគ្រប់ទំព័រ',
          en: 'Consistent utility-driven spacing, color tokens, and responsive grids',
        },
        category: 'frontend',
      },
      {
        name: 'HTML5 & CSS3',
        highlight: {
          km: 'រចនាសម្ព័ន្ធត្រឹមត្រូវ ល្អសម្រាប់ SEO ហើយគ្រប់គ្នាប្រើបាន',
          en: 'Semantic markup, accessible landmarks, and clean modern layout rules',
        },
        category: 'frontend',
      },
      {
        name: 'Three.js',
        highlight: {
          km: 'បង្ហាញរូបភាព 3D លើវេបសាយតាមតម្រូវការ',
          en: 'Interactive 3D scenes and hardware/math visualizations when needed',
        },
        category: 'frontend',
      },
    ],
  },
  {
    id: 'backend',
    title: { km: 'ផ្នែកខាងក្រោយ (Backend)', en: 'Backend & APIs' },
    subtitle: {
      km: 'ប្រព័ន្ធ Server ដែលរឹងមាំ មានសុវត្ថិភាព និងគ្រប់គ្រងទិន្នន័យត្រឹមត្រូវ',
      en: 'Reliable server runtimes, APIs, and authentication layers',
    },
    iconName: 'Server',
    skills: [
      {
        name: 'Node.js',
        highlight: {
          km: 'ទទួល Request ច្រើនក្នុងពេលតែមួយបានលឿន និងមានស្ថិរភាព',
          en: 'Fast event-driven server runtime for APIs and real-time services',
        },
        category: 'backend',
      },
      {
        name: 'Express.js',
        highlight: {
          km: 'បែងចែក Routes, Controllers និង Services ឱ្យច្បាស់',
          en: 'Clean layered routing, middleware pipelines, and error handling',
        },
        category: 'backend',
      },
      {
        name: 'REST APIs',
        highlight: {
          km: 'រៀបចំ API តាមស្តង់ដារ HTTP និងបែងចែកទិន្នន័យជាទំព័រ',
          en: 'Consistent response envelopes, status discipline, and pagination',
        },
        category: 'backend',
      },
      {
        name: 'JWT & OAuth2',
        highlight: {
          km: 'ផ្ទៀងផ្ទាត់គណនី និងកំណត់សិទ្ធិតាមតួនាទី',
          en: 'Token-based authentication and role-scoped authorization guards',
        },
        category: 'backend',
      },
      {
        name: 'WebSocket & SSE',
        highlight: {
          km: 'អាប់ដេតទិន្នន័យភ្លាមៗ មិនបាច់ Refresh',
          en: 'Live event streams for attendance tracking and status telemetry',
        },
        category: 'backend',
      },
      {
        name: 'Security Middleware',
        highlight: {
          km: 'ការពារការវាយប្រហារ ដោយប្រើ Rate Limiting និងពិនិត្យទិន្នន័យបញ្ចូល',
          en: 'Helmet headers, CORS whitelisting, rate limiting, and sanitization',
        },
        category: 'backend',
      },
    ],
  },
  {
    id: 'database',
    title: { km: 'មូលដ្ឋានទិន្នន័យ (Database)', en: 'Databases & Caching' },
    subtitle: {
      km: 'រៀបចំទិន្នន័យ និងធ្វើឱ្យទាញយកបានលឿន',
      en: 'Relational modeling, document stores, and low-latency caching',
    },
    iconName: 'Database',
    skills: [
      {
        name: 'PostgreSQL',
        highlight: {
          km: 'រចនាតារាងដែលភ្ជាប់គ្នា និងសរសេរ Query ស្មុគស្មាញ',
          en: 'Structured relational schemas, foreign keys, and indexed queries',
        },
        category: 'database',
      },
      {
        name: 'MongoDB',
        highlight: {
          km: 'រៀបចំទិន្នន័យជាមួយ Mongoose និងប្រើ Index ឱ្យស្វែងរកលឿន',
          en: 'Document modeling with Mongoose and compound ESR indexing',
        },
        category: 'database',
      },
      {
        name: 'MySQL',
        highlight: {
          km: 'រក្សាទុកទិន្នន័យប្រព័ន្ធទូទៅឱ្យមានសណ្តាប់ធ្នាប់',
          en: 'Reliable transactional storage for academic and web backends',
        },
        category: 'database',
      },
      {
        name: 'Redis',
        highlight: {
          km: 'រក្សាទុកទិន្នន័យបណ្តោះអាសន្ន ឱ្យ Database ធ្វើការតិច',
          en: 'Fast in-memory caching for sessions and frequent lookups',
        },
        category: 'database',
      },
      {
        name: 'Database Migrations',
        highlight: {
          km: 'កែតារាងម្តងមួយដំណាក់កាល ដោយមិនបាត់ទិន្នន័យចាស់',
          en: 'Safe versioned schema changes across development and production',
        },
        category: 'database',
      },
      {
        name: 'Prisma ORM',
        highlight: {
          km: 'ភ្ជាប់ Database ជាមួយ TypeScript បានងាយ និងសុវត្ថិភាព',
          en: 'Type-safe database client with clean query ergonomics',
        },
        category: 'database',
      },
    ],
  },
  {
    id: 'tools',
    title: { km: 'ឧបករណ៍ និង DevOps', en: 'Tooling & DevOps' },
    subtitle: {
      km: 'គ្រប់គ្រងកូដ រៀបចំកម្មវិធី និងដាក់លើ Server',
      en: 'Version control, build tooling, and containerized server workflows',
    },
    iconName: 'Cpu',
    skills: [
      {
        name: 'Git & GitHub',
        highlight: {
          km: 'គ្រប់គ្រង Branch ពិនិត្យកូដ និងធ្វើការជាក្រុម',
          en: 'Clean branching workflows, commit hygiene, and collaboration',
        },
        category: 'tools',
      },
      {
        name: 'Docker',
        highlight: {
          km: 'ធ្វើឱ្យកម្មវិធីដើរដូចគ្នាលើគ្រប់ម៉ាស៊ីន',
          en: 'Multi-stage Dockerfiles and Docker Compose local/prod stacks',
        },
        category: 'tools',
      },
      {
        name: 'Vite',
        highlight: {
          km: 'Build វេបសាយឱ្យមានទំហំតូច និងបើកលឿន',
          en: 'Rapid local dev servers and lean optimized production bundles',
        },
        category: 'tools',
      },
      {
        name: 'Postman',
        highlight: {
          km: 'តេស្ត API មុនពេលភ្ជាប់ជាមួយ Frontend',
          en: 'Endpoint verification, payload contracts, and auth flow testing',
        },
        category: 'tools',
      },
      {
        name: 'VS Code',
        highlight: {
          km: 'រៀបចំកន្លែងសរសេរកូដឱ្យធ្វើការបានលឿន',
          en: 'Customized TypeScript and Vue tooling workflow',
        },
        category: 'tools',
      },
      {
        name: 'Linux / Bash',
        highlight: {
          km: 'គ្រប់គ្រង Nginx, SSH និងសេវាផ្សេងៗលើ Server Linux',
          en: 'CLI server administration, Nginx routing, and deployment scripting',
        },
        category: 'tools',
      },
    ],
  },
] as const;

export const PROJECTS: readonly Project[] = [
  {
    id: 'ite-a3-ecosystem',
    title: {
      km: 'ប្រព័ន្ធគ្រប់គ្រងការសិក្សា និងវត្តមាន ITE A3',
      en: 'ITE A3 Academic & Attendance Platform',
    },
    tagline: {
      km: 'ស្កេនវត្តមានតាមទីតាំងពិត និងរៀបចំវេនប្រចាំថ្ងៃ',
      en: 'Geolocation-verified attendance, projector shift scheduling, and campus operations',
    },
    category: { km: 'ប្រព័ន្ធពេញលេញ', en: 'Full Stack' },
    description: {
      km: 'ប្រព័ន្ធគ្រប់គ្រងការសិក្សា មានការស្កេនវត្តមានតាម GPS ដើម្បីការពារការបន្លំ ការចែកវេនប្រចាំថ្ងៃ និងកាលវិភាគរៀន។',
      en: 'A campus operations platform featuring anti-spoof geolocation attendance check-in, automated shift rotation, and live schedule tracking.',
    },
    challenge: {
      km: 'ការពារការស្កេនជំនួសគ្នាពីចម្ងាយ ធ្វើឱ្យប្រព័ន្ធបើកលឿននៅលើកដំបូង និងគណនាថ្ងៃបុណ្យជាតិតាមប្រតិទិនចន្ទគតិខ្មែរ។',
      en: 'Preventing remote proxy check-ins, eliminating cold-start delays, and accurately handling Khmer lunar calendar holidays in scheduling.',
    },
    solution: {
      km: 'ពិនិត្យទីតាំងតាមកូអរដោនេ ប្រើ Cache សម្រាប់ទិន្នន័យដែលប្រើញឹកញាប់ និងចែកវេនដោយស្វ័យប្រវត្តិ។',
      en: 'Implemented coordinate geofencing validation, optimized hot-path caching, and deterministic shift scheduling logic.',
    },
    metrics: [
      {
        label: { km: 'ទំហំប្រព័ន្ធ', en: 'Codebase' },
        value: { km: '៥៧ពាន់+ បន្ទាត់', en: '57K+ Lines' },
      },
      {
        label: { km: 'ល្បឿនឆ្លើយតប', en: 'API Latency' },
        value: { km: 'ក្រោម ៥០ms', en: '< 50ms' },
      },
      {
        label: { km: 'សុវត្ថិភាពវត្តមាន', en: 'Check-In Security' },
        value: { km: 'ផ្ទៀងផ្ទាត់ទីតាំងផ្ទាល់', en: 'GPS Verified' },
      },
    ],
    tags: ['Vue 3', 'TypeScript', 'Node.js'],
    featured: true,
    demoUrl: 'https://ite.dytetech.com',
    githubUrl: '',
    mockupType: 'campus',
    imageUrl: '/images/projects/ite-a3.png',
    imageAlt: {
      km: 'រូបភាពប្រព័ន្ធគ្រប់គ្រងការសិក្សា ITE A3',
      en: 'ITE A3 Academic and Schedule Platform Preview',
    },
  },
  {
    id: 'linear-systems-optimizer',
    title: {
      km: 'ប្រព័ន្ធគណនាកាលវិភាគណាត់ជួបមន្ទីរពេទ្យ',
      en: 'Hospital Schedule Linear Systems Solver',
    },
    tagline: {
      km: 'ប្រើពិជគណិតលីនេអ៊ែរ Gaussian Elimination និង Least Squares លើវេប',
      en: 'Interactive Linear Algebra & Least Squares optimization for resource scheduling',
    },
    category: { km: 'គណិតវិទ្យាកុំព្យូទ័រ', en: 'Mathematics' },
    description: {
      km: 'កម្មវិធីគណនាដោយប្រើ Gaussian Elimination និង Least Squares ដើម្បីចែកពេលវេលា និងធនធានមន្ទីរពេទ្យឱ្យមានប្រសិទ្ធភាព។',
      en: 'A numerical computation web tool applying Gaussian Elimination with Partial Pivoting and Least Squares modeling to balance clinical schedules.',
    },
    challenge: {
      km: 'រក្សាលេខទសភាគឱ្យត្រឹមត្រូវពេលម៉ាទ្រីសធំ ហើយបង្ហាញការគណនាម្តងមួយជំហានឱ្យងាយយល់។',
      en: 'Maintaining floating-point accuracy on larger matrices while rendering clear step-by-step elimination stages directly in the browser.',
    },
    solution: {
      km: 'ប្រើ Partial Pivoting កម្រិតលម្អៀង 1e-10 និងបង្ហាញលទ្ធផលតាមជំហានភ្លាមៗ។',
      en: 'Built an in-browser solver using Partial Pivoting with 1e-10 epsilon precision and live step inspection.',
    },
    metrics: [
      {
        label: { km: 'ក្បួនដោះស្រាយ', en: 'Algorithm' },
        value: { km: 'Gaussian O(n³)', en: 'O(n³) Gaussian' },
      },
      {
        label: { km: 'ទំហំម៉ាទ្រីស', en: 'Matrix Size' },
        value: { km: 'រហូតដល់ ១០×១០', en: 'Up to 10×10' },
      },
      {
        label: { km: 'ភាពជាក់លាក់', en: 'Precision' },
        value: { km: '1e-10 Epsilon', en: '1e-10 Epsilon' },
      },
    ],
    tags: ['Vue 3', 'Linear Algebra', 'Numerical Methods'],
    featured: false,
    demoUrl: 'https://math.dytetech.com',
    githubUrl: '',
    mockupType: 'math',
    imageUrl: '/images/projects/healthcare-optimization.png',
    imageAlt: {
      km: 'រូបភាពប្រព័ន្ធគណនាកាលវិភាគណាត់ជួបមន្ទីរពេទ្យ',
      en: 'Hospital Appointment Linear Optimization Preview',
    },
  },
  {
    id: 'digital-door-lock-system',
    title: {
      km: 'ប្រព័ន្ធសោទ្វារឌីជីថលឆ្លាតវៃ (IoT)',
      en: 'Smart Digital Door Lock System (IoT)',
    },
    tagline: {
      km: 'សោទ្វារប្រើ Arduino Uno និង Nano មានសុវត្ថិភាព ៤ ជាន់ និងបញ្ជាតាម Web Bluetooth',
      en: 'Dual-microcontroller security lock with 4 auth layers and Web Bluetooth portal',
    },
    category: { km: 'Hardware និង IoT', en: 'Hardware / Embedded' },
    description: {
      km: 'ប្រព័ន្ធសោទ្វារសម្រាប់មហាវិទ្យាល័យវិស្វកម្ម ប្រើ Arduino Uno ជា Master និង Nano ជា Slave។ មានក្តារចុចលេខកូដ ម៉ាស៊ីនស្កេនស្នាមម្រាមដៃ កាត RFID និងការបញ្ជាតាម Web Bluetooth។',
      en: 'Embedded hardware security system combining keypad PIN, optical fingerprint, RFID cards, and browser-based Web Bluetooth telemetry.',
    },
    challenge: {
      km: 'ធ្វើឱ្យ Arduino ទាំងពីរផ្ញើទិន្នន័យគ្នាបានលឿនមិនគាំង គ្រប់គ្រងភ្លើងម៉ូទ័រសោ និងបញ្ជាពីវេបសាយតាម Bluetooth។',
      en: 'Synchronizing dual-microcontroller serial communication reliably without race conditions while supporting live browser BLE control.',
    },
    solution: {
      km: 'ភ្ជាប់ Master-Slave តាម I2C/UART ប្រើ State Machine កុំឱ្យទិន្នន័យជាន់គ្នា និងបង្កើត Dashboard បង្ហាញប្រវត្តិចេញចូលភ្លាមៗ។',
      en: 'Engineered a Master-Slave I2C/UART state machine paired with a real-time Web Bluetooth telemetry dashboard.',
    },
    metrics: [
      {
        label: { km: 'ស្រទាប់សុវត្ថិភាព', en: 'Auth Layers' },
        value: { km: '៤ ជាន់', en: '4 Layers' },
      },
      {
        label: { km: 'ឧបករណ៍ចម្បង', en: 'Hardware' },
        value: { km: 'Uno + Nano', en: 'Uno + Nano' },
      },
      {
        label: { km: 'ល្បឿនឆ្លើយតប', en: 'Response' },
        value: { km: 'ក្រោម ១០០ms', en: '< 100ms' },
      },
    ],
    tags: ['Vue 3', 'IoT / Embedded', 'Arduino', 'Web Bluetooth'],
    featured: false,
    demoUrl: 'https://iee.dytetech.com',
    githubUrl: '',
    mockupType: 'hardware',
    imageUrl: '/images/projects/digital-door-lock.png',
    imageAlt: {
      km: 'រូបភាពប្រព័ន្ធសោទ្វារឌីជីថលឆ្លាតវៃ',
      en: 'Digital Door Lock Web Bluetooth Dashboard Preview',
    },
  },
] as const;

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    number: '01',
    title: { km: 'យល់ពីបញ្ហា', en: 'Discover' },
    summary: { km: 'ស្តាប់តម្រូវការ', en: 'Clarify real needs' },
    description: {
      km: 'ស្វែងយល់ពីគោលដៅ របៀបធ្វើការ និងលក្ខខណ្ឌបច្ចេកទេស។',
      en: 'Align on goals, user workflows, and practical technical constraints.',
    },
    deliverables: [
      { km: 'បញ្ជីតម្រូវការ', en: 'Scope brief' },
      { km: 'ជំហានការងារ', en: 'User flow' },
    ],
  },
  {
    number: '02',
    title: { km: 'រៀបចំប្រព័ន្ធ', en: 'Architect' },
    summary: { km: 'គ្រោងទិន្នន័យ និង API', en: 'Structure data & APIs' },
    description: {
      km: 'រចនា Database និង API ហើយជ្រើសរើសបច្ចេកវិទ្យាឱ្យសម។',
      en: 'Design database schemas, API contracts, and clean system boundaries.',
    },
    deliverables: [
      { km: 'គ្រោង Database', en: 'Data model' },
      { km: 'គ្រោង API', en: 'API plan' },
    ],
  },
  {
    number: '03',
    title: { km: 'រចនា UI', en: 'Design UI' },
    summary: { km: 'ស្អាត ងាយប្រើ', en: 'Simple & clear layout' },
    description: {
      km: 'រៀបចំអេក្រង់ ពណ៌ និងអក្សរ ឱ្យមើលស្រួលលើទូរស័ព្ទ និងកុំព្យូទ័រ។',
      en: 'Craft uncluttered screens with strong contrast and responsive sizing.',
    },
    deliverables: [
      { km: 'ពណ៌ និងអក្សរ', en: 'Design tokens' },
      { km: 'គំរូអេក្រង់', en: 'Screen layouts' },
    ],
  },
  {
    number: '04',
    title: { km: 'សរសេរកូដ', en: 'Build' },
    summary: { km: 'កូដស្អាត', en: 'Clean typed codebase' },
    description: {
      km: 'សរសេរកូដជាផ្នែកៗ ភ្ជាប់ Backend និងពិនិត្យសុវត្ថិភាព។',
      en: 'Implement modular frontend components, APIs, and validation rules.',
    },
    deliverables: [
      { km: 'កូដរៀបចំល្អ', en: 'Modular code' },
      { km: 'ភ្ជាប់ API', en: 'API integration' },
    ],
  },
  {
    number: '05',
    title: { km: 'តេស្ត និងដាក់ឱ្យប្រើ', en: 'Ship' },
    summary: { km: 'ពិនិត្យមុនប្រគល់', en: 'Verify & deploy' },
    description: {
      km: 'តេស្តលើឧបករណ៍ពិត ពិនិត្យល្បឿន រួចដាក់ឱ្យដំណើរការលើ Server។',
      en: 'Cross-device testing, bundle checks, and clean production release.',
    },
    deliverables: [
      { km: 'តេស្តលើឧបករណ៍', en: 'QA verification' },
      { km: 'ដាក់ឱ្យប្រើពិត', en: 'Live deployment' },
    ],
  },
] as const;

export const EXPERIENCES: readonly ExperienceItem[] = [
  {
    id: 'ite-engineering-track',
    eraBadge: { km: 'បច្ចុប្បន្ន', en: 'Current' },
    period: { km: '២០២៣ — បច្ចុប្បន្ន', en: '2023 — Present' },
    role: {
      km: 'និស្សិត ITE និង Full-Stack Developer',
      en: 'IT Engineering Student & Full-Stack Builder',
    },
    company: 'សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ (ITE) / DyteTech',
    description: {
      km: 'រៀនផង បង្កើតគម្រោងជាក់ស្តែងផង ដោយផ្តោតលើកូដស្អាត សុវត្ថិភាពទិន្នន័យ និងដំណោះស្រាយដែលប្រើបានក្នុងសាលា និងការងារ។',
      en: 'Studying Information Technology Engineering while building production-ready web platforms, academic attendance tools, and hardware-connected dashboards.',
    },
    achievements: [
      {
        km: 'បង្កើតប្រព័ន្ធគ្រប់គ្រងការសិក្សា និងវត្តមាន ITE A3 សម្រាប់ប្រើពិត។',
        en: 'Built and deployed the ITE A3 academic and geolocation attendance platform.',
      },
      {
        km: 'បង្កើតសោទ្វារ IoT ដោយភ្ជាប់ Arduino ជាមួយវេបសាយតាម Web Bluetooth។',
        en: 'Engineered an Arduino-powered smart lock controlled live via Web Bluetooth.',
      },
      {
        km: 'បង្កើតកម្មវិធី Linear Algebra លើវេប សម្រាប់រៀបចំកាលវិភាគ។',
        en: 'Developed an interactive Gaussian & Least Squares schedule optimizer.',
      },
    ],
    technologies: ['Vue 3', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'Tailwind CSS'],
    isCurrent: true,
  },
  {
    id: 'devops-essential-tfdevs',
    eraBadge: { km: 'វិញ្ញាបនបត្រ', en: 'Credential' },
    period: { km: 'តុលា ២០២៦', en: 'October 2026' },
    role: {
      km: 'វគ្គសិក្សា DevOps Essential',
      en: 'DevOps Essential Engineering Program',
    },
    company: 'TFDevs',
    subtitle: 'Batch 1 (ON-DE-I-26)',
    description: {
      km: 'បានបញ្ចប់វគ្គ DevOps Essential នៅ TFDevs ដោយផ្តោតលើ Docker, Docker Compose, CI/CD និងការគ្រប់គ្រង Server Linux លើ Cloud។',
      en: 'Completed DevOps Essential training at TFDevs focused on Docker containerization, Docker Compose orchestration, CI/CD automation, and Linux cloud hosting.',
    },
    achievements: [
      {
        km: 'បង្កើត Dockerfile ជាដំណាក់កាល និងរៀបចំ Docker Compose។',
        en: 'Built multi-stage Docker images and multi-service Compose environments.',
      },
      {
        km: 'រៀបចំ CI/CD ស្វ័យប្រវត្តិ និងដាក់ឱ្យដំណើរការលើ Server ពិត។',
        en: 'Configured automated CI/CD pipelines and cloud server deployments.',
      },
      {
        km: 'ទទួលបានវិញ្ញាបនបត្រពី TFDevs (លេខ៖ TFD-2026-000054)។',
        en: 'Earned verified completion certificate (Credential ID: TFD-2026-000054).',
      },
    ],
    technologies: ['Docker', 'Linux', 'CI/CD', 'Nginx', 'DevOps', 'Git'],
    certificate: {
      id: 'cert-tfd-2026-000054',
      title: 'DevOps Essential Certificate',
      issuer: 'Mr. Chau Dara — Founder, TFDevs',
      issueDate: { km: '៣០ តុលា ២០២៦', en: '30 Oct 2026' },
      credentialId: 'TFD-2026-000054',
      category: 'DevOps & Cloud Engineering',
      imageUrl: '/certificates/certificate-TFD-2026-000054.png',
      pdfUrl: '/certificates/certificate-TFD-2026-000054.pdf',
      lecturerUrl: 'https://tfdevs.com/',
      lecturerName: 'TFDevs',
    },
  },
] as const;

export const ENGINEERING_HIGHLIGHTS: readonly { label: LocalizedText; icon: 'Check' | 'Shield' | 'Zap' | 'Server' }[] = [
  { label: { km: 'កូដស្អាតតាមស្តង់ដារ', en: 'Clean Architecture' }, icon: 'Check' },
  { label: { km: 'ទិន្នន័យមានសុវត្ថិភាព', en: 'Security First' }, icon: 'Shield' },
  { label: { km: 'បើកលឿន', en: 'Fast Performance' }, icon: 'Zap' },
  { label: { km: 'Server ដំណើរការល្អ', en: 'Reliable Hosting' }, icon: 'Server' },
] as const;

export const CONTACT_INFO = {
  eyebrow: { km: 'ទំនាក់ទំនង', en: 'CONTACT' },
  headline: {
    km: 'មានគម្រោង ឬការងារចង់ពិភាក្សាទេ?',
    en: 'Have a project or role in mind?',
  },
  supportingText: {
    km: 'ផ្ញើសារតាមទម្រង់ខាងក្រោម ឬអ៊ីមែលមកខ្ញុំ ដើម្បីនិយាយពីវេបសាយ ឬប្រព័ន្ធដែលអ្នកត្រូវការ។',
    en: 'Send a note using the form below or reach out directly via email to discuss web applications, architecture, or collaboration.',
  },
  email: 'contact@dytetech.com',
  location: { km: 'ភ្នំពេញ ប្រទេសកម្ពុជា', en: 'Phnom Penh, Cambodia' },
  socials: [
    { name: 'GitHub', url: 'https://github.com/sereyvichea2828', handle: '@sereyvichea2828' },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/try-sereyvichea-8a890a436/',
      handle: 'Try Sereyvichea',
    },
    {
      name: 'អ៊ីមែល',
      url: 'mailto:contact@dytetech.com',
      handle: 'contact@dytetech.com',
    },
  ],
  projectTypes: [
    { km: 'វេបសាយ ឬប្រព័ន្ធពេញលេញ (Full-Stack)', en: 'Full-Stack Web Application' },
    { km: 'រចនា ឬកែ Frontend', en: 'Frontend Interface & Redesign' },
    { km: 'Backend និង Database', en: 'Backend API & Database' },
    { km: 'Deploy ជាមួយ Docker និង Server', en: 'Docker & Server Deployment' },
    { km: 'ការងារ ឬកម្មសិក្សា', en: 'Engineering Role / Collaboration' },
  ],
} as const;
