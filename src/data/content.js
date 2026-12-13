const base = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons';

export const skillCategories = [
  {
    name: 'Front-End',
    items: [
      { name: 'React / Next.js', level: 4, icon: `${base}/react/react-original.svg` },
      { name: 'TypeScript', level: 4, icon: `${base}/typescript/typescript-original.svg` },
      { name: 'JavaScript', level: 5, icon: `${base}/javascript/javascript-original.svg` },
      { name: 'HTML & CSS', level: 5, icon: `${base}/html5/html5-original.svg` },
      { name: 'Tailwind CSS', level: 4, icon: `${base}/tailwindcss/tailwindcss-original.svg` },
    ],
  },
  {
    name: 'Back-End',
    items: [
      { name: 'Node.js', level: 3, icon: `${base}/nodejs/nodejs-original.svg` },
      { name: 'PostgreSQL', level: 3, icon: `${base}/postgresql/postgresql-original.svg` },
      { name: 'MongoDB', level: 2, icon: `${base}/mongodb/mongodb-original.svg` },
    ],
  },
  {
    name: 'Controls',
    items: [
      { name: 'Git & GitHub', level: 4, icon: `${base}/git/git-original.svg` },
      { name: 'VS Code', level: 4, icon: `${base}/vscode/vscode-original.svg` },
      { name: 'Linux / CLI', level: 3, icon: `${base}/linux/linux-original.svg` },
      { name: 'Docker', level: 2, icon: `${base}/docker/docker-original.svg` },
    ],
  },
  // {
  //   name: 'Design / UI-UX',
  //   items: [
  //     { name: 'Figma', level: 3, icon: `${base}/figma/figma-original.svg` },
  //     { name: 'Blender', level: 2, icon: `${base}/blender/blender-original.svg` },
  //   ],
  // },
  // {
  //   name: 'AI / Tools',
  //   items: [
  //     { name: 'OpenAI API', level: 3, icon: `${base}/openai/openai-original.svg` },
  //     { name: 'Supabase', level: 3, icon: `${base}/supabase/supabase-original.svg` },
  //     { name: 'Vercel', level: 3, icon: `${base}/vercel/vercel-original.svg` },
  //   ],
  // },
];

export const projects = [
  {
    slug: 'nova-commerce',
    title: 'Nova Commerce',
    desc: 'A clean e-commerce dashboard with real-time analytics and inventory management.',
    longDesc:
      'A full-featured e-commerce dashboard built for modern online stores. Nova Commerce provides real-time analytics, inventory tracking, order management, and a clean interface for store owners to manage their business operations efficiently.',
    thumbnail:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    ],
    demo: 'https://demo.novacommerce.dev',
    github: 'https://github.com',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
    features: [
      'Real-time sales analytics with interactive charts',
      'Inventory management with low-stock alerts',
      'Order tracking and fulfillment pipeline',
      'Customer management with purchase history',
      'Role-based access control for team members',
    ],
    year: '2025',
    role: 'Lead Front-End Developer',
  },
  {
    slug: 'pulse-dashboard',
    title: 'Pulse Dashboard',
    desc: 'Analytics dashboard with interactive charts and data visualization components.',
    longDesc:
      'A real-time analytics dashboard designed for data-driven teams. Pulse Dashboard transforms raw metrics into beautiful, interactive visualizations that help teams make informed decisions quickly.',
    thumbnail:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    ],
    demo: 'https://demo.pulsedashboard.dev',
    github: 'https://github.com',
    tags: ['React', 'D3.js', 'Tailwind', 'WebSocket'],
    features: [
      'Customizable dashboard layouts with drag-and-drop',
      'Real-time data streaming via WebSockets',
      'Interactive charts with zoom, pan, and filtering',
      'Export reports to PDF and CSV formats',
      'Team collaboration with shared views and annotations',
    ],
    year: '2025',
    role: 'Full-Stack Developer',
  },
  {
    slug: 'studio-atlas',
    title: 'Studio Atlas',
    desc: 'A portfolio platform for creative studios with a focus on typography and motion.',
    longDesc:
      'A portfolio platform designed for creative studios and agencies. Studio Atlas combines stunning typography with smooth motion to showcase creative work in the best possible light.',
    thumbnail:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    ],
    demo: 'https://demo.studioatlas.dev',
    github: 'https://github.com',
    tags: ['Next.js', 'Framer Motion', 'MDX', 'Vercel'],
    features: [
      'Dynamic page builder with MDX content blocks',
      'Smooth page transitions and scroll-based animations',
      'Responsive typography system with variable fonts',
      'Built-in SEO optimization and Open Graph generation',
      'Light and dark mode with system preference detection',
    ],
    year: '2024',
    role: 'Front-End Developer',
  },
  {
    slug: 'mindflow-ai',
    title: 'Mindflow AI',
    desc: 'AI-powered note-taking app with markdown support and smart search.',
    longDesc:
      'A modern note-taking application that leverages AI to enhance productivity. Mindflow AI offers smart search, auto-tagging, content summarization, and seamless markdown editing in a clean, distraction-free interface.',
    thumbnail:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    ],
    demo: 'https://demo.mindflowai.dev',
    github: 'https://github.com',
    tags: ['React', 'OpenAI', 'Supabase', 'TipTap'],
    features: [
      'AI-powered content summarization and key points extraction',
      'Smart search with natural language queries',
      'Real-time collaboration with comments and suggestions',
      'Rich markdown editor with live preview',
      'Automatic tagging and categorization using machine learning',
    ],
    year: '2024',
    role: 'Front-End Developer',
  },
];

