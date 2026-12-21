const Portfolio = require('../models/Portfolio');

const slugify = (text) => {
  return String(text || 'user')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '') || 'portfolio';
};

const generateUniqueSlug = async (baseName, excludePortfolioId = null) => {
  const baseSlug = slugify(baseName);
  let candidate = baseSlug;
  let counter = 1;

  while (true) {
    const query = { slug: candidate };
    if (excludePortfolioId) {
      query._id = { $ne: excludePortfolioId };
    }
    const existing = await Portfolio.findOne(query).select('_id').lean();
    if (!existing) {
      return candidate;
    }
    candidate = `${baseSlug}-${counter}`;
    counter += 1;
  }
};

const createStarterPortfolioData = (user, slug) => ({
  userId: user._id,
  slug,
  isPublished: false,
  template: 'modern-minimal',
  customization: {
    primaryColor: '#6366f1',
    backgroundTheme: 'light',
    fontStyle: 'sans',
    layout: 'standard',
    sectionOrder: ['about', 'skills', 'experience', 'projects', 'education', 'certifications', 'contact'],
    animationStyle: 'smooth',
    projectDisplayStyle: 'grid',
  },
  personalInfo: {
    fullName: user.name || '',
    profilePhoto: '',
    professionalTitle: 'Full-Stack Software Engineer',
    shortIntro: 'Building fast, accessible, and user-centric digital products.',
    aboutMe:
      'Passionate developer with a focus on clean architecture, intuitive user experiences, and scalable web applications.',
    location: '',
    email: user.email || '',
    phone: '',
    linkedin: '',
    github: '',
    website: '',
    resumeUrl: '',
    resumeName: '',
  },
  skills: [
    { id: 'skill-1', name: 'TypeScript', category: 'Languages', level: 90 },
    { id: 'skill-2', name: 'React & Next.js', category: 'Frontend', level: 92 },
    { id: 'skill-3', name: 'Node.js & Express', category: 'Backend', level: 88 },
    { id: 'skill-4', name: 'MongoDB', category: 'Databases', level: 85 },
  ],
  experience: [],
  projects: [],
  education: [],
  certifications: [],
  contact: {
    email: user.email || '',
    phone: '',
    location: '',
    showContactForm: true,
    socialLinks: {
      linkedin: '',
      github: '',
      twitter: '',
      website: '',
    },
  },
  analytics: {
    totalViews: 0,
    lastViewedAt: null,
  },
});

module.exports = {
  slugify,
  generateUniqueSlug,
  createStarterPortfolioData,
};
