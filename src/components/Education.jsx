import { motion } from 'framer-motion';
import { Award, GraduationCap, School } from 'lucide-react';
import { EDUCATION } from '../data/profile';

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-sky-400 mb-3">
            Academic Background
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Education
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Academic progression leading to my B.Tech in Information Technology.
          </p>
        </motion.div>

        <div className="relative max-w-4xl">
          <div
            aria-hidden="true"
            className="absolute left-5 sm:left-6 top-3 bottom-3 w-[2px] bg-gradient-to-b from-blue-500 via-sky-500/60 to-violet-500/20"
          />

          <div className="space-y-6">
            {EDUCATION.map((edu, idx) => {
              const Icon = idx === 0 ? GraduationCap : School;
              return (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative pl-14 sm:pl-16"
                >
                  <div className="absolute left-2 sm:left-3 top-6 h-7 w-7 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 p-[2px] shadow-lg shadow-blue-500/30">
                    <div className="h-full w-full rounded-full bg-white dark:bg-[#050816] flex items-center justify-center">
                      <Icon className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
                    </div>
                  </div>

                  <div className="glass-card rounded-3xl p-6 sm:p-7 hover:border-blue-500/45 transition-all duration-300">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                          {edu.degree}
                        </h3>
                        <p className="text-base font-medium text-blue-600 dark:text-sky-400 mt-1">
                          {edu.institution}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-700 dark:bg-blue-500/15 dark:text-sky-300 border border-blue-500/25">
                          <Award className="h-3.5 w-3.5" />
                          {edu.badge}
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-900/5 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300 border border-slate-900/10 dark:border-white/10">
                          {edu.period}
                        </span>
                      </div>
                    </div>

                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                      {edu.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
