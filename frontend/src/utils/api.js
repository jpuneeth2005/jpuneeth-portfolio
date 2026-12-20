import { FALLBACK_PROJECTS, localAnswerQuestion } from '../data/portfolioData';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

function apiUrl(path) {
  return API_BASE ? `${API_BASE}${path}` : path;
}

export async function fetchProjects({ category = 'All', q = '' } = {}) {
  try {
    const params = new URLSearchParams();
    if (category && category !== 'All') params.set('category', category);
    if (q) params.set('q', q);

    const query = params.toString();
    const res = await fetch(apiUrl(`/api/projects${query ? `?${query}` : ''}`), {
      signal: AbortSignal.timeout(3500)
    });

    if (!res.ok) throw new Error('Backend unavailable');
    const data = await res.json();
    if (Array.isArray(data.projects)) {
      return { projects: data.projects, source: 'api' };
    }
    throw new Error('Malformed projects payload');
  } catch {
    let filtered = FALLBACK_PROJECTS;
    if (category && category !== 'All') {
      filtered = filtered.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }
    if (q) {
      const needle = q.toLowerCase();
      filtered = filtered.filter((p) =>
        [p.title, p.tagline, p.summary, p.category, ...p.techStack]
          .join(' ')
          .toLowerCase()
          .includes(needle)
      );
    }
    return { projects: filtered, source: 'static' };
  }
}

export async function submitContact(payload) {
  try {
    const res = await fetch(apiUrl('/api/contact'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(6000)
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        success: false,
        error: data.error || 'Could not send message. Please check your inputs.'
      };
    }
    return data;
  } catch {
    // Graceful static fallback when deployed without backend
    return {
      success: true,
      mode: 'static-fallback',
      message:
        'Backend is offline — your message was validated locally. You can also send directly via your email client.'
    };
  }
}

export async function askAssistant(question) {
  try {
    const res = await fetch(apiUrl('/api/ask'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question }),
      signal: AbortSignal.timeout(3500)
    });
    if (!res.ok) throw new Error('Ask API unavailable');
    const data = await res.json();
    if (data.answer) return data.answer;
    throw new Error('Empty answer');
  } catch {
    return localAnswerQuestion(question);
  }
}
