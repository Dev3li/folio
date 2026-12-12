export const profile = {
  name: 'Ali Ayman',
  role: 'Front-End Developer',
  tagline: 'I build things for the web.',
  bio: `I'm a front-end developer who cares about clean code, thoughtful design, and the little details that make a site feel right. I work with React, modern CSS, and whatever tools get the job done well.`,
  handwritten: 'crafting digital experiences',
  resume: '/resume.pdf',
};

export const skillCategories = [
  {
    name: 'Front-End',
    items: [
      { name: 'React / Next.js', level: 4, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'TypeScript', level: 4, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
      { name: 'JavaScript', level: 5, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'HTML & CSS', level: 5, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'Tailwind CSS', level: 4, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
      { name: 'UI Motion', level: 3, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
    ],
  },
  {
    name: 'Back-End',
    items: [
      { name: 'Node.js', level: 3, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'PostgreSQL', level: 3, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
      { name: 'MongoDB', level: 2, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
    ],
  },
  {
    name: 'Controls',
    items: [
      { name: 'Git & GitHub', level: 4, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
      { name: 'VS Code', level: 4, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
      { name: 'Linux / CLI', level: 3, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
      { name: 'Docker', level: 2, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
    ],
  },
  {
    name: 'Design / UI-UX',
    items: [
      { name: 'Figma', level: 3, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
      { name: 'Blender', level: 2, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/blender/blender-original.svg' },
    ],
  },
  {
    name: 'AI / Tools',
    items: [
      { name: 'Supabase', level: 3, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg' },
      { name: 'Vercel', level: 3, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
    ],
  },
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

export const socials = [
  { label: 'GitHub', url: 'https://github.com' },
  { label: 'LinkedIn', url: 'https://linkedin.com' },
  { label: 'Twitter', url: 'https://twitter.com' },
  { label: 'Email', url: 'mailto:hello@aliayman.dev' },
];
