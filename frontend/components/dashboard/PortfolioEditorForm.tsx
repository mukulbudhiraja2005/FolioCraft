'use client';

import React, { useState } from 'react';
import {
  User,
  Code2,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Award,
  Mail,
  Plus,
  Trash2,
  Upload,
  Loader2,
  FileText,
} from 'lucide-react';
import { Portfolio } from '@/types/portfolio';
import { portfolioApi } from '@/services/api';
import { useToast } from '@/hooks/useToast';

type EditorTab = 'personal' | 'skills' | 'experience' | 'projects' | 'education' | 'certifications' | 'contact';

interface PortfolioEditorFormProps {
  portfolio: Portfolio;
  onChange: (next: Portfolio) => void;
}

const inputCls =
  'w-full rounded-xl bg-slate-900/80 border border-white/10 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 outline-none transition';
const labelCls = 'block text-xs font-medium text-slate-300 mb-1';

export function PortfolioEditorForm({ portfolio, onChange }: PortfolioEditorFormProps) {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<EditorTab>('personal');
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);

  const tabs: Array<{ id: EditorTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'personal', label: 'Personal', icon: User },
    { id: 'skills', label: 'Skills', icon: Code2 },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'certifications', label: 'Certs', icon: Award },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  const updatePersonal = (field: keyof Portfolio['personalInfo'], value: string) => {
    onChange({
      ...portfolio,
      personalInfo: { ...portfolio.personalInfo, [field]: value },
    });
  };

  const handleImageUpload = async (file: File, target: 'profile' | string) => {
    setUploadingKey(target);
    try {
      const res = await portfolioApi.uploadImage(file);
      if (target === 'profile') {
        updatePersonal('profilePhoto', res.url);
      } else {
        onChange({
          ...portfolio,
          projects: portfolio.projects.map((p) => (p.id === target ? { ...p, image: res.url } : p)),
        });
      }
      showToast('Image uploaded! Click Save Changes to persist.', 'success');
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Image upload failed', 'error');
    } finally {
      setUploadingKey(null);
    }
  };

  const handleResumeUpload = async (file: File) => {
    setUploadingKey('resume');
    try {
      const res = await portfolioApi.uploadResume(file);
      onChange({
        ...portfolio,
        personalInfo: {
          ...portfolio.personalInfo,
          resumeUrl: res.url,
          resumeName: res.filename,
        },
      });
      showToast('Resume uploaded! Click Save Changes to persist.', 'success');
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Resume upload failed', 'error');
    } finally {
      setUploadingKey(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-slate-900/90 border border-white/10">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                active ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* PERSONAL INFO */}
      {activeTab === 'personal' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {portfolio.personalInfo.profilePhoto ? (
                <img
                  src={portfolio.personalInfo.profilePhoto}
                  alt="Profile"
                  className="w-14 h-14 rounded-full object-cover border border-white/20"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 font-bold">
                  {(portfolio.personalInfo.fullName || 'U')[0]}
                </div>
              )}
              <div>
                <p className="text-sm font-semibold">Profile Photo</p>
                <p className="text-xs text-slate-400">PNG, JPG, or WEBP up to 8MB</p>
              </div>
            </div>
            <label className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 px-3.5 py-2 text-xs font-semibold cursor-pointer transition">
              {uploadingKey === 'profile' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
              Upload Photo
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleImageUpload(e.target.files[0], 'profile')}
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className={labelCls}>Full Name *</label>
              <input
                type="text"
                value={portfolio.personalInfo.fullName}
                onChange={(e) => updatePersonal('fullName', e.target.value)}
                placeholder="Mukul Budhiraja"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Professional Title</label>
              <input
                type="text"
                value={portfolio.personalInfo.professionalTitle}
                onChange={(e) => updatePersonal('professionalTitle', e.target.value)}
                placeholder="Full-Stack Developer"
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Short Introduction</label>
            <input
              type="text"
              value={portfolio.personalInfo.shortIntro}
              onChange={(e) => updatePersonal('shortIntro', e.target.value)}
              placeholder="One-liner tagline under your name"
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>About Me</label>
            <textarea
              rows={4}
              value={portfolio.personalInfo.aboutMe}
              onChange={(e) => updatePersonal('aboutMe', e.target.value)}
              placeholder="Tell recruiters and clients about your background, strengths, and focus..."
              className={inputCls}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label className={labelCls}>Location</label>
              <input
                type="text"
                value={portfolio.personalInfo.location}
                onChange={(e) => updatePersonal('location', e.target.value)}
                placeholder="Bengaluru, India"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Email</label>
              <input
                type="email"
                value={portfolio.personalInfo.email}
                onChange={(e) => updatePersonal('email', e.target.value)}
                placeholder="you@example.com"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Phone Number</label>
              <input
                type="text"
                value={portfolio.personalInfo.phone}
                onChange={(e) => updatePersonal('phone', e.target.value)}
                placeholder="+91 98765 43210"
                className={inputCls}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label className={labelCls}>LinkedIn URL</label>
              <input
                type="url"
                value={portfolio.personalInfo.linkedin}
                onChange={(e) => updatePersonal('linkedin', e.target.value)}
                placeholder="https://linkedin.com/in/..."
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>GitHub URL</label>
              <input
                type="url"
                value={portfolio.personalInfo.github}
                onChange={(e) => updatePersonal('github', e.target.value)}
                placeholder="https://github.com/..."
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Personal Website</label>
              <input
                type="url"
                value={portfolio.personalInfo.website}
                onChange={(e) => updatePersonal('website', e.target.value)}
                placeholder="https://yoursite.dev"
                className={inputCls}
              />
            </div>
          </div>

          {/* Resume Upload */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/15 flex items-center justify-center text-indigo-400">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">Resume / CV</p>
                <p className="text-xs text-slate-400">
                  {portfolio.personalInfo.resumeName || 'Upload PDF, DOC, or DOCX (max 8MB)'}
                </p>
              </div>
            </div>
            <label className="inline-flex items-center gap-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 px-3.5 py-2 text-xs font-semibold text-indigo-200 cursor-pointer transition">
              {uploadingKey === 'resume' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
              {portfolio.personalInfo.resumeUrl ? 'Replace Resume' : 'Upload Resume'}
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleResumeUpload(e.target.files[0])}
              />
            </label>
          </div>
        </div>
      )}

      {/* SKILLS */}
      {activeTab === 'skills' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-200">Technical &amp; Professional Skills</h3>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...portfolio,
                  skills: [
                    ...portfolio.skills,
                    { id: `skill-${Date.now()}`, name: 'New Skill', category: 'Technical', level: 80 },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Skill
            </button>
          </div>

          <div className="space-y-3">
            {portfolio.skills.map((skill, idx) => (
              <div key={skill.id} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                <div className="sm:col-span-4">
                  <label className={labelCls}>Skill Name</label>
                  <input
                    type="text"
                    value={skill.name}
                    onChange={(e) => {
                      const next = [...portfolio.skills];
                      next[idx] = { ...skill, name: e.target.value };
                      onChange({ ...portfolio, skills: next });
                    }}
                    className={inputCls}
                  />
                </div>
                <div className="sm:col-span-4">
                  <label className={labelCls}>Category</label>
                  <input
                    type="text"
                    value={skill.category}
                    onChange={(e) => {
                      const next = [...portfolio.skills];
                      next[idx] = { ...skill, category: e.target.value };
                      onChange({ ...portfolio, skills: next });
                    }}
                    placeholder="Frontend / Backend / Design"
                    className={inputCls}
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className={labelCls}>Level ({skill.level}%)</label>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={skill.level}
                    onChange={(e) => {
                      const next = [...portfolio.skills];
                      next[idx] = { ...skill, level: Number(e.target.value) };
                      onChange({ ...portfolio, skills: next });
                    }}
                    className="w-full accent-indigo-500"
                  />
                </div>
                <div className="sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      onChange({ ...portfolio, skills: portfolio.skills.filter((s) => s.id !== skill.id) })
                    }
                    className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/15 cursor-pointer"
                    aria-label="Remove skill"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* EXPERIENCE */}
      {activeTab === 'experience' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-200">Work Experience</h3>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...portfolio,
                  experience: [
                    ...portfolio.experience,
                    {
                      id: `exp-${Date.now()}`,
                      company: '',
                      jobTitle: '',
                      employmentType: 'Full-time',
                      startDate: '',
                      endDate: '',
                      currentlyWorking: false,
                      description: '',
                      technologies: [],
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Experience
            </button>
          </div>

          {portfolio.experience.length === 0 && (
            <p className="text-xs text-slate-400 rounded-2xl border border-dashed border-white/10 p-6 text-center">
              No work experience added yet. Click &quot;Add Experience&quot; to begin.
            </p>
          )}

          {portfolio.experience.map((exp, idx) => (
            <div key={exp.id} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-400">Experience #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...portfolio,
                      experience: portfolio.experience.filter((e) => e.id !== exp.id),
                    })
                  }
                  className="text-rose-400 hover:text-rose-300 text-xs inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Company Name</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => {
                      const next = [...portfolio.experience];
                      next[idx] = { ...exp, company: e.target.value };
                      onChange({ ...portfolio, experience: next });
                    }}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Job Title</label>
                  <input
                    type="text"
                    value={exp.jobTitle}
                    onChange={(e) => {
                      const next = [...portfolio.experience];
                      next[idx] = { ...exp, jobTitle: e.target.value };
                      onChange({ ...portfolio, experience: next });
                    }}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Employment Type</label>
                  <select
                    value={exp.employmentType}
                    onChange={(e) => {
                      const next = [...portfolio.experience];
                      next[idx] = { ...exp, employmentType: e.target.value };
                      onChange({ ...portfolio, experience: next });
                    }}
                    className={inputCls}
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Internship">Internship</option>
                    <option value="Freelance">Freelance</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className={labelCls}>Start Date</label>
                    <input
                      type="text"
                      placeholder="Jan 2023"
                      value={exp.startDate}
                      onChange={(e) => {
                        const next = [...portfolio.experience];
                        next[idx] = { ...exp, startDate: e.target.value };
                        onChange({ ...portfolio, experience: next });
                      }}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>End Date</label>
                    <input
                      type="text"
                      placeholder="Present"
                      disabled={exp.currentlyWorking}
                      value={exp.currentlyWorking ? 'Present' : exp.endDate}
                      onChange={(e) => {
                        const next = [...portfolio.experience];
                        next[idx] = { ...exp, endDate: e.target.value };
                        onChange({ ...portfolio, experience: next });
                      }}
                      className={inputCls}
                    />
                  </div>
                </div>
              </div>
              <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={exp.currentlyWorking}
                  onChange={(e) => {
                    const next = [...portfolio.experience];
                    next[idx] = { ...exp, currentlyWorking: e.target.checked };
                    onChange({ ...portfolio, experience: next });
                  }}
                  className="rounded accent-indigo-500"
                />
                I currently work here
              </label>
              <div>
                <label className={labelCls}>Description of Work</label>
                <textarea
                  rows={3}
                  value={exp.description}
                  onChange={(e) => {
                    const next = [...portfolio.experience];
                    next[idx] = { ...exp, description: e.target.value };
                    onChange({ ...portfolio, experience: next });
                  }}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Technologies Used (comma-separated)</label>
                <input
                  type="text"
                  value={(exp.technologies || []).join(', ')}
                  onChange={(e) => {
                    const next = [...portfolio.experience];
                    next[idx] = {
                      ...exp,
                      technologies: e.target.value
                        .split(',')
                        .map((t) => t.trim())
                        .filter(Boolean),
                    };
                    onChange({ ...portfolio, experience: next });
                  }}
                  placeholder="React, Node.js, MongoDB"
                  className={inputCls}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PROJECTS */}
      {activeTab === 'projects' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-200">Projects (Unlimited)</h3>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...portfolio,
                  projects: [
                    ...portfolio.projects,
                    {
                      id: `proj-${Date.now()}`,
                      name: '',
                      description: '',
                      image: '',
                      techStack: [],
                      githubUrl: '',
                      liveUrl: '',
                      category: 'Web App',
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Project
            </button>
          </div>

          {portfolio.projects.length === 0 && (
            <p className="text-xs text-slate-400 rounded-2xl border border-dashed border-white/10 p-6 text-center">
              No projects added yet. Showcase your best builds!
            </p>
          )}

          {portfolio.projects.map((proj, idx) => (
            <div key={proj.id} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-400">Project #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...portfolio,
                      projects: portfolio.projects.filter((p) => p.id !== proj.id),
                    })
                  }
                  className="text-rose-400 hover:text-rose-300 text-xs inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Project Name</label>
                  <input
                    type="text"
                    value={proj.name}
                    onChange={(e) => {
                      const next = [...portfolio.projects];
                      next[idx] = { ...proj, name: e.target.value };
                      onChange({ ...portfolio, projects: next });
                    }}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Project Category</label>
                  <input
                    type="text"
                    value={proj.category}
                    onChange={(e) => {
                      const next = [...portfolio.projects];
                      next[idx] = { ...proj, category: e.target.value };
                      onChange({ ...portfolio, projects: next });
                    }}
                    placeholder="Web App / AI / Mobile"
                    className={inputCls}
                  />
                </div>
              </div>
              <div>
                <label className={labelCls}>Project Description</label>
                <textarea
                  rows={3}
                  value={proj.description}
                  onChange={(e) => {
                    const next = [...portfolio.projects];
                    next[idx] = { ...proj, description: e.target.value };
                    onChange({ ...portfolio, projects: next });
                  }}
                  className={inputCls}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>GitHub Link</label>
                  <input
                    type="url"
                    value={proj.githubUrl}
                    onChange={(e) => {
                      const next = [...portfolio.projects];
                      next[idx] = { ...proj, githubUrl: e.target.value };
                      onChange({ ...portfolio, projects: next });
                    }}
                    placeholder="https://github.com/..."
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Live Demo Link</label>
                  <input
                    type="url"
                    value={proj.liveUrl}
                    onChange={(e) => {
                      const next = [...portfolio.projects];
                      next[idx] = { ...proj, liveUrl: e.target.value };
                      onChange({ ...portfolio, projects: next });
                    }}
                    placeholder="https://demo.app"
                    className={inputCls}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                <div>
                  <label className={labelCls}>Technology Stack (comma-separated)</label>
                  <input
                    type="text"
                    value={(proj.techStack || []).join(', ')}
                    onChange={(e) => {
                      const next = [...portfolio.projects];
                      next[idx] = {
                        ...proj,
                        techStack: e.target.value
                          .split(',')
                          .map((t) => t.trim())
                          .filter(Boolean),
                      };
                      onChange({ ...portfolio, projects: next });
                    }}
                    placeholder="Next.js, TypeScript, Tailwind"
                    className={inputCls}
                  />
                </div>
                <label className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 px-3.5 py-2 text-xs font-semibold cursor-pointer transition">
                  {uploadingKey === proj.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                  {proj.image ? 'Replace Screenshot' : 'Upload Screenshot'}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => e.target.files?.[0] && handleImageUpload(e.target.files[0], proj.id)}
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* EDUCATION */}
      {activeTab === 'education' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-200">Education</h3>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...portfolio,
                  education: [
                    ...portfolio.education,
                    {
                      id: `edu-${Date.now()}`,
                      institution: '',
                      degree: '',
                      fieldOfStudy: '',
                      startYear: '',
                      graduationYear: '',
                      grade: '',
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Education
            </button>
          </div>
          {portfolio.education.map((edu, idx) => (
            <div key={edu.id} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-xs font-bold text-indigo-400">Education #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({ ...portfolio, education: portfolio.education.filter((e) => e.id !== edu.id) })
                  }
                  className="text-rose-400 text-xs inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>College / University</label>
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) => {
                      const next = [...portfolio.education];
                      next[idx] = { ...edu, institution: e.target.value };
                      onChange({ ...portfolio, education: next });
                    }}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Degree</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => {
                      const next = [...portfolio.education];
                      next[idx] = { ...edu, degree: e.target.value };
                      onChange({ ...portfolio, education: next });
                    }}
                    placeholder="B.Tech / B.S. / M.S."
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Field of Study</label>
                  <input
                    type="text"
                    value={edu.fieldOfStudy}
                    onChange={(e) => {
                      const next = [...portfolio.education];
                      next[idx] = { ...edu, fieldOfStudy: e.target.value };
                      onChange({ ...portfolio, education: next });
                    }}
                    placeholder="Computer Science"
                    className={inputCls}
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className={labelCls}>Start</label>
                    <input
                      type="text"
                      value={edu.startYear}
                      onChange={(e) => {
                        const next = [...portfolio.education];
                        next[idx] = { ...edu, startYear: e.target.value };
                        onChange({ ...portfolio, education: next });
                      }}
                      placeholder="2020"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Grad Year</label>
                    <input
                      type="text"
                      value={edu.graduationYear}
                      onChange={(e) => {
                        const next = [...portfolio.education];
                        next[idx] = { ...edu, graduationYear: e.target.value };
                        onChange({ ...portfolio, education: next });
                      }}
                      placeholder="2024"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>CGPA / %</label>
                    <input
                      type="text"
                      value={edu.grade}
                      onChange={(e) => {
                        const next = [...portfolio.education];
                        next[idx] = { ...edu, grade: e.target.value };
                        onChange({ ...portfolio, education: next });
                      }}
                      placeholder="9.0"
                      className={inputCls}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CERTIFICATIONS */}
      {activeTab === 'certifications' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-200">Certifications</h3>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...portfolio,
                  certifications: [
                    ...portfolio.certifications,
                    { id: `cert-${Date.now()}`, name: '', organization: '', issueDate: '', certificateUrl: '' },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Certification
            </button>
          </div>
          {portfolio.certifications.map((cert, idx) => (
            <div key={cert.id} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-xs font-bold text-indigo-400">Certification #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...portfolio,
                      certifications: portfolio.certifications.filter((c) => c.id !== cert.id),
                    })
                  }
                  className="text-rose-400 text-xs inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Certification Name</label>
                  <input
                    type="text"
                    value={cert.name}
                    onChange={(e) => {
                      const next = [...portfolio.certifications];
                      next[idx] = { ...cert, name: e.target.value };
                      onChange({ ...portfolio, certifications: next });
                    }}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Issuing Organization</label>
                  <input
                    type="text"
                    value={cert.organization}
                    onChange={(e) => {
                      const next = [...portfolio.certifications];
                      next[idx] = { ...cert, organization: e.target.value };
                      onChange({ ...portfolio, certifications: next });
                    }}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Issue Date</label>
                  <input
                    type="text"
                    value={cert.issueDate}
                    onChange={(e) => {
                      const next = [...portfolio.certifications];
                      next[idx] = { ...cert, issueDate: e.target.value };
                      onChange({ ...portfolio, certifications: next });
                    }}
                    placeholder="2024"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Certificate Link</label>
                  <input
                    type="url"
                    value={cert.certificateUrl}
                    onChange={(e) => {
                      const next = [...portfolio.certifications];
                      next[idx] = { ...cert, certificateUrl: e.target.value };
                      onChange({ ...portfolio, certifications: next });
                    }}
                    className={inputCls}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CONTACT */}
      {activeTab === 'contact' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className={labelCls}>Public Contact Email</label>
              <input
                type="email"
                value={portfolio.contact.email}
                onChange={(e) =>
                  onChange({ ...portfolio, contact: { ...portfolio.contact, email: e.target.value } })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Public Phone</label>
              <input
                type="text"
                value={portfolio.contact.phone}
                onChange={(e) =>
                  onChange({ ...portfolio, contact: { ...portfolio.contact, phone: e.target.value } })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Location</label>
              <input
                type="text"
                value={portfolio.contact.location}
                onChange={(e) =>
                  onChange({ ...portfolio, contact: { ...portfolio.contact, location: e.target.value } })
                }
                className={inputCls}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Twitter / X URL</label>
              <input
                type="url"
                value={portfolio.contact.socialLinks?.twitter || ''}
                onChange={(e) =>
                  onChange({
                    ...portfolio,
                    contact: {
                      ...portfolio.contact,
                      socialLinks: { ...portfolio.contact.socialLinks, twitter: e.target.value },
                    },
                  })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Portfolio / Website URL</label>
              <input
                type="url"
                value={portfolio.contact.socialLinks?.website || ''}
                onChange={(e) =>
                  onChange({
                    ...portfolio,
                    contact: {
                      ...portfolio.contact,
                      socialLinks: { ...portfolio.contact.socialLinks, website: e.target.value },
                    },
                  })
                }
                className={inputCls}
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2.5 text-sm text-slate-200 cursor-pointer pt-2">
            <input
              type="checkbox"
              checked={portfolio.contact.showContactForm !== false}
              onChange={(e) =>
                onChange({
                  ...portfolio,
                  contact: { ...portfolio.contact, showContactForm: e.target.checked },
                })
              }
              className="rounded accent-indigo-500"
            />
            Enable interactive Contact Form on my public portfolio
          </label>
        </div>
      )}
    </div>
  );
}
