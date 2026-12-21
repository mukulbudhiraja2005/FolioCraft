'use client';

import React from 'react';
import { ArrowUp, ArrowDown, Check } from 'lucide-react';
import {
  AnimationStyle,
  BackgroundTheme,
  FontStyle,
  LayoutStyle,
  Portfolio,
  ProjectDisplayStyle,
  SectionKey,
  TemplateId,
} from '@/types/portfolio';
import { TEMPLATE_META } from '@/services/samplePortfolios';

interface CustomizePanelProps {
  portfolio: Portfolio;
  mode: 'templates' | 'customize';
  onChange: (next: Portfolio) => void;
}

const COLOR_PRESETS = ['#6366f1', '#10b981', '#ec4899', '#0284c7', '#8b5cf6', '#f59e0b', '#ef4444'];

const SECTION_LABELS: Record<SectionKey, string> = {
  about: 'About Me',
  skills: 'Skills & Expertise',
  experience: 'Work Experience',
  projects: 'Featured Projects',
  education: 'Education',
  certifications: 'Certifications',
  contact: 'Contact Section',
};

export function CustomizePanel({ portfolio, mode, onChange }: CustomizePanelProps) {
  const { customization } = portfolio;

  const updateCustom = <K extends keyof Portfolio['customization']>(
    key: K,
    value: Portfolio['customization'][K]
  ) => {
    onChange({
      ...portfolio,
      customization: { ...customization, [key]: value },
    });
  };

  const moveSection = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= customization.sectionOrder.length) return;
    const nextOrder = [...customization.sectionOrder];
    const [removed] = nextOrder.splice(index, 1);
    nextOrder.splice(target, 0, removed);
    updateCustom('sectionOrder', nextOrder);
  };

  if (mode === 'templates') {
    return (
      <div className="space-y-4">
        <p className="text-xs text-slate-400">
          Switch templates anytime. Your entered information is always preserved.
        </p>
        <div className="grid grid-cols-1 gap-3">
          {TEMPLATE_META.map((tpl) => {
            const selected = portfolio.template === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => onChange({ ...portfolio, template: tpl.id as TemplateId })}
                className={`text-left rounded-2xl border p-4 transition cursor-pointer ${
                  selected
                    ? 'border-indigo-500 bg-indigo-500/10 shadow-lg shadow-indigo-500/10'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: tpl.accent }} />
                    <span className="font-bold text-sm text-white">{tpl.name}</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/10 text-slate-300">
                      {tpl.badge}
                    </span>
                  </div>
                  {selected && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400">
                      <Check className="w-4 h-4" /> Active
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-1.5">{tpl.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Primary Color */}
      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-2">Primary Accent Color</label>
        <div className="flex flex-wrap items-center gap-2.5">
          {COLOR_PRESETS.map((hex) => (
            <button
              key={hex}
              type="button"
              onClick={() => updateCustom('primaryColor', hex)}
              className={`w-8 h-8 rounded-full border-2 transition cursor-pointer ${
                customization.primaryColor === hex ? 'border-white scale-110' : 'border-transparent'
              }`}
              style={{ backgroundColor: hex }}
              aria-label={`Select color ${hex}`}
            />
          ))}
          <input
            type="color"
            value={customization.primaryColor}
            onChange={(e) => updateCustom('primaryColor', e.target.value)}
            className="w-9 h-9 rounded-lg bg-transparent border border-white/15 cursor-pointer"
          />
        </div>
      </div>

      {/* Background Theme */}
      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-2">Background Theme</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(['light', 'dark', 'slate', 'gradient'] as BackgroundTheme[]).map((theme) => (
            <button
              key={theme}
              type="button"
              onClick={() => updateCustom('backgroundTheme', theme)}
              className={`px-3 py-2 rounded-xl border text-xs font-semibold capitalize transition cursor-pointer ${
                customization.backgroundTheme === theme
                  ? 'border-indigo-500 bg-indigo-500/20 text-white'
                  : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white'
              }`}
            >
              {theme}
            </button>
          ))}
        </div>
      </div>

      {/* Font Style & Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2">Font Style</label>
          <select
            value={customization.fontStyle}
            onChange={(e) => updateCustom('fontStyle', e.target.value as FontStyle)}
            className="w-full rounded-xl bg-slate-900 border border-white/10 px-3.5 py-2 text-sm text-white outline-none"
          >
            <option value="sans">Modern Sans</option>
            <option value="serif">Editorial Serif</option>
            <option value="mono">Developer Mono</option>
            <option value="display">Bold Display</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2">Layout Spacing</label>
          <select
            value={customization.layout}
            onChange={(e) => updateCustom('layout', e.target.value as LayoutStyle)}
            className="w-full rounded-xl bg-slate-900 border border-white/10 px-3.5 py-2 text-sm text-white outline-none"
          >
            <option value="standard">Standard</option>
            <option value="compact">Compact</option>
            <option value="spacious">Spacious</option>
          </select>
        </div>
      </div>

      {/* Animation Style & Project Display */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2">Animation Style</label>
          <select
            value={customization.animationStyle}
            onChange={(e) => updateCustom('animationStyle', e.target.value as AnimationStyle)}
            className="w-full rounded-xl bg-slate-900 border border-white/10 px-3.5 py-2 text-sm text-white outline-none"
          >
            <option value="smooth">Smooth Fade &amp; Slide</option>
            <option value="energetic">Energetic Spring</option>
            <option value="minimal">Minimal</option>
            <option value="none">None</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2">Project Display Style</label>
          <select
            value={customization.projectDisplayStyle}
            onChange={(e) => updateCustom('projectDisplayStyle', e.target.value as ProjectDisplayStyle)}
            className="w-full rounded-xl bg-slate-900 border border-white/10 px-3.5 py-2 text-sm text-white outline-none"
          >
            <option value="grid">2-Column Grid</option>
            <option value="cards">Feature Cards</option>
            <option value="list">Stacked List</option>
          </select>
        </div>
      </div>

      {/* Section Order */}
      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-2">Section Order</label>
        <div className="space-y-1.5">
          {customization.sectionOrder.map((sec, idx) => (
            <div
              key={sec}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs"
            >
              <span className="font-medium text-slate-200">{SECTION_LABELS[sec] || sec}</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveSection(idx, -1)}
                  className="p-1 rounded hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                  aria-label="Move up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === customization.sectionOrder.length - 1}
                  onClick={() => moveSection(idx, 1)}
                  className="p-1 rounded hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                  aria-label="Move down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
