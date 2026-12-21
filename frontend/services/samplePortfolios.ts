import { Portfolio, TemplateId } from '@/types/portfolio';

export const TEMPLATE_META: Array<{
  id: TemplateId;
  name: string;
  tagline: string;
  description: string;
  badge: string;
  accent: string;
}> = [
  {
    id: 'modern-minimal',
    name: 'Modern Minimal',
    tagline: 'Editorial clarity & clean whitespace',
    description: 'Crisp typography, balanced spacing, and effortless readability for modern product builders.',
    badge: 'Popular',
    accent: '#6366f1',
  },
  {
    id: 'dark-developer',
    name: 'Dark Developer',
    tagline: 'Sleek IDE & terminal aesthetic',
    description: 'High-contrast dark canvas with monospace accents, glowing cards, and code-inspired badges.',
    badge: 'Dev Favorite',
    accent: '#10b981',
  },
  {
    id: 'creative-animated',
    name: 'Creative Animated',
    tagline: 'Expressive gradients & motion',
    description: 'Vibrant color energy, playful asymmetric layouts, and kinetic entrance animations.',
    badge: 'Dynamic',
    accent: '#ec4899',
  },
  {
    id: 'professional-corporate',
    name: 'Professional Corporate',
    tagline: 'Executive structure & polish',
    description: 'Structured timeline, refined slate palette, and recruiter-friendly hierarchy.',
    badge: 'Executive',
    accent: '#0284c7',
  },
  {
    id: 'premium-3d',
    name: 'Premium 3D',
    tagline: 'Perspective depth & glassmorphism',
    description: 'Interactive 3D tilt cards, layered glass surfaces, and ambient spotlight depth.',
    badge: 'Pro 3D',
    accent: '#8b5cf6',
  },
];

