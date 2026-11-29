import type { LocalizedText } from '@/composables/useLocale';
import type {
  Project,
  SkillGroup,
  SkillMetricCard,
  ExperienceItem,
  AboutContentData,
  NavItem,
  ServiceItem,
  ReasonItem,
  ProcessStep,
} from '@/types/portfolio';

export const NAVIGATION_ITEMS: readonly NavItem[] = [
  { label: { km: 'ទំព័រដើម', en: 'Home' }, href: '#home' },
  { label: { km: 'អំពីខ្ញុំ', en: 'About' }, href: '#about' },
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
    km: 'ទទួលធ្វើគម្រោងគេហទំព័រ និងប្រព័ន្ធកម្មវិធី',
    en: 'Available for Web & System Engineering',
  },
  headlineLines: {
    km: ['បង្កើតគេហទំព័រ', 'និងប្រព័ន្ធកម្មវិធីទំនើប', 'ដែលដំណើរការរហ័ស និងរឹងមាំ'],
    en: ['Building clean web apps', 'and reliable systems', 'for real-world use'],
  },
  roleTitle: {
    km: 'អ្នកអភិវឌ្ឍន៍គេហទំព័រ និងប្រព័ន្ធ (Full-Stack)',
    en: 'Full-Stack Web & System Developer',
  },
  supportingStatement: {
    km: 'ខ្ញុំផ្តោតលើការអភិវឌ្ឍគេហទំព័រ និងប្រព័ន្ធគ្រប់គ្រងទិន្នន័យឱ្យមានល្បឿនលឿន សុវត្ថិភាព និងងាយស្រួលប្រើប្រាស់ ជាមួយកូដដែលមានរចនាសម្ព័ន្ធច្បាស់លាស់ និងងាយស្រួលថែទាំទៅថ្ងៃមុខ។',
    en: 'I design and engineer fast, secure web applications and backend systems with clear structure, clean TypeScript contracts, and long-term maintainability.',
  },
  primaryCta: {
    km: 'មើលស្នាដៃគម្រោង',
    en: 'Explore Selected Work',
  },
  secondaryCta: {
    km: 'មើលប្រវត្តិរូប (CV)',
    en: 'View Resume',
  },
  portraitImage: '/developer-portrait.jpg',
  portraitAlt: {
    km: 'ទ្រី សេរីវិជ្ជា — អ្នកអភិវឌ្ឍន៍គេហទំព័រ និងប្រព័ន្ធ (Full-Stack)',
    en: 'Try Sereyvichea — Full-Stack Web & System Developer',
  },
  locationTag: {
    km: 'រាជធានីភ្នំពេញ',
    en: 'Phnom Penh, Cambodia',
  },
} as const;

