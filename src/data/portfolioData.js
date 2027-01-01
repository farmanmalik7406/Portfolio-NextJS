import {
  FiActivity,
  FiBox,
  FiCode,
  FiCommand,
  FiCpu,
  FiDatabase,
  FiFigma,
  FiGlobe,
  FiLayers,
  FiServer,
  FiShield,
  FiShoppingBag,
  FiSmartphone,
  FiTool,
  FiUsers,
} from 'react-icons/fi';
import {
  SiAngular,
  SiCloudinary,
  SiCss3,
  SiDjango,
  SiDotnet,
  SiExpress,
  SiFlutter,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiSalesforce,
  SiSass,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
} from 'react-icons/si';

export const profile = {
  firstName: 'Farman',
  lastName: 'Malik',
  name: 'Farman Malik',
  roleLine: 'Full-Stack & Integration Architect',
  location: 'Mohali, Punjab, IN',
  email: 'farmanmalik7406@gmail.com',
  phone: '+91 9760677406',
  summary:
    'I bridge complex enterprise backends with fast, tactile browser experiences — from Salesforce and Dell Boomi data pipelines to AI sandboxes, brand platforms, and Blender 5.3 automation tooling.',
  availability: 'Open to senior full-stack, integration architecture, and product engineering roles.',
  stats: [
    { value: '4+', label: 'Years shipping production systems' },
    { value: '18', label: 'Public GitHub repositories' },
    { value: '2', label: 'Live Vercel deployments' },
    { value: '28', label: 'Bundled Blender agent skills' },
  ],
  links: {
    github: 'https://github.com/farmanmalik7406',
    linkedin: 'https://www.linkedin.com/in/farmanmalik',
  },
};

export const tickerItems = [
  'Salesforce Integrations',
  'Dell Boomi Pipelines',
  '.NET Core & Web API',
  'React / TypeScript / Next.js',
  'Blender 5.3 MCP Tooling',
  'Fabric.js & Konva.js Canvas',
  'SQL Server & MongoDB',
  'AI / NLP Interfaces',
];

export const flagshipBuild = {
  id: 'animation-studio',
  badge: 'Active · 2027',
  eyebrow: 'Automation & 3D Tooling',
  title: 'AnimationStudio (BlenderStudio)',
  summary:
    'A reusable Blender 5.3 animation studio orchestrated with Git + Git LFS, live Blender MCP sessions, and 28 modular agent skills exposing 45 headless Python tools.',
  stack: ['Python 3.13', 'Blender 5.3', 'Git LFS', 'MCP Protocol', 'Headless CLI'],
  metrics: [
    { value: '28', label: 'Agent skills' },
    { value: '45', label: 'Headless tools' },
    { value: '5.3', label: 'Blender target' },
  ],
  commands: [
    'py -3.13 scripts/verify_skills.py --check-runner',
    'py -3.13 .agents/skills/blender-core/scripts/run_in_blender.py --which',
    'git lfs track "*.blend" "*.exr" "*.mp4"',
  ],
  repoUrl: 'https://github.com/farmanmalik7406/AnimationStudio',
};

export const liveShowcase = [
  {
    id: 'demerzel',
    badge: 'Live on Vercel',
    eyebrow: 'Brand Engineering · 2026',
    title: 'DEMERZEL Enterprises',
    tagline: 'Technology for the Field',
    summary:
      'Production brand website engineered with React, TypeScript, Vite, and Tailwind CSS — complete with multi-route navigation, scroll choreography, SEO/content audits, and dual Vercel / GitHub Pages deployment.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router'],
    liveUrl: 'https://demerzel-brand-website.vercel.app',
    repoUrl: 'https://github.com/farmanmalik7406/demerzel_brand_website',
    variant: 'demerzel',
  },
  {
    id: 'nlp-ai',
    badge: 'Live on Vercel',
    eyebrow: 'AI / NLP Sandbox',
    title: 'NLP AI Playground',
    tagline: 'Text Intelligence Stream',
    summary:
      'Interactive browser sandbox translating natural language processing outputs into clean, responsive UI workflows — focused on low-latency exploration and legible AI UX patterns.',
    stack: ['React', 'NLP Integration', 'AI UX', 'Vercel'],
    liveUrl: 'https://nlp-ai-demo.vercel.app',
    repoUrl: null,
    variant: 'nlp',
  },
];

