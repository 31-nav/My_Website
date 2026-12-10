import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  Check,
  Code2,
  Github,
  Linkedin,
  Mail,
  Rocket,
  Sparkles,
  Terminal,
} from 'lucide-react';
import AboutSection from './components/AboutSection';
import CommandPalette from './components/CommandPalette';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import HeroTerminal from './components/HeroTerminal';
import MagneticButton from './components/MagneticButton';
import MatrixCanvas from './components/MatrixCanvas';
import Navbar from './components/Navbar';
import ProjectModal from './components/ProjectModal';
import { AvatarBadge } from './components/ProjectPreviewArt';
import ProjectsBento from './components/ProjectsBento';
import ScrollProgressRail from './components/ScrollProgressRail';
import TechStack from './components/TechStack';
import { OWNER_PROFILE } from './data/profile';
import { soundEngine } from './utils/sound';

export default function App() {
  // White & Frosted Glass is the default signature theme
  const [isDark, setIsDark] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [matrixIntense, setMatrixIntense] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [toast, setToast] = useState(null);
  const [repoCount, setRepoCount] = useState(OWNER_PROFILE.publicReposCount);

  const showToast = useCallback((text) => {
    setToast(text);
    setTimeout(() => {
      setToast((current) => (current === text ? null : current));
    }, 2600);
  }, []);

  // Sync theme class with <html> — default to light White Glass
  useEffect(() => {
    const saved = localStorage.getItem('nav31-theme-v2');
    if (saved === 'dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Sync live GitHub public repo count gracefully
  useEffect(() => {
    const controller = new AbortController();
    fetch('https://api.github.com/users/31-nav', { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === 'number') {
          setRepoCount(data.public_repos);
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      localStorage.setItem('nav31-theme-v2', next ? 'dark' : 'light');
      return next;
    });
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      showToast(next ? 'Web Audio UI clicks enabled' : 'Web Audio UI clicks muted');
      return next;
    });
  }, [showToast]);

  const handleToggleMatrix = useCallback(() => {
    setMatrixIntense((prev) => {
      const next = !prev;
      showToast(
        next ? 'Matrix rain overdrive activated' : 'Matrix rain returned to glass mode'
      );
      return next;
    });
  }, [showToast]);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(OWNER_PROFILE.email);
    } catch {
      const el = document.createElement('textarea');
      el.value = OWNER_PROFILE.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    soundEngine.playConfirm();
    setEmailCopied(true);
    showToast(`Copied ${OWNER_PROFILE.email} to clipboard`);
    setTimeout(() => setEmailCopied(false), 2200);
  }, [showToast]);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        soundEngine.playClick();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div id="top" className="relative min-h-screen bg-dot-grid transition-colors duration-300">
      <ScrollProgressRail />

      {/* Intense Matrix Global Overlay when Easter Egg is toggled */}
      {matrixIntense && (
        <div className="pointer-events-none fixed inset-0 z-0 opacity-75">
          <MatrixCanvas intense={true} isDark={isDark} />
        </div>
      )}

      {/* Luminous Frosted-Glass Ambient Aurora Refractions */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-emerald-300/30 blur-[110px] dark:bg-[#00f5a0]/[0.08]" />
        <div className="absolute right-[-6rem] top-[12%] h-[420px] w-[420px] rounded-full bg-sky-300/30 blur-[120px] dark:bg-[#00d9f5]/[0.07]" />
        <div className="absolute bottom-[-6rem] left-1/3 h-[360px] w-[360px] rounded-full bg-teal-200/25 blur-[110px] dark:bg-emerald-500/[0.04]" />
      </div>

      <Navbar
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenPalette={() => setPaletteOpen(true)}
        matrixIntense={matrixIntense}
      />

      <main className="relative z-10">
        {/* HERO COMMAND DECK */}
        <section className="relative overflow-hidden border-b border-white/80 dark:border-white/[0.06]">
          {!matrixIntense && (
            <div className="pointer-events-none absolute inset-0 opacity-90">
              <MatrixCanvas intense={false} isDark={isDark} />
            </div>
          )}

          <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Identity, Avatar & CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="min-w-0 lg:col-span-6"
              >
                {/* Glass Identity Pill with Verified Avatar */}
                <div className="glass-surface inline-flex max-w-full flex-wrap items-center gap-2.5 rounded-2xl p-1.5 pr-3.5">
                  <AvatarBadge
                    src={OWNER_PROFILE.avatarUrl}
                    alt={OWNER_PROFILE.fullName}
                    className="h-9 w-9 rounded-xl"
                  />
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-xs">
                    <span className="font-bold text-slate-900 dark:text-white">
                      {OWNER_PROFILE.brand}
                    </span>
                    <span className="text-slate-400">•</span>
                    <span className="font-semibold text-sky-700 dark:text-[#00d9f5]">
                      {OWNER_PROFILE.handle}
                    </span>
                    <span className="hidden text-slate-400 sm:inline">•</span>
                    <span className="hidden text-slate-600 dark:text-slate-400 sm:inline">
                      Founder &amp; Builder
                    </span>
                  </div>
                </div>

                <h1 className="mt-5 break-words font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl xl:text-6xl">
                  {OWNER_PROFILE.fullName}
                  <span className="mt-2 block text-lg font-semibold leading-snug text-gradient-accent sm:text-2xl lg:text-[28px]">
                    {OWNER_PROFILE.headline}
                  </span>
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:mt-5 sm:text-base">
                  {OWNER_PROFILE.bio}
                </p>

                {/* Primary Magnetic CTAs */}
                <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
                  <MagneticButton
                    href="#projects"
                    className="min-h-[44px] flex-1 rounded-xl bg-slate-900 px-4 py-2.5 font-mono text-xs font-bold text-white shadow-lg shadow-slate-900/15 transition-transform hover:scale-[1.02] dark:bg-[#00f5a0] dark:text-[#06080a] sm:flex-initial sm:px-5"
                  >
                    <Rocket className="h-4 w-4 shrink-0 text-[#00f5a0] dark:text-[#06080a]" />
                    <span>Explore Builds</span>
                    <ArrowDownRight className="h-4 w-4 shrink-0" />
                  </MagneticButton>

                  <MagneticButton
                    href="#contact"
                    className="glass-surface min-h-[44px] flex-1 rounded-xl px-4 py-2.5 font-mono text-xs font-semibold text-slate-800 transition-all hover:ring-1 hover:ring-emerald-500/40 dark:text-slate-200 sm:flex-initial sm:px-5"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-emerald-600 dark:text-[#00f5a0]" />
                    <span>Connect</span>
                  </MagneticButton>

                  <div className="flex items-center gap-2">
                    <MagneticButton
                      href={OWNER_PROFILE.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Navneet Singh GitHub"
                      className="glass-surface flex h-[44px] w-[44px] items-center justify-center rounded-xl text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                    >
                      <Github className="h-4 w-4" />
                    </MagneticButton>

                    <MagneticButton
                      href={OWNER_PROFILE.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Navneet Singh LinkedIn"
                      className="glass-surface flex h-[44px] w-[44px] items-center justify-center rounded-xl text-sky-600 hover:text-sky-700 dark:text-slate-300 dark:hover:text-white"
                    >
                      <Linkedin className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </div>

                {/* Responsive Glass Telemetry Strip */}
                <div className="mt-7 grid grid-cols-3 gap-2 sm:mt-8 sm:max-w-lg sm:gap-3">
                  <div className="glass-surface min-w-0 rounded-xl p-2.5 sm:p-3.5">
                    <div className="flex items-center gap-1 font-mono text-[9px] uppercase text-slate-500 dark:text-slate-400 sm:text-[10px]">
                      <Code2 className="h-3 w-3 shrink-0 text-emerald-600 dark:text-[#00f5a0]" />
                      <span className="truncate">GitHub</span>
                    </div>
                    <div className="mt-1 truncate font-display text-xs font-bold text-slate-900 dark:text-white sm:text-sm">
                      {repoCount}+ Repos
                    </div>
                  </div>
                  <div className="glass-surface min-w-0 rounded-xl p-2.5 sm:p-3.5">
                    <div className="flex items-center gap-1 font-mono text-[9px] uppercase text-slate-500 dark:text-slate-400 sm:text-[10px]">
                      <Terminal className="h-3 w-3 shrink-0 text-sky-600 dark:text-[#00d9f5]" />
                      <span className="truncate">Focus</span>
                    </div>
                    <div className="mt-1 truncate font-display text-xs font-bold text-slate-900 dark:text-white sm:text-sm">
                      Full-Stack
                    </div>
                  </div>
                  <div className="glass-surface min-w-0 rounded-xl p-2.5 sm:p-3.5">
                    <div className="flex items-center gap-1 font-mono text-[9px] uppercase text-slate-500 dark:text-slate-400 sm:text-[10px]">
                      <Sparkles className="h-3 w-3 shrink-0 text-emerald-600 dark:text-[#00f5a0]" />
                      <span className="truncate">Track</span>
                    </div>
                    <div className="mt-1 truncate font-display text-xs font-bold text-slate-900 dark:text-white sm:text-sm">
                      CU MCA
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right Column: Interactive Frosted-Bezel Hero Terminal */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="min-w-0 lg:col-span-6"
              >
                <HeroTerminal
                  matrixIntense={matrixIntense}
                  onToggleMatrix={handleToggleMatrix}
                  onSelectProject={setSelectedProject}
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS BENTO + GITHUB SYNC */}
        <ProjectsBento onSelectProject={setSelectedProject} />

        {/* INTERACTIVE TECH STACK */}
        <TechStack />

        {/* OPERATOR DOSSIER / ABOUT */}
        <AboutSection />

        {/* CONTACT & SOCIAL UPLINK */}
        <ContactSection onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />
      </main>

      <Footer />

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Global Ctrl+K Command Palette */}
      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onCopyEmail={handleCopyEmail}
        onSelectProject={setSelectedProject}
        onToggleMatrix={handleToggleMatrix}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="fixed bottom-4 right-4 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-2 rounded-xl border border-emerald-500/30 bg-slate-900/95 px-4 py-2.5 font-mono text-xs text-white shadow-2xl backdrop-blur-md dark:bg-[#0c1116]/95"
          >
            <Check className="h-4 w-4 shrink-0 text-[#00f5a0]" />
            <span className="truncate">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