export const ABOUT_CONTENT: AboutContentData = {
  sectionTag: { km: 'អំពីខ្ញុំ', en: 'ABOUT ME' },
  headline: {
    km: 'បង្កើតដោយការគិតគូរ អភិវឌ្ឍដោយគោលដៅច្បាស់លាស់',
    en: 'Engineering with Clarity, Building for Real People',
  },
  leadBio: {
    km: 'សួស្តី! ខ្ញុំឈ្មោះ ទ្រី សេរីវិជ្ជា ជាអ្នកអភិវឌ្ឍន៍គេហទំព័រ និងប្រព័ន្ធកម្មវិធីនៅរាជធានីភ្នំពេញ។ បច្ចុប្បន្ន ខ្ញុំជានិស្សិតផ្នែកវិស្វកម្មបច្ចេកវិទ្យាព័ត៌មាន (ITE) ដែលស្រឡាញ់ការបង្កើតដំណោះស្រាយឌីជីថលជាក់ស្តែង ដើម្បីជួយសម្រួលការងារប្រចាំថ្ងៃ។',
    en: 'Hello! I am Try Sereyvichea, an Information Technology Engineering student and Full-Stack Developer based in Phnom Penh, Cambodia, focused on building practical digital systems that solve everyday operational problems.',
  },
  storyParagraphs: [
    {
      km: 'ការងារសរសេរកូដរបស់ខ្ញុំចាប់ផ្តើមពីការចង់ដឹងថាតើកម្មវិធី និងគេហទំព័រដំណើរការយ៉ាងដូចម្តេចនៅពីក្រោយខ្នង។ ចាប់ពីការសរសេរកម្មវិធីគណិតវិទ្យាដំបូងៗ រហូតដល់ការកសាងប្រព័ន្ធគេហទំព័រពេញលេញ ខ្ញុំបានអនុវត្តផ្ទាល់ទាំងផ្នែកចំណុចប្រទាក់ខាងមុខ (Frontend) ម៉ាស៊ីនបម្រើ (Backend) មូលដ្ឋានទិន្នន័យ និងការបង្ហោះដំណើរការលើ Server។',
      en: 'My journey started with curiosity about how software systems work beneath the surface. From early algorithmic math solvers to full-stack platforms, I have hands-on experience spanning UI engineering, backend APIs, database modeling, and cloud server deployment.',
    },
    {
      km: 'សម្រាប់ខ្ញុំ កូដល្អមិនមែនគ្រាន់តែដំណើរការបាននោះទេ ប៉ុន្តែត្រូវតែស្អាត មានសុវត្ថិភាព ងាយស្រួលអាន និងអាចពង្រីកមុខងារថ្មីៗបន្តទៀតបានយ៉ាងរលូន។',
      en: 'Good engineering is not just code that runs—it is clean, secure, readable, and built so teams can scale new features reliably over time.',
    },
  ],
  credentialNote: {
    km: 'បន្ថែមពីការសិក្សានៅសាកលវិទ្យាល័យ ខ្ញុំក៏បានបញ្ចប់វគ្គបណ្តុះបណ្តាលផ្លូវការលើការគ្រប់គ្រង Server និងប្រព័ន្ធស្វ័យប្រវត្តិកម្ម DevOps ពី TFDevs (លេខវិញ្ញាបនបត្រ៖ TFD-2026-000054)។',
    en: 'Alongside university engineering studies, I earned an official DevOps Essential certification covering Linux servers, Docker, and CI/CD automation from TFDevs (Credential ID: TFD-2026-000054).',
  },
  stats: [
    {
      value: { km: '៣+', en: '3+' },
      label: { km: 'ឆ្នាំនៃការសិក្សា និងអនុវត្តកូដ', en: 'Years Hands-On Coding' },
    },
    {
      value: { km: '១០+', en: '10+' },
      label: { km: 'គម្រោង និងប្រព័ន្ធសាកល្បង', en: 'Systems & Apps Built' },
    },
    {
      value: { km: '១០០%', en: '100%' },
      label: { km: 'ការប្តេជ្ញាលើគុណភាពកូដ', en: 'Focus on Clean Code' },
    },
  ],
  capabilities: [
    {
      id: 'frontend-dev',
      title: { km: 'ការរចនា និងអភិវឌ្ឍផ្ទៃមុខ (Frontend)', en: 'Frontend UI Engineering' },
      description: {
        km: 'បង្កើតគេហទំព័រដែលស្រស់ស្អាត ងាយស្រួលចុចបញ្ជា និងសម្របតាមទំហំអេក្រង់ទាំងទូរស័ព្ទ ថេប្លេត និងកុំព្យូទ័រ។',
        en: 'Responsive, tactile web interfaces crafted with Vue 3, TypeScript, and Tailwind CSS across phone, tablet, and desktop screens.',
      },
    },
    {
      id: 'backend-systems',
      title: { km: 'ប្រព័ន្ធដំណើរការខាងក្រោយ (Backend)', en: 'Backend & API Architecture' },
      description: {
        km: 'រៀបចំប្រព័ន្ធតក្កវិជ្ជា API ការផ្ទៀងផ្ទាត់សិទ្ធិគណនី និងសុវត្ថិភាពទិន្នន័យឱ្យដំណើរការរឹងមាំ។',
        en: 'Structured REST APIs, role-based access control, and server-side validation engineered for reliability and security.',
      },
    },
    {
      id: 'data-management',
      title: { km: 'ការរចនាមូលដ្ឋានទិន្នន័យ', en: 'Database Design & Optimization' },
      description: {
        km: 'រៀបចំរចនាសម្ព័ន្ធទិន្នន័យ PostgreSQL, MySQL និង MongoDB ឱ្យងាយស្រួលស្វែងរក និងរក្សាទុកបានរហ័ស។',
        en: 'Clean relational and document schemas in PostgreSQL, MySQL, and MongoDB tuned with proper indexing for fast queries.',
      },
    },
    {
      id: 'server-deployment',
      title: { km: 'ការបង្ហោះ និងថែទាំ Server', en: 'Deployment & DevOps' },
      description: {
        km: 'ដាក់កម្មវិធីឱ្យដំណើរការលើអ៊ីនធឺណិតដោយប្រើ Docker, Linux និងប្រព័ន្ធស្វ័យប្រវត្តិកម្មប្រកបដោយស្ថិរភាព។',
        en: 'Containerized deployments with Docker, Nginx, and Linux automation for predictable uptime and clean releases.',
      },
    },
  ],
};

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'frontend',
    title: { km: 'អភិវឌ្ឍចំណុចប្រទាក់គេហទំព័រ', en: 'Frontend Development' },
    description: {
      km: 'បង្កើតផ្ទាំងគេហទំព័រទំនើប ដែលផ្ទុកទំព័របានលឿន មើលទៅស្អាតច្បាស់ និងប្រើបានងាយលើគ្រប់ឧបករណ៍។',
      en: 'Fast, clean, responsive interfaces built for everyday usability across mobile and desktop devices.',
    },
    items: [
      { km: 'ប្លង់ឆ្លើយតបគ្រប់ទំហំអេក្រង់', en: 'Mobile-first responsive layouts' },
      { km: 'សមាសភាគកូដ Vue 3 & TypeScript', en: 'Modular Vue 3 & TypeScript architecture' },
      { km: 'អក្សរខ្មែរ និងអង់គ្លេសត្រឹមត្រូវតាមស្តង់ដារ', en: 'Crisp bilingual Khmer & English typography' },
    ],
    iconName: 'Layout',
  },
  {
    id: 'backend',
    title: { km: 'កសាងប្រព័ន្ធ Server និង API', en: 'Backend & API Services' },
    description: {
      km: 'សរសេរប្រព័ន្ធគ្រប់គ្រងទិន្នន័យ និងសេវាកម្មតភ្ជាប់ API ដែលមានសុវត្ថិភាព និងរៀបចំរចនាសម្ព័ន្ធច្បាស់លាស់។',
      en: 'Maintainable Node.js and Express APIs with strict input validation and secure session handling.',
    },
    items: [
      { km: 'រចនាសម្ព័ន្ធ REST API ច្បាស់លាស់', en: 'Clean RESTful API design' },
      { km: 'ប្រព័ន្ធចូលគណនី និងបែងចែកសិទ្ធិ', en: 'JWT auth & role-based permissions' },
      { km: 'ការការពារសុវត្ថិភាព និងការបញ្ជូនទិន្នន័យរហ័ស', en: 'Rate limiting & input sanitization' },
    ],
    iconName: 'Server',
  },
  {
    id: 'fullstack',
    title: { km: 'ប្រព័ន្ធកម្មវិធីពេញលេញ', en: 'Full-Stack Web Systems' },
    description: {
      km: 'តភ្ជាប់ផ្នែកខាងមុខ ផ្នែកខាងក្រោយ និងមូលដ្ឋានទិន្នន័យចូលគ្នាជាប្រព័ន្ធគ្រប់គ្រងតែមួយ។',
      en: 'Complete end-to-end platforms integrating UI workflows, business logic, and persistent data storage.',
    },
    items: [
      { km: 'ប្រព័ន្ធគ្រប់គ្រងសាលា និងអាជីវកម្ម', en: 'Academic & operational management portals' },
      { km: 'ផ្ទាំងគ្រប់គ្រងទិន្នន័យតាមពេលវេលាជាក់ស្តែង', en: 'Real-time dashboards & live updates' },
      { km: 'ការវេចខ្ចប់ និងដាក់ដំណើរការជាក់ស្តែង', en: 'Production bundling & release setup' },
    ],
    iconName: 'Layers',
  },
  {
    id: 'api-database',
    title: { km: 'មូលដ្ឋានទិន្នន័យ និង Cloud Server', en: 'Databases & Deployment' },
    description: {
      km: 'រៀបចំទម្រង់មូលដ្ឋានទិន្នន័យឱ្យត្រឹមត្រូវ និងដាក់ពង្រាយកម្មវិធីលើម៉ាស៊ីនបម្រើដោយប្រើ Docker។',
      en: 'Structured schema design, database migrations, and containerized hosting setups.',
    },
    items: [
      { km: 'PostgreSQL, MySQL & MongoDB', en: 'PostgreSQL, MySQL & MongoDB modeling' },
      { km: 'កញ្ចប់ដំណើរការ Docker & Linux', en: 'Docker & Linux server configuration' },
      { km: 'ការតាមដានល្បឿន និងស្ថិរភាពប្រព័ន្ធ', en: 'Performance tuning & uptime checks' },
    ],
    iconName: 'Database',
  },
] as const;

