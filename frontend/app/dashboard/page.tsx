'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Sparkles,
  Save,
  Globe,
  Copy,
  Eye,
  Monitor,
  Smartphone,
  LogOut,
  Palette,
  Layers,
  Edit3,
  BarChart3,
  Download,
  ExternalLink,
  Loader2,
  X,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/useToast';
import { portfolioApi } from '@/services/api';
import { Portfolio } from '@/types/portfolio';
import { PortfolioEditorForm } from '@/components/dashboard/PortfolioEditorForm';
import { CustomizePanel } from '@/components/dashboard/CustomizePanel';
import { AnalyticsPanel } from '@/components/dashboard/AnalyticsPanel';
import { PortfolioRenderer } from '@/components/templates/PortfolioRenderer';

type DashboardSection = 'edit' | 'templates' | 'customize' | 'analytics';

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading, logout } = useAuth();
  const { showToast } = useToast();

  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [activeSection, setActiveSection] = useState<DashboardSection>('edit');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [fullscreenPreview, setFullscreenPreview] = useState(false);
  const [slugStatus, setSlugStatus] = useState<{ available: boolean; message: string } | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/login');
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    portfolioApi
      .getMine()
      .then((res) => setPortfolio(res.portfolio))
      .catch((err: unknown) => {
        showToast(err instanceof Error ? err.message : 'Failed to load portfolio', 'error');
      })
      .finally(() => setLoading(false));
  }, [user, showToast]);

  const handleSave = async () => {
    if (!portfolio) return;
    setSaving(true);
    try {
      const res = await portfolioApi.updateMine(portfolio);
      setPortfolio(res.portfolio);
      setSlugStatus(null);
      showToast(res.message || 'Portfolio saved!', 'success');
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Failed to save portfolio', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handlePublishToggle = async () => {
    if (!portfolio) return;
    setPublishing(true);
    try {
      // Save latest edits before publishing
      const saved = await portfolioApi.updateMine(portfolio);
      const res = await portfolioApi.publishMine(!saved.portfolio.isPublished);
      setPortfolio(res.portfolio);
      showToast(res.message, 'success');
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Failed to update publish status', 'error');
    } finally {
      setPublishing(false);
    }
  };

  const handleSlugChange = async (value: string) => {
    if (!portfolio) return;
    const cleaned = value.toLowerCase().replace(/[^a-z0-9-]/g, '-');
    setPortfolio({ ...portfolio, slug: cleaned });
    if (cleaned.length >= 3) {
      try {
        const res = await portfolioApi.checkSlug(cleaned);
        setSlugStatus({ available: res.available, message: res.message });
      } catch {
        setSlugStatus(null);
      }
    } else {
      setSlugStatus({ available: false, message: 'Min 3 characters' });
    }
  };

  const copyPublicLink = () => {
    if (!portfolio) return;
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const url = `${origin}/portfolio/${portfolio.slug}`;
    navigator.clipboard.writeText(url);
    showToast(`Copied link: ${url}`, 'success');
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-400" />
        <p className="text-sm text-slate-400">Loading your portfolio workspace...</p>
      </div>
    );
  }

  if (!user || !portfolio) return null;

  const navItems: Array<{ id: DashboardSection; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'edit', label: 'Edit Portfolio', icon: Edit3 },
    { id: 'templates', label: 'Templates', icon: Layers },
    { id: 'customize', label: 'Customize', icon: Palette },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
      {/* TOP BAR */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl px-4 sm:px-6 py-3">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-base hidden sm:inline">FolioCraft</span>
            </Link>

            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${
                portfolio.isPublished
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                  : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${portfolio.isPublished ? 'bg-emerald-400' : 'bg-amber-400'}`} />
              {portfolio.isPublished ? 'Published' : 'Draft'}
            </span>
          </div>

          {/* Slug & Action Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="hidden xl:flex items-center rounded-xl bg-slate-900 border border-white/10 px-3 py-1.5 text-xs">
              <span className="text-slate-500 mr-1">/portfolio/</span>
              <input
                type="text"
                value={portfolio.slug}
                onChange={(e) => handleSlugChange(e.target.value)}
                className="bg-transparent text-white font-mono outline-none w-36"
              />
              {slugStatus && (
                <span className={`ml-2 text-[11px] ${slugStatus.available ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {slugStatus.message}
                </span>
              )}
            </div>

            <button
              onClick={copyPublicLink}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-2 text-xs font-semibold text-slate-200 transition cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Copy Link</span>
            </button>

            {portfolio.personalInfo.resumeUrl && (
              <a
                href={portfolio.personalInfo.resumeUrl}
                target="_blank"
                rel="noreferrer"
                download
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-2 text-xs font-semibold text-slate-200 transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Resume</span>
              </a>
            )}

            <button
              onClick={() => setFullscreenPreview(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-2 text-xs font-semibold text-slate-200 transition cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Preview</span>
            </button>

            <button
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-3.5 py-2 text-xs font-semibold text-white transition disabled:opacity-60 cursor-pointer"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
              Save
            </button>

            <button
              onClick={handlePublishToggle}
              disabled={publishing}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white transition disabled:opacity-60 cursor-pointer ${
                portfolio.isPublished
                  ? 'bg-emerald-600 hover:bg-emerald-500'
                  : 'bg-gradient-to-r from-indigo-600 to-fuchsia-600 hover:brightness-110'
              }`}
            >
              {publishing ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : portfolio.isPublished ? (
                <CheckCircle2 className="w-3.5 h-3.5" />
              ) : (
                <Globe className="w-3.5 h-3.5" />
              )}
              {portfolio.isPublished ? 'Unpublish' : 'Publish'}
            </button>

            {portfolio.isPublished && (
              <Link
                href={`/portfolio/${portfolio.slug}`}
                target="_blank"
                className="inline-flex items-center gap-1 rounded-xl bg-white/10 hover:bg-white/20 px-3 py-2 text-xs font-semibold text-white transition"
              >
                Live <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            )}

            <button
              onClick={() => {
                logout();
                router.push('/');
              }}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
              title="Log Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* MAIN WORKSPACE */}
      <div className="flex-1 max-w-[1600px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 sm:p-6">
        {/* LEFT EDITOR PANEL */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Primary Section Tabs */}
          <div className="grid grid-cols-4 gap-1.5 p-1.5 rounded-2xl bg-slate-900 border border-white/10">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  activeSection === item.id
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            ))}
          </div>

          {/* Mobile/Tablet Slug Input */}
          <div className="xl:hidden rounded-2xl border border-white/10 bg-slate-900/60 p-3 flex items-center justify-between gap-2 text-xs">
            <span className="text-slate-400 shrink-0">Public URL: /portfolio/</span>
            <input
              type="text"
              value={portfolio.slug}
              onChange={(e) => handleSlugChange(e.target.value)}
              className="flex-1 bg-transparent text-white font-mono outline-none"
            />
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-5 overflow-y-auto max-h-[calc(100vh-190px)]">
            {activeSection === 'edit' && <PortfolioEditorForm portfolio={portfolio} onChange={setPortfolio} />}
            {activeSection === 'templates' && (
              <CustomizePanel portfolio={portfolio} mode="templates" onChange={setPortfolio} />
            )}
            {activeSection === 'customize' && (
              <CustomizePanel portfolio={portfolio} mode="customize" onChange={setPortfolio} />
            )}
            {activeSection === 'analytics' && <AnalyticsPanel />}
          </div>
        </div>

        {/* RIGHT LIVE PREVIEW PANEL */}
        <div className="lg:col-span-7 flex flex-col rounded-3xl border border-white/10 bg-slate-900/60 overflow-hidden max-h-[calc(100vh-120px)]">
          <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between bg-slate-900">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-semibold text-slate-200">Live Portfolio Preview</span>
            </div>
            <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
              <button
                onClick={() => setPreviewDevice('desktop')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                  previewDevice === 'desktop' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" /> Desktop
              </button>
              <button
                onClick={() => setPreviewDevice('mobile')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                  previewDevice === 'mobile' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" /> Mobile
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 bg-slate-950/60 flex justify-center">
            <div
              className={`transition-all duration-300 overflow-y-auto rounded-2xl border border-white/10 shadow-2xl ${
                previewDevice === 'mobile' ? 'w-[390px] max-w-full' : 'w-full'
              }`}
            >
              <PortfolioRenderer portfolio={portfolio} isPreview />
            </div>
          </div>
        </div>
      </div>

      {/* FULLSCREEN PREVIEW MODAL */}
      {fullscreenPreview && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex flex-col">
          <div className="px-6 py-3 border-b border-white/10 bg-slate-900 flex items-center justify-between">
            <span className="text-sm font-semibold">
              Fullscreen Preview — /portfolio/{portfolio.slug}
            </span>
            <button
              onClick={() => setFullscreenPreview(false)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-semibold cursor-pointer"
            >
              <X className="w-4 h-4" /> Close Preview
            </button>
          </div>
          <div className="flex-1 overflow-y-auto">
            <PortfolioRenderer portfolio={portfolio} isPreview />
          </div>
        </div>
      )}
    </div>
  );
}
