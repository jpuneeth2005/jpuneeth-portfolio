import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import {
  ArrowRight,
  Download,
  Mail,
  Github,
  Linkedin,
  Copy,
  Check,
  Cpu,
  Code2,
  Database,
  Sparkles
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const ORBIT_PILLS = [
  { label: 'React + Vite', icon: Code2, tone: 'cyan' },
  { label: 'Node + Express', icon: Cpu, tone: 'gold' },
  { label: 'MongoDB + SQL', icon: Database, tone: 'cyan' },
  { label: 'OpenAI + ML', icon: Sparkles, tone: 'gold' },
  { label: 'C++ DSA', icon: Code2, tone: 'cyan' },
  { label: 'Framer + GSAP', icon: Sparkles, tone: 'gold' }
];

export default function Hero({ copiedEmail, onCopyEmail }) {
  const orbitRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !orbitRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to('.orbit-pill', {
        y: -6,
        duration: 2.2,
        stagger: { each: 0.25, yoyo: true, repeat: -1 },
        ease: 'sine.inOut'
      });
    }, orbitRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="hud-card p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Intro & CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-medium bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {PROFILE.availability}
              </div>

              <div className="space-y-3">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {PROFILE.name}
                </h1>
                <p className="text-lg sm:text-xl font-medium text-cyan-700 dark:text-cyan-300">
                  {PROFILE.role}
                </p>
              </div>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {PROFILE.pitch}
              </p>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#projects"
                  className="hud-chip inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  View Projects
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={PROFILE.resumeUrl}
                  download="J_Puneeth_Resume.pdf"
                  className="hud-chip inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold border border-slate-300 dark:border-cyan-500/35 bg-white/70 dark:bg-slate-900/70 text-slate-800 dark:text-slate-100 hover:border-cyan-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Download className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                  Download Resume (PDF)
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md"
                >
                  Contact Me
                </a>
              </div>

              {/* Quick Social Icon Bar */}
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-200/80 dark:border-slate-800/80">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="J Puneeth on GitHub"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="J Puneeth on LinkedIn"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>

                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Mail className="w-4 h-4 text-amber-500" />
                  <span>{PROFILE.email}</span>
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 opacity-70" />
                  )}
                </button>
              </div>
            </div>

            {/* Right Column: Lightweight Command Showroom Profile & Tech Orbit */}
            <div ref={orbitRef} className="lg:col-span-5">
              <div className="hud-card p-6 bg-slate-50/80 dark:bg-[#090f1d]/90 border-cyan-500/25 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-amber-500 p-[1.5px]">
                      <div className="w-full h-full rounded-[10px] bg-white dark:bg-[#070b14] flex items-center justify-center font-display font-bold text-lg text-cyan-600 dark:text-cyan-300">
                        JP
                      </div>
                    </div>
                    <div>
                      <p className="font-display font-semibold text-slate-900 dark:text-white">
                        Command Profile
                      </p>
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        Sir MVIT • 5th Sem ISE
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30">
                    READY
                  </span>
                </div>

                {/* Tech-Stack Orbit Pills */}
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                    Core Engineering Stack
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {ORBIT_PILLS.map((pill) => {
                      const Icon = pill.icon;
                      return (
                        <div
                          key={pill.label}
                          className="orbit-pill flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 text-xs font-mono text-slate-700 dark:text-slate-200"
                        >
                          <Icon
                            className={`w-3.5 h-3.5 shrink-0 ${
                              pill.tone === 'cyan'
                                ? 'text-cyan-600 dark:text-cyan-400'
                                : 'text-amber-600 dark:text-amber-400'
                            }`}
                          />
                          <span className="truncate">{pill.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                  <span>Bengaluru, IN</span>
                  <span className="text-cyan-600 dark:text-cyan-300">SGPA 8.65 / 8.90 / 8.76</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
