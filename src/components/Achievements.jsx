import { motion } from 'framer-motion';
import { Award, Cpu, FileSpreadsheet } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/profile';

const ACHIEVEMENT_ICONS = {
  'research-paper': FileSpreadsheet,
  'snapdragon-challenge': Cpu,
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-sky-400 mb-3">
            Recognition &amp; Research
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Research &amp; Achievements
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Academic research and applied AI engineering milestones.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ACHIEVEMENT_ICONS[item.id] || Award;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden hover:border-blue-500/45 transition-all duration-300 flex flex-col justify-between"
              >
                <div
                  aria-hidden="true"
                  className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br from-blue-500/15 to-violet-500/15 blur-2xl pointer-events-none"
                />

                <div className="relative space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/25">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-700 dark:bg-blue-500/15 dark:text-sky-300 border border-blue-500/20">
                      <Award className="h-3.5 w-3.5" />
                      {item.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="relative mt-6 pt-5 border-t border-slate-900/10 dark:border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {item.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl bg-slate-900/5 dark:bg-white/[0.04] border border-slate-900/10 dark:border-white/10 px-3.5 py-2.5"
                    >
                      <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                        {metric.label}
                      </p>
                      <p className="font-display text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