export const SAMPLE_PORTFOLIOS: Portfolio[] = [
  {
    slug: 'mukul-budhiraja',
    isPublished: true,
    template: 'dark-developer',
    customization: {
      primaryColor: '#6366f1',
      backgroundTheme: 'dark',
      fontStyle: 'sans',
      layout: 'standard',
      sectionOrder: ['about', 'skills', 'experience', 'projects', 'education', 'certifications', 'contact'],
      animationStyle: 'smooth',
      projectDisplayStyle: 'grid',
    },
    personalInfo: {
      fullName: 'Mukul Budhiraja',
      profilePhoto: '',
      professionalTitle: 'Senior Full-Stack Engineer & SaaS Architect',
      shortIntro: 'Designing resilient distributed systems, AI-native workflows, and high-craft web interfaces.',
      aboutMe:
        'I build end-to-end web products that feel effortless to use and scale reliably under load. Over the past 5+ years, I have led frontend architecture and backend platform teams across developer tools and fintech.',
      location: 'Bengaluru, India',
      email: 'mukul@example.dev',
      phone: '+91 98765 43210',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
      website: 'https://mukul.dev',
      resumeUrl: '',
      resumeName: 'Mukul_Budhiraja_Resume.pdf',
    },
    skills: [
      { id: 's1', name: 'TypeScript', category: 'Languages', level: 95 },
      { id: 's2', name: 'Next.js & React', category: 'Frontend', level: 94 },
      { id: 's3', name: 'Node.js & Express', category: 'Backend', level: 92 },
      { id: 's4', name: 'MongoDB & PostgreSQL', category: 'Databases', level: 88 },
      { id: 's5', name: 'Tailwind CSS', category: 'Frontend', level: 95 },
      { id: 's6', name: 'Docker & AWS', category: 'DevOps', level: 84 },
    ],
    experience: [
      {
        id: 'e1',
        company: 'NovaCloud Systems',
        jobTitle: 'Staff Full-Stack Engineer',
        employmentType: 'Full-time',
        startDate: 'Jan 2023',
        endDate: '',
        currentlyWorking: true,
        description:
          'Architected a real-time collaborative workspace platform serving 120k+ monthly active developers with sub-50ms sync latency.',
        technologies: ['Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Redis'],
      },
      {
        id: 'e2',
        company: 'PixelForge Labs',
        jobTitle: 'Senior Frontend Developer',
        employmentType: 'Full-time',
        startDate: 'Jun 2020',
        endDate: 'Dec 2022',
        currentlyWorking: false,
        description:
          'Built the design system and interactive analytics dashboard, reducing bundle size by 38% and boosting Lighthouse scores to 99.',
        technologies: ['React', 'Tailwind CSS', 'Framer Motion', 'GraphQL'],
      },
    ],
    projects: [
      {
        id: 'p1',
        name: 'PulseMetrics AI',
        description:
          'Real-time SaaS telemetry and anomaly detection dashboard with customizable widgets and instant Slack alerts.',
        image: '',
        techStack: ['Next.js', 'TypeScript', 'Express', 'MongoDB'],
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        category: 'SaaS Platform',
        clicks: 42,
      },
      {
        id: 'p2',
        name: 'DevFlow Studio',
        description:
          'Visual API workflow builder and webhook debugger built for modern backend teams.',
        image: '',
        techStack: ['React', 'Node.js', 'WebSockets', 'Tailwind'],
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        category: 'Developer Tool',
        clicks: 29,
      },
    ],
    education: [
      {
        id: 'ed1',
        institution: 'Delhi Technological University',
        degree: 'B.Tech',
        fieldOfStudy: 'Computer Science & Engineering',
        startYear: '2016',
        graduationYear: '2020',
        grade: '9.1 CGPA',
      },
    ],
    certifications: [
      {
        id: 'c1',
        name: 'AWS Certified Solutions Architect',
        organization: 'Amazon Web Services',
        issueDate: '2023',
        certificateUrl: 'https://aws.amazon.com',
      },
    ],
    contact: {
      email: 'mukul@example.dev',
      phone: '+91 98765 43210',
      location: 'Bengaluru, India',
      showContactForm: true,
      socialLinks: {
        linkedin: 'https://linkedin.com',
        github: 'https://github.com',
        twitter: 'https://x.com',
        website: 'https://mukul.dev',
      },
    },
  },
  {
    slug: 'elena-vance',
    isPublished: true,
    template: 'creative-animated',
    customization: {
      primaryColor: '#ec4899',
      backgroundTheme: 'gradient',
      fontStyle: 'display',
      layout: 'spacious',
      sectionOrder: ['about', 'projects', 'skills', 'experience', 'education', 'certifications', 'contact'],
      animationStyle: 'energetic',
      projectDisplayStyle: 'cards',
    },
    personalInfo: {
      fullName: 'Elena Vance',
      profilePhoto: '',
      professionalTitle: 'Product Designer & Creative Technologist',
      shortIntro: 'Crafting memorable brand systems, motion-rich interfaces, and human-centered digital experiences.',
      aboutMe:
        'Bridging the gap between visual storytelling and front-end engineering. I partner with startups to turn complex ideas into products people love.',
      location: 'San Francisco, CA',
      email: 'elena@vance.studio',
      phone: '+1 (415) 555-0192',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
      website: 'https://vance.studio',
      resumeUrl: '',
      resumeName: '',
    },
    skills: [
      { id: 's1', name: 'UI/UX Architecture', category: 'Design', level: 98 },
      { id: 's2', name: 'Figma & Design Systems', category: 'Design', level: 96 },
      { id: 's3', name: 'Framer Motion', category: 'Engineering', level: 90 },
      { id: 's4', name: 'React & Tailwind', category: 'Engineering', level: 86 },
    ],
    experience: [
      {
        id: 'e1',
        company: 'Lumina Studio',
        jobTitle: 'Lead Product Designer',
        employmentType: 'Full-time',
        startDate: 'Mar 2022',
        endDate: '',
        currentlyWorking: true,
        description: 'Directed product design for 14+ venture-backed SaaS launches and established a unified component library.',
        technologies: ['Figma', 'React', 'Framer Motion'],
      },
    ],
    projects: [
      {
        id: 'p1',
        name: 'Aura Spatial OS',
        description: 'Interactive 3D-inspired spatial computing concept and design system.',
        image: '',
        techStack: ['Figma', 'React', 'Three.js'],
        githubUrl: '',
        liveUrl: 'https://example.com',
        category: 'Product Design',
      },
      {
        id: 'p2',
        name: 'Kinetix Brand System',
        description: 'Complete visual identity, motion language, and marketing site for an AI audio startup.',
        image: '',
        techStack: ['Next.js', 'Framer Motion', 'Tailwind'],
        githubUrl: 'https://github.com',
        liveUrl: 'https://example.com',
        category: 'Brand & Web',
      },
    ],
    education: [
      {
        id: 'ed1',
        institution: 'Rhode Island School of Design',
        degree: 'BFA',
        fieldOfStudy: 'Graphic & Interactive Design',
        startYear: '2016',
        graduationYear: '2020',
        grade: '3.9 GPA',
      },
    ],
    certifications: [],
    contact: {
      email: 'elena@vance.studio',
      phone: '',
      location: 'San Francisco, CA',
      showContactForm: true,
      socialLinks: {
        linkedin: 'https://linkedin.com',
        github: 'https://github.com',
        twitter: 'https://x.com',
        website: 'https://vance.studio',
      },
    },
  },
];