export const REASONS_TO_WORK: readonly ReasonItem[] = [
  {
    id: 'clean-architecture',
    title: { km: 'កូដស្អាត ងាយស្រួលថែទាំ', en: 'Clean & Maintainable Code' },
    description: {
      km: 'រៀបចំឯកសារកូដតាមផ្នែកច្បាស់លាស់ និងប្រើប្រាស់ TypeScript ដើម្បីកាត់បន្ថយកំហុស និងងាយស្រួលកែលម្អបន្ត។',
      en: 'Modular file organization with strict TypeScript contracts so future updates never break existing screens.',
    },
    actionLabel: { km: 'មើលជំនាញបច្ចេកទេស', en: 'View Technical Stack' },
    targetSection: '#skills',
    iconName: 'Code2',
  },
  {
    id: 'security-speed',
    title: { km: 'សុវត្ថិភាព និងល្បឿនជាអាទិភាព', en: 'Security & Speed First' },
    description: {
      km: 'ផ្ទៀងផ្ទាត់ទិន្នន័យគ្រប់ជំហាន ការពារសិទ្ធិចូលប្រើ និងកាត់បន្ថយទំហំឯកសារដើម្បីឱ្យទំព័របើកបានរហ័ស។',
      en: 'Strict input verification, safe auth flows, and lean asset bundles for fast loading on mobile networks.',
    },
    actionLabel: { km: 'មើលគម្រោងជាក់ស្តែង', en: 'Inspect Live Projects' },
    targetSection: '#projects',
    iconName: 'ShieldCheck',
  },
  {
    id: 'end-to-end',
    title: { km: 'ទទួលខុសត្រូវពីដើមដល់ចប់', en: 'End-to-End Ownership' },
    description: {
      km: 'ចាប់ពីការរៀបចំប្លង់ ការសរសេរកូដ រហូតដល់ការដាក់ឱ្យដំណើរការលើ Server ពិតប្រាកដ និងការធ្វើតេស្តលើឧបករណ៍ជាក់ស្តែង។',
      en: 'From initial planning and interface craft to real deployment and cross-device testing before handoff.',
    },
    actionLabel: { km: 'ចាប់ផ្តើមពិភាក្សាការងារ', en: 'Start a Conversation' },
    targetSection: '#contact',
    iconName: 'Rocket',
  },
] as const;

