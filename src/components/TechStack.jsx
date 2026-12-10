import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layers, Server, Wrench } from 'lucide-react';
import { TECH_STACK_CATEGORIES } from '../data/profile';
import { soundEngine } from '../utils/sound';
import SpotlightCard from './SpotlightCard';

const CATEGORY_ICONS = {
  all: Layers,
  languages: Cpu,
  frontend: Layers,
  backend: Server,
  tools: Wrench,
};

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleGroups =
    activeCategory === 'all'
      ? TECH_STACK_CATEGORIES.filter((c) => c.items)
      : TECH_STACK_CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <section id="stack" className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
      {/* Section Header */}
      <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 md:flex-row md:items-end">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-white/75 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700 shadow-sm backdrop-blur-md dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-[#00f5a0]">
            02 // ENGINEERING ARSENAL
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Tech Stack &amp; Core Systems
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            From low-level algorithmic problem solving in C/C++ and Python to real-time WebRTC
            and Firebase edge applications.
          </p>
        </div>

        {/* Category Filter Tabs — scrollable on tiny screens */}
        <div
          role="tablist"
          aria-label="Filter tech stack by category"
          className="no-scrollbar glass-surface flex max-w-full items-center gap-1.5 overflow-x-auto rounded-2xl p-1.5 sm:flex-wrap"
        >
          {TECH_STACK_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id] || Layers;
            const selected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={selected}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveCategory(cat.id);
                }}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-xs transition-all ${
                  selected
                    ? 'bg-slate-900 text-white shadow-sm dark:bg-[#00f5a0] dark:text-[#06080a] font-semibold'
                    : 'text-slate-600 hover:bg-white/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Categorized Grids */}
      <div className="space-y-8 sm:space-y-10">
        {visibleGroups.map((group) => (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.35 }}
          >
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-[#00f5a0]" />
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                  {group.label}
                </h3>
              </div>
              <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400 sm:text-xs">
                {group.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {group.items.map((item) => (
                <SpotlightCard
                  key={item.name}
                  spotlightColor="rgba(2, 132, 199, 0.12)"
                  className="p-3.5 hover:ring-1 hover:ring-emerald-500/35 sm:p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/90 bg-white/85 font-mono text-xs font-bold shadow-sm ring-1 ring-slate-900/[0.06] dark:border-white/10 dark:bg-white/[0.04] dark:ring-0 sm:h-10 sm:w-10"
                      style={{ color: item.accent }}
                    >
                      {item.badge}
                    </div>
                    <span className="max-w-full truncate rounded-md border border-slate-900/[0.07] bg-white/75 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-white/[0.06] dark:bg-white/[0.03] dark:text-slate-400">
                      {item.level}
                    </span>
                  </div>
                  <div className="mt-3 min-w-0">
                    <div className="truncate font-display text-sm font-bold text-slate-900 dark:text-white">
                      {item.name}
                    </div>
                    {item.detail && (
                      <div className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                        {item.detail}
                      </div>
                    )}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