export const journey = [
  {
    date: 'Mar 2021',
    title: 'HTML & CSS',
    desc: 'Built my first web pages from scratch. Learned layout, flexbox, grid, and responsive design.',
    icon: '⋆',
  },
  {
    date: 'Sep 2021',
    title: 'JavaScript',
    desc: 'Learned to think in code — variables, functions, DOM manipulation, async patterns, and ES6+.',
    icon: '⚡',
  },
  {
    date: 'Jun 2022',
    title: 'React',
    desc: 'Component-based UI finally clicked. Mastered hooks, state management, and the React ecosystem.',
    icon: '◆',
  },
  {
    date: 'Jan 2023',
    title: 'TypeScript',
    desc: 'Added type safety to JavaScript. Caught bugs before they happened and wrote more confident code.',
    icon: '⊡',
  },
  {
    date: 'Aug 2023',
    title: 'Next.js',
    desc: 'Explored full-stack React with SSR, static generation, API routes, and file-based routing.',
    icon: '▣',
  },
  {
    date: 'Mar 2024',
    title: 'Node.js & Databases',
    desc: 'Built backends with Express, connected to PostgreSQL and MongoDB, learned REST API design.',
    icon: '◈',
  },
  {
    date: 'Oct 2024',
    title: 'Tailwind & Design',
    desc: 'Fell in love with utility-first CSS. Paired with Figma to design and ship polished UIs faster.',
    icon: '◇',
  },
  {
    date: 'Jun 2025',
    title: 'UI Motion',
    desc: 'Brought interfaces to life with CSS transitions, keyframes, and scroll-based reveals.',
    icon: '✦',
  },
];


export const services = [
  {
    number: "01",
    title: "Web Development",
    subtitle: "From idea to production",
    icon: "◈",
    desc: "Building modern, responsive web applications using React and Next.js, with a focus on performance, maintainability, and real-world usability.",
    tags: ["React", "Next.js", "TypeScript"],
    accent: "sage",
  },
  {
    number: "02",
    title: "Backend & APIs",
    subtitle: "The logic behind the product",
    icon: "⌘",
    desc: "Developing REST APIs, database structures, authentication flows, and server-side functionality using Node.js and modern backend tools.",
    tags: ["Node.js", "PostgreSQL", "Supabase"],
    accent: "terracotta",
  },
  {
    number: "03",
    title: "UI Engineering",
    subtitle: "Thoughtful interfaces, built right",
    icon: "✳",
    desc: "Turning designs into polished, responsive interfaces with reusable components, consistent styling, and accessible interactions.",
    tags: ["Tailwind CSS", "Responsive UI", "Design Systems"],
    accent: "blue",
  },
  {
    number: "04",
    title: "AI Code Review",
    subtitle: "AI writes. I review and refine.",
    icon: "⌁",
    desc: "Reviewing AI-generated code, identifying bugs and security issues, correcting mistakes, and improving its structure before it becomes part of a real product.",
    tags: ["Code Review", "Debugging", "AI-assisted Development"],
    accent: "lavender",
  },
  {
    number: "05",
    title: "Code Quality & Refactoring",
    subtitle: "Beyond code that simply works",
    icon: "⟲",
    desc: "Refactoring messy code, improving component architecture, reducing unnecessary complexity, and making projects easier to maintain and extend.",
    tags: ["Clean Code", "Architecture", "Refactoring"],
    accent: "yellow",
  },
  {
    number: "06",
    title: "Dashboards & Management Systems",
    subtitle: "Making complex data useful",
    icon: "▦",
    desc: "Building practical dashboards and management systems with data tables, filtering, permissions, and workflows tailored to business needs.",
    tags: ["TanStack Table", "RBAC", "Data Management"],
    accent: "sage",
  },
];


export const socials = [
  { label: 'GitHub', url: 'https://github.com' },
  { label: 'LinkedIn', url: 'https://linkedin.com' },
  { label: 'Twitter', url: 'https://twitter.com' },
  { label: 'Email', url: 'mailto:hello@aliayman.dev' },
];


