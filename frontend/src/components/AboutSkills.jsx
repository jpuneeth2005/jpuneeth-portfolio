import { motion } from 'framer-motion';
import { GraduationCap, Layers, Cpu, Code2, Wrench } from 'lucide-react';
import { PROFILE, STAT_STRIP, SKILLS_MATRIX } from '../data/portfolioData';

const CATEGORY_ICONS = {
  Frontend: Layers,
  Backend: Cpu,
  'Languages & Core': Code2,
  'Tools & AI': Wrench
};

export default function AboutSkills() {
  return (
    <>
      {/* About & Academic Snapshot */}
      <section id="about" className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                01 // Academic &amp; Engineering Snapshot
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-1">
                About Me
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-400">
              <GraduationCap className="w-4 h-4 text-amber-500" />
              <span>{PROFILE.scheme}</span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4 }}
            className="hud-card p-6 sm:p-8 space-y-6"
          >
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-4xl">
              I am an Information Science &amp; Engineering undergraduate at{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                {PROFILE.college}
              </span>{' '}
              (VTU 2022 Scheme, 5th Semester). I enjoy building end-to-end web products that pair
              clean, responsive interfaces with reliable Node.js/Express backends, practical AI
              workflows, and disciplined C++ Data Structures &amp; Algorithms problem solving.
            </p>

            {/* Clean Stat Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
              {STAT_STRIP.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60"
                >
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                  <p
                    className={`font-display text-xl sm:text-2xl font-bold mt-1 ${
                      stat.accent === 'cyan'
                        ? 'text-cyan-600 dark:text-cyan-300'
                        : 'text-amber-600 dark:text-amber-400'
                    }`}
                  >
                    {stat.value}
                  </p>
                  {stat.sub && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{stat.sub}</p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interactive Skills Matrix */}
      <section id="skills" className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              02 // Technical Arsenal
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-1">
              Skills Matrix
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SKILLS_MATRIX.map((group, idx) => {
              const Icon = CATEGORY_ICONS[group.category] || Layers;
              return (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="hud-card hud-card-hover p-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`p-2 rounded-lg border ${
                          group.accent === 'cyan'
                            ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-600 dark:text-cyan-300'
                            : 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-300'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                        {group.category}
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-slate-400">
                      {group.items.length} tools
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/75 text-slate-700 dark:text-slate-200 hover:border-cyan-500/60 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
