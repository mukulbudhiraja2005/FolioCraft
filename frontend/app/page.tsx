'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Zap,
  Palette,
  Globe,
  BarChart3,
  ShieldCheck,
  Smartphone,
  ChevronDown,
  Eye,
  Check,
  Layers,
  Code2,
  FileText,
  X,
} from 'lucide-react';
import { Navbar } from '@/components/landing/Navbar';
import { SAMPLE_PORTFOLIOS, TEMPLATE_META } from '@/services/samplePortfolios';
import { PortfolioRenderer } from '@/components/templates/PortfolioRenderer';
import { Portfolio, TemplateId } from '@/types/portfolio';
import { useAuth } from '@/hooks/useAuth';

const FAQS = [
  {
    q: 'Do I need any coding skills to build my portfolio?',
    a: 'Not at all. Simply enter your personal details, skills, work experience, and projects in our guided dashboard, pick a template, and publish with one click.',
  },
  {
    q: 'Can I switch templates after adding my information?',
    a: 'Yes! Your content is stored separately from the visual template. You can switch between Modern Minimal, Dark Developer, Creative Animated, Professional Corporate, and Premium 3D anytime without losing any data.',
  },
  {
    q: 'How does the public portfolio URL work?',
    a: 'You can claim a unique username slug like /portfolio/mukul-budhiraja. Whenever you update your portfolio in the dashboard, your live URL updates automatically.',
  },
  {
    q: 'Can visitors and recruiters contact me directly?',
    a: 'Yes, every published portfolio includes a working contact form. Messages submitted by visitors are saved securely and appear in your dashboard inbox.',
  },
  {
    q: 'Can I upload my resume and track portfolio analytics?',
    a: 'Yes. You can upload your PDF/DOCX resume so recruiters can download it directly, and track total portfolio views and project link clicks from your dashboard.',
  },
];