/* ────────────────────────────────────────────────────────────
   Section copy
   Every visible string lives here so the sections stay purely
   presentational. Highlighted words are marked in `bio`.
   ──────────────────────────────────────────────────────────── */

export const navContent = {
  logo: 'AA',
  askAi: 'Ask Ai',
  whatsapp: 'https://wa.me/+201013795711',
};

export const dialogContent = {
  title: 'Coming Soon ✨',
  message: 'The chat feature is currently under development. Stay tuned!',
  ok: 'OK',
  whatsapp: 'Connect via WhatsApp',
};

export const heroContent = {
  eyebrow: "Hello, I'm",
  name: "Ali Ayman",
  role: "Full-Stack Developer",
  description:
    "From pixel-perfect interfaces to robust backend systems, I build products end to end.",
  techs: ["Next.js", "Node.js", "Supabase", "TypeScript"],
  primaryCta: { label: "View Projects", href: "#work" },
  resumeCta: { label: "Download Resume", href: "" },
  scrollCta: { label: "Scroll to explore", href: "#about" },
  ornament: {
    stickyNote: ["handcrafted", "with care ✦"],
    annotation: "craft · code · create",
  },
};

export const aboutContent = {
  eyebrow: '// Since 2022',
  title: 'About Me',
  bio: [
    { text: "I'm a " },
    { text: 'Full-Stack', highlight: true },
    {
      text: ' Developer who enjoys turning ideas into practical, well-crafted digital ',
    },
    { text: 'products', highlight: true },
    { text: '. I care about writing clean, maintainable code, ' },
    { text: 'building', highlight: true },
    { text: ' intuitive user experiences, and solving problems with thoughtful ' },
    { text: 'engineering', highlight: true },
    { text: ". I'm a fast learner who adapts quickly to new technologies and " },
    { text: 'challenges', highlight: true },
    { text: '. I value clear communication, collaboration, and ' },
    { text: 'understanding', highlight: true },
    { text: ' the bigger picture behind every project. I ' },
    { text: 'believe', highlight: true },
    { text: " great software isn't just about making " },
    { text: 'things', highlight: true },
    { text: " work — it's about making them work well, " },
    { text: 'for both', highlight: true },
    { text: ' users and the people building them.' },
  ],
  stickyNote: ['ideas →', 'code →', 'product'],
};

export const skillsContent = {
  eyebrow: '// the toolkit',
  title: 'Skills',
  intro: {
    line1: 'Three orbits, one stack.',
    line2: 'Hover a planet — the core reads it out',
  },
  coreTitle: 'my stack',
  toolsLabel: 'tools',
  legend: {
    arc: 'arc = comfort level',
    hint: 'hover or tap a planet',
  },
};

export const servicesContent = {
  eyebrow: 'What I can help with',
  title: 'What I Do',
  intro:
    'I turn ideas into practical digital products, one thoughtful line of code at a time.',
  sheet: {
    note: 'A little about my work',
    stamp: 'SERVICES / 2026',
    footer: 'Crafted with curiosity & care.',
    signature: heroContent.name,
  },
};

export const workContent = {
  eyebrow: 'A selection of my work',
  title: 'Selected Projects',
  intro:
    "A collection of things I've built, problems I've solved, and ideas I've brought to life.",
  labels: {
    project: 'Project',
    imageNote: 'Selected work',
    featured: 'Featured project',
    explore: 'Explore project',
  },
  footerNote: 'Every project is another step forward.',
  githubCta: { label: 'More on GitHub', href: 'https://github.com' },
};

export const journeyContent = {
  title: 'My Path',
  currentLabel: 'Current',
};

export const connectContent = {
  eyebrow: 'The next conversation starts here',
  title: "Let's Talk",
  note: 'A little note from me',
  message: 'A question, an idea, or just saying hello?',
  body: `You don't need a project brief or a big reason to reach out. Whether you need help with something, have a question, want to discuss an idea, or simply talk tech — my inbox is open.`,
  signoff: `No pressure, no formalities. Just send me a message. I'd be happy to hear from you.`,
  cta: { label: 'Say Hello', href: 'https://wa.me/201013795711' },
  ctaNote: 'Usually just one message away.',
  closing: 'Looking forward to hearing from you.',
  signature: heroContent.name,
  socialsLabel: 'Or find me around the web',
};

export const footerContent = {
  name: `${heroContent.name}.`,
  credit: 'Made with care.',
};

export const projectDetailContent = {
  notFound: 'Project not found',
  backHome: 'Back home',
  back: 'Back',
  liveDemo: 'Live Demo',
  viewSource: 'View Source',
  features: 'Features',
  gallery: 'Gallery',
  screenshotAlt: 'screenshot',
};
