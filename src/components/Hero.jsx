import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import profileImg from '../assets/profile.jpeg';
import { PROFILE } from '../data/profile';

function useTypewriter(words, typingSpeed = 80, deletingSpeed = 45, pauseMs = 1700) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];

    if (!isDeleting && text === currentWord) {
      const pauseTimer = setTimeout(() => setIsDeleting(true), pauseMs);
      return () => clearTimeout(pauseTimer);
    }

    const timer = setTimeout(
      () => {
        if (!isDeleting) {
          setText(currentWord.slice(0, text.length + 1));
        } else {
          const next = currentWord.slice(0, Math.max(0, text.length - 1));
          setText(next);
          if (next === '') {
            setIsDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseMs]);

  return text;
}

export default function Hero({ onNotify }) {
  const typedRole = useTypewriter(PROFILE.roles);

  const handleResumeDownload = async () => {
    try {
      const response = await fetch(PROFILE.resumePath, { method: 'GET' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.toLowerCase().includes('pdf')) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = PROFILE.resumeFileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => window.URL.revokeObjectURL(url), 1000);
        return;
      }
      onNotify(
        'Resume PDF not found yet. Place your actual PDF at public/resume.pdf to enable download.'
      );
    } catch {
      onNotify(
        'Resume PDF is not available yet. Add your PDF at public/resume.pdf to enable download.'
      );
    }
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
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card text-xs sm:text-sm font-medium text-blue-600 dark:text-sky-300">
              <Sparkles className="h-3.5 w-3.5 text-blue-500 dark:text-sky-400" />
              <span>Aspiring Software Developer · B.Tech IT</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.1] text-slate-900 dark:text-white">
                Hi, I&apos;m{' '}
                <span className="gradient-text">Sankara Narayanan S.</span>
              </h1>

              <p className="font-display text-lg sm:text-2xl font-semibold text-slate-700 dark:text-slate-200">
                {PROFILE.headline}
              </p>
            </div>

            {/* Typing Effect */}
            <div className="flex items-center gap-2.5 text-base sm:text-xl font-medium">
              <span className="text-slate-500 dark:text-slate-400">Role:</span>
              <span
                className="font-display font-semibold text-blue-600 dark:text-sky-400 min-h-[1.75rem] inline-flex items-center"
                aria-live="polite"
              >
                {typedRole}
                <span
                  className="ml-1 inline-block w-[2px] h-5 bg-blue-500 dark:bg-sky-400 animate-pulse"
                  aria-hidden="true"
                />
              </span>
            </div>

            <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
              {PROFILE.heroDescription}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 text-white font-semibold text-sm sm:text-base shadow-lg shadow-blue-600/30 hover:shadow-blue-500/45 hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={handleResumeDownload}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl glass-card text-slate-800 dark:text-slate-100 font-semibold text-sm sm:text-base hover:border-blue-500/50 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Download className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                <span>Download My Resume</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl border border-slate-900/15 dark:border-white/15 text-slate-700 dark:text-slate-200 font-semibold text-sm sm:text-base hover:bg-blue-500/10 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-sky-300 hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links & Location */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl glass-card text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-sky-400 hover:border-blue-500/50 hover:-translate-y-0.5 transition-all"
                >
                  <Linkedin className="h-5 w-5" />
                </a>

                <button
                  type="button"
                  onClick={handleGithubClick}
                  aria-label={
                    PROFILE.githubUrl
                      ? 'GitHub Profile'
                      : 'GitHub Profile (link not configured)'
                  }
                  title={
                    PROFILE.githubUrl
                      ? 'GitHub'
                      : 'GitHub link not added yet'
                  }
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl glass-card text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-sky-400 hover:border-blue-500/50 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <Github className="h-5 w-5" />
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label={`Email ${PROFILE.email}`}
                  title={PROFILE.email}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl glass-card text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-sky-400 hover:border-blue-500/50 hover:-translate-y-0.5 transition-all"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>

              <span className="hidden sm:inline-block h-5 w-px bg-slate-300 dark:bg-slate-700" />

              <span className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                <MapPin className="h-4 w-4 text-blue-500 dark:text-sky-400" />
                {PROFILE.location}
              </span>
            </div>
          </motion.div>

          {/* Right Column: Actual Profile Photograph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[410px] animate-float-slow">
              {/* Soft Blue & Violet Glow Behind Image */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-blue-600/35 via-sky-400/25 to-violet-600/30 blur-2xl opacity-85 dark:opacity-90"
              />

              {/* Subtle Electric-Blue Gradient Frame */}
              <div className="relative p-[2px] rounded-3xl bg-gradient-to-br from-sky-400 via-blue-600 to-violet-500 shadow-[0_25px_60px_-15px_rgba(37,99,235,0.45)]">
                <div className="relative overflow-hidden rounded-[calc(1.5rem-2px)] bg-slate-900 aspect-[4/5]">
                  <img
                    src={profileImg}
                    alt="Sankara Narayanan S — Software Developer & AI/ML Enthusiast"
                    className="h-full w-full object-cover object-top"
                    loading="eager"
                    decoding="async"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050816]/80 via-[#050816]/25 to-transparent"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-slate-950/70 backdrop-blur-md border border-white/15 text-white">
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold truncate">
                        {PROFILE.name}
                      </p>
                      <p className="text-xs text-sky-300 truncate">
                        B.Tech IT · SNS College of Engineering
                      </p>
                    </div>
                    <span className="shrink-0 inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
