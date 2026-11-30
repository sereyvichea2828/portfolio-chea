import type { LocalizedText } from '@/composables/useLocale';
import type {
  Project,
  ExperienceItem,
  NavItem,
  ServiceItem,
  ReasonItem,
  ProcessStep,
} from '@/types/portfolio';

export const NAVIGATION_ITEMS: readonly NavItem[] = [
  { label: { km: 'សំណួរ', en: 'Q&A' }, href: '#about' },
  { label: { km: 'សេវាកម្ម', en: 'Services' }, href: '#services' },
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
    km: 'អ្នកធ្វើវេបសាយ',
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
    km: 'ទ្រី សេរីវិជ្ជា — អ្នកធ្វើវេបសាយ',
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
        km: 'ខ្ញុំធ្វើវេបសាយសាមញ្ញសម្រាប់អាជីវកម្ម វេបសាយលក់ទំនិញអនឡាញ ប្រព័ន្ធកត់ត្រាព័ត៌មាន និងបន្ថែមមុខងារពិសេសតាមដែលអ្នកចង់បាន។',
        en: 'Simple business websites, online shops, record-keeping systems and special features you need.',
      },
      hasCertificate: false,
    },
    {
      id: 'stack',
      keywords: ['បច្ចេកវិទ្យា', 'ប្រើអ្វី', 'ភាសា', 'technolog', 'stack', 'vue', 'node', 'database'],
      question: { km: 'អ្នកប្រើបច្ចេកវិទ្យាអ្វីខ្លះ?', en: 'Which technologies do you use?' },
      answer: {
        km: 'ខ្ញុំប្រើឧបករណ៍ទំនើបដែលគេនិយមប្រើ ដើម្បីធ្វើវេបសាយ រក្សាទុកព័ត៌មាន និងដាក់លើអ៊ីនធឺណិត។',
        en: 'Vue 3, TypeScript, Tailwind CSS, Node.js, PostgreSQL, MongoDB, MySQL and Docker.',
      },
      hasCertificate: false,
    },
    {
      id: 'projects',
      keywords: ['គម្រោង', 'ស្នាដៃ', 'ធ្លាប់', 'project', 'built', 'portfolio'],
      question: { km: 'អ្នកធ្លាប់ធ្វើគម្រោងអ្វីខ្លះ?', en: 'What have you built?' },
      answer: {
        km: 'ប្រព័ន្ធស្រង់វត្តមានសិស្ស ITE A3 កម្មវិធីរៀបកាលវិភាគមន្ទីរពេទ្យ និងសោទ្វារបញ្ជាតាមវេបសាយ។',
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
        km: 'មាន។ វិញ្ញាបនបត្រ «DevOps Essential» (វគ្គរៀនដាក់ប្រព័ន្ធឱ្យដំណើរការ) ពី TFDevs (លេខ៖ TFD-2026-000054)។',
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
    title: { km: 'រចនាវេបសាយ', en: 'Frontend Development' },
    description: {
      km: 'វេបសាយទំនើប បើកលឿន មើលច្បាស់ ហើយងាយប្រើលើគ្រប់ឧបករណ៍។',
      en: 'Fast, clean, responsive interfaces built for everyday usability across mobile and desktop devices.',
    },
    items: [
      { km: 'ប្រើបានល្អលើទូរស័ព្ទ និងកុំព្យូទ័រ', en: 'Mobile-first responsive layouts' },
      { km: 'អាចបន្ថែមមុខងារនៅពេលក្រោយ', en: 'Modular Vue 3 & TypeScript architecture' },
      { km: 'អក្សរខ្មែរ និងអង់គ្លេសអានងាយ', en: 'Crisp bilingual Khmer & English typography' },
    ],
    iconName: 'Layout',
  },
  {
    id: 'backend',
    title: { km: 'ប្រព័ន្ធដំណើរការខាងក្នុង', en: 'Backend & API Services' },
    description: {
      km: 'ធ្វើផ្នែកដែលអ្នកមើលមិនឃើញ ដូចជាការរក្សាទុក និងផ្ញើព័ត៌មាន ឱ្យមានសុវត្ថិភាព។',
      en: 'Maintainable Node.js and Express APIs with strict input validation and secure session handling.',
    },
    items: [
      { km: 'ភ្ជាប់ជាមួយកម្មវិធីផ្សេងបាន', en: 'Clean RESTful API design' },
      { km: 'ចូលគណនី និងកំណត់សិទ្ធិអ្នកប្រើ', en: 'JWT auth & role-based permissions' },
      { km: 'ការពារព័ត៌មានឱ្យមានសុវត្ថិភាព', en: 'Rate limiting & input sanitization' },
    ],
    iconName: 'Server',
  },
  {
    id: 'fullstack',
    title: { km: 'ប្រព័ន្ធពេញលេញ', en: 'Full-Stack Web Systems' },
    description: {
      km: 'ធ្វើគ្រប់ផ្នែក តាំងពីអេក្រង់ដែលអ្នកប្រើ រហូតដល់ការរក្សាទុកព័ត៌មាន។',
      en: 'Complete end-to-end platforms integrating UI workflows, business logic, and persistent data storage.',
    },
    items: [
      { km: 'ប្រព័ន្ធសម្រាប់សាលា និងអាជីវកម្ម', en: 'Academic & operational management portals' },
      { km: 'មើលព័ត៌មានថ្មីបានភ្លាមៗ', en: 'Real-time dashboards & live updates' },
      { km: 'ដំឡើង និងបើកឱ្យប្រើប្រាស់', en: 'Production bundling & release setup' },
    ],
    iconName: 'Layers',
  },
  {
    id: 'api-database',
    title: { km: 'រក្សាទុកព័ត៌មាន និងដាក់លើអ៊ីនធឺណិត', en: 'Databases & Deployment' },
    description: {
      km: 'រៀបចំព័ត៌មានឱ្យមានសណ្តាប់ធ្នាប់ ហើយដាក់ប្រព័ន្ធលើអ៊ីនធឺណិតឱ្យគេចូលប្រើបាន។',
      en: 'Structured schema design, database migrations, and containerized hosting setups.',
    },
    items: [
      { km: 'រៀបចំព័ត៌មានឱ្យមានរបៀប', en: 'PostgreSQL, MySQL & MongoDB modeling' },
      { km: 'ដាក់វេបសាយលើអ៊ីនធឺណិត', en: 'Docker & Linux server configuration' },
      { km: 'ពិនិត្យល្បឿន និងដំណើរការវេបសាយ', en: 'Performance tuning & uptime checks' },
    ],
    iconName: 'Database',
  },
] as const;

