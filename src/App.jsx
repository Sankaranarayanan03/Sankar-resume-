import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Achievements from './components/Achievements';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('sn-portfolio-theme') === 'light'
        ? 'light'
        : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [selectedProject, setSelectedProject] = useState(null);
  const [toast, setToast] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
    try {
      localStorage.setItem('sn-portfolio-theme', theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 120);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 4500);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleNotify = useCallback((message) => {
    setToast({ id: Date.now(), message });
  }, []);

  return (
    <div className="relative min-h-screen bg-[#f8fafc] dark:bg-[#050816] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Ambient Background Glows & Grid */}
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-tech-grid pointer-events-none opacity-80"
      />
      <div
        aria-hidden="true"
        className="fixed -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-blue-600/15 dark:bg-blue-600/20 blur-[130px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="fixed top-1/3 -right-48 h-[480px] w-[480px] rounded-full bg-violet-600/10 dark:bg-violet-600/15 blur-[140px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="fixed -bottom-48 left-1/3 h-[440px] w-[440px] rounded-full bg-sky-500/10 dark:bg-sky-500/15 blur-[130px] pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isReady ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="relative z-10"
      >
        <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

        <main>
          <Hero onNotify={handleNotify} />
          <About />
          <Skills />
          <Experience />
          <Projects
            onSelectProject={setSelectedProject}
            onNotify={handleNotify}
          />
          <Achievements />
          <Education />
          <Contact />
        </main>

        <Footer onNotify={handleNotify} />
      </motion.div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNotify={handleNotify}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 max-w-sm glass-card bg-white/95 dark:bg-[#0b122b]/95 rounded-2xl px-4 py-3.5 shadow-2xl border border-blue-500/35 flex items-start gap-3"
          >
            <Info className="h-5 w-5 text-blue-600 dark:text-sky-400 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-snug">
              {toast.message}
            </p>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