export const services = [
  {
    index: '01',
    icon: FiLayers,
    title: 'Full-Stack Web & Product Engineering',
    tagline: 'Concept to production, end to end',
    summary:
      'Custom web applications, dashboards, and brand platforms engineered for fast load times, clean architecture, and long-term maintainability.',
    deliverables: [
      'React, Next.js, TypeScript, Angular & Vue frontends',
      '.NET Core, Node.js, Express & Django REST APIs',
      'Database design, auth (JWT / RBAC) & Vercel / cloud deployment',
    ],
    engagement: 'Fixed-scope builds · Retainers',
  },
  {
    index: '02',
    icon: FiServer,
    title: 'Enterprise & API Integrations',
    tagline: 'Connect legacy systems & clouds reliably',
    summary:
      'Bi-directional data pipelines and middleware orchestration that eliminate data drift, manual handoffs, and costly API quota overages.',
    deliverables: [
      'Salesforce CRM integrations & custom workflows',
      'Dell Boomi pipelines & legacy AS400 synchronization',
      'Smart pagination, suppression logic & quota containment',
    ],
    engagement: 'Architecture audits · Delivery',
  },
  {
    index: '03',
    icon: FiFigma,
    title: 'Interactive UI, Motion & Canvas Systems',
    tagline: 'Tactile interfaces that run at 60fps',
    summary:
      'Client-side product configurators, editorial brand websites, and accessible GSAP / scroll choreography that elevate perceived product quality.',
    deliverables: [
      'Fabric.js / Konva.js browser canvas configurators',
      'GSAP ScrollTrigger, SplitText & Lenis motion systems',
      'Reusable design systems with WCAG reduced-motion support',
    ],
    engagement: 'UI sprints · Redesigns',
  },
  {
    index: '04',
    icon: FiCpu,
    title: 'AI Interfaces & Workflow Automation',
    tagline: 'Practical AI & headless tooling',
    summary:
      'Interactive AI/NLP web sandboxes, Python automation scripts, and modular agent-skill tooling tailored to real team workflows.',
    deliverables: [
      'AI / NLP web frontends & streaming insight interfaces',
      'Python CLI utilities & automated verification pipelines',
      'Blender 5.3 / Git LFS / MCP studio automation setups',
    ],
    engagement: 'Prototypes · Custom tooling',
  },
];

