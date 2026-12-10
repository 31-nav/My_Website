import { useState } from 'react';
import {
  BookOpen,
  CalendarCheck,
  Code2,
  Download,
  FileImage,
  Gamepad2,
  ShoppingBag,
  Trophy,
  Video,
} from 'lucide-react';

const PROJECT_VISUALS = {
  codeboy: {
    gradient: 'from-emerald-500/20 via-cyan-500/15 to-teal-400/20',
    icon: Video,
    badgeText: 'PWA • WebRTC • XP',
    accentText: 'text-emerald-700 dark:text-[#00f5a0]',
    mockBars: ['WebRTC 1:1 Call', 'Secret Chat', 'Coding Arena'],
  },
  pic2pdf: {
    gradient: 'from-sky-500/20 via-indigo-500/15 to-cyan-400/20',
    icon: FileImage,
    badgeText: 'Client-Side PDF',
    accentText: 'text-sky-700 dark:text-[#00d9f5]',
    mockBars: ['Rotate 90°', 'Page #1..N', 'Zero Upload'],
  },
  radiance: {
    gradient: 'from-rose-400/20 via-amber-300/15 to-pink-400/20',
    icon: CalendarCheck,
    badgeText: 'Booking Engine',
    accentText: 'text-rose-700 dark:text-rose-300',
    mockBars: ['Book Slot', 'Services', 'Netlify Live'],
  },
  pixelplay: {
    gradient: 'from-violet-500/20 via-fuchsia-500/15 to-cyan-400/20',
    icon: Gamepad2,
    badgeText: 'Arcade Hub',
    accentText: 'text-violet-700 dark:text-violet-300',
    mockBars: ['Mini Games', '60fps Loop', 'Responsive'],
  },
  campusmarket: {
    gradient: 'from-teal-500/20 via-emerald-400/15 to-sky-400/20',
    icon: ShoppingBag,
    badgeText: 'Campus P2P',
    accentText: 'text-teal-700 dark:text-teal-300',
    mockBars: ['Sell', 'Rent', 'Donate'],
  },
  playlistpilot: {
    gradient: 'from-blue-500/20 via-amber-400/15 to-sky-500/20',
    icon: Download,
    badgeText: 'Python CLI',
    accentText: 'text-blue-700 dark:text-sky-300',
    mockBars: ['Video Stream', 'Batch Playlist', 'Python'],
  },
  studymate: {
    gradient: 'from-amber-500/20 via-orange-400/15 to-yellow-400/20',
    icon: BookOpen,
    badgeText: 'Java Companion',
    accentText: 'text-amber-700 dark:text-amber-300',
    mockBars: ['Study Plan', 'OOP Core', 'Java'],
  },
  'kbc-code-master': {
    gradient: 'from-indigo-500/20 via-cyan-500/15 to-emerald-400/20',
    icon: Trophy,
    badgeText: 'Quiz Ladder',
    accentText: 'text-indigo-700 dark:text-cyan-300',
    mockBars: ['Lifelines', 'CS Trivia', 'JS Engine'],
  },
};

export function AvatarBadge({ src, alt, fallback = 'N31', className = 'h-12 w-12' }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/15 to-cyan-500/15 font-display font-bold text-emerald-700 dark:text-[#00f5a0] ${className}`}
      >
        {fallback}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`shrink-0 rounded-2xl border border-white/90 object-cover shadow-md ring-1 ring-slate-900/10 dark:border-white/15 dark:ring-white/10 ${className}`}
    />
  );
}

export default function ProjectPreviewArt({ project, compact = false }) {
  const visual = PROJECT_VISUALS[project.id] || {
    gradient: 'from-emerald-500/20 via-cyan-500/15 to-slate-400/20',
    icon: Code2,
    badgeText: project.category,
    accentText: 'text-emerald-700 dark:text-[#00f5a0]',
    mockBars: project.tech.slice(0, 3),
  };

  const Icon = visual.icon;

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-white/85 bg-gradient-to-br ${visual.gradient} shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] dark:border-white/[0.08] dark:shadow-none ${
        compact ? 'p-3.5' : 'p-4 sm:p-5'
      }`}
    >
      {/* Frosted glass specular highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-white/45 blur-2xl dark:bg-white/10"
      />

      {/* Top Mini Window Chrome */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-slate-900/20 dark:bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-slate-900/15 dark:bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-slate-900/10 dark:bg-white/15" />
        </div>
        <span
          className={`truncate rounded-full border border-white/80 bg-white/75 px-2.5 py-0.5 font-mono text-[10px] font-semibold backdrop-blur-md dark:border-white/10 dark:bg-[#0c1116]/75 ${visual.accentText}`}
        >
          {visual.badgeText}
        </span>
      </div>

      {/* Center Emblem + Glass Chips */}
      <div className="relative z-10 mt-3.5 flex items-center gap-3">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/90 bg-white/85 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-[#0c1116]/85 ${visual.accentText}`}
        >
          <Icon className="h-5 w-5" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="truncate font-mono text-[11px] font-semibold text-slate-800 dark:text-slate-100">
            /{project.slug}
          </div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {visual.mockBars.map((bar) => (
              <span
                key={bar}
                className="rounded-md border border-white/80 bg-white/70 px-2 py-0.5 font-mono text-[10px] text-slate-700 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300"
              >
                {bar}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