export default function LandingPage() {
  const { user } = useAuth();
  const [heroTemplate, setHeroTemplate] = useState<TemplateId>('dark-developer');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [exampleModalPortfolio, setExampleModalPortfolio] = useState<Portfolio | null>(null);

  const heroPreviewPortfolio: Portfolio = {
    ...SAMPLE_PORTFOLIOS[0],
    template: heroTemplate,
    customization: {
      ...SAMPLE_PORTFOLIOS[0].customization,
      primaryColor: TEMPLATE_META.find((t) => t.id === heroTemplate)?.accent || '#6366f1',
      backgroundTheme: heroTemplate === 'modern-minimal' || heroTemplate === 'professional-corporate' ? 'light' : 'dark',
    },
  };

  const primaryCtaHref = user ? '/dashboard' : '/signup';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 overflow-x-hidden">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-16 pb-24 sm:pt-24 sm:pb-32">
        {/* Animated Background Glows */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.25, 0.4, 0.25] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-40 left-1/4 w-[520px] h-[520px] rounded-full bg-indigo-600/30 blur-[130px]"
          />
          <motion.div
            animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.35, 0.2] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-20 right-1/4 w-[420px] h-[420px] rounded-full bg-fuchsia-600/25 blur-[130px]"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300 mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              No-Code SaaS Portfolio Builder for Developers &amp; Creators
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] bg-gradient-to-b from-white via-white to-slate-400 bg-clip-text text-transparent"
            >
              Build Your Portfolio. Showcase Your Talent. Get Noticed.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed"
            >
              Create a stunning professional portfolio in minutes. No coding required. Just add your details and let us
              do the magic.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href={primaryCtaHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 hover:brightness-110 px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-indigo-600/30 transition"
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={primaryCtaHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-md transition"
              >
                <Sparkles className="w-4 h-4 text-indigo-400" />
                Create My Portfolio
              </Link>
            </motion.div>
          </div>

          {/* LIVE INTERACTIVE HERO PREVIEW */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32 }}
            className="mt-16 rounded-3xl border border-white/10 bg-slate-900/70 backdrop-blur-xl shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10 bg-slate-900/90">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                <span className="ml-3 text-xs font-mono text-slate-400">
                  foliocraft.app/portfolio/mukul-budhiraja
                </span>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                <span className="text-xs text-slate-400 mr-1.5 shrink-0">Live Template:</span>
                {TEMPLATE_META.map((tpl) => (
                  <button
                    key={tpl.id}
                    onClick={() => setHeroTemplate(tpl.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition cursor-pointer ${heroTemplate === tpl.id
                        ? 'bg-indigo-600 text-white shadow'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10'
                      }`}
                  >
                    {tpl.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="max-h-[540px] overflow-y-auto">
              <PortfolioRenderer portfolio={heroPreviewPortfolio} isPreview />
            </div>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-24 border-t border-white/5 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Workflow</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
              From Zero to Published in Minutes
            </h2>
            <p className="mt-3 text-slate-400">
              Sign Up → Enter Details → Choose Template → Customize → Preview → Publish → Share.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Enter Your Details',
                desc: 'Add your bio, skills, experience, projects, education, and upload your resume in a clean form.',
                icon: FileText,
              },
              {
                step: '02',
                title: 'Pick a Template',
                desc: 'Switch between 5 distinct designer-crafted templates without losing a single word of content.',
                icon: Layers,
              },
              {
                step: '03',
                title: 'Customize & Preview',
                desc: 'Fine-tune colors, fonts, section order, and animations with instant desktop & mobile preview.',
                icon: Palette,
              },
              {
                step: '04',
                title: 'Publish & Share',
                desc: 'Claim your unique portfolio URL, publish in one click, and track views & recruiter messages.',
                icon: Globe,
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-indigo-500/40 transition"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-indigo-500/15 border border-indigo-500/25 flex items-center justify-center text-indigo-400">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-slate-500 font-bold">{item.step}</span>
                </div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO TEMPLATE PREVIEWS */}
      <section id="templates" className="py-24 border-t border-white/5 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Templates</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
                5 Distinct, Premium Portfolio Designs
              </h2>
            </div>
            <Link
              href={primaryCtaHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300"
            >
              Try all templates in the builder <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEMPLATE_META.map((tpl) => (
              <div
                key={tpl.id}
                className="group rounded-2xl border border-white/10 bg-slate-900/70 p-6 flex flex-col justify-between hover:border-indigo-500/40 transition"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="text-xs font-bold px-2.5 py-1 rounded-full"
                      style={{ backgroundColor: `${tpl.accent}22`, color: tpl.accent }}
                    >
                      {tpl.badge}
                    </span>
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: tpl.accent }} />
                  </div>
                  <h3 className="text-xl font-bold">{tpl.name}</h3>
                  <p className="text-xs font-medium text-indigo-300 mt-1">{tpl.tagline}</p>
                  <p className="text-sm text-slate-400 mt-3 leading-relaxed">{tpl.description}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={() => {
                      setHeroTemplate(tpl.id);
                      window.scrollTo({ top: 360, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-white cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-indigo-400" /> Preview Live
                  </button>
                  <Link
                    href={primaryCtaHref}
                    className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1"
                  >
                    Use Template <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Capabilities</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
              Everything You Need to Stand Out
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: 'Instant Live Preview',
                desc: 'See every edit in real time across both Desktop and Mobile viewports before you publish.',
              },
              {
                icon: Palette,
                title: 'Deep Design Customization',
                desc: 'Customize accent colors, background themes, font pairings, section order, and animation styles.',
              },
              {
                icon: Globe,
                title: 'Custom Public Slug URL',
                desc: 'Claim your unique link like /portfolio/your-name and update anytime without breaking links.',
              },
              {
                icon: BarChart3,
                title: 'Built-In Analytics & Inbox',
                desc: 'Track portfolio visits, project link clicks, and receive visitor contact messages in your dashboard.',
              },
              {
                icon: Smartphone,
                title: 'Responsive & Mobile-First',
                desc: 'Every template adapts cleanly across phones, tablets, and wide desktop displays.',
              },
              {
                icon: ShieldCheck,
                title: 'Secure Auth & Data Ownership',
                desc: 'JWT authentication, encrypted passwords, and private dashboard editing only you can access.',
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:bg-white/[0.04] transition"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/15 flex items-center justify-center text-indigo-400 mb-4">
                  <feat.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold">{feat.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXAMPLE PORTFOLIOS */}
      <section id="examples" className="py-24 border-t border-white/5 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Showcase</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">Example Portfolios</h2>
            <p className="mt-3 text-slate-400">
              Explore real generated portfolios across different roles and visual styles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SAMPLE_PORTFOLIOS.map((sample) => (
              <div
                key={sample.slug}
                className="rounded-3xl border border-white/10 bg-slate-900/80 p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3.5">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-bold text-white"
                        style={{ backgroundColor: sample.customization.primaryColor }}
                      >
                        {sample.personalInfo.fullName
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{sample.personalInfo.fullName}</h3>
                        <p className="text-xs text-slate-400">{sample.personalInfo.professionalTitle}</p>
                      </div>
                    </div>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300">
                      {sample.template}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{sample.personalInfo.shortIntro}</p>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {sample.skills.slice(0, 4).map((s) => (
                      <span key={s.id} className="text-xs px-2.5 py-1 rounded-md bg-white/5 text-slate-300">
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-400">/portfolio/{sample.slug}</span>
                  <button
                    onClick={() => setExampleModalPortfolio(sample)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 px-4 py-2 text-xs font-semibold text-white transition cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" /> Open Interactive Demo
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-24 border-t border-white/5">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">FAQ</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-6 pb-5 text-sm text-slate-400 leading-relaxed"
                      >
                        {item.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA & FOOTER */}
      <footer className="border-t border-white/10 bg-slate-950 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-indigo-600/20 via-violet-600/20 to-fuchsia-600/20 border border-indigo-500/30 p-8 sm:p-12 text-center mb-14">
            <h2 className="text-2xl sm:text-4xl font-bold">Ready to Launch Your Portfolio?</h2>
            <p className="mt-3 text-slate-300 max-w-xl mx-auto text-sm sm:text-base">
              Join developers, designers, and students showcasing their best work with FolioCraft.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <Link
                href={primaryCtaHref}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition"
              >
                Create My Portfolio <ArrowRight className="w-4 h-4" />
              </Link>
              <div className="flex items-center gap-4 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-emerald-400" /> Free to start
                </span>
                <span className="inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-emerald-400" /> Instant publish
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-2 text-slate-300 font-semibold">
              <Code2 className="w-4 h-4 text-indigo-400" />
              FolioCraft SaaS Portfolio Builder
            </div>
            <p>© 2026 FolioCraft.</p>
            <p>for more info. please contact 9817366024 (Mukul)</p>
          </div>
        </div>
      </footer>

      {/* EXAMPLE PORTFOLIO MODAL */}
      <AnimatePresence>
        {exampleModalPortfolio && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="w-full max-w-6xl max-h-[90vh] rounded-3xl border border-white/15 bg-slate-950 overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between bg-slate-900">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-white">
                    {exampleModalPortfolio.personalInfo.fullName} — Demo Portfolio
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    /portfolio/{exampleModalPortfolio.slug}
                  </span>
                </div>
                <button
                  onClick={() => setExampleModalPortfolio(null)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto">
                <PortfolioRenderer portfolio={exampleModalPortfolio} isPreview />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
