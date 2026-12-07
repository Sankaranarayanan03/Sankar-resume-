import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, Sparkles, X } from 'lucide-react';

export default function ProjectModal({ project, onClose, onNotify }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-card bg-white/95 dark:bg-[#090f24]/95 rounded-3xl p-6 sm:p-8 shadow-2xl border border-blue-500/30"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 h-10 w-10 rounded-xl bg-slate-900/5 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-blue-500/15 hover:text-blue-600 dark:hover:text-sky-400 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="pr-12 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-sky-300 border border-blue-500/25">
                  {project.featured && <Sparkles className="h-3.5 w-3.5" />}
                  {project.category}
                </span>
                {project.featured && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-600 dark:bg-violet-500/20 dark:text-violet-300 border border-violet-500/25">
                    {project.badge}
                  </span>
                )}
              </div>

              <h3
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight"
              >
                {project.title}
              </h3>

              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {project.description}
              </p>

              {project.features && project.features.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Key Features
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200 bg-slate-900/5 dark:bg-white/[0.04] rounded-xl px-3.5 py-2.5 border border-slate-900/5 dark:border-white/5"
                      >
                        <CheckCircle2 className="h-4 w-4 text-blue-500 dark:text-sky-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-3 pt-2">
                <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Technologies &amp; Focus
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium bg-blue-500/10 dark:bg-blue-500/15 text-blue-700 dark:text-sky-300 border border-blue-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-900/10 dark:border-white/10 flex flex-wrap items-center gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onNotify(
                        `GitHub repository link for "${project.shortTitle}" has not been added yet.`
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-900/15 dark:border-white/15 text-slate-600 dark:text-slate-300 text-sm font-medium hover:border-blue-500/40 transition-colors cursor-pointer"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub (Not Linked)</span>
                  </button>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold shadow-md shadow-blue-600/25 hover:opacity-95 transition-opacity"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onNotify(
                        `Live demo link for "${project.shortTitle}" has not been added yet.`
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-900/15 dark:border-white/15 text-slate-600 dark:text-slate-300 text-sm font-medium hover:border-blue-500/40 transition-colors cursor-pointer"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo (Not Linked)</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
