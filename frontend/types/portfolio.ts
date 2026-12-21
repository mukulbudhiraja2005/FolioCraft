export type TemplateId =
  | 'modern-minimal'
  | 'dark-developer'
  | 'creative-animated'
  | 'professional-corporate'
  | 'premium-3d';

export type BackgroundTheme = 'light' | 'dark' | 'slate' | 'gradient';
export type FontStyle = 'sans' | 'serif' | 'mono' | 'display';
export type LayoutStyle = 'standard' | 'compact' | 'spacious';
export type AnimationStyle = 'smooth' | 'energetic' | 'minimal' | 'none';
export type ProjectDisplayStyle = 'grid' | 'cards' | 'list';

export type SectionKey =
  | 'about'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'education'
  | 'certifications'
  | 'contact';

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  level: number;
}

export interface ExperienceItem {
  id: string;
  company: string;
  jobTitle: string;
  employmentType: string;
  startDate: string;
  endDate: string;
  currentlyWorking: boolean;
  description: string;
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  image: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  category: string;
  clicks?: number;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startYear: string;
  graduationYear: string;
  grade: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  organization: string;
  issueDate: string;
  certificateUrl: string;
}

export interface PortfolioCustomization {
  primaryColor: string;
  backgroundTheme: BackgroundTheme;
  fontStyle: FontStyle;
  layout: LayoutStyle;
  sectionOrder: SectionKey[];
  animationStyle: AnimationStyle;
  projectDisplayStyle: ProjectDisplayStyle;
}

export interface PersonalInfo {
  fullName: string;
  profilePhoto: string;
  professionalTitle: string;
  shortIntro: string;
  aboutMe: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  website: string;
  resumeUrl: string;
  resumeName: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  showContactForm: boolean;
  socialLinks: {
    linkedin: string;
    github: string;
    twitter: string;
    website: string;
  };
}

export interface Portfolio {
  _id?: string;
  userId?: string;
  slug: string;
  isPublished: boolean;
  publishedAt?: string | null;
  template: TemplateId;
  customization: PortfolioCustomization;
  personalInfo: PersonalInfo;
  skills: SkillItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  contact: ContactInfo;
  analytics?: {
    totalViews: number;
    lastViewedAt?: string | null;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface ContactMessageItem {
  _id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface PortfolioAnalytics {
  totalViews: number;
  lastViewedAt: string | null;
  totalProjectClicks: number;
  projectBreakdown: Array<{ id: string; name: string; clicks: number }>;
  messagesCount: number;
  unreadCount: number;
}
