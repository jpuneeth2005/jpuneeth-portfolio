import { motion } from 'framer-motion';
import { Calendar, Award } from 'lucide-react';
import { MILESTONES } from '../data/portfolioData';

export default function TimelineSection() {
  return (
    <section id="milestones" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            04 // Journey &amp; Achievements
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-1">
            Education &amp; Milestones
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-8 border-l border-slate-300 dark:border-cyan-500/30 space-y-6">
          {MILESTONES.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="relative"
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[39px] top-6 w-3.5 h-3.5 rounded-full bg-cyan-500 ring-4 ring-slate-50 dark:ring-[#070b14]"
              />

              <div className="hud-card p-5 sm:p-6 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-600 dark:text-cyan-300">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-600 dark:text-amber-400">
                    <Award className="w-3.5 h-3.5" />
                    {item.org}
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
