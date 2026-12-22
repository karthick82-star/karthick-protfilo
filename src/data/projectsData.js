/**
 * Featured Projects — Karthick's 4 Live Projects
 * -----------------------------------------------------------------------------
 * Only the 4 projects requested by Karthick, with verified live URLs,
 * matching GitHub repositories, real screenshots, and detailed modal views.
 */

export const featuredProjects = [
  {
    id: 'college-erp-mark-management',
    index: '01',
    title: 'College ERP — Project & Mark Management System',
    category: 'Full-Stack Web Platform',
    shortDescription:
      'MongoDB-powered integrated academic ERP built for higher education, unifying role-based portals for Administrators, Staff/Faculty, and Students across student records, final-year project reports, internship tracking, semester marks, and CIA assessments.',
    image: '/projects/erp-mark-management.png',
    imageAlt: 'College ERP Integrated Academic Management System landing page screenshot',
    technologies: [
      'React.js',
      'JavaScript',
      'MongoDB',
      'Tailwind CSS',
      'Role-Based Auth',
      'Netlify',
    ],
    highlights: [
      'Three dedicated role-based portals: Administrator Portal, Staff / Faculty Portal, and Student Portal.',
      'Streamlines Student Details, Final-Year Project Reports, Internship Tracking, Semester Marks, and CIA Assessments in one platform.',
      'MongoDB-backed data architecture designed for clean academic record organization and fast retrieval.',
      'Clean, modern, responsive UI deployed live on Netlify for seamless access across desktop and mobile devices.',
    ],
    sourceFolder: 'github.com/karthick82-star/project-management-erp',
    liveUrl: 'https://erp-project-and-mark-management.netlify.app/',
    githubUrl: 'https://github.com/karthick82-star/project-management-erp',
  },
  {
    id: 'spot-mechanic',
    index: '02',
    title: 'Spot Mechanic — Roadside Assistance PWA',
    category: 'Progressive Web App & Maps',
    shortDescription:
      'Installable Progressive Web App for booking nearby roadside mechanics with fixed service pins, live GPS tracking, OTP verification, and demo wallet mode — powered by Leaflet interactive maps and Firebase.',
    image: '/projects/spotmechanic.png',
    imageAlt: 'Spot Mechanic Roadside Assistance PWA feature showcase',
    technologies: [
      'React.js',
      'Vite',
      'Leaflet Maps',
      'Firebase',
      'PWA',
      'Netlify',
    ],
    highlights: [
      'Installable standalone Progressive Web App (manifest.webmanifest + responsive mobile-first design).',
      'Interactive map workflow using Leaflet for displaying fixed service pins and live GPS mechanic tracking.',
      'Built-in OTP verification flow for confirmed service handoff alongside a demo wallet checkout mode.',
      'Cloud-synced demo state powered by Firebase with clean online/demo status indicators in the navigation bar.',
    ],
    sourceFolder: 'github.com/karthick82-star/spotmechanic',
    liveUrl: 'https://spotmechanic.netlify.app/',
    githubUrl: 'https://github.com/karthick82-star/spotmechanic',
  },
  {
    id: 'easc-department-portal',
    index: '03',
    title: 'EASC Department Web Portal',
    category: 'Full-Stack Web Design & Development',
    shortDescription:
      'Official multi-page web portal for the Department of Computer Science at Erode Arts and Science College — featuring responsive editorial layout, smooth animations, Admissions, Training & Placement, Objectives, Labs, Batches, Magazine, and Contact pages.',
    image: '/projects/easc-portal.png',
    imageAlt: 'Erode Arts and Science College Department Web Portal screenshot',
    technologies: [
      'React 18',
      'Vite',
      'Tailwind CSS',
      'GSAP',
      'Framer Motion',
      'React Router',
      'PHP',
      'MySQL',
    ],
    highlights: [
      'Multi-route React SPA covering Home, About, Gallery, Lab Infrastructure, Batch Directory, Magazine, Contributors, and Contact.',
      'Editorial typography, quick-access action cards (Admission, Training & Placement, Objective, Labs), and GSAP/Framer Motion choreography.',
      'Complete production hosting setup with PHP contact endpoints, MySQL database schema, PHPMailer, and .htaccess SPA routing.',
      'Direct WhatsApp floating action button and mobile-friendly responsive navigation across all screen sizes.',
    ],
    sourceFolder: 'github.com/karthick82-star/department-web-cyber-security',
    liveUrl: 'https://www.easc-cs-cybersecurity.com/',
    githubUrl: 'https://github.com/karthick82-star/department-web-cyber-security',
  },
  {
    id: 'guess-the-correct-number',
    index: '04',
    title: 'Guess The Correct Number Game',
    category: 'Interactive Web Game',
    shortDescription:
      'Clean, responsive browser-based number guessing game where players find the hidden number between 1 and 100 — featuring instant validation, playful visual feedback, and lightweight zero-dependency HTML, CSS, and JavaScript.',
    image: '/projects/guess-the-number.png',
    imageAlt: 'Guess The Correct Number Game screenshot',
    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Responsive UI',
      'GitHub Pages',
    ],
    highlights: [
      'Interactive game loop generating a random target between 1 and 100 with instant player feedback on every guess.',
      'Clean, high-contrast centered card interface designed for effortless play on both desktop and mobile screens.',
      'Zero external frameworks — fast, lightweight DOM manipulation with pure HTML5, CSS3, and vanilla JavaScript.',
      'Hosted and deployed cleanly via GitHub Pages directly from the public repository.',
    ],
    sourceFolder: 'github.com/karthick82-star/guess-the-correct-number',
    liveUrl: 'https://karthick82-star.github.io/guess-the-correct-number/',
    githubUrl: 'https://github.com/karthick82-star/guess-the-correct-number',
  },
];
