/** Site identity — Rohit Chand, IT student portfolio */

export const SITE = {
  name: 'Rohit Chand',
  brand: 'ROHIT CHAND',
  heroTitle: 'ROHIT',
  heroSubtitle: 'CHAND',
  role: 'IT Student & Software Developer',
  email: 'hello@rohitchand.dev',
} as const;

export const HOME_DEFAULTS = {
  navbarBrand: SITE.brand,
  title: SITE.heroTitle,
  subtitle: SITE.heroSubtitle,
  profession: SITE.role,
  description:
    'Computer science student building reliable web applications with React, Node.js, and modern tooling. I focus on clean code, clear UX, and shipping projects that solve real problems.',
  ctaPrimary: 'VIEW PROJECTS',
  ctaSecondary: 'DOWNLOAD CV',
  stats: [
    { value: '15+', label: 'PROJECTS BUILT' },
    { value: '10+', label: 'TECHNOLOGIES' },
    { value: 'Open', label: 'TO OPPORTUNITIES' },
  ],
  techStack: [
    { icon: 'Code2', label: 'REACT', top: '10%', right: '5%', delay: 0 },
    { icon: 'Zap', label: 'NODE.JS', top: '45%', right: '0%', delay: 0.2 },
    { icon: 'Layers', label: 'TYPESCRIPT', top: '75%', right: '15%', delay: 0.4 },
    { icon: 'Brain', label: 'MONGODB', top: '20%', left: '0%', delay: 0.1 },
    { icon: 'Sparkles', label: 'TAILWIND', top: '60%', left: '-5%', delay: 0.3 },
  ],
};

export const ABOUT_DEFAULTS = {
  badge: 'ABOUT ME',
  headline: 'IT STUDENT',
  headlineAccent: '& DEVELOPER',
  bio: 'I am Rohit Chand, an IT student passionate about full-stack development, data structures, and building products end-to-end. I enjoy turning ideas into polished interfaces backed by solid APIs and databases.',
  imageCaption: 'Rohit Chand',
  imageSubcaption: SITE.role,
  traits: [
    { icon: 'Brain', label: 'PROBLEM SOLVER', desc: 'Logical thinking' },
    { icon: 'Sparkles', label: 'FAST LEARNER', desc: 'New stacks quickly' },
    { icon: 'Zap', label: 'DETAIL ORIENTED', desc: 'Quality-first work' },
    { icon: 'Code2', label: 'CLEAN CODE', desc: 'Maintainable projects' },
  ],
};

export const CONTACT_DEFAULTS = {
  badge: 'GET IN TOUCH',
  title: "LET'S",
  titleAccent: 'CONNECT',
  description:
    'Open to internships, freelance work, and collaboration on web projects. Send a message — I usually reply within a day.',
  email: SITE.email,
  ctaText: 'SEND EMAIL',
  socialLinks: [],
  stats: [
    { label: 'RESPONSE', value: '< 24H', icon: 'Zap' },
    { label: 'LOCATION', value: 'REMOTE', icon: 'Globe' },
    { label: 'STATUS', value: 'AVAILABLE', icon: 'Sparkles' },
  ],
};

export const SECTION_BADGES = {
  home: 'AVAILABLE FOR WORK',
  about: 'ABOUT ME',
  skills: 'TECHNICAL SKILLS',
  projects: 'SELECTED PROJECTS',
  experience: 'EXPERIENCE',
  contact: 'CONTACT',
} as const;
