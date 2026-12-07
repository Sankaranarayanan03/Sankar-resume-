import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  CalendarCheck,
  CloudRain,
  ExternalLink,
  Eye,
  FileText,
  Github,
  Layers,
  Network,
  PackageCheck,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';

const PROJECT_VISUALS = {
  'smart-food-navigator': {
    icon: UtensilsCrossed,
    gradient: 'from-blue-600/25 via-sky-500/15 to-violet-600/25',
    subtitle: 'Location · Live Status · Wait-Time ML',
  },
  skillconnect: {
    icon: Network,
    gradient: 'from-indigo-600/25 via-blue-500/15 to-cyan-500/25',
    subtitle: 'TF-IDF Skill Matching · Gap Analysis',
  },
  'ai-teacher': {
    icon: Brain,
    gradient: 'from-violet-600/20 to-blue-600/15',
    subtitle: 'RAG · Local AI Evaluation',
  },
  'smartreturn-ai': {
    icon: PackageCheck,
    gradient: 'from-blue-600/20 to-cyan-500/15',
    subtitle: 'E-Commerce Return Analytics',
  },
  'event-registration-system': {
    icon: CalendarCheck,
    gradient: 'from-sky-500/20 to-indigo-600/15',
    subtitle: 'Registration · Admin Control',
  },
  'resume-builder-portfolio': {
    icon: FileText,
    gradient: 'from-blue-500/20 to-violet-500/15',
    subtitle: 'Resume Generator · Portfolio',
  },
  'automatic-rain-sensing-window': {
    icon: CloudRain,
    gradient: 'from-cyan-500/20 to-blue-600/15',
    subtitle: 'IoT Rainfall Automation',
  },
};

function ProjectActions({ project, onViewDetails, onNotify }) {
  return (
    <div className="flex flex-wrap items-center gap-2 pt-4 mt-auto border-t border-slate-900/10 dark:border-white/10">
      <button
        type="button"
        onClick={() => onViewDetails(project)}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs sm:text-sm font-semibold shadow-sm shadow-blue-600/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all cursor-pointer"
      >
        <Eye className="h-3.5 w-3.5" />
        <span>View Details</span>
      </button>

      {project.githubUrl ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900/5 dark:bg-white/[0.06] border border-slate-900/10 dark:border-white/10 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-medium hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
        >
          <Github className="h-3.5 w-3.5" />
          <span>GitHub</span>
        </a>
      ) : (
        <button
          type="button"
          onClick={() =>
            onNotify(
              `GitHub link for "${project.shortTitle}" has not been added yet.`
            )
          }
          title="Repository link not added yet"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900/5 dark:bg-white/[0.04] border border-slate-900/10 dark:border-white/10 text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium hover:border-blue-500/35 hover:text-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer"
        >
          <Github className="h-3.5 w-3.5" />
          <span>GitHub</span>
        </button>
      )}

      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900/5 dark:bg-white/[0.06] border border-slate-900/10 dark:border-white/10 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-medium hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
        >
          <ExternalLink className="h-3.5 w-3.5" />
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
          title="Live demo link not added yet"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900/5 dark:bg-white/[0.04] border border-slate-900/10 dark:border-white/10 text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium hover:border-blue-500/35 hover:text-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>Live Demo</span>
        </button>
      )}
    </div>
  );
}

export default function Projects({ onSelectProject, onNotify }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const regularProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-sky-400 mb-3">
              Portfolio Showcase
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Featured &amp; Engineering Projects
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Full-stack applications, AI/ML platforms, and IoT systems built to solve practical problems.
            </p>
          </motion.div>

          {/* Filter Pills */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/25'
                      : 'glass-card text-slate-700 dark:text-slate-300 hover:border-blue-500/40'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Highlighted Projects */}
        {featuredProjects.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 mb-8">
            {featuredProjects.map((project, idx) => {
              const visual = PROJECT_VISUALS[project.id] || {
                icon: Layers,
                gradient: 'from-blue-600/20 to-violet-600/20',
                subtitle: project.category,
              };
              const Icon = visual.icon;

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                  className="group relative rounded-3xl p-[1.5px] bg-gradient-to-br from-sky-400/70 via-blue-600/50 to-violet-500/60 shadow-xl shadow-blue-600/10"
                >
                  <div className="h-full rounded-[calc(1.5rem-1.5px)] bg-white/95 dark:bg-[#090f24]/95 backdrop-blur-xl p-6 sm:p-8 flex flex-col">
                    {/* Visual Header Banner */}
                    <div
                      className={`relative rounded-2xl p-5 mb-6 bg-gradient-to-br ${visual.gradient} border border-blue-500/20 overflow-hidden`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/30">
                            <Icon className="h-6 w-6" />
                          </div>
                          <div>
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-300">
                              <Sparkles className="h-3 w-3" />
                              {project.badge}
                            </span>
                            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                              {visual.subtitle}
                            </p>
                          </div>
                        </div>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/75 dark:bg-slate-900/70 text-slate-800 dark:text-slate-200 border border-slate-900/10 dark:border-white/10">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.description}
                    </p>

                    {project.features && project.features.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {project.features.map((feat) => (
                          <li
                            key={feat}
                            className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-900/5 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300"
                          >
                            • {feat}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-5 mb-6 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-xl text-xs font-semibold bg-blue-500/10 dark:bg-blue-500/15 text-blue-700 dark:text-sky-300 border border-blue-500/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <ProjectActions
                      project={project}
                      onViewDetails={onSelectProject}
                      onNotify={onNotify}
                    />
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Other Projects Grid */}
        {regularProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularProjects.map((project, idx) => {
              const visual = PROJECT_VISUALS[project.id] || {
                icon: Layers,
                gradient: 'from-blue-600/15 to-indigo-600/15',
                subtitle: project.category,
              };
              const Icon = visual.icon;

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  whileHover={{ y: -5 }}
                  className="group glass-card rounded-3xl p-6 flex flex-col hover:border-blue-500/45 transition-all duration-300"
                >
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className={`h-11 w-11 rounded-2xl bg-gradient-to-br ${visual.gradient} border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-sky-400`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-900/5 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300 border border-slate-900/10 dark:border-white/10">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>

                  <div className="mt-4 mb-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-blue-500/10 dark:bg-blue-500/15 text-blue-700 dark:text-sky-300 border border-blue-500/15"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ProjectActions
                    project={project}
                    onViewDetails={onSelectProject}
                    onNotify={onNotify}
                  />
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
