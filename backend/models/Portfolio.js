const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, default: 'Technical', trim: true },
    level: { type: Number, min: 1, max: 100, default: 85 },
  },
  { _id: false }
);

const experienceSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    company: { type: String, required: true, trim: true },
    jobTitle: { type: String, required: true, trim: true },
    employmentType: { type: String, default: 'Full-time', trim: true },
    startDate: { type: String, default: '' },
    endDate: { type: String, default: '' },
    currentlyWorking: { type: Boolean, default: false },
    description: { type: String, default: '' },
    technologies: [{ type: String, trim: true }],
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    image: { type: String, default: '' },
    techStack: [{ type: String, trim: true }],
    githubUrl: { type: String, default: '' },
    liveUrl: { type: String, default: '' },
    category: { type: String, default: 'Web App', trim: true },
    clicks: { type: Number, default: 0 },
  },
  { _id: false }
);

const educationSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    institution: { type: String, required: true, trim: true },
    degree: { type: String, required: true, trim: true },
    fieldOfStudy: { type: String, default: '', trim: true },
    startYear: { type: String, default: '' },
    graduationYear: { type: String, default: '' },
    grade: { type: String, default: '' },
  },
  { _id: false }
);

const certificationSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    organization: { type: String, default: '', trim: true },
    issueDate: { type: String, default: '' },
    certificateUrl: { type: String, default: '' },
  },
  { _id: false }
);

const portfolioSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens'],
      index: true,
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
    publishedAt: {
      type: Date,
      default: null,
    },
    template: {
      type: String,
      enum: [
        'modern-minimal',
        'dark-developer',
        'creative-animated',
        'professional-corporate',
        'premium-3d',
      ],
      default: 'modern-minimal',
    },
    customization: {
      primaryColor: { type: String, default: '#6366f1' },
      backgroundTheme: {
        type: String,
        enum: ['light', 'dark', 'slate', 'gradient'],
        default: 'light',
      },
      fontStyle: {
        type: String,
        enum: ['sans', 'serif', 'mono', 'display'],
        default: 'sans',
      },
      layout: {
        type: String,
        enum: ['standard', 'compact', 'spacious'],
        default: 'standard',
      },
      sectionOrder: {
        type: [String],
        default: ['about', 'skills', 'experience', 'projects', 'education', 'certifications', 'contact'],
      },
      animationStyle: {
        type: String,
        enum: ['smooth', 'energetic', 'minimal', 'none'],
        default: 'smooth',
      },
      projectDisplayStyle: {
        type: String,
        enum: ['grid', 'cards', 'list'],
        default: 'grid',
      },
    },
    personalInfo: {
      fullName: { type: String, default: '' },
      profilePhoto: { type: String, default: '' },
      professionalTitle: { type: String, default: '' },
      shortIntro: { type: String, default: '' },
      aboutMe: { type: String, default: '' },
      location: { type: String, default: '' },
      email: { type: String, default: '' },
      phone: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      github: { type: String, default: '' },
      website: { type: String, default: '' },
      resumeUrl: { type: String, default: '' },
      resumeName: { type: String, default: '' },
    },
    skills: [skillSchema],
    experience: [experienceSchema],
    projects: [projectSchema],
    education: [educationSchema],
    certifications: [certificationSchema],
    contact: {
      email: { type: String, default: '' },
      phone: { type: String, default: '' },
      location: { type: String, default: '' },
      showContactForm: { type: Boolean, default: true },
      socialLinks: {
        linkedin: { type: String, default: '' },
        github: { type: String, default: '' },
        twitter: { type: String, default: '' },
        website: { type: String, default: '' },
      },
    },
    analytics: {
      totalViews: { type: Number, default: 0 },
      lastViewedAt: { type: Date, default: null },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Portfolio', portfolioSchema);