export const enterpriseSystems = [
  {
    index: '01',
    title: 'Enterprise Platform Integrations',
    scope: 'Salesforce · Dell Boomi · AS400',
    icon: FiShield,
    summary:
      'Engineered bi-directional data pipelines connecting Salesforce ecosystems, Dell Boomi middleware, and legacy AS400 mainframes under a single source of truth.',
    stack: ['Salesforce', 'Dell Boomi', 'AS400', 'REST APIs', 'Data Mapping'],
    impact: [
      'Preserved ironclad record sync with legacy systems across global operations',
      'Eliminated costly data drift and manual cross-platform handoffs',
      'Hardened retry, transformation, and observability flows for production uptime',
    ],
  },
  {
    index: '02',
    title: 'API Quota & Pipeline Optimization',
    scope: '.NET Core · MySQL · MongoDB',
    icon: FiCommand,
    summary:
      'Architected server-side data suppression and smart pagination inside a .NET Core backbone to process massive records without exhausting third-party cloud quotas.',
    stack: ['.NET Core', 'Node.js', 'MySQL', 'MongoDB', 'Pagination Logic'],
    impact: [
      'Resolved critical third-party OCI API quota overage failures permanently',
      'Protected transactional consistency across relational and document stores',
      'Prevented unnecessary infrastructure scaling and recurring cloud spend',
    ],
  },
  {
    index: '03',
    title: 'Order Management & Contract Workflows',
    scope: 'Angular · React · .NET Core',
    icon: FiBox,
    summary:
      'Built business-critical Order Management System (OMS) modules featuring real-time document signing flows, role-based authorization, and live state sync.',
    stack: ['Angular', 'React', '.NET Core', 'RBAC', 'Dynamic Workflows'],
    impact: [
      'Streamlined approval-centric journeys for operations and sales teams',
      'Guaranteed transactional safety during rapid concurrent signing events',
      'Delivered clear auditability and status visibility for management',
    ],
  },
  {
    index: '04',
    title: 'Custom Enterprise API Ecosystems',
    scope: 'Web API · Express · Auth',
    icon: FiServer,
    summary:
      'Designed decoupled Web API layers powering multiple dependent frontends with strict JWT authentication, validation middleware, and clean domain boundaries.',
    stack: ['.NET Core', 'Express', 'JWT / Auth', 'DDD', 'Postman'],
    impact: [
      'Shipped reusable microservice endpoints across internal product lines',
      'Accelerated frontend delivery with predictable, documented contracts',
      'Established traceable request pipelines for downstream integrations',
    ],
  },
  {
    index: '05',
    title: 'Browser Canvas Customization Engines',
    scope: 'Fabric.js · Konva.js · Next.js',
    icon: FiShoppingBag,
    summary:
      'Engineered client-side visual product configurators running multi-layer canvas rendering directly in the browser, synced cleanly to backend asset catalogs.',
    stack: ['Next.js', 'Angular', 'Fabric.js / Konva.js', 'Cloudinary'],
    impact: [
      'Slashed server compute cost by offloading rendering to the client GPU',
      'Delivered low-latency interactive editing for end-customer buyers',
      'Serialized complex layered UI state into compact database payloads',
    ],
  },
  {
    index: '06',
    title: 'Design Systems & Responsive UI',
    scope: 'React · TypeScript · SCSS',
    icon: FiLayers,
    summary:
      'Standardized reusable component libraries and accessible motion patterns across modern JavaScript codebases with tight performance budgets.',
    stack: ['React', 'Next.js', 'TypeScript', 'SCSS', 'Tailwind'],
    impact: [
      'Cut duplicated UI code through shared, composable primitives',
      'Maintained crisp responsiveness from 320px mobile to widescreen displays',
      'Raised visual polish and reduced frontend maintenance overhead',
    ],
  },
];

export const repoFilters = ['All', 'Automation / Python', 'Full-Stack', 'Frontend & Mobile', '.NET / SQL'];

export const githubRepos = [
  {
    name: 'AnimationStudio',
    category: 'Automation / Python',
    language: 'Python',
    year: '2027',
    summary: 'Blender 5.3 studio repo with Git LFS workflow, MCP guide, and 28 bundled Blender agent skills.',
    tags: ['Python', 'Blender 5.3', 'Git LFS'],
    url: 'https://github.com/farmanmalik7406/AnimationStudio',
  },
  {
    name: 'demerzel_brand_website',
    category: 'Frontend & Mobile',
    language: 'TypeScript',
    year: '2026',
    summary: 'Field-tech brand site with React, Vite, Tailwind CSS, React Router, SEO audits, and Vercel deploy.',
    tags: ['TypeScript', 'React', 'Tailwind'],
    url: 'https://github.com/farmanmalik7406/demerzel_brand_website',
    liveUrl: 'https://demerzel-brand-website.vercel.app',
  },
  {
    name: 'Portfolio-NextJS',
    category: 'Frontend & Mobile',
    language: 'SCSS',
    year: '2026',
    summary: 'This portfolio — redesigned with GSAP ScrollTrigger, SplitText, Lenis, ASCII fields, and accessible motion.',
    tags: ['React', 'GSAP', 'Lenis'],
    url: 'https://github.com/farmanmalik7406/Portfolio-NextJS',
    liveUrl: 'https://portfolio-next-js-seven-rouge.vercel.app',
  },
  {
    name: 'VineforceTest',
    category: '.NET / SQL',
    language: 'TSQL',
    year: '2023',
    summary: 'Full-stack Angular + .NET Core Web API + SQL Server CRUD platform with FK integrity and DB scripts.',
    tags: ['Angular', '.NET Core', 'SQL Server'],
    url: 'https://github.com/farmanmalik7406/VineforceTest',
  },
  {
    name: 'BookManagementSystem',
    category: '.NET / SQL',
    language: 'C#',
    year: '2022',
    summary: 'Object-oriented C# book inventory and stock management system structured as a .NET solution.',
    tags: ['C#', '.NET', 'OOP'],
    url: 'https://github.com/farmanmalik7406/BookManagementSystem',
  },
  {
    name: 'urbanitservices',
    category: 'Frontend & Mobile',
    language: 'Flutter',
    year: '2022',
    summary: 'Multi-platform Flutter application targeting Android, iOS, web, and desktop from a single codebase.',
    tags: ['Flutter', 'Dart', 'Cross-Platform'],
    url: 'https://github.com/farmanmalik7406/urbanitservices',
  },
  {
    name: 'dvhub',
    category: 'Full-Stack',
    language: 'Python',
    year: '2022',
    summary: 'Django 4.0 web platform with user authentication system, Bootstrap 5 UI, and Gunicorn deployment.',
    tags: ['Django', 'Python', 'Bootstrap 5'],
    url: 'https://github.com/farmanmalik7406/dvhub',
  },
  {
    name: 'store',
    category: 'Automation / Python',
    language: 'Python',
    year: '2021',
    stars: 1,
    summary: 'Django e-commerce application featuring user auth, product catalog, media uploads, and cart flow.',
    tags: ['Django', 'Python', 'E-Commerce'],
    url: 'https://github.com/farmanmalik7406/store',
  },
];

