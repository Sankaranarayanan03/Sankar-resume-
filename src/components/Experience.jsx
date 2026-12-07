import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { EXPERIENCES } from '../data/profile';

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-sky-400 mb-3">
            Internships
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Internship Experience
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Hands-on industry experience building real-world web applications and Python-powered workflows.
          </p>
        </motion.div>

        <div className="relative max-w-4xl">
          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute left-5 sm:left-6 top-3 bottom-3 w-[2px] bg-gradient-to-b from-blue-500 via-indigo-500/60 to-violet-500/20"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative pl-14 sm:pl-16"
              >
                {/* Timeline Dot */}
                <div className="absolute left-2 sm:left-3 top-6 h-7 w-7 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 p-[2px] shadow-lg shadow-blue-500/35">
                  <div className="h-full w-full rounded-full bg-white dark:bg-[#050816] flex items-center justify-center">
                    <Briefcase className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
                  </div>
                </div>

                <div className="glass-card rounded-3xl p-6 sm:p-8 hover:border-blue-500/45 transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="text-base font-semibold text-blue-600 dark:text-sky-400 mt-1">
                        {exp.company}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-blue-500/10 text-blue-700 dark:bg-blue-500/15 dark:text-sky-300 border border-blue-500/25">
                      <Calendar className="h-3.5 w-3.5" />
                      {exp.duration}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 mb-5">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {exp.highlights.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 rounded-xl text-xs font-medium bg-slate-900/5 dark:bg-white/[0.06] text-slate-700 dark:text-slate-200 border border-slate-900/10 dark:border-white/10"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
