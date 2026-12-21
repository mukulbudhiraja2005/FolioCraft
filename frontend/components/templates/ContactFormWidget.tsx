'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, Loader2 } from 'lucide-react';
import { portfolioApi } from '@/services/api';
import { useToast } from '@/hooks/useToast';

interface ContactFormWidgetProps {
  slug?: string;
  isPreview?: boolean;
  primaryColor: string;
  isDarkSurface: boolean;
}

export function ContactFormWidget({
  slug,
  isPreview = false,
  primaryColor,
  isDarkSurface,
}: ContactFormWidgetProps) {
  const { showToast } = useToast();
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isPreview) {
      showToast('Preview mode: visitors can send real messages on your published portfolio.', 'info');
      setSent(true);
      setTimeout(() => setSent(false), 2500);
      return;
    }
    if (!slug) return;
    if (!senderName.trim() || !senderEmail.trim() || message.trim().length < 5) {
      showToast('Please fill in your name, valid email, and a message (min 5 chars).', 'error');
      return;
    }
    setSending(true);
    try {
      await portfolioApi.sendContactMessage(slug, {
        senderName,
        senderEmail,
        subject: subject || 'Portfolio Inquiry',
        message,
      });
      showToast('Message sent! The portfolio owner will receive it in their dashboard.', 'success');
      setSent(true);
      setSenderName('');
      setSenderEmail('');
      setSubject('');
      setMessage('');
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Failed to send message', 'error');
    } finally {
      setSending(false);
    }
  };

  const inputClass = `w-full rounded-xl px-4 py-2.5 text-sm border outline-none transition ${
    isDarkSurface
      ? 'bg-white/5 border-white/15 text-white placeholder:text-slate-400 focus:border-white/40'
      : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-slate-400'
  }`;

  if (sent) {
    return (
      <div
        className={`rounded-2xl p-6 border text-center ${
          isDarkSurface ? 'bg-white/5 border-white/15 text-white' : 'bg-emerald-50 border-emerald-200 text-emerald-900'
        }`}
      >
        <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-emerald-500" />
        <h4 className="font-semibold text-base">Message Delivered</h4>
        <p className="text-sm opacity-80 mt-1">Thank you for reaching out. Expect a reply soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          placeholder="Your Name"
          value={senderName}
          onChange={(e) => setSenderName(e.target.value)}
          required
          className={inputClass}
        />
        <input
          type="email"
          placeholder="Your Email"
          value={senderEmail}
          onChange={(e) => setSenderEmail(e.target.value)}
          required
          className={inputClass}
        />
      </div>
      <input
        type="text"
        placeholder="Subject (e.g. Project Collaboration / Role)"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        className={inputClass}
      />
      <textarea
        rows={4}
        placeholder="Write your message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
        className={inputClass}
      />
      <button
        type="submit"
        disabled={sending}
        style={{ backgroundColor: primaryColor }}
        className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-lg hover:opacity-90 transition disabled:opacity-60 cursor-pointer"
      >
        {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        {sending ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  );
}
