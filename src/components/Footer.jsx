import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

const FOOTER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer({ onNotify }) {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGithubClick = () => {
    if (PROFILE.githubUrl) {
      window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
    } else {
      onNotify(
        'GitHub profile link has not been added yet. Set githubUrl in src/data/profile.js.'
      );
    }
  };

  return (
    <footer className="border-t border-slate-900/10 dark:border-white/10 bg-white/60 dark:bg-[#040713]/80 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-slate-900/10 dark:border-white/10">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-blue-500 to-violet-600 text-white font-display font-bold text-base shadow-md shadow-blue-600/25">
              SN<span className="text-sky-200">.</span>
            </span>
            <div>
              <p className="font-display font-bold text-slate-900 dark:text-white">
                {PROFILE.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Aspiring Software Developer · Full Stack &amp; AI/ML
              </p>
            </div>
          </div>

          <nav
            className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-300"
            aria-label="Footer Quick Navigation"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="h-10 w-10 rounded-xl glass-card flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-sky-400 hover:border-blue-500/40 transition-colors"
            >
              <Linkedin className="h-4.5 w-4.5" />
            </a>

            <button
              type="button"
              onClick={handleGithubClick}
              aria-label={
                PROFILE.githubUrl ? 'GitHub' : 'GitHub (not configured)'
              }
              title={
                PROFILE.githubUrl ? 'GitHub' : 'GitHub link not added yet'
              }
              className="h-10 w-10 rounded-xl glass-card flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-sky-400 hover:border-blue-500/40 transition-colors cursor-pointer"
            >
              <Github className="h-4.5 w-4.5" />
            </button>

            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="h-10 w-10 rounded-xl glass-card flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-sky-400 hover:border-blue-500/40 transition-colors"
            >
              <Mail className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <p>
            © {currentYear} {PROFILE.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-card text-slate-700 dark:text-slate-200 font-medium hover:border-blue-500/45 hover:text-blue-600 dark:hover:text-sky-400 transition-all cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
