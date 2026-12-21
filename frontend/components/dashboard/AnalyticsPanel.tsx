'use client';

import React, { useEffect, useState } from 'react';
import { Eye, MousePointerClick, Mail, CheckCheck, Loader2 } from 'lucide-react';
import { portfolioApi } from '@/services/api';
import { ContactMessageItem, PortfolioAnalytics } from '@/types/portfolio';
import { useToast } from '@/hooks/useToast';

export function AnalyticsPanel() {
  const { showToast } = useToast();
  const [analytics, setAnalytics] = useState<PortfolioAnalytics | null>(null);
  const [messages, setMessages] = useState<ContactMessageItem[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await portfolioApi.getAnalytics();
      setAnalytics(res.analytics);
      setMessages(res.messages);
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Failed to load analytics', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const markRead = async (id: string) => {
    try {
      await portfolioApi.markMessageRead(id);
      setMessages((prev) => prev.map((m) => (m._id === id ? { ...m, read: true } : m)));
      setAnalytics((prev) => (prev ? { ...prev, unreadCount: Math.max(0, prev.unreadCount - 1) } : prev));
    } catch {
      showToast('Could not mark message as read', 'error');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12 text-slate-400">
        <Loader2 className="w-6 h-6 animate-spin mr-2" /> Loading analytics...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Portfolio Visits</span>
            <Eye className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-2xl font-bold">{analytics?.totalViews ?? 0}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Project Clicks</span>
            <MousePointerClick className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold">{analytics?.totalProjectClicks ?? 0}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Messages</span>
            <Mail className="w-4 h-4 text-fuchsia-400" />
          </div>
          <p className="text-2xl font-bold">
            {analytics?.messagesCount ?? 0}
            {(analytics?.unreadCount ?? 0) > 0 && (
              <span className="ml-2 text-xs font-semibold text-fuchsia-400">({analytics?.unreadCount} new)</span>
            )}
          </p>
        </div>
      </div>

      {/* Project Click Breakdown */}
      {analytics && analytics.projectBreakdown.length > 0 && (
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
            Project Link Clicks
          </h3>
          <div className="space-y-2">
            {analytics.projectBreakdown.map((p) => (
              <div key={p.id} className="flex items-center justify-between text-sm">
                <span className="text-slate-200 truncate">{p.name || 'Untitled Project'}</span>
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-white/10 text-indigo-300">
                  {p.clicks} clicks
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Contact Messages */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">Visitor Inquiries</h3>
        {messages.length === 0 ? (
          <p className="text-xs text-slate-400 rounded-2xl border border-dashed border-white/10 p-6 text-center">
            No messages yet. Visitors can contact you through your published portfolio form.
          </p>
        ) : (
          messages.map((msg) => (
            <div
              key={msg._id}
              className={`rounded-2xl border p-4 space-y-2 ${
                msg.read ? 'border-white/10 bg-white/[0.02]' : 'border-indigo-500/40 bg-indigo-500/10'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-white">{msg.subject}</p>
                  <p className="text-xs text-slate-400">
                    From <span className="text-slate-200">{msg.senderName}</span> ({msg.senderEmail})
                  </p>
                </div>
                {!msg.read && (
                  <button
                    onClick={() => markRead(msg._id)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-300 hover:text-white cursor-pointer"
                  >
                    <CheckCheck className="w-3.5 h-3.5" /> Mark Read
                  </button>
                )}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{msg.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