export const REASONS_TO_WORK: readonly ReasonItem[] = [
  {
    id: 'clean-architecture',
    title: { km: 'កូដស្អាត ងាយកែ', en: 'Clean & Maintainable Code' },
    description: {
      km: 'សរសេរកូដមានរបៀបរៀបរយ ដើម្បីកាត់បន្ថយកំហុស ហើយងាយកែបន្ត។',
      en: 'Modular file organization with strict TypeScript contracts so future updates never break existing screens.',
    },
    actionLabel: { km: 'មើលបទពិសោធន៍', en: 'View Experience' },
    targetSection: '#experience',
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
      km: 'ចាប់ពីរៀបចំគម្រោង សរសេរកូដ ដាក់លើអ៊ីនធឺណិត រហូតដល់សាកល្បងលើទូរស័ព្ទ និងកុំព្យូទ័រ មុនពេលប្រគល់ការងារ។',
      en: 'From initial planning and interface craft to real deployment and cross-device testing before handoff.',
    },
    actionLabel: { km: 'ទាក់ទងមកខ្ញុំ', en: 'Start a Conversation' },
    targetSection: '#contact',
    iconName: 'Rocket',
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
      km: 'ប្រព័ន្ធគ្រប់គ្រងការសិក្សា មានការស្កេនវត្តមានដោយពិនិត្យទីតាំងទូរស័ព្ទ ដើម្បីការពារការបន្លំ ការចែកវេនប្រចាំថ្ងៃ និងកាលវិភាគរៀន។',
      en: 'A campus operations platform featuring anti-spoof geolocation attendance check-in, automated shift rotation, and live schedule tracking.',
    },
    challenge: {
      km: 'ការពារការស្កេនជំនួសគ្នាពីចម្ងាយ ធ្វើឱ្យប្រព័ន្ធបើកលឿននៅលើកដំបូង និងគណនាថ្ងៃបុណ្យជាតិតាមប្រតិទិនចន្ទគតិខ្មែរ។',
      en: 'Preventing remote proxy check-ins, eliminating cold-start delays, and accurately handling Khmer lunar calendar holidays in scheduling.',
    },
    solution: {
      km: 'ពិនិត្យថាសិស្សនៅកន្លែងរៀនពិត ចាំព័ត៌មានដែលប្រើញឹកញាប់ឱ្យបើកលឿន និងចែកវេនដោយស្វ័យប្រវត្តិ។',
      en: 'Implemented coordinate geofencing validation, optimized hot-path caching, and deterministic shift scheduling logic.',
    },
    metrics: [
      {
        label: { km: 'ទំហំប្រព័ន្ធ', en: 'Codebase' },
        value: { km: '៥៧ពាន់+ បន្ទាត់', en: '57K+ Lines' },
      },
      {
        label: { km: 'ល្បឿនឆ្លើយតប', en: 'API Latency' },
        value: { km: 'មិនដល់ ១ វិនាទី', en: '< 50ms' },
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
      km: 'ប្រើគណិតវិទ្យាជួយរៀបកាលវិភាគលើវេបសាយ',
      en: 'Interactive Linear Algebra & Least Squares optimization for resource scheduling',
    },
    category: { km: 'គណិតវិទ្យាកុំព្យូទ័រ', en: 'Mathematics' },
    description: {
      km: 'កម្មវិធីប្រើគណិតវិទ្យាគណនា ដើម្បីចែកពេលវេលា និងធនធានមន្ទីរពេទ្យឱ្យមានប្រសិទ្ធភាព។',
      en: 'A numerical computation web tool applying Gaussian Elimination with Partial Pivoting and Least Squares modeling to balance clinical schedules.',
    },
    challenge: {
      km: 'រក្សាចម្លើយឱ្យត្រឹមត្រូវ ទោះមានលេខច្រើន ហើយបង្ហាញការគណនាម្តងមួយជំហានឱ្យងាយយល់។',
      en: 'Maintaining floating-point accuracy on larger matrices while rendering clear step-by-step elimination stages directly in the browser.',
    },
    solution: {
      km: 'ប្រើវិធីគណនាដែលកាត់បន្ថយកំហុស និងបង្ហាញលទ្ធផលម្តងមួយជំហានភ្លាមៗ។',
      en: 'Built an in-browser solver using Partial Pivoting with 1e-10 epsilon precision and live step inspection.',
    },
    metrics: [
      {
        label: { km: 'ការបង្ហាញលទ្ធផល', en: 'Algorithm' },
        value: { km: 'ម្តងមួយជំហាន', en: 'O(n³) Gaussian' },
      },
      {
        label: { km: 'ទំហំតារាងលេខ', en: 'Matrix Size' },
        value: { km: 'រហូតដល់ ១០×១០', en: 'Up to 10×10' },
      },
      {
        label: { km: 'ភាពជាក់លាក់', en: 'Precision' },
        value: { km: 'ខ្ពស់ណាស់', en: '1e-10 Epsilon' },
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
      km: 'ប្រព័ន្ធសោទ្វារឌីជីថលឆ្លាតវៃ',
      en: 'Smart Digital Door Lock System (IoT)',
    },
    tagline: {
      km: 'សោទ្វារមានការការពារ ៤ ជាន់ និងបញ្ជាពីវេបសាយតាម Bluetooth',
      en: 'Dual-microcontroller security lock with 4 auth layers and Web Bluetooth portal',
    },
    category: { km: 'ឧបករណ៍អេឡិចត្រូនិក', en: 'Hardware / Embedded' },
    description: {
      km: 'ប្រព័ន្ធសោទ្វារសម្រាប់មហាវិទ្យាល័យវិស្វកម្ម មានក្តារចុចលេខកូដ ម៉ាស៊ីនស្កេនស្នាមម្រាមដៃ កាតប៉ះ និងអាចបញ្ជាពីវេបសាយតាម Bluetooth។',
      en: 'Embedded hardware security system combining keypad PIN, optical fingerprint, RFID cards, and browser-based Web Bluetooth telemetry.',
    },
    challenge: {
      km: 'ធ្វើឱ្យបន្ទះអេឡិចត្រូនិកទាំងពីរផ្ញើព័ត៌មានគ្នាបានលឿនមិនគាំង គ្រប់គ្រងភ្លើងម៉ូទ័រសោ និងបញ្ជាពីវេបសាយតាម Bluetooth។',
      en: 'Synchronizing dual-microcontroller serial communication reliably without race conditions while supporting live browser BLE control.',
    },
    solution: {
      km: 'ភ្ជាប់បន្ទះទាំងពីរឱ្យធ្វើការតាមលំដាប់ មិនឱ្យព័ត៌មានជាន់គ្នា និងបង្កើតផ្ទាំងបង្ហាញប្រវត្តិចេញចូលភ្លាមៗ។',
      en: 'Engineered a Master-Slave I2C/UART state machine paired with a real-time Web Bluetooth telemetry dashboard.',
    },
    metrics: [
      {
        label: { km: 'ស្រទាប់សុវត្ថិភាព', en: 'Auth Layers' },
        value: { km: '៤ ជាន់', en: '4 Layers' },
      },
      {
        label: { km: 'ឧបករណ៍ចម្បង', en: 'Hardware' },
        value: { km: 'បន្ទះបញ្ជា ២', en: 'Uno + Nano' },
      },
      {
        label: { km: 'ល្បឿនឆ្លើយតប', en: 'Response' },
        value: { km: 'មិនដល់ ១ វិនាទី', en: '< 100ms' },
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
    title: { km: 'និយាយគ្នាសិន', en: 'Discover' },
    summary: { km: 'ប្រាប់ខ្ញុំពីអ្វីដែលអ្នកចង់បាន', en: 'Clarify real needs' },
    description: {
      km: 'អ្នកប្រាប់ពីការងាររបស់អ្នក និងបញ្ហាដែលចង់ដោះស្រាយ។ និយាយតាមធម្មតាបានហើយ។',
      en: 'Align on goals, user workflows, and practical technical constraints.',
    },
  },
  {
    number: '02',
    title: { km: 'រៀបផែនការ', en: 'Architect' },
    summary: { km: 'សម្រេចថាត្រូវធ្វើអ្វីខ្លះ', en: 'Structure data & APIs' },
    description: {
      km: 'ខ្ញុំសរសេរថាវេបសាយមានទំព័រអ្វី និងធ្វើអ្វីបាន ដើម្បីឱ្យយើងយល់ដូចគ្នាមុនចាប់ផ្ដើម។',
      en: 'Design database schemas, API contracts, and clean system boundaries.',
    },
  },
  {
    number: '03',
    title: { km: 'រចនាគំរូ', en: 'Design UI' },
    summary: { km: 'ឱ្យអ្នកឃើញមុនធ្វើ', en: 'Simple & clear layout' },
    description: {
      km: 'ខ្ញុំគូរគំរូឱ្យអ្នកមើលសិន។ ចង់ប្ដូរពណ៌ អក្សរ ឬកន្លែងដាក់ ប្រាប់បាននៅពេលនេះ។',
      en: 'Craft uncluttered screens with strong contrast and responsive sizing.',
    },
  },
  {
    number: '04',
    title: { km: 'ចាប់ផ្ដើមធ្វើ', en: 'Build' },
    summary: { km: 'ប្ដូរគំរូទៅជាវេបសាយ', en: 'Clean typed codebase' },
    description: {
      km: 'ខ្ញុំធ្វើវេបសាយតាមគំរូដែលបានយល់ព្រម ហើយពិនិត្យថាប៊ូតុង និងទម្រង់ប្រើបានត្រឹមត្រូវ។',
      en: 'Implement modular frontend components, APIs, and validation rules.',
    },
  },
  {
    number: '05',
    title: { km: 'សាកល្បង ហើយប្រគល់', en: 'Ship' },
    summary: { km: 'ពិនិត្យមុនឱ្យគេប្រើ', en: 'Verify & deploy' },
    description: {
      km: 'ខ្ញុំសាកល្បងលើទូរស័ព្ទ និងកុំព្យូទ័រ រួចដាក់លើអ៊ីនធឺណិត ឱ្យអតិថិជនរបស់អ្នកចូលមើលបាន។',
      en: 'Cross-device testing, bundle checks, and clean production release.',
    },
  },
] as const;

export const EXPERIENCES: readonly ExperienceItem[] = [
  {
    id: 'ite-engineering-track',
    eraBadge: { km: 'បច្ចុប្បន្ន', en: 'Current' },
    period: { km: '២០២៥ — បច្ចុប្បន្ន', en: '2025 — Present' },
    role: {
      km: 'និស្សិត ITE និងជាអ្នកធ្វើវេបសាយ',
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
        km: 'បង្កើតសោទ្វារដែលបញ្ជាពីវេបសាយតាម Bluetooth។',
        en: 'Engineered an Arduino-powered smart lock controlled live via Web Bluetooth.',
      },
      {
        km: 'បង្កើតកម្មវិធីគណិតវិទ្យាលើវេបសាយ សម្រាប់រៀបចំកាលវិភាគ។',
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
      km: 'វគ្គសិក្សា DevOps Essential (ការដាក់ប្រព័ន្ធឱ្យដំណើរការ)',
      en: 'DevOps Essential Engineering Program',
    },
    company: 'TFDevs',
    subtitle: 'Batch 1 (ON-DE-I-26)',
    description: {
      km: 'បានបញ្ចប់វគ្គ DevOps Essential នៅ TFDevs ដោយរៀនពីរបៀបដាក់ប្រព័ន្ធលើអ៊ីនធឺណិត និងមើលថែឱ្យដំណើរការបានល្អ។',
      en: 'Completed DevOps Essential training at TFDevs focused on Docker containerization, Docker Compose orchestration, CI/CD automation, and Linux cloud hosting.',
    },
    achievements: [
      {
        km: 'រៀបចំកម្មវិធីឱ្យដំណើរការដូចគ្នាលើគ្រប់កុំព្យូទ័រ។',
        en: 'Built multi-stage Docker images and multi-service Compose environments.',
      },
      {
        km: 'រៀបចំឱ្យការកែថ្មីឡើងលើអ៊ីនធឺណិតដោយស្វ័យប្រវត្តិ។',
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

export const QUALITY_CHECKS: readonly LocalizedText[] = [
  { km: 'មើលលើទូរស័ព្ទ អក្សរច្បាស់ ហើយចុចស្រួល', en: 'Easy to read and tap on a phone' },
  { km: 'ប៊ូតុង និងកន្លែងបំពេញព័ត៌មាន ប្រើបានត្រឹមត្រូវ', en: 'Buttons and forms work properly' },
  { km: 'បើកវេបសាយ មិនឱ្យរង់ចាំយូរ', en: 'Pages open without a long wait' },
  { km: 'ព័ត៌មានសំខាន់ៗ មានតែអ្នកមានសិទ្ធិទើបមើលបាន', en: 'Only allowed people can see important information' },
] as const;

export const CONTACT_INFO = {
  eyebrow: { km: 'ទំនាក់ទំនង', en: 'CONTACT' },
  headline: {
    km: 'មានគម្រោង ឬការងារចង់ពិភាក្សាទេ?',
    en: 'Have a project or role in mind?',
  },
  supportingText: {
    km: 'ខ្ញុំអាចធ្វើវេបសាយសាមញ្ញសម្រាប់អាជីវកម្ម វេបសាយលក់ទំនិញអនឡាញ និងបន្ថែមមុខងារពិសេសតាមដែលអ្នកចង់បាន។ ទាក់ទងមកខ្ញុំតាម Telegram ឬអ៊ីមែល។',
    en: 'I can build simple business websites and online shops, and add special features you need. Contact me on Telegram or by email.',
  },
  email: 'contact@dytetech.com',
  // Your Telegram link, e.g. 'https://t.me/yourname'. The Telegram button shows once this is filled in.
  telegramUrl: 'https://t.me/ISMEEHORNG999' as string,
  telegramLabel: '+855 10 809 695',
  // Save your QR picture here: public/images/telegram-qr.png (it shows once the file exists)
  telegramQrImage: '/images/telegram-qr.png',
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
    {
      icon: 'website',
      title: { km: 'ខ្ញុំចង់បានវេបសាយថ្មី', en: 'I want a new website' },
      hint: {
        km: 'សម្រាប់ហាង អាជីវកម្ម សាលា ឬផ្ទាល់ខ្លួន',
        en: 'For a shop, business, school, or yourself',
      },
    },
    {
      icon: 'shop',
      title: { km: 'ខ្ញុំចង់បានវេបសាយលក់ទំនិញអនឡាញ', en: 'I want an online shop' },
      hint: {
        km: 'ឱ្យអតិថិជនមើលទំនិញ និងកម្ម៉ង់បាន',
        en: 'Customers can see your products and order',
      },
    },
    {
      icon: 'feature',
      title: { km: 'ខ្ញុំចង់បន្ថែមមុខងារពិសេស', en: 'I want to add a special feature' },
      hint: {
        km: 'បន្ថែមអ្វីដែលអ្នកចង់បាន ទៅក្នុងវេបសាយរបស់អ្នក',
        en: 'Add what you need to your website',
      },
    },
    {
      icon: 'design',
      title: { km: 'ខ្ញុំចង់កែវេបសាយឱ្យស្អាតជាងមុន', en: 'Make my website look better' },
      hint: {
        km: 'ប្ដូររូបរាង ហើយឱ្យងាយមើលលើទូរស័ព្ទ',
        en: 'A fresh look that is easy to use on phones',
      },
    },
    {
      icon: 'records',
      title: { km: 'ខ្ញុំចង់បានកន្លែងកត់ត្រាព័ត៌មាន', en: 'I want to keep my records in one place' },
      hint: {
        km: 'ដូចជា អតិថិជន ទំនិញ ការលក់ ឬសិស្ស',
        en: 'Such as customers, products, sales, or students',
      },
    },
    {
      icon: 'online',
      title: { km: 'ខ្ញុំចង់ដាក់វេបសាយលើអ៊ីនធឺណិត', en: 'Put my website on the internet' },
      hint: {
        km: 'មានវេបសាយរួចហើយ តែគេមិនទាន់បើកមើលបាន',
        en: 'It is already made, but people cannot visit it yet',
      },
    },
    {
      icon: 'job',
      title: { km: 'ខ្ញុំចង់ផ្ដល់ការងារ ឬកម្មសិក្សា', en: 'I have a job or internship offer' },
      hint: {
        km: 'ឬចង់ធ្វើការជាមួយគ្នា',
        en: 'Or you would like to work together',
      },
    },
    {
      icon: 'unsure',
      title: { km: 'ខ្ញុំមិនទាន់ដឹងច្បាស់ទេ', en: 'I am not sure yet' },
      hint: {
        km: 'មិនអីទេ ប្រាប់ពីគំនិតរបស់អ្នក ខ្ញុំនឹងជួយណែនាំ',
        en: 'That is fine. Tell me your idea and I will guide you',
      },
    },
  ],
} as const;