export const SKILL_METRICS: readonly SkillMetricCard[] = [
  {
    id: 'frontend-eng',
    title: { km: 'ការអភិវឌ្ឍផ្នែកខាងមុខ (Frontend)', en: 'Frontend Engineering' },
    percentage: 92,
    summary: { km: 'Vue 3, TypeScript, Tailwind CSS', en: 'Vue 3, TypeScript, Tailwind CSS' },
  },
  {
    id: 'backend-eng',
    title: { km: 'ប្រព័ន្ធ Server និង REST API', en: 'Backend & API Logic' },
    percentage: 86,
    summary: { km: 'Node.js, Express, JWT Auth', en: 'Node.js, Express, JWT Auth' },
  },
  {
    id: 'database-eng',
    title: { km: 'ការរៀបចំមូលដ្ឋានទិន្នន័យ', en: 'Database Architecture' },
    percentage: 84,
    summary: { km: 'PostgreSQL, MongoDB, MySQL', en: 'PostgreSQL, MongoDB, MySQL' },
  },
  {
    id: 'devops-eng',
    title: { km: 'ការគ្រប់គ្រង Server និង DevOps', en: 'DevOps & Deployment' },
    percentage: 80,
    summary: { km: 'Docker, Linux, CI/CD, Nginx', en: 'Docker, Linux, CI/CD, Nginx' },
  },
] as const;

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'frontend',
    title: { km: 'ផ្នែកចំណុចប្រទាក់ខាងមុខ (Frontend)', en: 'Frontend Engineering' },
    subtitle: {
      km: 'បច្ចេកវិទ្យាសម្រាប់សាងសង់ទំព័រគេហទំព័ររលូន និងឆ្លើយតបគ្រប់ទំហំអេក្រង់',
      en: 'Tools for responsive interfaces and structured client state',
    },
    iconName: 'Code2',
    skills: [
      {
        name: 'Vue 3',
        highlight: {
          km: 'សរសេរដោយប្រើ Composition API និងបែងចែកសមាសភាគកូដស្អាត',
          en: 'Composition API architecture with modular reusable components',
        },
        category: 'frontend',
      },
      {
        name: 'TypeScript',
        highlight: {
          km: 'កំណត់ប្រភេទទិន្នន័យច្បាស់លាស់ ជួយការពារកំហុសមុនពេលដំណើរការ',
          en: 'Strict interface contracts across UI components and API payloads',
        },
        category: 'frontend',
      },
      {
        name: 'JavaScript',
        highlight: {
          km: 'ស្តង់ដារ ESNext និងការគ្រប់គ្រងដំណើរការ Async យ៉ាងរលូន',
          en: 'Modern ESNext standards and clean asynchronous control flow',
        },
        category: 'frontend',
      },
      {
        name: 'Tailwind CSS',
        highlight: {
          km: 'រចនាប្លង់តាមខ្នាតស្តង់ដារ លឿន និងស៊ីសង្វាក់គ្នាលើគ្រប់ទំព័រ',
          en: 'Consistent utility-driven spacing, color tokens, and responsive grids',
        },
        category: 'frontend',
      },
      {
        name: 'HTML5 & CSS3',
        highlight: {
          km: 'រចនាសម្ព័ន្ធកូដត្រឹមត្រូវ ងាយស្រួលស្វែងរក (SEO) និងគាំទ្រការប្រើប្រាស់ទូទៅ',
          en: 'Semantic markup, accessible landmarks, and clean modern layout rules',
        },
        category: 'frontend',
      },
      {
        name: 'Three.js',
        highlight: {
          km: 'បង្ហាញក្រាហ្វិក និងផ្ទាំងអន្តរកម្មលើគេហទំព័រតាមតម្រូវការ',
          en: 'Interactive 3D scenes and hardware/math visualizations when needed',
        },
        category: 'frontend',
      },
    ],
  },
  {
    id: 'backend',
    title: { km: 'ផ្នែកដំណើរការខាងក្រោយ (Backend)', en: 'Backend & APIs' },
    subtitle: {
      km: 'សេវាកម្ម Server ដែលរឹងមាំ មានសុវត្ថិភាព និងដំណើរការទិន្នន័យត្រឹមត្រូវ',
      en: 'Reliable server runtimes, APIs, and authentication layers',
    },
    iconName: 'Server',
    skills: [
      {
        name: 'Node.js',
        highlight: {
          km: 'ដំណើរការសំណើទិន្នន័យច្រើនស្របគ្នាបានរហ័ស និងមានស្ថិរភាព',
          en: 'Fast event-driven server runtime for APIs and real-time services',
        },
        category: 'backend',
      },
      {
        name: 'Express.js',
        highlight: {
          km: 'បែងចែក Routes, Controllers និង Services តាមលំដាប់ច្បាស់លាស់',
          en: 'Clean layered routing, middleware pipelines, and error handling',
        },
        category: 'backend',
      },
      {
        name: 'REST APIs',
        highlight: {
          km: 'រៀបចំ Endpoint តាមស្តង់ដារ HTTP និងមានការបែងចែកទំព័រទិន្នន័យត្រឹមត្រូវ',
          en: 'Consistent response envelopes, status discipline, and pagination',
        },
        category: 'backend',
      },
      {
        name: 'JWT & OAuth2',
        highlight: {
          km: 'ផ្ទៀងផ្ទាត់គណនី និងបែងចែកសិទ្ធិតាមតួនាទី',
          en: 'Token-based authentication and role-scoped authorization guards',
        },
        category: 'backend',
      },
      {
        name: 'WebSocket & SSE',
        highlight: {
          km: 'ធ្វើបច្ចុប្បន្នភាពទិន្នន័យភ្លាមៗដោយមិនបាច់ផ្ទុកទំព័រឡើងវិញ',
          en: 'Live event streams for attendance tracking and status telemetry',
        },
        category: 'backend',
      },
      {
        name: 'Security Middleware',
        highlight: {
          km: 'ការពារការវាយប្រហារផ្សេងៗ ដូចជា Rate Limiting និងការត្រួតពិនិត្យទិន្នន័យបញ្ចូល',
          en: 'Helmet headers, CORS whitelisting, rate limiting, and sanitization',
        },
        category: 'backend',
      },
    ],
  },
  {
    id: 'database',
    title: { km: 'មូលដ្ឋានទិន្នន័យ (Databases)', en: 'Databases & Caching' },
    subtitle: {
      km: 'ការរៀបចំរចនាសម្ព័ន្ធទិន្នន័យ និងការបង្កើនល្បឿនទាញយកទិន្នន័យ',
      en: 'Relational modeling, document stores, and low-latency caching',
    },
    iconName: 'Database',
    skills: [
      {
        name: 'PostgreSQL',
        highlight: {
          km: 'រចនាតារាងទិន្នន័យទំនាក់ទំនង និងសរសេរសំណួរទិន្នន័យស្មុគស្មាញ',
          en: 'Structured relational schemas, foreign keys, and indexed queries',
        },
        category: 'database',
      },
      {
        name: 'MongoDB',
        highlight: {
          km: 'រៀបចំទិន្នន័យឯកសារ Mongoose និងប្រើ Index ដើម្បីស្វែងរកបានរហ័ស',
          en: 'Document modeling with Mongoose and compound ESR indexing',
        },
        category: 'database',
      },
      {
        name: 'MySQL',
        highlight: {
          km: 'គ្រប់គ្រងទិន្នន័យប្រព័ន្ធគ្រប់គ្រងទូទៅ និងការរក្សាទុកប្រកបដោយសណ្តាប់ធ្នាប់',
          en: 'Reliable transactional storage for academic and web backends',
        },
        category: 'database',
      },
      {
        name: 'Redis',
        highlight: {
          km: 'រក្សាទុកទិន្នន័យបណ្តោះអាសន្ន ជួយកាត់បន្ថយបន្ទុកលើមូលដ្ឋានទិន្នន័យ',
          en: 'Fast in-memory caching for sessions and frequent lookups',
        },
        category: 'database',
      },
      {
        name: 'Database Migrations',
        highlight: {
          km: 'កែប្រែទម្រង់តារាងទិន្នន័យជាដំណាក់កាលដោយមិនបាត់បង់ទិន្នន័យចាស់',
          en: 'Safe versioned schema changes across development and production',
        },
        category: 'database',
      },
      {
        name: 'Prisma ORM',
        highlight: {
          km: 'ភ្ជាប់ទិន្នន័យជាមួយ TypeScript ឱ្យកាន់តែងាយស្រួល និងមានសុវត្ថិភាព',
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
      km: 'ការគ្រប់គ្រងកំណែប្រែកូដ ការវេចខ្ចប់កម្មវិធី និងការបង្ហោះលើម៉ាស៊ីនបម្រើ',
      en: 'Version control, build tooling, and containerized server workflows',
    },
    iconName: 'Cpu',
    skills: [
      {
        name: 'Git & GitHub',
        highlight: {
          km: 'គ្រប់គ្រងសាខាកូដ ពិនិត្យកូដ និងសហការការងារជាក្រុម',
          en: 'Clean branching workflows, commit hygiene, and collaboration',
        },
        category: 'tools',
      },
      {
        name: 'Docker',
        highlight: {
          km: 'វេចខ្ចប់កម្មវិធី និងមូលដ្ឋានទិន្នន័យឱ្យដំណើរការដូចគ្នាគ្រប់ម៉ាស៊ីន',
          en: 'Multi-stage Dockerfiles and Docker Compose local/prod stacks',
        },
        category: 'tools',
      },
      {
        name: 'Vite',
        highlight: {
          km: 'បង្កើត និងចងក្រងឯកសារគេហទំព័រឱ្យមានទំហំតូច និងផ្ទុកបានលឿន',
          en: 'Rapid local dev servers and lean optimized production bundles',
        },
        category: 'tools',
      },
      {
        name: 'Postman',
        highlight: {
          km: 'សាកល្បង និងផ្ទៀងផ្ទាត់រាល់ Endpoint API មុនពេលភ្ជាប់ជាមួយផ្ទៃមុខ',
          en: 'Endpoint verification, payload contracts, and auth flow testing',
        },
        category: 'tools',
      },
      {
        name: 'VS Code',
        highlight: {
          km: 'រៀបចំបរិស្ថានសរសេរកូដ និងឧបករណ៍ជំនួយឱ្យធ្វើការបានរហ័ស',
          en: 'Customized TypeScript and Vue tooling workflow',
        },
        category: 'tools',
      },
      {
        name: 'Linux / Bash',
        highlight: {
          km: 'បញ្ជា និងរៀបចំសេវាកម្ម Nginx, SSH និងប្រព័ន្ធលើម៉ាស៊ីនបម្រើ Linux',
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
      km: 'ប្រព័ន្ធស្កេនវត្តមានតាមទីតាំងភូមិសាស្ត្រពិត និងការរៀបចំវេនប្រចាំថ្ងៃ',
      en: 'Geolocation-verified attendance, projector shift scheduling, and campus operations',
    },
    category: { km: 'ប្រព័ន្ធពេញលេញ (Full Stack)', en: 'Full Stack' },
    description: {
      km: 'វេទិកាគ្រប់គ្រងការសិក្សា និងប្រតិបត្តិការថ្នាក់រៀន ដែលរួមបញ្ចូលប្រព័ន្ធស្កេនវត្តមានការពារការបន្លំតាមទីតាំង GPS ពិតប្រាកដ ការចាត់ចែងវេនប្រចាំថ្ងៃ និងកាលវិភាគសិក្សា។',
      en: 'A campus operations platform featuring anti-spoof geolocation attendance check-in, automated shift rotation, and live schedule tracking.',
    },
    challenge: {
      km: 'ទប់ស្កាត់ការស្កេនវត្តមានជំនួសគ្នាពីចម្ងាយ កាត់បន្ថយការយឺតយ៉ាវពេលបើកប្រព័ន្ធដំបូង និងដោះស្រាយការគណនាថ្ងៃបុណ្យជាតិតាមប្រតិទិនចន្ទគតិខ្មែរ។',
      en: 'Preventing remote proxy check-ins, eliminating cold-start delays, and accurately handling Khmer lunar calendar holidays in scheduling.',
    },
    solution: {
      km: 'បានអនុវត្តការផ្ទៀងផ្ទាត់ទីតាំងតាមកូអរដោនេផែនដី ប្រព័ន្ធចងចាំបណ្តោះអាសន្នសម្រាប់ទិន្នន័យសកម្ម និងក្បួនដោះស្រាយផ្គូផ្គងវេនដោយស្វ័យប្រវត្តិ។',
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
      km: 'ការអនុវត្តពិជគណិតលីនេអ៊ែរ Gaussian Elimination & Least Squares លើកម្មវិធីរុករក',
      en: 'Interactive Linear Algebra & Least Squares optimization for resource scheduling',
    },
    category: { km: 'គណិតវិទ្យាកុំព្យូទ័រ', en: 'Mathematics' },
    description: {
      km: 'កម្មវិធីគណនាគណិតវិទ្យាដែលអនុវត្តវិធីសាស្ត្រ Gaussian Elimination និង Least Squares ដើម្បីជួយបែងចែកពេលវេលា និងធនធានវេជ្ជសាស្ត្រឱ្យមានប្រសិទ្ធភាព។',
      en: 'A numerical computation web tool applying Gaussian Elimination with Partial Pivoting and Least Squares modeling to balance clinical schedules.',
    },
    challenge: {
      km: 'រក្សាភាពត្រឹមត្រូវនៃលេខទសភាគលើម៉ាទ្រីសទំហំធំ និងបង្ហាញជំហានគណនាម្តងមួយជំហានឱ្យងាយស្រួលតាមដាន និងយល់ច្បាស់។',
      en: 'Maintaining floating-point accuracy on larger matrices while rendering clear step-by-step elimination stages directly in the browser.',
    },
    solution: {
      km: 'បានសរសេរម៉ាស៊ីនគណនាដោយប្រើបច្ចេកទេស Partial Pivoting កម្រិតលម្អៀង Epsilon (1e-10) និងបង្ហាញលទ្ធផលជាជំហានភ្លាមៗ។',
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
      km: 'ប្រព័ន្ធសោរទ្វារឌីជីថលឆ្លាតវៃ (IoT)',
      en: 'Smart Digital Door Lock System (IoT)',
    },
    tagline: {
      km: 'ប្រព័ន្ធ Arduino Uno & Nano សុវត្ថិភាព ៤ កម្រិត ភ្ជាប់ជាមួយផ្ទាំងបញ្ជា Web Bluetooth',
      en: 'Dual-microcontroller security lock with 4 auth layers and Web Bluetooth portal',
    },
    category: { km: 'ផ្នែករឹង និង IoT', en: 'Hardware / Embedded' },
    description: {
      km: 'ប្រព័ន្ធសុវត្ថិភាពទ្វារឆ្លាតវៃសម្រាប់មហាវិទ្យាល័យវិស្វកម្ម ដែលដំណើរការលើ Arduino Uno Master និង Nano Slave រួមបញ្ចូលក្តារចុច ស្កេនក្រយៅដៃ កាត RFID និងការបញ្ជាតាម Web Bluetooth។',
      en: 'Embedded hardware security system combining keypad PIN, optical fingerprint, RFID cards, and browser-based Web Bluetooth telemetry.',
    },
    challenge: {
      km: 'ធ្វើឱ្យមីក្រូកុងត្រូល័រទាំងពីរផ្ទេរទិន្នន័យគ្នាបានលឿនដោយគ្មានការគាំង គ្រប់គ្រងចរន្តភ្លើងម៉ូទ័រសោរ និងបញ្ជាផ្ទាល់ពីគេហទំព័រតាម Bluetooth។',
      en: 'Synchronizing dual-microcontroller serial communication reliably without race conditions while supporting live browser BLE control.',
    },
    solution: {
      km: 'បានរចនាសៀគ្វី Master-Slave តាម I2C/UART ប្រើ State-Machine ការពារការកកស្ទះទិន្នន័យ និងសាងសង់ Web Dashboard បង្ហាញប្រវត្តិចេញចូលភ្លាមៗ។',
      en: 'Engineered a Master-Slave I2C/UART state machine paired with a real-time Web Bluetooth telemetry dashboard.',
    },
    metrics: [
      {
        label: { km: 'ស្រទាប់សុវត្ថិភាព', en: 'Auth Layers' },
        value: { km: '៤ កម្រិត', en: '4 Layers' },
      },
      {
        label: { km: 'ផ្នែករឹងស្នូល', en: 'Hardware' },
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
      km: 'រូបភាពប្រព័ន្ធសោរទ្វារឌីជីថលឆ្លាតវៃ',
      en: 'Digital Door Lock Web Bluetooth Dashboard Preview',
    },
  },
] as const;

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    number: '01',
    title: { km: 'ស្វែងយល់ពីបញ្ហា', en: 'Discover' },
    summary: { km: 'ស្តាប់តម្រូវការពិត', en: 'Clarify real needs' },
    description: {
      km: 'សិក្សាពីគោលបំណង លំហូរការងារជាក់ស្តែង និងលក្ខខណ្ឌបច្ចេកទេសជាក់ស្តែង។',
      en: 'Align on goals, user workflows, and practical technical constraints.',
    },
    deliverables: [
      { km: 'កំណត់ត្រាតម្រូវការ', en: 'Scope brief' },
      { km: 'លំហូរការងារ', en: 'User flow' },
    ],
  },
  {
    number: '02',
    title: { km: 'រៀបចំគ្រោងប្រព័ន្ធ', en: 'Architect' },
    summary: { km: 'រៀបចំរចនាសម្ព័ន្ធ', en: 'Structure data & APIs' },
    description: {
      km: 'កំណត់តារាងទិន្នន័យ ទម្រង់ API និងជ្រើសរើសបច្ចេកវិទ្យាដែលសមស្រប។',
      en: 'Design database schemas, API contracts, and clean system boundaries.',
    },
    deliverables: [
      { km: 'ម៉ូដែលទិន្នន័យ', en: 'Data model' },
      { km: 'ប្លង់ API', en: 'API plan' },
    ],
  },
  {
    number: '03',
    title: { km: 'រចនាចំណុចប្រទាក់', en: 'Design UI' },
    summary: { km: 'ប្លង់ស្អាត ងាយស្រួលប្រើ', en: 'Simple & clear layout' },
    description: {
      km: 'រៀបចំប្លង់អេក្រង់ ពណ៌ និងទំហំអក្សរឱ្យមើលស្រួលលើទូរស័ព្ទ និងកុំព្យូទ័រ។',
      en: 'Craft uncluttered screens with strong contrast and responsive sizing.',
    },
    deliverables: [
      { km: 'ប្រព័ន្ធពណ៌ និងអក្សរ', en: 'Design tokens' },
      { km: 'ប្លង់អេក្រង់', en: 'Screen layouts' },
    ],
  },
  {
    number: '04',
    title: { km: 'សរសេរកូដ និងភ្ជាប់ប្រព័ន្ធ', en: 'Build' },
    summary: { km: 'អភិវឌ្ឍកូដស្អាត', en: 'Clean typed codebase' },
    description: {
      km: 'សរសេរកូដតាមផ្នែកច្បាស់លាស់ ភ្ជាប់ Backend និងផ្ទៀងផ្ទាត់សុវត្ថិភាព។',
      en: 'Implement modular frontend components, APIs, and validation rules.',
    },
    deliverables: [
      { km: 'កូដប្រភពស្អាត', en: 'Modular code' },
      { km: 'ការតភ្ជាប់ទិន្នន័យ', en: 'API integration' },
    ],
  },
  {
    number: '05',
    title: { km: 'តេស្ត និងដាក់ដំណើរការ', en: 'Ship' },
    summary: { km: 'ពិនិត្យមុនប្រគល់', en: 'Verify & deploy' },
    description: {
      km: 'សាកល្បងលើឧបករណ៍ជាក់ស្តែង ពិនិត្យល្បឿន និងដាក់ឱ្យដំណើរការលើ Server។',
      en: 'Cross-device testing, bundle checks, and clean production release.',
    },
    deliverables: [
      { km: 'ការធ្វើតេស្តលើឧបករណ៍', en: 'QA verification' },
      { km: 'ដាក់ដំណើរការផ្ទាល់', en: 'Live deployment' },
    ],
  },
] as const;

export const EXPERIENCES: readonly ExperienceItem[] = [
  {
    id: 'ite-engineering-track',
    eraBadge: { km: 'បច្ចុប្បន្ន', en: 'Current' },
    period: { km: '២០២៣ — បច្ចុប្បន្ន', en: '2023 — Present' },
    role: {
      km: 'និស្សិតវិស្វកម្មបច្ចេកវិទ្យាព័ត៌មាន & អ្នកអភិវឌ្ឍន៍ប្រព័ន្ធ Full-Stack',
      en: 'IT Engineering Student & Full-Stack Builder',
    },
    company: 'សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ (ITE) / DyteTech',
    description: {
      km: 'សិក្សាស្រាវជ្រាវ និងអភិវឌ្ឍគម្រោងកម្មវិធីគេហទំព័រជាក់ស្តែង ដោយផ្តោតលើរចនាសម្ព័ន្ធកូដស្អាត សុវត្ថិភាពទិន្នន័យ និងដំណោះស្រាយដែលប្រើបានពិតប្រាកដក្នុងសាលា និងការងារ។',
      en: 'Studying Information Technology Engineering while building production-ready web platforms, academic attendance tools, and hardware-connected dashboards.',
    },
    achievements: [
      {
        km: 'បង្កើតប្រព័ន្ធគ្រប់គ្រងការសិក្សា និងវត្តមាន ITE A3 សម្រាប់ការប្រើប្រាស់ជាក់ស្តែង។',
        en: 'Built and deployed the ITE A3 academic and geolocation attendance platform.',
      },
      {
        km: 'សាងសង់ប្រព័ន្ធសោរទ្វារឆ្លាតវៃ IoT តភ្ជាប់ Arduino ជាមួយគេហទំព័រតាម Web Bluetooth។',
        en: 'Engineered an Arduino-powered smart lock controlled live via Web Bluetooth.',
      },
      {
        km: 'បង្កើតកម្មវិធីគណនាគណិតវិទ្យា Linear Algebra លើគេហទំព័រសម្រាប់បែងចែកកាលវិភាគ។',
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
      km: 'វគ្គបណ្តុះបណ្តាលវិស្វកម្ម DevOps Essential',
      en: 'DevOps Essential Engineering Program',
    },
    company: 'TFDevs',
    subtitle: 'Batch 1 (ON-DE-I-26)',
    description: {
      km: 'បានបញ្ចប់វគ្គបណ្តុះបណ្តាល DevOps Essential នៅ TFDevs ផ្តោតលើការរៀបចំ Docker Container, Docker Compose, ប្រព័ន្ធ CI/CD និងការគ្រប់គ្រងម៉ាស៊ីនបម្រើ Linux Cloud។',
      en: 'Completed DevOps Essential training at TFDevs focused on Docker containerization, Docker Compose orchestration, CI/CD automation, and Linux cloud hosting.',
    },
    achievements: [
      {
        km: 'រៀបចំ Dockerfiles ជាដំណាក់កាល និង Docker Compose សម្រាប់បរិស្ថានប្រតិបត្តិការ។',
        en: 'Built multi-stage Docker images and multi-service Compose environments.',
      },
      {
        km: 'អនុវត្តខ្សែសង្វាក់បញ្ចេញកូដស្វ័យប្រវត្តិ (CI/CD) និងការដំឡើងលើ Server ពិតប្រាកដ។',
        en: 'Configured automated CI/CD pipelines and cloud server deployments.',
      },
      {
        km: 'ទទួលបានវិញ្ញាបនបត្រផ្លូវការពី TFDevs (លេខសម្គាល់៖ TFD-2026-000054)។',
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
  { label: { km: 'ការពារសុវត្ថិភាពទិន្នន័យ', en: 'Security First' }, icon: 'Shield' },
  { label: { km: 'ល្បឿនផ្ទុកទំព័ររហ័ស', en: 'Fast Performance' }, icon: 'Zap' },
  { label: { km: 'ដំណើរការលើ Server រឹងមាំ', en: 'Reliable Hosting' }, icon: 'Server' },
] as const;

export const CONTACT_INFO = {
  eyebrow: { km: 'ទំនាក់ទំនង', en: 'CONTACT' },
  headline: {
    km: 'មានគម្រោងថ្មី ឬចង់ពិភាក្សាការងារជាមួយខ្ញុំ?',
    en: 'Have a project or role in mind?',
  },
  supportingText: {
    km: 'លោកអ្នកអាចផ្ញើសារមកខ្ញុំផ្ទាល់តាមរយៈទម្រង់ខាងក្រោម ឬអ៊ីមែល ដើម្បីពិភាក្សាអំពីតម្រូវការគេហទំព័រ និងប្រព័ន្ធកម្មវិធី។',
    en: 'Send a note using the form below or reach out directly via email to discuss web applications, architecture, or collaboration.',
  },
  email: 'dyte.vichea.dev@gmail.com',
  location: { km: 'រាជធានីភ្នំពេញ ប្រទេសកម្ពុជា', en: 'Phnom Penh, Cambodia' },
  socials: [
    { name: 'GitHub', url: 'https://github.com/sereyvichea2828', handle: '@sereyvichea2828' },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/try-sereyvichea-8a890a436/',
      handle: 'Try Sereyvichea',
    },
    {
      name: 'អ៊ីមែល',
      url: 'mailto:dyte.vichea.dev@gmail.com',
      handle: 'dyte.vichea.dev@gmail.com',
    },
  ],
  projectTypes: [
    { km: 'គេហទំព័រ និងកម្មវិធីពេញលេញ (Full-Stack)', en: 'Full-Stack Web Application' },
    { km: 'ចំណុចប្រទាក់គេហទំព័រ (Frontend UI)', en: 'Frontend Interface & Redesign' },
    { km: 'ប្រព័ន្ធ Server និង REST API', en: 'Backend API & Database' },
    { km: 'ការបង្ហោះ និងរៀបចំ Docker / Server', en: 'Docker & Server Deployment' },
    { km: 'កិច្ចសហការការងារ ឬហាត់ការ', en: 'Engineering Role / Collaboration' },
  ],
} as const;
