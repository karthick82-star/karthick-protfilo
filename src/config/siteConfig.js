/**
 * Central Portfolio Configuration — Software Development & Web Design
 * -----------------------------------------------------------------------------
 * Edit this file to customize Karthick's personal details, profile sticker path,
 * resume PDF, social links, experience details, and contact form endpoint.
 */

export const siteConfig = {
  brandName: 'KARTHICK',
  fullName: 'Karthick V',
  monogram: 'KV',
  rolesLine: 'Creative Developer | Full Stack Developer | Web Designer',
  location: 'Erode, Tamil Nadu, India',
  availability: {
    active: true,
    label: 'Available for opportunities',
  },

  profileImage: '/images/karthick-profile.png',
  profileImageAlt: 'Karthick V — Developer Profile Sticker',

  resumeUrl: '/resume/karthick-resume.pdf',
  resumeFileName: 'Karthick-V-Resume.pdf',

  hero: {
    heading: 'Building Digital Experiences That Make an Impact.',
    intro:
      "Hi, I'm Karthick. I'm a passionate software developer and web designer who transforms creative ideas into powerful digital experiences through modern technologies, clean interfaces, and thoughtful engineering.",
  },

  about: {
    heading: 'Beyond the Code.',
    intro:
      "I'm Karthick, a passionate developer interested in building modern web applications, crafting engaging web designs, exploring emerging technologies, and creating meaningful digital solutions. I enjoy transforming complex ideas into simple, functional, and visually compelling experiences.",
    pillars: [
      {
        id: 'journey',
        title: 'Technical Journey',
        description:
          'Building across React.js, React Native, Node.js, Express, Python, MongoDB, Firebase, HTML5, CSS3, and PHP/MySQL to ship complete software products.',
      },
      {
        id: 'creative',
        title: 'Web Design & Craft',
        description:
          'Combining editorial typography, responsive layouts, and GSAP motion choreography to create memorable digital interfaces that feel intentional.',
      },
      {
        id: 'problem-solving',
        title: 'Problem-Solving',
        description:
          'Turning complex ideas into maintainable code — from full-stack REST APIs with offline fallbacks to interactive web apps and creative simulations.',
      },
      {
        id: 'learning',
        title: 'Continuous Learning',
        description:
          'Expanding continuously through full-stack masterclasses, Python development certification, and practical Generative AI workflows.',
      },
    ],
    timeline: [
      {
        period: 'May 28, 2026',
        title: 'GenAI Specialist in Tamil',
        subtitle: 'Udemy · Kodeeswaran R',
        detail:
          'Completed 4 hours of focused training on Generative AI tools, prompt workflows, and AI-assisted development.',
      },
      {
        period: 'Aug 16, 2026',
        title: 'Python Developer Certification',
        subtitle: 'Sololearn · ID CC-X5HOAFPM',
        detail:
          'Demonstrated theoretical and practical understanding of Python programming, data structures, and problem solving.',
      },
      {
        period: 'Projects',
        title: 'Live Full-Stack & Web Design Launches',
        subtitle: 'Netlify · GitHub Pages · Production Hosting',
        detail:
          'Shipped College ERP & Mark Management System, Spot Mechanic Roadside Assistance PWA, EASC Department Web Portal, and Guess The Correct Number Game.',
      },
      {
        period: 'Dec 22, 2026',
        title: 'Full Stack Web Development Masterclass',
        subtitle: 'Udemy · Binalect Academy (36.5 hrs)',
        detail:
          'Completed comprehensive training on building modern full-stack web applications from interface design to backend integration.',
      },
      {
        period: 'Currently Working',
        title: 'Software Developer',
        subtitle: 'Media Wave Technologies',
        detail:
          'Currently working as a Software Developer at Media Wave Technologies.',
      },
    ],
  },

  experience: [
    {
      company: 'Media Wave Technologies',
      role: 'Software Developer',
      period: 'Currently Working',
      location: '', // Add your location here, e.g., 'Erode, Tamil Nadu'
      description: 'Currently working as a Software Developer at Media Wave Technologies.',
      responsibilities: [
        // Add your verified responsibilities here
      ],
      technologies: [
        // Add verified technologies used at Media Wave Technologies
      ],
    },
  ],

  socials: {
    github: 'https://github.com/karthick82-star',
    linkedin: '',
    instagram: '',
    email: '',
  },

  contact: {
    endpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
    accessKey: import.meta.env.VITE_CONTACT_ACCESS_KEY || '',
    responseNote: 'Typically responds after configuring your contact endpoint or direct email.',
  },

  footer: {
    tagline: 'Designed with creativity. Built with technology.',
  },
};
