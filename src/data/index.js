// ── Navigation Links ─────────────────────────────────────
export const navLinks = [
  { id: 'home',     label: 'Home' },
  { id: 'about',    label: 'About' },
  { id: 'skills',   label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact',  label: 'Contact' },
];

// ── Skills ───────────────────────────────────────────────
export const skills = [
  {
    name: 'React',
    icon: 'react',
    color: '#61DAFB',
    description: 'Building interactive UIs with hooks & context',
  },
  {
    name: 'JavaScript',
    icon: 'js',
    color: '#F7DF1E',
    description: 'ES2024+, async/await, DOM & Web APIs',
  },
  {
    name: 'Python',
    icon: 'python',
    color: '#3776AB',
    description: 'Scripting, automation & backend services',
  },
  {
    name: 'FastAPI',
    icon: 'fastapi',
    color: '#009688',
    description: 'High-performance async REST APIs',
  },
  {
    name: 'SQL',
    icon: 'sql',
    color: '#336791',
    description: 'PostgreSQL, MySQL, schema design & queries',
  },
  {
    name: 'Git',
    icon: 'git',
    color: '#F05032',
    description: 'Version control, branching & CI workflows',
  },
  {
    name: 'Vue.js',
    icon: 'vue',
    color: '#42B883',
    description: 'Reactive components with Composition API',
  },
  {
    name: 'PrimeVue',
    icon: 'primevue',
    color: '#41B883',
    description: 'Enterprise UI component library for Vue',
  },
  
  {
  name: 'HTML',
  icon: 'html',
  color: '#E34F26',
  description: 'Accessibility & modern web standards',
},
{
  name: 'CSS',
  icon: 'css',
  color: '#1572B6',
  description: 'Flexbox, Grid, animations & responsive design',
},

];

// ── Projects ─────────────────────────────────────────────
export const projects = [
  {
    id: 1,
    title: 'AI Prompt Management System',
    description:
      'A full-stack application for managing, organizing, and versioning AI prompts. Features include tagging, search, and a clean dashboard interface.',
    image: null,
    tech: ['React', 'FastAPI', 'Python', 'SQL'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'PromptXL Enterprise Clone',
    description:
      'An enterprise-grade clone of PromptXL with advanced prompt engineering tools, team collaboration, and role-based access control.',
    image: null,
    tech: ['Vue.js', 'PrimeVue', 'FastAPI', 'Python'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 3,
    title: 'Marketing Video Showcase',
    description:
      'A responsive marketing platform to showcase product videos with smooth animations, dynamic layouts, and an engaging user experience.',
    image: null,
    tech: ['React', 'JavaScript', 'CSS'],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  }
];

// ── Social Links ─────────────────────────────────────────
export const socialLinks = {
  github:   'https://github.com/sanjay-tech-dev',
  linkedin: 'https://www.linkedin.com/in/sanjaykumar-tech-dev/',
  email:    'mailto:sanjaykumar.dev72@gmail.com',
};

// ── Personal Info ─────────────────────────────────────────
export const personal = {
  name:       'Sanjay Kumar S N',
  title:      'Full Stack Developer',
  tagline:    'Building modern, scalable web applications from pixel to API.',
  bio: [
    "I am a Full Stack Developer passionate about building modern web applications using React, Vue.js, Python, FastAPI, and SQL. I enjoy creating responsive, user-friendly, and scalable applications while continuously learning new technologies.",
    "I specialize in crafting clean frontends with React and Vue.js paired with robust Python/FastAPI backends. Whether it's designing intuitive UIs or architecting efficient APIs, I bring care and precision to every layer of the stack.",
  ],
  resumeUrl: "#",
};