export const capabilityLanes = [
  {
    title: 'Frontend & Interactive UI',
    icon: FiSmartphone,
    description: 'Fast, stateful browser interfaces, canvas configurators, and editorial web systems.',
    technologies: [
      { name: 'React', icon: SiReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Angular', icon: SiAngular },
      { name: 'Vue', icon: SiVuedotjs },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'Tailwind', icon: SiTailwindcss },
      { name: 'SCSS', icon: SiSass },
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: SiCss3 },
      { name: 'Flutter', icon: SiFlutter },
    ],
  },
  {
    title: 'Backend & Data Pipelines',
    icon: FiDatabase,
    description: 'Transactional APIs, suppression/pagination engines, and relational or document stores.',
    technologies: [
      { name: '.NET Core', icon: SiDotnet },
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express', icon: SiExpress },
      { name: 'Python', icon: SiPython },
      { name: 'Django', icon: SiDjango },
      { name: 'MySQL', icon: SiMysql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'Postman', icon: SiPostman },
    ],
  },
  {
    title: 'Cloud, Integration & Tooling',
    icon: FiCpu,
    description: 'Cross-system enterprise orchestration, asset pipelines, and AI/3D automation.',
    technologies: [
      { name: 'Salesforce', icon: SiSalesforce },
      { name: 'Dell Boomi', icon: FiCode },
      { name: 'Cloudinary', icon: SiCloudinary },
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Jira', icon: SiJira },
    ],
  },
];

export const workflow = [
  {
    index: '01',
    title: 'Map the operational reality',
    text: 'Trace where data originates, where quotas or latency hurt, and how real operators use the tool before writing code.',
  },
  {
    index: '02',
    title: 'Architect clean boundaries',
    text: 'Decouple interactive frontends, transactional APIs, and middleware pipelines so every layer scales independently.',
  },
  {
    index: '03',
    title: 'Ship durable, fast software',
    text: 'Deliver maintainable systems with predictable contracts, accessible 60fps polish, and repeatable release tooling.',
  },
];

export const experienceHighlights = [
  {
    company: 'Sourcemash',
    role: 'Full Stack .NET & Integration Engineer',
    period: '2022 — Present',
    location: 'Mohali, India',
    points: [
      'Architected and maintained production web applications and cross-platform integration pipelines spanning modern JS frontends and .NET Core backends.',
      'Led technical delivery across transactional order workflows, custom API quota optimization, and Salesforce ecosystem customizations.',
      'Mentored developers, designers, and QA engineers through architecture reviews, clean code standards, and hands-on problem solving.',
    ],
  },
];

export const trustSignals = [
  { label: 'System Architecture', icon: FiCode },
  { label: 'Enterprise Integrations', icon: FiGlobe },
  { label: 'Business Workflows', icon: FiActivity },
  { label: 'Team Leadership', icon: FiUsers },
  { label: 'E-commerce Platforms', icon: FiShoppingBag },
  { label: 'Canvas / Rich UI', icon: FiFigma },
  { label: 'API Optimization', icon: FiTool },
];
