import { motion } from 'framer-motion';
import { BookOpen, Briefcase, FolderGit2, GraduationCap, MapPin } from 'lucide-react';
import { ABOUT_STATS, PROFILE } from '../data/profile';

const STAT_ICONS = [FolderGit2, Briefcase, BookOpen];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-sky-400 mb-3">
            Introduction
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            About Me
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Bio & Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 flex flex-col justify-between gap-6"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white">
                Turning ideas into reliable full-stack and AI-powered software
              </h3>
              <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                {PROFILE.aboutContent}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {ABOUT_STATS.map((stat, idx) => {
                const Icon = STAT_ICONS[idx % STAT_ICONS.length];
                return (
                  <motion.div
                    key={stat.label}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="glass-card rounded-2xl p-5 flex flex-col gap-2 hover:border-blue-500/40 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-3xl font-bold gradient-text">
                        {stat.value}
                      </span>
                      <span className="h-9 w-9 rounded-xl bg-blue-500/10 dark:bg-blue-500/15 flex items-center justify-center text-blue-600 dark:text-sky-400">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                    </div>
                    <p className="font-display font-semibold text-slate-900 dark:text-white text-sm sm:text-base">
                      {stat.label}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {stat.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Education Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-between relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-gradient-to-br from-blue-500/20 to-violet-500/20 blur-2xl"
              />

              <div className="relative space-y-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-600 dark:bg-blue-500/15 dark:text-sky-300 border border-blue-500/20">
                    <GraduationCap className="h-3.5 w-3.5" />
                    Education Summary
                  </span>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border border-emerald-500/20">
                    2024 – Present
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    B.Tech Information Technology
                  </h3>
                  <p className="text-base font-medium text-blue-600 dark:text-sky-400">
                    SNS College of Engineering
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                    <MapPin className="h-4 w-4" />
                    {PROFILE.location}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-900/10 dark:border-white/10 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Core Focus Areas
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Full Stack Development',
                      'Python & FastAPI',
                      'React Interfaces',
                      'Machine Learning',
                      'Relational Databases',
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-900/5 dark:bg-white/5 text-slate-700 dark:text-slate-200 border border-slate-900/10 dark:border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative pt-6 mt-6 border-t border-slate-900/10 dark:border-white/10 flex items-center justify-between text-sm">
                <span className="text-slate-500 dark:text-slate-400">
                  Open to internships &amp; collaborations
                </span>
                <a
                  href="#education"
                  className="font-semibold text-blue-600 dark:text-sky-400 hover:underline"
                >
                  Full Timeline →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
