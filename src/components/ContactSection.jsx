import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { OWNER_PROFILE } from '../data/profile';
import { soundEngine } from '../utils/sound';
import MagneticButton from './MagneticButton';
import SpotlightCard from './SpotlightCard';

const SOCIAL_CARDS = [
  {
    name: 'GitHub',
    handle: '@31-nav',
    description: 'Open-source repos, web apps, and Python/Java utilities',
    href: OWNER_PROFILE.socials.github,
    icon: Github,
    accent: 'text-slate-900 dark:text-white',
  },
  {
    name: 'LinkedIn',
    handle: 'in/31-nav',
    description: 'Startup collaborations, engineering roles & network',
    href: OWNER_PROFILE.socials.linkedin,
    icon: Linkedin,
    accent: 'text-sky-600 dark:text-sky-400',
  },
  {
    name: 'Instagram',
    handle: '@navneet_singh.31',
    description: 'Behind-the-scenes builder logs & updates',
    href: OWNER_PROFILE.socials.instagram,
    icon: Instagram,
    accent: 'text-pink-600 dark:text-pink-400',
  },
];

export default function ContactSection({ onCopyEmail, emailCopied }) {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleComposeMailto = (e) => {
    e.preventDefault();
    soundEngine.playConfirm();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Collab / Inquiry from ${name.trim() || 'Visitor'}`
    );
    const mailBody = encodeURIComponent(
      `${message.trim() || 'Hey Navneet, I checked out Nav.31 and would love to connect!'}\n\n— ${
        name.trim() || 'Portfolio Visitor'
      }`
    );
    window.location.href = `mailto:${OWNER_PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="mb-8 sm:mb-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/25 bg-white/75 px-3 py-1 font-mono text-[11px] font-semibold text-sky-700 shadow-sm backdrop-blur-md dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-[#00d9f5]">
          04 // ESTABLISH UPLINK
        </span>
        <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Let&apos;s Build Something Real
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          Have a startup idea, engineering challenge, or collaboration in mind? Reach out directly
          or copy my email in one click.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Direct Email + Social Cards */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.35 }}
          className="space-y-4 lg:col-span-5"
        >
          <SpotlightCard className="p-5 sm:p-6">
            <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
              <Mail className="h-3.5 w-3.5 text-emerald-600 dark:text-[#00f5a0]" />
              DIRECT EMAIL
            </div>
            <div className="mt-2 break-all font-mono text-base font-semibold text-slate-900 dark:text-white sm:text-lg">
              {OWNER_PROFILE.email}
            </div>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <MagneticButton
                onClick={onCopyEmail}
                className="min-h-[40px] rounded-xl bg-slate-900 px-4 py-2 font-mono text-xs font-semibold text-white shadow-sm dark:bg-[#00f5a0] dark:text-[#06080a]"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Email
                  </>
                )}
              </MagneticButton>
              <MagneticButton
                href={`mailto:${OWNER_PROFILE.email}`}
                className="min-h-[40px] rounded-xl border border-slate-900/12 bg-white/85 px-4 py-2 font-mono text-xs font-semibold text-slate-800 dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-slate-200"
              >
                Open Mail App
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
          </SpotlightCard>

          <div className="space-y-3">
            {SOCIAL_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <a
                  key={card.name}
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEngine.playClick()}
                  className="block"
                >
                  <SpotlightCard
                    tilt={false}
                    className="p-4 hover:ring-1 hover:ring-emerald-500/40"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3.5">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/90 bg-white/85 shadow-sm ring-1 ring-slate-900/[0.06] dark:border-white/[0.08] dark:bg-white/[0.04] dark:ring-0 ${card.accent}`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                              {card.name}
                            </span>
                            <span className="truncate font-mono text-xs font-medium text-emerald-700 dark:text-[#00f5a0]">
                              {card.handle}
                            </span>
                          </div>
                          <p className="truncate text-xs text-slate-600 dark:text-slate-400">
                            {card.description}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </SpotlightCard>
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* Interactive Message Composer */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="lg:col-span-7"
        >
          <SpotlightCard tilt={false} className="h-full p-5 sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                  Quick Dispatch Composer
                </h3>
                <p className="mt-1 break-all font-mono text-xs text-slate-500 dark:text-slate-400">
                  Launches your email client pre-addressed to {OWNER_PROFILE.email}
                </p>
              </div>
              <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-700 dark:text-[#00f5a0]">
                READY
              </span>
            </div>

            <form onSubmit={handleComposeMailto} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs text-slate-600 dark:text-slate-400"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex / Founder"
                    className="w-full rounded-xl border border-slate-900/10 bg-white/85 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-emerald-500 dark:border-white/[0.1] dark:bg-[#06080a]/80 dark:text-white dark:placeholder-slate-500 dark:focus:border-[#00f5a0]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono text-xs text-slate-600 dark:text-slate-400"
                  >
                    Topic / Project
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Startup MVP / WebRTC / Dev Collab"
                    className="w-full rounded-xl border border-slate-900/10 bg-white/85 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-emerald-500 dark:border-white/[0.1] dark:bg-[#06080a]/80 dark:text-white dark:placeholder-slate-500 dark:focus:border-[#00f5a0]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs text-slate-600 dark:text-slate-400"
                >
                  Brief / Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me what we're building..."
                  className="w-full resize-none rounded-xl border border-slate-900/10 bg-white/85 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-emerald-500 dark:border-white/[0.1] dark:bg-[#06080a]/80 dark:text-white dark:placeholder-slate-500 dark:focus:border-[#00f5a0]"
                />
              </div>

              <div className="flex flex-col-reverse items-stretch justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                <span className="text-center font-mono text-[11px] text-slate-500 dark:text-slate-400 sm:text-left">
                  Zero tracking • Direct mailto dispatch
                </span>
                <MagneticButton
                  type="submit"
                  className="min-h-[42px] rounded-xl bg-gradient-to-r from-emerald-500 to-sky-500 px-5 py-2.5 font-mono text-xs font-bold text-white shadow-md dark:from-[#00f5a0] dark:to-[#00d9f5] dark:text-[#06080a]"
                >
                  <Send className="h-3.5 w-3.5" />
                  Send Dispatch
                </MagneticButton>
              </div>
            </form>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
