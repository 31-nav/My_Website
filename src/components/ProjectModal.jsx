import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Code2,
  ExternalLink,
  Globe,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { soundEngine } from '../utils/sound';
import ProjectPreviewArt from './ProjectPreviewArt';

export default function ProjectModal({ project, onClose }) {
  const [tab, setTab] = useState('architecture');

  useEffect(() => {
    setTab('architecture');
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-end justify-center p-2 sm:items-center sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-md dark:bg-black/75"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="glass-surface relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-900/[0.07] px-4 py-4 dark:border-white/[0.08] sm:px-6 sm:py-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-[#00f5a0]">
                    <Sparkles className="h-3 w-3" />
                    {project.badge}
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {project.category}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 break-words font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-sky-700 dark:text-[#00d9f5] sm:text-sm">
                  {project.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onClose();
                }}
                aria-label="Close project preview"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-900/10 bg-white/80 text-slate-600 transition-colors hover:text-slate-950 dark:border-white/10 dark:bg-white/5 dark:text-slate-400 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Sub-navigation Tabs */}
            {project.liveUrl && (
              <div className="flex items-center gap-2 border-b border-slate-900/[0.06] bg-white/50 px-4 py-2 dark:border-white/[0.06] dark:bg-[#080c10] sm:px-6 sm:py-2.5">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setTab('architecture');
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-xs transition-colors ${
                    tab === 'architecture'
                      ? 'bg-slate-900 text-white dark:bg-[#00f5a0] dark:text-[#06080a] font-semibold'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  Architecture
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setTab('preview');
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-xs transition-colors ${
                    tab === 'preview'
                      ? 'bg-slate-900 text-white dark:bg-[#00f5a0] dark:text-[#06080a] font-semibold'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  <Globe className="h-3.5 w-3.5" />
                  Live Frame
                </button>
              </div>
            )}

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              {tab === 'architecture' ? (
                <div className="space-y-5">
                  <ProjectPreviewArt project={project} />

                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                    {project.description}
                  </p>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-white/85 bg-white/75 p-3 shadow-sm ring-1 ring-slate-900/[0.05] dark:border-white/[0.08] dark:bg-white/[0.03] dark:ring-0 sm:p-3.5"
                      >
                        <div className="font-mono text-[10px] uppercase text-slate-500 dark:text-slate-400">
                          {metric.label}
                        </div>
                        <div className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Architecture Highlights */}
                  <div>
                    <h4 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Architecture Highlights
                    </h4>
                    <ul className="space-y-2">
                      {project.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-[#00f5a0]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div>
                    <h4 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-lg border border-slate-900/[0.08] bg-white/80 px-3 py-1 font-mono text-xs font-medium text-slate-800 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-900/[0.08] bg-white/75 px-3.5 py-2 font-mono text-xs text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300">
                    <span className="truncate">{project.liveUrl}</span>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 font-semibold text-emerald-700 hover:underline dark:text-[#00f5a0]"
                    >
                      Open in new tab <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <div className="overflow-hidden rounded-xl border border-slate-900/10 bg-white dark:border-white/[0.08]">
                    <iframe
                      title={`${project.title} Live Preview`}
                      src={project.liveUrl}
                      className="h-[300px] w-full bg-white sm:h-[380px]"
                      loading="lazy"
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                    />
                  </div>
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    If a host restricts embedded frames, use &ldquo;Launch Live App&rdquo; below to
                    open the full production experience.
                  </p>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="flex flex-col justify-between gap-3 border-t border-slate-900/[0.07] bg-white/65 px-4 py-3.5 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#080c10] sm:flex-row sm:items-center sm:px-6 sm:py-4">
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                Built by @31-nav
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEngine.playClick()}
                  className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-900/15 bg-white px-4 py-2 font-mono text-xs font-semibold text-slate-800 transition-colors hover:border-slate-900/30 dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-slate-200 sm:flex-initial"
                >
                  <Code2 className="h-4 w-4" />
                  Repository
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundEngine.playClick()}
                    className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2 font-mono text-xs font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] dark:bg-[#00f5a0] dark:text-[#06080a] sm:flex-initial"
                  >
                    Launch Live App
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
