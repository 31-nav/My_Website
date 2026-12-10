export const OWNER_PROFILE = {
  fullName: 'Navneet Singh',
  handle: '@31-nav',
  brand: 'Nav.31',
  avatarUrl: 'https://avatars.githubusercontent.com/u/87845210?v=4',
  headline: 'Software Developer • Startup Mindset • Turning Ideas into Code',
  subHeadline: 'Full-Stack Web & Real-Time Systems • Next.js, React, Python & C++',
  location: 'Daltonganj, Jharkhand, India',
  currentBase: 'Chandigarh, India',
  education: 'MCA Track • Chandigarh University',
  timezone: 'Asia/Kolkata',
  utcOffset: 'UTC+05:30',
  publicReposCount: 19,
  bio: 'Passionate software developer with a startup mindset focused on building fast, scalable, real-world products from idea to deployment — spanning full-stack web apps, real-time WebRTC communication systems, databases, and core algorithmic problem solving.',
  funFact:
    "I treat every blank editor like a startup launchpad — give me a problem, some caffeine, and a terminal, and I'll ship it live before midnight.",
  email: 'niksandneets@gmail.com',
  socials: {
    github: 'https://github.com/31-nav',
    linkedin: 'https://www.linkedin.com/in/31-nav/',
    instagram: 'https://www.instagram.com/navneet_singh.31/',
  },
};

export const TECH_STACK_CATEGORIES = [
  {
    id: 'all',
    label: 'All Stack',
    description: 'Complete end-to-end engineering toolkit',
  },
  {
    id: 'languages',
    label: 'Languages',
    description: 'Systems, scripting, and web fundamentals',
    items: [
      { name: 'Python', badge: 'PY', accent: '#2563eb', level: 'Automation & Core' },
      { name: 'JavaScript', badge: 'JS', accent: '#ca8a04', level: 'ESNext & Runtime' },
      { name: 'TypeScript', badge: 'TS', accent: '#2563eb', level: 'Type-Safe Apps' },
      { name: 'C', badge: 'C', accent: '#475569', level: 'Systems & Memory' },
      { name: 'C++', badge: 'C++', accent: '#0369a1', level: 'DSA & Algorithms' },
      { name: 'Java', badge: 'JV', accent: '#d97706', level: 'OOP & Desktop' },
      { name: 'HTML5', badge: 'H5', accent: '#dc2626', level: 'Semantic Web' },
      { name: 'CSS3', badge: 'C3', accent: '#0284c7', level: 'Motion & Layout' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend & Frameworks',
    description: 'High-craft interfaces & reactive architectures',
    items: [
      { name: 'React', badge: 'RE', accent: '#0284c7', level: 'UI Architecture' },
      { name: 'Next.js', badge: 'NX', accent: '#0f172a', darkAccent: '#e2e8f0', level: 'SSR & Full-Stack' },
      { name: 'Tailwind CSS', badge: 'TW', accent: '#0ea5e9', level: 'Design Systems' },
      { name: 'Vite', badge: 'VT', accent: '#7c3aed', level: 'Instant Bundling' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend, Realtime & Databases',
    description: 'Persistence, auth, push & peer-to-peer streams',
    items: [
      { name: 'Node.js', badge: 'ND', accent: '#16a34a', level: 'APIs & Services' },
      {
        name: 'Firebase',
        detail: 'Auth, Firestore, Cloud Messaging',
        badge: 'FB',
        accent: '#d97706',
        level: 'Realtime & Push',
      },
      { name: 'WebRTC', badge: 'RTC', accent: '#059669', level: 'P2P Voice/Video' },
      { name: 'MongoDB', badge: 'MG', accent: '#15803d', level: 'Document Store' },
      { name: 'MySQL', badge: 'SQL', accent: '#0369a1', level: 'Relational Data' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Deployment',
    description: 'Shipping workflows & production edge hosting',
    items: [
      { name: 'Git', badge: 'GT', accent: '#ea580c', level: 'Version Control' },
      { name: 'GitHub', badge: 'GH', accent: '#1e293b', darkAccent: '#cbd5e1', level: 'Open Source & CI' },
      { name: 'VS Code', badge: 'VS', accent: '#0284c7', level: 'Command Center' },
      { name: 'Vercel', badge: 'VC', accent: '#0f172a', darkAccent: '#e2e8f0', level: 'Edge Deployments' },
      { name: 'Netlify', badge: 'NF', accent: '#0d9488', level: 'JAMstack Edge' },
    ],
  },
];
