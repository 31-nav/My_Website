import { Terminal } from 'lucide-react';
import { OWNER_PROFILE } from '../data/profile';

export default function Footer() {
  return (
    <footer className="border-t border-white/80 bg-white/65 py-7 backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#06080a]/80">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <div className="flex items-center gap-2 font-mono text-xs text-slate-600 dark:text-slate-400">
          <Terminal className="h-4 w-4 shrink-0 text-emerald-600 dark:text-[#00f5a0]" />
          <span>
            <strong className="text-slate-900 dark:text-white">{OWNER_PROFILE.brand}</strong> •{' '}
            {OWNER_PROFILE.fullName} ({OWNER_PROFILE.handle})
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-xs text-slate-500 dark:text-slate-400">
          <a
            href={OWNER_PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-700 dark:hover:text-[#00f5a0]"
          >
            GitHub
          </a>
          <a
            href={OWNER_PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-700 dark:hover:text-[#00f5a0]"
          >
            LinkedIn
          </a>
          <a
            href={OWNER_PROFILE.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-700 dark:hover:text-[#00f5a0]"
          >
            Instagram
          </a>
          <a
            href={`mailto:${OWNER_PROFILE.email}`}
            className="hover:text-emerald-700 dark:hover:text-[#00f5a0]"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
