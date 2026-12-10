import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  ExternalLink,
  FolderKanban,
  Github,
  Instagram,
  Linkedin,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { OWNER_PROFILE } from '../data/profile';
import { CURATED_PROJECTS } from '../data/projects';
import { soundEngine } from '../utils/sound';

export default function CommandPalette({
  isOpen,
  onClose,
  isDark,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onCopyEmail,
  onSelectProject,
  onToggleMatrix,
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  const actions = useMemo(() => {
    const items = [
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: 'Jump to Featured Projects',
        hint: '#projects',
        icon: FolderKanban,
        run: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-stack',
        group: 'Navigation',
        label: 'Jump to Tech Stack',
        hint: '#stack',
        icon: Terminal,
        run: () => {
          document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-about',
        group: 'Navigation',
        label: 'Jump to About Navneet',
        hint: '#about',
        icon: Sparkles,
        run: () => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Jump to Contact & Socials',
        hint: '#contact',
        icon: ArrowRight,
        run: () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'copy-email',
        group: 'Quick Actions',
        label: `Copy Email (${OWNER_PROFILE.email})`,
        hint: 'Clipboard',
        icon: Copy,
        run: () => onCopyEmail(),
      },
      {
        id: 'toggle-theme',
        group: 'Quick Actions',
        label: isDark ? 'Switch to White Glass Mode' : 'Switch to Obsidian Dark Mode',
        hint: 'Theme',
        icon: isDark ? Sun : Moon,
        run: () => onToggleTheme(),
      },
      {
        id: 'toggle-sound',
        group: 'Quick Actions',
        label: soundEnabled ? 'Mute UI Audio Effects' : 'Enable Web Audio UI Clicks',
        hint: 'Audio',
        icon: soundEnabled ? VolumeX : Volume2,
        run: () => onToggleSound(),
      },
      {
        id: 'toggle-matrix',
        group: 'Quick Actions',
        label: 'Toggle Matrix Rain Overdrive',
        hint: 'Easter Egg',
        icon: Sparkles,
        run: () => onToggleMatrix(),
      },
      ...CURATED_PROJECTS.map((proj) => ({
        id: `proj-${proj.id}`,
        group: 'Projects',
        label: proj.title,
        hint: proj.category,
        keywords: `${proj.tech.join(' ')} ${proj.tagline}`,
        icon: FolderKanban,
        run: () => onSelectProject(proj),
      })),
      {
        id: 'social-github',
        group: 'Social Links',
        label: 'Open GitHub (@31-nav)',
        hint: 'github.com/31-nav',
        icon: Github,
        run: () => window.open(OWNER_PROFILE.socials.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'social-linkedin',
        group: 'Social Links',
        label: 'Open LinkedIn (31-nav)',
        hint: 'linkedin.com/in/31-nav',
        icon: Linkedin,
        run: () => window.open(OWNER_PROFILE.socials.linkedin, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'social-instagram',
        group: 'Social Links',
        label: 'Open Instagram (@navneet_singh.31)',
        hint: 'instagram.com',
        icon: Instagram,
        run: () => window.open(OWNER_PROFILE.socials.instagram, '_blank', 'noopener,noreferrer'),
      },
    ];

    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        (item.keywords && item.keywords.toLowerCase().includes(q))
    );
  }, [
    query,
    isDark,
    soundEnabled,
    onCopyEmail,
    onToggleTheme,
    onToggleSound,
    onSelectProject,
    onToggleMatrix,
  ]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (actions.length ? (prev + 1) % actions.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          actions.length ? (prev - 1 + actions.length) % actions.length : 0
        );
      } else if (e.key === 'Enter' && actions[selectedIndex]) {
        e.preventDefault();
        soundEngine.playConfirm();
        actions[selectedIndex].run();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, actions, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Global Command Palette"
          className="fixed inset-0 z-50 flex items-start justify-center px-3 pt-[7vh] sm:px-4 sm:pt-[12vh]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-md dark:bg-black/70"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.16 }}
            className="glass-surface relative z-10 w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl"
          >
            {/* Search Bar */}
            <div className="flex items-center gap-3 border-b border-slate-900/[0.07] px-4 py-3.5 dark:border-white/[0.08]">
              <Search className="h-4 w-4 shrink-0 text-emerald-600 dark:text-[#00f5a0]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, commands, or links..."
                className="min-w-0 w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 outline-none dark:text-white dark:placeholder-slate-500"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-900/5 hover:text-slate-700 dark:hover:bg-white/[0.06] dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Action List */}
            <div className="max-h-[340px] overflow-y-auto p-2">
              {actions.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-slate-500">
                  No matching commands for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                actions.map((action, idx) => {
                  const Icon = action.icon;
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        soundEngine.playConfirm();
                        action.run();
                        onClose();
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        active
                          ? 'bg-slate-900 text-white dark:bg-[#00f5a0]/15 dark:text-[#00f5a0]'
                          : 'text-slate-700 hover:bg-white/75 dark:text-slate-300 dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <Icon className="h-4 w-4 shrink-0 opacity-80" />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">{action.label}</div>
                          <div
                            className={`font-mono text-[10px] ${
                              active
                                ? 'text-slate-300 dark:text-[#00f5a0]/80'
                                : 'text-slate-400'
                            }`}
                          >
                            {action.group}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`hidden shrink-0 items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[10px] sm:inline-flex ${
                          active
                            ? 'bg-white/15 text-white dark:bg-[#00f5a0]/20 dark:text-[#00f5a0]'
                            : 'bg-slate-900/5 text-slate-500 dark:bg-white/[0.05] dark:text-slate-400'
                        }`}
                      >
                        {action.hint}
                        {action.group === 'Social Links' && <ExternalLink className="h-2.5 w-2.5" />}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-slate-900/[0.07] bg-white/55 px-4 py-2 font-mono text-[10px] text-slate-500 dark:border-white/[0.06] dark:bg-[#080c10] dark:text-slate-400">
              <span>↑↓ navigate • ↵ execute • esc close</span>
              <span>Nav.31 Glass</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
