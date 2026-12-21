'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Mail,
  Phone,
  Globe,
  ExternalLink,
  Download,
  Briefcase,
  GraduationCap,
  Award,
  Code2,
  Sparkles,
  Terminal,
  Layers,
} from 'lucide-react';

const GithubIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const TwitterIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);
import { Portfolio, ProjectItem, SectionKey } from '@/types/portfolio';
import { ContactFormWidget } from './ContactFormWidget';

interface PortfolioRendererProps {
  portfolio: Portfolio;
  isPreview?: boolean;
  onProjectClick?: (project: ProjectItem) => void;
}

export function PortfolioRenderer({
  portfolio,
  isPreview = false,
  onProjectClick,
}: PortfolioRendererProps) {
  const { template, customization, personalInfo, skills, experience, projects, education, certifications, contact } =
    portfolio;

  const primaryColor = customization?.primaryColor || '#6366f1';
  const bgTheme = customization?.backgroundTheme || 'light';
  const fontStyle = customization?.fontStyle || 'sans';
  const layout = customization?.layout || 'standard';
  const animStyle = customization?.animationStyle || 'smooth';
  const projectDisplay = customization?.projectDisplayStyle || 'grid';
  const sectionOrder: SectionKey[] =
    customization?.sectionOrder?.length
      ? customization.sectionOrder
      : ['about', 'skills', 'experience', 'projects', 'education', 'certifications', 'contact'];

  const isDarkTemplate = template === 'dark-developer' || template === 'premium-3d';
  const isDarkSurface = bgTheme === 'dark' || bgTheme === 'slate' || (bgTheme === 'gradient' && isDarkTemplate) || (isDarkTemplate && bgTheme !== 'light');

  const getBgClasses = () => {
    if (template === 'dark-developer' && bgTheme !== 'light') {
      return 'bg-[#090d16] text-slate-100';
    }
    if (template === 'premium-3d' && bgTheme !== 'light') {
      return 'bg-gradient-to-br from-slate-950 via-[#110c2a] to-slate-950 text-white';
    }
    switch (bgTheme) {
      case 'dark':
        return 'bg-slate-950 text-slate-100';
      case 'slate':
        return 'bg-slate-900 text-slate-100';
      case 'gradient':
        return template === 'creative-animated'
          ? 'bg-gradient-to-br from-rose-50 via-white to-indigo-50 text-slate-900'
          : 'bg-gradient-to-br from-slate-50 via-indigo-50/40 to-white text-slate-900';
      default:
        return 'bg-white text-slate-900';
    }
  };

  const getFontClass = () => {
    switch (fontStyle) {
      case 'serif':
        return 'font-serif';
      case 'mono':
        return 'font-mono';
      case 'display':
        return 'font-sans tracking-tight';
      default:
        return 'font-sans';
    }
  };

  const getSpacingClass = () => {
    switch (layout) {
      case 'compact':
        return 'py-8 space-y-10';
      case 'spacious':
        return 'py-16 space-y-20';
      default:
        return 'py-12 space-y-14';
    }
  };

  const motionProps = (delay = 0) => {
    if (animStyle === 'none') return {};
    if (animStyle === 'minimal') {
      return {
        initial: { opacity: 0 },
        whileInView: { opacity: 1 },
        viewport: { once: true },
        transition: { duration: 0.25, delay },
      };
    }
    if (animStyle === 'energetic') {
      return {
        initial: { opacity: 0, y: 28, scale: 0.96 },
        whileInView: { opacity: 1, y: 0, scale: 1 },
        viewport: { once: true },
        transition: { type: 'spring' as const, stiffness: 180, damping: 18, delay },
      };
    }
    return {
      initial: { opacity: 0, y: 18 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.45, delay },
    };
  };

  const cardSurface = isDarkSurface
    ? template === 'premium-3d'
      ? 'bg-white/[0.06] border-white/15 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.45)]'
      : 'bg-slate-900/80 border-slate-800'
    : template === 'professional-corporate'
    ? 'bg-white border-slate-200 shadow-sm'
    : 'bg-slate-50/80 border-slate-200/80';

  const mutedText = isDarkSurface ? 'text-slate-400' : 'text-slate-600';

  const initials = (personalInfo.fullName || 'Your Name')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const groupedSkills = skills.reduce<Record<string, typeof skills>>((acc, sk) => {
    const cat = sk.category || 'Technical';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(sk);
    return acc;
  }, {});

  const SectionHeading = ({ title, subtitle, index }: { title: string; subtitle?: string; index?: string }) => {
    if (template === 'dark-developer') {
      return (
        <div className="mb-6">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest mb-1" style={{ color: primaryColor }}>
            <Terminal className="w-3.5 h-3.5" />
            <span>{index ? `// ${index}.` : '//'} {title}</span>
          </div>
          {subtitle && <p className={`text-sm ${mutedText}`}>{subtitle}</p>}
        </div>
      );
    }
    if (template === 'creative-animated') {
      return (
        <div className="mb-7">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-2"
            style={{ backgroundColor: `${primaryColor}20`, color: primaryColor }}
          >
            <Sparkles className="w-3 h-3" /> {title}
          </span>
          {subtitle && <p className={`text-sm ${mutedText}`}>{subtitle}</p>}
        </div>
      );
    }
    if (template === 'professional-corporate') {
      return (
        <div className="mb-6 pb-2 border-b" style={{ borderColor: `${primaryColor}35` }}>
          <h2 className="text-xl font-bold tracking-tight uppercase">{title}</h2>
          {subtitle && <p className={`text-sm mt-0.5 ${mutedText}`}>{subtitle}</p>}
        </div>
      );
    }
    return (
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <span className="h-6 w-1 rounded-full" style={{ backgroundColor: primaryColor }} />
          <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        </div>
        {subtitle && <p className={`text-sm mt-1 ml-4 ${mutedText}`}>{subtitle}</p>}
      </div>
    );
  };

  const renderHero = () => {
    const socialLinks = [
      { url: personalInfo.github || contact.socialLinks?.github, icon: GithubIcon, label: 'GitHub' },
      { url: personalInfo.linkedin || contact.socialLinks?.linkedin, icon: LinkedinIcon, label: 'LinkedIn' },
      { url: contact.socialLinks?.twitter, icon: TwitterIcon, label: 'Twitter' },
      { url: personalInfo.website || contact.socialLinks?.website, icon: Globe, label: 'Website' },
    ].filter((s) => Boolean(s.url));

    if (template === 'professional-corporate') {
      return (
        <motion.header
          {...motionProps(0)}
          className={`rounded-2xl border p-8 sm:p-10 ${cardSurface}`}
          style={{ borderTopWidth: '4px', borderTopColor: primaryColor }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 justify-between">
            <div className="flex items-center gap-5">
              {personalInfo.profilePhoto ? (
                <img
                  src={personalInfo.profilePhoto}
                  alt={personalInfo.fullName}
                  className="w-20 h-20 rounded-xl object-cover border border-slate-200/30"
                />
              ) : (
                <div
                  className="w-20 h-20 rounded-xl flex items-center justify-center text-2xl font-bold text-white shrink-0"
                  style={{ backgroundColor: primaryColor }}
                >
                  {initials}
                </div>
              )}
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  {personalInfo.fullName || 'Your Name'}
                </h1>
                <p className="text-base sm:text-lg font-medium mt-1" style={{ color: primaryColor }}>
                  {personalInfo.professionalTitle || 'Professional Title'}
                </p>
                <div className={`flex flex-wrap items-center gap-4 text-xs mt-2 ${mutedText}`}>
                  {personalInfo.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {personalInfo.location}
                    </span>
                  )}
                  {personalInfo.email && (
                    <span className="inline-flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5" /> {personalInfo.email}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {personalInfo.resumeUrl && (
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  download
                  style={{ backgroundColor: primaryColor }}
                  className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white hover:opacity-90 transition"
                >
                  <Download className="w-3.5 h-3.5" /> Download Resume
                </a>
              )}
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`p-2 rounded-lg border transition hover:opacity-80 ${cardSurface}`}
                  aria-label={s.label}
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          {personalInfo.shortIntro && (
            <p className={`mt-6 text-base leading-relaxed max-w-3xl ${mutedText}`}>{personalInfo.shortIntro}</p>
          )}
        </motion.header>
      );
    }

    if (template === 'premium-3d') {
      return (
        <motion.header
          {...motionProps(0)}
          whileHover={{ rotateX: 1.5, rotateY: -1.5 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-2xl p-8 sm:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.5)]"
        >
          <div
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-30 pointer-events-none"
            style={{ backgroundColor: primaryColor }}
          />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-8">
            {personalInfo.profilePhoto ? (
              <img
                src={personalInfo.profilePhoto}
                alt={personalInfo.fullName}
                className="w-24 h-24 rounded-2xl object-cover ring-2 ring-white/20 shadow-2xl"
              />
            ) : (
              <div
                className="w-24 h-24 rounded-2xl flex items-center justify-center text-3xl font-bold text-white shadow-2xl shrink-0"
                style={{ background: `linear-gradient(135deg, ${primaryColor}, #ec4899)` }}
              >
                {initials}
              </div>
            )}
            <div className="flex-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-white/10 border border-white/15 mb-3">
                <Layers className="w-3.5 h-3.5" style={{ color: primaryColor }} />
                <span>{personalInfo.location || 'Available for opportunities'}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                {personalInfo.fullName || 'Your Name'}
              </h1>
              <p className="text-lg sm:text-xl font-medium mt-2" style={{ color: primaryColor }}>
                {personalInfo.professionalTitle || 'Creative Engineer & Builder'}
              </p>
              {personalInfo.shortIntro && (
                <p className={`mt-3 text-base max-w-2xl leading-relaxed ${mutedText}`}>{personalInfo.shortIntro}</p>
              )}
              <div className="flex flex-wrap items-center gap-3 mt-6">
                {personalInfo.resumeUrl && (
                  <a
                    href={personalInfo.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    download
                    style={{ backgroundColor: primaryColor }}
                    className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-lg hover:opacity-90 transition"
                  >
                    <Download className="w-4 h-4" /> Resume
                  </a>
                )}
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium bg-white/10 border border-white/15 hover:bg-white/20 transition"
                  >
                    <s.icon className="w-4 h-4" /> {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.header>
      );
    }

    // Default hero for modern-minimal, dark-developer, creative-animated
    return (
      <motion.header {...motionProps(0)} className="flex flex-col sm:flex-row sm:items-center gap-7">
        {personalInfo.profilePhoto ? (
          <img
            src={personalInfo.profilePhoto}
            alt={personalInfo.fullName}
            className={`w-24 h-24 sm:w-28 sm:h-28 object-cover shrink-0 border-2 ${
              template === 'creative-animated' ? 'rounded-3xl rotate-2' : 'rounded-full'
            }`}
            style={{ borderColor: primaryColor }}
          />
        ) : (
          <div
            className={`w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center text-3xl font-bold text-white shrink-0 shadow-lg ${
              template === 'creative-animated' ? 'rounded-3xl' : 'rounded-full'
            }`}
            style={{ backgroundColor: primaryColor }}
          >
            {initials}
          </div>
        )}
        <div className="flex-1">
          {template === 'dark-developer' && (
            <p className="font-mono text-xs mb-1.5" style={{ color: primaryColor }}>
              &gt; whoami
            </p>
          )}
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <p className="text-lg sm:text-xl font-medium mt-1.5" style={{ color: primaryColor }}>
            {personalInfo.professionalTitle || 'Software Developer'}
          </p>
          {personalInfo.shortIntro && (
            <p className={`mt-3 text-base max-w-2xl leading-relaxed ${mutedText}`}>{personalInfo.shortIntro}</p>
          )}
          <div className="flex flex-wrap items-center gap-3 mt-5">
            {personalInfo.location && (
              <span className={`inline-flex items-center gap-1.5 text-xs ${mutedText}`}>
                <MapPin className="w-3.5 h-3.5" /> {personalInfo.location}
              </span>
            )}
            {personalInfo.resumeUrl && (
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noreferrer"
                download
                style={{ backgroundColor: primaryColor }}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-white hover:opacity-90 transition"
              >
                <Download className="w-3.5 h-3.5" /> Download Resume
              </a>
            )}
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium border transition hover:opacity-80 ${cardSurface}`}
              >
                <s.icon className="w-3.5 h-3.5" /> {s.label}
              </a>
            ))}
          </div>
        </div>
      </motion.header>
    );
  };

  const renderSection = (key: SectionKey, idx: number) => {
    const num = String(idx + 1).padStart(2, '0');

    switch (key) {
      case 'about':
        if (!personalInfo.aboutMe) return null;
        return (
          <motion.section key="about" {...motionProps(0.05)}>
            <SectionHeading title="About Me" index={num} />
            <div className={`rounded-2xl border p-6 sm:p-8 leading-relaxed text-base ${cardSurface}`}>
              {personalInfo.aboutMe}
            </div>
          </motion.section>
        );

      case 'skills':
        if (!skills || skills.length === 0) return null;
        return (
          <motion.section key="skills" {...motionProps(0.08)}>
            <SectionHeading title="Skills & Expertise" index={num} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(groupedSkills).map(([category, items]) => (
                <div key={category} className={`rounded-2xl border p-5 ${cardSurface}`}>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: primaryColor }}>
                    <Code2 className="w-4 h-4" />
                    <span>{category}</span>
                  </div>
                  <div className="space-y-3">
                    {items.map((sk) => (
                      <div key={sk.id}>
                        <div className="flex justify-between text-sm font-medium mb-1">
                          <span>{sk.name}</span>
                          <span className={`text-xs ${mutedText}`}>{sk.level}%</span>
                        </div>
                        <div className={`h-2 rounded-full overflow-hidden ${isDarkSurface ? 'bg-white/10' : 'bg-slate-200'}`}>
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{ width: `${sk.level}%`, backgroundColor: primaryColor }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        );

      case 'experience':
        if (!experience || experience.length === 0) return null;
        return (
          <motion.section key="experience" {...motionProps(0.1)}>
            <SectionHeading title="Work Experience" index={num} />
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id} className={`rounded-2xl border p-6 transition hover:shadow-md ${cardSurface}`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold flex items-center gap-2">
                        <Briefcase className="w-4 h-4 shrink-0" style={{ color: primaryColor }} />
                        {exp.jobTitle}
                      </h3>
                      <p className="text-sm font-medium mt-0.5" style={{ color: primaryColor }}>
                        {exp.company} • <span className={mutedText}>{exp.employmentType}</span>
                      </p>
                    </div>
                    <span
                      className={`text-xs font-medium px-3 py-1 rounded-full self-start sm:self-auto ${
                        isDarkSurface ? 'bg-white/10 text-slate-200' : 'bg-slate-200/70 text-slate-700'
                      }`}
                    >
                      {exp.startDate} — {exp.currentlyWorking ? 'Present' : exp.endDate || 'Present'}
                    </span>
                  </div>
                  {exp.description && <p className={`mt-3 text-sm leading-relaxed ${mutedText}`}>{exp.description}</p>}
                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {exp.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="text-xs px-2.5 py-0.5 rounded-md font-medium"
                          style={{ backgroundColor: `${primaryColor}18`, color: primaryColor }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.section>
        );

      case 'projects':
        if (!projects || projects.length === 0) return null;
        return (
          <motion.section key="projects" {...motionProps(0.12)}>
            <SectionHeading title="Featured Projects" index={num} />
            <div
              className={
                projectDisplay === 'list'
                  ? 'space-y-4'
                  : 'grid grid-cols-1 md:grid-cols-2 gap-5'
              }
            >
              {projects.map((proj) => (
                <motion.div
                  key={proj.id}
                  whileHover={template === 'premium-3d' ? { y: -6, scale: 1.01 } : { y: -3 }}
                  className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition ${cardSurface}`}
                >
                  <div>
                    {proj.image ? (
                      <img src={proj.image} alt={proj.name} className="w-full h-44 object-cover" />
                    ) : (
                      <div
                        className="w-full h-28 flex items-center justify-between px-5"
                        style={{
                          background: `linear-gradient(135deg, ${primaryColor}28, ${primaryColor}08)`,
                        }}
                      >
                        <span className="text-xs font-bold uppercase tracking-wider" style={{ color: primaryColor }}>
                          {proj.category || 'Project'}
                        </span>
                        <Code2 className="w-6 h-6 opacity-40" style={{ color: primaryColor }} />
                      </div>
                    )}
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-lg font-bold">{proj.name}</h3>
                        {proj.image && proj.category && (
                          <span
                            className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full shrink-0"
                            style={{ backgroundColor: `${primaryColor}18`, color: primaryColor }}
                          >
                            {proj.category}
                          </span>
                        )}
                      </div>
                      <p className={`mt-2 text-sm leading-relaxed ${mutedText}`}>{proj.description}</p>
                      {proj.techStack && proj.techStack.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-4">
                          {proj.techStack.map((tech, i) => (
                            <span
                              key={i}
                              className={`text-xs px-2 py-0.5 rounded ${
                                isDarkSurface ? 'bg-white/10 text-slate-300' : 'bg-slate-200/70 text-slate-700'
                              }`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-2 flex items-center gap-3">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => onProjectClick?.(proj)}
                        style={{ backgroundColor: primaryColor }}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-90 transition"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => onProjectClick?.(proj)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold border transition hover:opacity-80 ${cardSurface}`}
                      >
                        <GithubIcon className="w-3.5 h-3.5" /> Source Code
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        );

      case 'education':
        if (!education || education.length === 0) return null;
        return (
          <motion.section key="education" {...motionProps(0.14)}>
            <SectionHeading title="Education" index={num} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {education.map((edu) => (
                <div key={edu.id} className={`rounded-2xl border p-5 ${cardSurface}`}>
                  <div className="flex items-start gap-3">
                    <div
                      className="p-2.5 rounded-xl shrink-0"
                      style={{ backgroundColor: `${primaryColor}18`, color: primaryColor }}
                    >
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base">
                        {edu.degree} {edu.fieldOfStudy ? `in ${edu.fieldOfStudy}` : ''}
                      </h3>
                      <p className="text-sm font-medium mt-0.5" style={{ color: primaryColor }}>
                        {edu.institution}
                      </p>
                      <p className={`text-xs mt-1 ${mutedText}`}>
                        {edu.startYear} — {edu.graduationYear}
                        {edu.grade ? ` • ${edu.grade}` : ''}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        );

      case 'certifications':
        if (!certifications || certifications.length === 0) return null;
        return (
          <motion.section key="certifications" {...motionProps(0.16)}>
            <SectionHeading title="Certifications" index={num} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certifications.map((cert) => (
                <div key={cert.id} className={`rounded-2xl border p-5 flex items-start justify-between gap-3 ${cardSurface}`}>
                  <div className="flex items-start gap-3">
                    <div
                      className="p-2.5 rounded-xl shrink-0"
                      style={{ backgroundColor: `${primaryColor}18`, color: primaryColor }}
                    >
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm">{cert.name}</h3>
                      <p className={`text-xs mt-0.5 ${mutedText}`}>
                        {cert.organization} {cert.issueDate ? `• ${cert.issueDate}` : ''}
                      </p>
                    </div>
                  </div>
                  {cert.certificateUrl && (
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-medium inline-flex items-center gap-1 hover:underline shrink-0"
                      style={{ color: primaryColor }}
                    >
                      Verify <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </motion.section>
        );

      case 'contact':
        return (
          <motion.section key="contact" {...motionProps(0.18)}>
            <SectionHeading title="Get In Touch" subtitle="Have a project or opportunity in mind? Let's connect." index={num} />
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              <div className={`lg:col-span-2 rounded-2xl border p-6 space-y-4 ${cardSurface}`}>
                <h3 className="font-bold text-base">Contact Details</h3>
                {(contact.email || personalInfo.email) && (
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="w-4 h-4 shrink-0" style={{ color: primaryColor }} />
                    <span className="truncate">{contact.email || personalInfo.email}</span>
                  </div>
                )}
                {(contact.phone || personalInfo.phone) && (
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="w-4 h-4 shrink-0" style={{ color: primaryColor }} />
                    <span>{contact.phone || personalInfo.phone}</span>
                  </div>
                )}
                {(contact.location || personalInfo.location) && (
                  <div className="flex items-center gap-3 text-sm">
                    <MapPin className="w-4 h-4 shrink-0" style={{ color: primaryColor }} />
                    <span>{contact.location || personalInfo.location}</span>
                  </div>
                )}
              </div>
              {contact.showContactForm !== false && (
                <div className={`lg:col-span-3 rounded-2xl border p-6 ${cardSurface}`}>
                  <ContactFormWidget
                    slug={portfolio.slug}
                    isPreview={isPreview}
                    primaryColor={primaryColor}
                    isDarkSurface={isDarkSurface}
                  />
                </div>
              )}
            </div>
          </motion.section>
        );
    }
  };

  return (
    <div className={`min-h-full w-full transition-colors duration-300 ${getBgClasses()} ${getFontClass()}`}>
      <div className={`max-w-5xl mx-auto px-5 sm:px-8 ${getSpacingClass()}`}>
        {renderHero()}
        {sectionOrder.map((key, idx) => renderSection(key, idx))}
        <footer className={`pt-8 border-t text-center text-xs ${isDarkSurface ? 'border-white/10' : 'border-slate-200'} ${mutedText}`}>
          © 2026 {personalInfo.fullName || 'Portfolio Owner'}. Built with FolioCraft.
        </footer>
      </div>
    </div>
  );
}
