/**
 * Technical Skills — Exact Categories & Skills Requested by Karthick
 * -----------------------------------------------------------------------------
 * Every item renders as a crisp die-cut icon sticker with GSAP ScrollTrigger
 * entrance + Framer Motion spring interactions.
 */

export const skillCategories = [
  {
    id: 'frontend',
    label: 'Frontend Development',
    icon: 'Layout',
    accent: '#61DAFB',
    description: 'Building modern responsive websites, interactive interfaces, and reusable component systems.',
    skills: [
      { id: 'html5', name: 'HTML5', glow: 'rgba(227, 79, 38, 0.34)', border: 'rgba(241, 101, 41, 0.45)' },
      { id: 'css3', name: 'CSS3', glow: 'rgba(51, 169, 220, 0.34)', border: 'rgba(56, 189, 248, 0.45)' },
      { id: 'javascript', name: 'JavaScript', glow: 'rgba(247, 223, 30, 0.30)', border: 'rgba(247, 223, 30, 0.48)' },
      { id: 'reactjs', name: 'React.js', glow: 'rgba(97, 218, 251, 0.34)', border: 'rgba(97, 218, 251, 0.46)' },
      { id: 'bootstrap', name: 'Bootstrap', glow: 'rgba(121, 82, 179, 0.38)', border: 'rgba(167, 139, 250, 0.48)' },
      { id: 'tailwindcss', name: 'Tailwind CSS', glow: 'rgba(56, 189, 248, 0.34)', border: 'rgba(56, 189, 248, 0.48)' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend Development',
    icon: 'Server',
    accent: '#83CD29',
    description: 'Server-side architecture, REST APIs, scripting, and full-stack application logic.',
    skills: [
      { id: 'nodejs', name: 'Node.js', glow: 'rgba(131, 205, 41, 0.32)', border: 'rgba(131, 205, 41, 0.45)' },
      { id: 'python', name: 'Python', glow: 'rgba(55, 118, 171, 0.36)', border: 'rgba(255, 212, 59, 0.45)' },
      { id: 'php', name: 'PHP', glow: 'rgba(119, 123, 180, 0.38)', border: 'rgba(183, 188, 235, 0.45)' },
    ],
  },
  {
    id: 'database-cloud',
    label: 'Database & Cloud',
    icon: 'Database',
    accent: '#47A248',
    description: 'Document databases, cloud-synced backends, and structured relational data.',
    skills: [
      { id: 'mongodb', name: 'MongoDB', glow: 'rgba(71, 162, 72, 0.34)', border: 'rgba(93, 187, 92, 0.45)' },
      { id: 'firebase', name: 'Firebase', glow: 'rgba(255, 202, 40, 0.30)', border: 'rgba(255, 202, 40, 0.45)' },
      { id: 'sql', name: 'SQL', glow: 'rgba(56, 189, 248, 0.34)', border: 'rgba(125, 211, 252, 0.45)' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile App Development',
    icon: 'Smartphone',
    accent: '#C4B5FD',
    description: 'Cross-platform mobile interfaces powered by React Native.',
    skills: [
      { id: 'react-native', name: 'React Native', glow: 'rgba(196, 181, 253, 0.36)', border: 'rgba(167, 139, 250, 0.5)' },
    ],
  },
  {
    id: 'tools',
    label: 'Development Tools & Platforms',
    icon: 'Wrench',
    accent: '#A78BFA',
    description: 'Modern AI-powered IDE workflows, code editors, and version control platforms.',
    skills: [
      { id: 'antigravity', name: 'Antigravity', glow: 'rgba(167, 139, 250, 0.42)', border: 'rgba(196, 181, 253, 0.52)' },
      { id: 'vscode', name: 'Visual Studio Code', glow: 'rgba(31, 156, 240, 0.34)', border: 'rgba(31, 156, 240, 0.46)' },
      { id: 'git', name: 'Git', glow: 'rgba(240, 80, 50, 0.34)', border: 'rgba(240, 80, 50, 0.46)' },
      { id: 'github', name: 'GitHub', glow: 'rgba(255, 255, 255, 0.24)', border: 'rgba(255, 255, 255, 0.38)' },
    ],
  },
];
