import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/hooks/useAuth';
import { ToastProvider } from '@/hooks/useToast';

export const metadata: Metadata = {
  title: 'FolioCraft — Build Your Portfolio. Showcase Your Talent. Get Noticed.',
  description:
    'Create a stunning professional portfolio in minutes. No coding required. Just add your details and let us do the magic.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-50 font-sans">
        <AuthProvider>
          <ToastProvider>{children}</ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
