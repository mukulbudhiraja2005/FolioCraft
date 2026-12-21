import { Portfolio, PortfolioAnalytics, ContactMessageItem, User } from '@/types/portfolio';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const getToken = () => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('pb_token');
};

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };

  if (!(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error(
      `Cannot connect to backend API (${API_URL}). Make sure the Express server is running on port 5000.`
    );
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed with status ${res.status}`);
  }
  return data as T;
}

export const authApi = {
  signup: (payload: { name: string; email: string; password: string }) =>
    request<{ token: string; user: User }>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  login: (payload: { email: string; password: string }) =>
    request<{ token: string; user: User }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  me: () => request<{ user: User }>('/auth/me'),
  forgotPassword: (email: string) =>
    request<{ message: string; resetUrl?: string; resetToken?: string }>('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),
  resetPassword: (payload: { token: string; password: string }) =>
    request<{ message: string }>('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};

export const portfolioApi = {
  getMine: () => request<{ portfolio: Portfolio }>('/portfolios/me'),
  updateMine: (payload: Partial<Portfolio>) =>
    request<{ portfolio: Portfolio; message: string }>('/portfolios/me', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  publishMine: (publish: boolean) =>
    request<{ portfolio: Portfolio; message: string }>('/portfolios/me/publish', {
      method: 'POST',
      body: JSON.stringify({ publish }),
    }),
  checkSlug: (slug: string) =>
    request<{ available: boolean; slug: string; message: string }>(`/portfolios/check-slug/${encodeURIComponent(slug)}`),
  getAnalytics: () =>
    request<{ analytics: PortfolioAnalytics; messages: ContactMessageItem[] }>('/portfolios/me/analytics'),
  markMessageRead: (messageId: string) =>
    request<{ message: ContactMessageItem }>(`/portfolios/me/messages/${messageId}/read`, {
      method: 'PATCH',
    }),
  uploadImage: (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    return request<{ url: string; filename: string }>('/portfolios/me/upload/image', {
      method: 'POST',
      body: formData,
    });
  },
  uploadResume: (file: File) => {
    const formData = new FormData();
    formData.append('resume', file);
    return request<{ url: string; filename: string }>('/portfolios/me/upload/resume', {
      method: 'POST',
      body: formData,
    });
  },
  getPublic: (slug: string) =>
    request<{ portfolio: Portfolio }>(`/portfolios/public/${encodeURIComponent(slug)}`),
  trackProjectClick: (slug: string, projectId: string) =>
    request<{ ok: boolean }>(`/portfolios/public/${encodeURIComponent(slug)}/project-click/${projectId}`, {
      method: 'POST',
    }),
  sendContactMessage: (
    slug: string,
    payload: { senderName: string; senderEmail: string; subject: string; message: string }
  ) =>
    request<{ message: string; id: string }>(`/portfolios/public/${encodeURIComponent(slug)}/contact`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
