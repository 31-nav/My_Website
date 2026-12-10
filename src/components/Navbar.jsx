import { useEffect, useState } from 'react';
import {
  Command,
  Menu,
  Moon,
  Sun,
  Terminal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { OWNER_PROFILE } from '../data/profile';
import { soundEngine } from '../utils/sound';

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Stack', href: '#stack' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function useISTClock() {
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const formatIST = () => {
      try {
        return new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
      } catch {
        return '--:--:--';
      }
    };

    setIstTime(formatIST());
    const id = setInterval(() => setIstTime(formatIST()), 1000);
    return () => clearInterval(id);
  }, []);

  return istTime;
}

export default function Navbar({
  isDark,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onOpenPalette,
  matrixIntense,
}) {
  const istTime = useISTClock();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Frosted Live Status Bar */}
      <div className="border-b border-slate-900/[0.06] bg-white/75 px-3 py-1.5 text-[11px] font-mono backdrop-blur-xl dark:border-white/[0.06] dark:bg-[#06080a]/90 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 text-slate-600 dark:text-slate-400">
          <div className="flex min-w-0 items-center gap-2">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75 dark:bg-[#00f5a0]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 dark:bg-[#00f5a0]" />
            </span>
            <span className="truncate font-medium text-slate-800 dark:text-slate-200">
              Available for Startup / Dev Collabs
            </span>
            {matrixIntense && (
              <span className="hidden rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-[#00f5a0] sm:inline">
                MATRIX ON
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="hidden md:inline text-slate-500 dark:text-slate-400">
              {OWNER_PROFILE.location}
            </span>
            <span className="hidden md:inline text-slate-300 dark:text-slate-600">|</span>
            <span className="flex items-center gap-1 text-slate-700 dark:text-slate-300">
              <span className="font-semibold text-emerald-600 dark:text-[#00f5a0]">IST</span>
              <span className="tabular-nums font-semibold">{istTime || '00:00:00'}</span>
              <span className="hidden sm:inline text-[10px] text-slate-400">
                ({OWNER_PROFILE.utcOffset})
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Frosted Main Navigation */}
      <nav
        aria-label="Primary Navigation"
        className={`transition-all duration-200 ${
          scrolled
            ? 'border-b border-white/80 bg-white/80 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-2xl dark:border-white/[0.08] dark:bg-[#06080a]/85'
            : 'bg-white/40 backdrop-blur-md dark:bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3">
          {/* Brand Logo */}
          <a
            href="#top"
            onClick={() => soundEngine.playClick()}
            className="group flex min-w-0 items-center gap-2.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/90 bg-white/90 text-emerald-600 shadow-sm ring-1 ring-slate-900/[0.08] transition-transform duration-200 group-hover:scale-105 dark:border-[#00f5a0]/30 dark:bg-[#0c1116] dark:text-[#00f5a0]">
              <Terminal className="h-4 w-4" />
            </div>
            <div className="min-w-0 leading-tight">
              <div className="flex items-center gap-1.5 font-display text-sm font-bold tracking-tight text-slate-900 dark:text-white sm:text-base">
                <span className="truncate">{OWNER_PROFILE.brand}</span>
                <span className="shrink-0 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-[#00f5a0]">
                  {OWNER_PROFILE.handle}
                </span>
              </div>
              <p className="hidden truncate font-mono text-[10px] text-slate-500 dark:text-slate-400 xs:block sm:block">
                glass.deck://v3.0
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden items-center gap-1 rounded-2xl border border-white/85 bg-white/65 p-1 shadow-sm ring-1 ring-slate-900/[0.05] backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#0c1116]/75 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => soundEngine.playClick()}
                className="rounded-xl px-3.5 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-white hover:text-slate-950 hover:shadow-sm dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Action Controls */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenPalette();
              }}
              aria-label="Open Command Palette"
              className="flex h-9 items-center gap-1.5 rounded-xl border border-white/90 bg-white/80 px-2.5 font-mono text-xs text-slate-700 shadow-sm ring-1 ring-slate-900/[0.07] backdrop-blur-xl transition-all hover:border-emerald-500/40 hover:text-slate-950 dark:border-white/[0.1] dark:bg-[#0c1116]/90 dark:text-slate-300 dark:hover:border-[#00f5a0]/45 dark:hover:text-white sm:px-3"
            >
              <Command className="h-3.5 w-3.5 text-emerald-600 dark:text-[#00f5a0]" />
              <span className="hidden sm:inline">Command</span>
              <kbd className="hidden rounded border border-slate-900/10 bg-slate-100/90 px-1.5 py-0.5 text-[10px] text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-400 sm:inline">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute UI sounds' : 'Enable UI sounds'}
              title={soundEnabled ? 'UI Audio: ON' : 'UI Audio: OFF'}
              className={`flex h-9 w-9 items-center justify-center rounded-xl border ring-1 transition-colors backdrop-blur-xl ${
                soundEnabled
                  ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 ring-emerald-500/20 dark:border-[#00f5a0]/50 dark:bg-[#00f5a0]/10 dark:text-[#00f5a0]'
                  : 'border-white/90 bg-white/80 text-slate-600 ring-slate-900/[0.07] hover:text-slate-900 dark:border-white/[0.1] dark:bg-[#0c1116]/90 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onToggleTheme();
              }}
              aria-label={isDark ? 'Switch to White Glass Mode' : 'Switch to Obsidian Dark Mode'}
              title={isDark ? 'Switch to White Glass Mode' : 'Switch to Dark Mode'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/90 bg-white/80 text-slate-700 shadow-sm ring-1 ring-slate-900/[0.07] backdrop-blur-xl transition-colors hover:text-slate-950 dark:border-white/[0.1] dark:bg-[#0c1116]/90 dark:text-slate-300 dark:hover:text-white"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMobileOpen((v) => !v);
              }}
              aria-label="Toggle navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/90 bg-white/80 text-slate-700 shadow-sm ring-1 ring-slate-900/[0.07] backdrop-blur-xl dark:border-white/[0.1] dark:bg-[#0c1116]/90 dark:text-slate-300 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Glass Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-900/[0.06] bg-white/90 px-4 py-3 backdrop-blur-2xl dark:border-white/[0.08] dark:bg-[#0c1116]/95 md:hidden">
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    soundEngine.playClick();
                    setMobileOpen(false);
                  }}
                  className="rounded-xl border border-slate-900/[0.06] bg-slate-50/80 px-3 py-2.5 text-center text-sm font-medium text-slate-800 transition-colors hover:bg-emerald-50 dark:border-white/[0.06] dark:bg-white/[0.04] dark:text-slate-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
