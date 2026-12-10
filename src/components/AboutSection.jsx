import { motion } from 'framer-motion';
import { Clock, Coffee, GraduationCap, MapPin, Rocket, Terminal, Zap } from 'lucide-react';
import { OWNER_PROFILE } from '../data/profile';
import { useISTClock } from './Navbar';
import { AvatarBadge } from './ProjectPreviewArt';
import SpotlightCard from './SpotlightCard';

export default function AboutSection() {
  const istTime = useISTClock();

  return (
    <section id="about" className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="mb-8 sm:mb-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-white/75 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700 shadow-sm backdrop-blur-md dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-[#00f5a0]">
          03 // OPERATOR DOSSIER
        </span>
        <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Builder Mindset &amp; Telemetry
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Main Bio Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-7"
        >
          <SpotlightCard className="h-full p-5 sm:p-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-3.5">
                <AvatarBadge
                  src={OWNER_PROFILE.avatarUrl}
                  alt={OWNER_PROFILE.fullName}
                  className="h-14 w-14 sm:h-16 sm:w-16"
                />
                <div className="min-w-0">
                  <h3 className="truncate font-display text-xl font-bold text-slate-900 dark:text-white">
                    {OWNER_PROFILE.fullName}
                  </h3>
                  <p className="truncate font-mono text-xs font-medium text-emerald-700 dark:text-[#00f5a0]">
                    {OWNER_PROFILE.handle} • Founder / Builder at {OWNER_PROFILE.brand}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    <GraduationCap className="h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-[#00d9f5]" />
                    <span className="truncate">{OWNER_PROFILE.education}</span>
                  </p>
                </div>
              </div>
              <span className="self-start rounded-full border border-sky-500/25 bg-sky-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-sky-700 dark:text-[#00d9f5] sm:self-auto">
                0 → 1 Execution
              </span>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
              {OWNER_PROFILE.bio}
            </p>

            {/* Fun Fact Callout */}
            <div className="mt-6 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] p-4 dark:border-[#00f5a0]/25 dark:bg-[#00f5a0]/[0.06]">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-[#00f5a0]">
                <Coffee className="h-3.5 w-3.5 shrink-0" />
                Midnight Launchpad Protocol
              </div>
              <p className="mt-2 font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-200 sm:text-sm">
                &ldquo;{OWNER_PROFILE.funFact}&rdquo;
              </p>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Right Telemetry Stack */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="flex flex-col gap-5 lg:col-span-5"
        >
          {/* Location & Live Clock */}
          <SpotlightCard spotlightColor="rgba(2, 132, 199, 0.14)" className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-[#00f5a0]" />
                Base Coordinates
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-[#00f5a0]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-[#00f5a0]" />
                ONLINE
              </span>
            </div>
            <div className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
              {OWNER_PROFILE.location}
            </div>
            <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
              Currently building from {OWNER_PROFILE.currentBase}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-900/[0.07] bg-white/75 px-3.5 py-3 font-mono dark:border-white/[0.08] dark:bg-white/[0.03]">
              <span className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                <Clock className="h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-[#00d9f5]" />
                Asia/Kolkata ({OWNER_PROFILE.utcOffset})
              </span>
              <span className="text-sm font-bold tabular-nums text-slate-900 dark:text-[#00f5a0]">
                {istTime || '00:00:00'}
              </span>
            </div>
          </SpotlightCard>

          {/* Engineering Pillars */}
          <SpotlightCard className="flex-1 p-5 sm:p-6">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              How I Ship
            </h3>
            <div className="mt-4 space-y-3.5">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-[#00f5a0]">
                  <Rocket className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                    Idea-to-Deployment Velocity
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Rapid prototyping with Vite, React, and Tailwind paired with clean production
                    deploys on Vercel and Netlify.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-500/10 text-sky-700 dark:text-[#00d9f5]">
                  <Zap className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                    Real-Time &amp; Peer-to-Peer Systems
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    WebRTC voice/video pipelines, Firebase Firestore sync, and Cloud Messaging push
                    notifications.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900/[0.06] text-slate-700 dark:bg-white/10 dark:text-slate-200">
                  <Terminal className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                    Core Algorithms &amp; Utilities
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Strong foundations in C, C++, Python, Java, MongoDB, and MySQL for solving
                    practical problems end-to-end.
                  </p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
