import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  FolderGit2,
  GitFork,
  Radio,
  RefreshCw,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  CURATED_PROJECTS,
  FALLBACK_GITHUB_REPOS,
  PROJECT_CATEGORIES,
} from '../data/projects';
import { soundEngine } from '../utils/sound';
import ProjectPreviewArt from './ProjectPreviewArt';
import SpotlightCard from './SpotlightCard';

const GITHUB_REPOS_ENDPOINT =
  'https://api.github.com/users/31-nav/repos?sort=updated&per_page=8';

export default function ProjectsBento({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [repos, setRepos] = useState(FALLBACK_GITHUB_REPOS);
  const [repoStatus, setRepoStatus] = useState('loading');

  const fetchRepos = async () => {
    setRepoStatus('loading');
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(GITHUB_REPOS_ENDPOINT, {
        signal: controller.signal,
        headers: { Accept: 'application/vnd.github+json' },
      });
      clearTimeout(timeoutId);

      if (!res.ok) throw new Error('GitHub API unavailable');
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        const cleaned = data.filter((r) => !r.fork).slice(0, 6);
        setRepos(cleaned.length > 0 ? cleaned : data.slice(0, 6));
        setRepoStatus('live');
      } else {
        setRepoStatus('fallback');
      }
    } catch {
      setRepos(FALLBACK_GITHUB_REPOS);
      setRepoStatus('fallback');
    }
  };

  useEffect(() => {
    fetchRepos();
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return CURATED_PROJECTS;
    return CURATED_PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
      {/* Header & Filter Controls */}
      <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 lg:flex-row lg:items-end">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/25 bg-white/75 px-3 py-1 font-mono text-[11px] font-semibold text-sky-700 shadow-sm backdrop-blur-md dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-[#00d9f5]">
            01 // SHIPPED PRODUCTS
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Featured Bento Showcase
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            Production web apps, real-time WebRTC systems, client-side tools, and Python/Java
            utilities — tap any card for an interactive architecture breakdown.
          </p>
        </div>

        {/* Category Filter Pills — scrollable on narrow phones */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="no-scrollbar glass-surface flex max-w-full items-center gap-1.5 overflow-x-auto rounded-2xl p-1.5 sm:flex-wrap"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const selected = activeFilter === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={selected}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveFilter(category);
                }}
                className={`shrink-0 rounded-xl px-3.5 py-2 font-mono text-xs transition-all ${
                  selected
                    ? 'bg-slate-900 text-white shadow-sm dark:bg-[#00f5a0] dark:text-[#06080a] font-semibold'
                    : 'text-slate-600 hover:bg-white/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, index) => {
          const isFlagship = project.featured && activeFilter === 'All';
          return (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
              className={isFlagship ? 'md:col-span-2 lg:col-span-3' : ''}
            >
              <SpotlightCard
                onClick={() => {
                  soundEngine.playClick();
                  onSelectProject(project);
                }}
                spotlightColor={
                  isFlagship
                    ? 'rgba(5, 150, 105, 0.14)'
                    : 'rgba(2, 132, 199, 0.12)'
                }
                className={`h-full cursor-pointer p-4 transition-all hover:-translate-y-0.5 hover:ring-1 hover:ring-emerald-500/35 sm:p-6 ${
                  isFlagship
                    ? 'ring-1 ring-emerald-500/25 dark:ring-[#00f5a0]/25'
                    : ''
                }`}
              >
                <div
                  className={`flex h-full flex-col justify-between gap-5 ${
                    isFlagship ? 'lg:flex-row lg:items-stretch lg:gap-7' : ''
                  }`}
                >
                  <div className={`flex min-w-0 flex-col gap-4 ${isFlagship ? 'lg:flex-1' : ''}`}>
                    {/* Visual Preview Artwork */}
                    <ProjectPreviewArt project={project} compact={!isFlagship} />

                    {/* Card Metadata */}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                              isFlagship
                                ? 'border border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:border-[#00f5a0]/40 dark:bg-[#00f5a0]/15 dark:text-[#00f5a0]'
                                : 'border border-slate-900/10 bg-white/80 text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-slate-300'
                            }`}
                          >
                            {isFlagship && <Sparkles className="h-3 w-3" />}
                            {project.badge}
                          </span>
                          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {project.category}
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-slate-500 transition-colors group-hover:text-emerald-700 dark:text-slate-400 dark:group-hover:text-[#00f5a0]">
                          Inspect <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>

                      <h3
                        className={`mt-3 break-words font-display font-bold tracking-tight text-slate-900 dark:text-white ${
                          isFlagship ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
                        }`}
                      >
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-sky-700 dark:text-[#00d9f5]">
                        {project.tagline}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Right / Bottom Stack & Links */}
                  <div
                    className={`flex flex-col justify-between gap-4 ${
                      isFlagship
                        ? 'lg:w-[340px] lg:shrink-0 lg:border-l lg:border-slate-900/[0.08] lg:pl-6 dark:lg:border-white/[0.08]'
                        : 'border-t border-slate-900/[0.07] pt-4 dark:border-white/[0.06]'
                    }`}
                  >
                    {isFlagship && (
                      <div className="grid grid-cols-3 gap-2">
                        {project.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-xl border border-white/85 bg-white/75 p-2.5 shadow-sm dark:border-white/[0.06] dark:bg-white/[0.03]"
                          >
                            <div className="truncate font-mono text-[10px] uppercase text-slate-500">
                              {m.label}
                            </div>
                            <div className="mt-0.5 truncate font-display text-xs font-bold text-slate-900 dark:text-white">
                              {m.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-lg border border-slate-900/[0.08] bg-white/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => {
                            e.stopPropagation();
                            soundEngine.playClick();
                          }}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-1.5 font-mono text-xs font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] dark:bg-[#00f5a0] dark:text-[#06080a]"
                        >
                          Live Demo
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          e.stopPropagation();
                          soundEngine.playClick();
                        }}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-slate-900/10 bg-white/85 px-3.5 py-1.5 font-mono text-xs font-semibold text-slate-700 transition-colors hover:border-slate-900/25 hover:text-slate-950 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        Source
                      </a>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>

      {/* Live GitHub Sync Feed */}
      <div className="glass-surface mt-10 rounded-2xl p-4 sm:mt-14 sm:p-6">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-[#00f5a0]">
              <FolderGit2 className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                  More Open-Source Repos
                </h3>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-medium ${
                    repoStatus === 'live'
                      ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-[#00f5a0]'
                      : 'border border-slate-500/25 bg-slate-500/10 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Radio className="h-2.5 w-2.5" />
                  {repoStatus === 'live'
                    ? 'Synced with GitHub API'
                    : repoStatus === 'loading'
                      ? 'Syncing...'
                      : 'Cached Snapshot'}
                </span>
              </div>
              <p className="truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
                api.github.com/users/31-nav/repos?sort=updated
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              fetchRepos();
            }}
            className="inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1.5 self-start rounded-xl border border-slate-900/10 bg-white/85 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 shadow-sm transition-colors hover:border-emerald-500/40 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300 sm:self-auto"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${repoStatus === 'loading' ? 'animate-spin' : ''}`}
            />
            Refresh Feed
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playClick()}
              className="group flex min-w-0 flex-col justify-between rounded-xl border border-white/90 bg-white/75 p-4 shadow-sm ring-1 ring-slate-900/[0.05] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:ring-emerald-500/40 dark:border-white/[0.07] dark:bg-[#080c10]/80 dark:ring-0 dark:hover:border-[#00f5a0]/40"
            >
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-sm font-semibold text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-[#00f5a0]">
                    {repo.name}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                  {repo.description || 'Public repository by @31-nav.'}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between pt-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-sky-500 dark:bg-[#00d9f5]" />
                  {repo.language || 'Code'}
                </span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3 w-3" />
                    {repo.stargazers_count ?? 0}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="h-3 w-3" />
                    {repo.forks_count ?? 0}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
