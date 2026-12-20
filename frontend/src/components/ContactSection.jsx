import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Mail,
  Github,
  Linkedin,
  MapPin,
  Copy,
  Check,
  Loader2,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { submitContact } from '../utils/api';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '' // Honeypot
};

export default function ContactSection({ onNotify }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [copiedKey, setCopiedKey] = useState('');

  const validate = (values) => {
    const next = {};
    if (values.name.trim().length < 2) next.name = 'Please enter at least 2 characters.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 2) {
      next.subject = 'Please specify a subject or internship role.';
    }
    if (values.message.trim().length < 10) {
      next.message = 'Message should be at least 10 characters.';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setStatus(null);
    const result = await submitContact(form);
    setSubmitting(false);

    if (result.success) {
      setStatus({
        type: 'success',
        text: result.message || 'Thank you! Your message has been received.'
      });
      setForm(INITIAL_FORM);
    } else {
      setStatus({
        type: 'error',
        text: result.error || 'Failed to submit. Please use direct email below.'
      });
    }
  };

  const copyValue = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      if (onNotify) onNotify(`Copied ${key} to clipboard`);
      setTimeout(() => setCopiedKey(''), 1800);
    } catch {
      if (onNotify) onNotify('Clipboard unavailable');
    }
  };

  const directCards = [
    {
      key: 'Email',
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      icon: Mail
    },
    {
      key: 'GitHub',
      value: 'github.com/jpuneeth-dev',
      href: PROFILE.github,
      icon: Github
    },
    {
      key: 'LinkedIn',
      value: 'linkedin.com/in/jpuneeth-dev',
      href: PROFILE.linkedin,
      icon: Linkedin
    },
    {
      key: 'Location',
      value: PROFILE.location,
      href: null,
      icon: MapPin
    }
  ];

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    form.subject || 'Internship Opportunity'
  )}&body=${encodeURIComponent(form.message || '')}`;

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            05 // Get In Touch
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-1">
            Contact &amp; Hiring
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Interactive Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 hud-card p-6 sm:p-8 space-y-5"
          >
            {/* Hidden honeypot field */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={handleChange}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Recruiter / Mentor Name"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                />
                {errors.name && (
                  <p className="text-xs text-rose-500 mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                />
                {errors.email && (
                  <p className="text-xs text-rose-500 mt-1">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
              >
                Subject / Role *
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="Software Engineering Intern • 2026"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
              />
              {errors.subject && (
                <p className="text-xs text-rose-500 mt-1">{errors.subject}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the role, team, or project..."
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 resize-y"
              />
              {errors.message && (
                <p className="text-xs text-rose-500 mt-1">{errors.message}</p>
              )}
            </div>

            {status && (
              <div
                role="status"
                className={`flex items-start gap-2.5 p-3.5 rounded-lg text-sm border ${
                  status.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                    : 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{status.text}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="hud-chip inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 disabled:opacity-60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>

              <a
                href={mailtoHref}
                className="text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-300 underline underline-offset-4"
              >
                Or open in Email Client
              </a>
            </div>
          </motion.form>

          {/* Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {directCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.key}
                  className="hud-card hud-card-hover p-4 sm:p-5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/25 text-cyan-600 dark:text-cyan-300 shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {card.key}
                      </p>
                      {card.href ? (
                        <a
                          href={card.href}
                          target={card.href.startsWith('http') ? '_blank' : undefined}
                          rel={card.href.startsWith('http') ? 'noreferrer' : undefined}
                          className="text-sm font-medium text-slate-900 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-300 truncate block"
                        >
                          {card.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                          {card.value}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => copyValue(card.key, card.href || card.value)}
                    aria-label={`Copy ${card.key}`}
                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-300 hover:border-cyan-500/40 transition-colors shrink-0"
                  >
                    {copiedKey === card.key ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
