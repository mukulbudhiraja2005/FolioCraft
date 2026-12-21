'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Loader2, Sparkles, ArrowLeft } from 'lucide-react';
import { portfolioApi } from '@/services/api';
import { Portfolio, ProjectItem } from '@/types/portfolio';
import { PortfolioRenderer } from '@/components/templates/PortfolioRenderer';

function PublicPortfolioContent() {
  const params = useParams();
  const slug = String(params?.slug || '');
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    portfolioApi
      .getPublic(slug)
      .then((res) => {
        setPortfolio(res.portfolio);
        setError(null);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Portfolio not found');
      })
      .finally(() => setLoading(false));
  }, [slug]);

  const handleProjectClick = (project: ProjectItem) => {
    if (!slug || !project.id) return;
    portfolioApi.trackProjectClick(slug, project.id).catch(() => {});
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-400" />
        <p className="text-sm text-slate-400">Loading portfolio...</p>
      </div>
    );
  }

  if (error || !portfolio) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center">
        <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center mb-4">
          <Sparkles className="w-6 h-6 text-indigo-400" />
        </div>
        <h1 className="text-2xl font-bold">Portfolio Not Found</h1>
        <p className="text-sm text-slate-400 mt-2 max-w-md">
          {error || 'This portfolio either does not exist or has not been published yet.'}
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition"
        >
          <ArrowLeft className="w-4 h-4" /> Create Your Own Portfolio
        </Link>
      </div>
    );
  }

  return <PortfolioRenderer portfolio={portfolio} onProjectClick={handleProjectClick} />;
}

export default function PublicPortfolioPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-400" />
        </div>
      }
    >
      <PublicPortfolioContent />
    </Suspense>
  );
}
