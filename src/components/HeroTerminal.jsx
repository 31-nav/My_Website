import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Sparkles, Terminal as TerminalIcon } from 'lucide-react';
import { OWNER_PROFILE, TECH_STACK_CATEGORIES } from '../data/profile';
import { CURATED_PROJECTS } from '../data/projects';
import { soundEngine } from '../utils/sound';

const QUICK_COMMANDS = ['help', 'whoami', 'skills', 'projects', 'open codeboy', 'matrix'];

const KNOWN_COMMANDS = [
  'help',
  'whoami',
  'skills',
  'projects',
  'open codeboy',
  'open pic2pdf',
  'open radiance',
  'open pixelplay',
  'contact',
  'matrix',
  'clear',
];

function getLiveIST() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'medium',
    }).format(new Date());
  } catch {
    return 'Asia/Kolkata (UTC+05:30)';
  }
}

export default function HeroTerminal({
  matrixIntense,
  onToggleMatrix,
  onSelectProject,
}) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    {
      id: 'boot-1',
      type: 'system',
      text: 'Nav.31 Interactive Command Deck initialized.',
    },
    {
      id: 'boot-2',
      type: 'system',
      text: 'Type "help" or tap a chip below to inspect profile, stack, or launch builds.',
    },
  ]);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const appendEntries = (entries) => {
    setHistory((prev) => [
      ...prev,
      ...entries.map((entry, idx) => ({
        ...entry,
        id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      })),
    ]);
  };

  const runCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    soundEngine.playConfirm();
    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIndex(-1);

    const cmd = trimmed.toLowerCase();

    if (cmd === 'clear') {
      setHistory([
        {
          id: `cleared-${Date.now()}`,
          type: 'system',
          text: 'Terminal buffer cleared. Type "help" for available commands.',
        },
      ]);
      return;
    }

    const promptEntry = { type: 'command', text: trimmed };

    if (cmd === 'help') {
      appendEntries([
        promptEntry,
        {
          type: 'output',
          title: 'AVAILABLE COMMANDS',
          lines: [
            'help           — List all terminal commands',
            'whoami         — Navneet Singh bio & live IST clock',
            'skills         — Core languages, frameworks & databases',
            'projects       — Top builds with clickable launch links',
            'open <name>    — Launch build (e.g. open codeboy, open pic2pdf)',
            'contact        — Email & verified social channels',
            'matrix         — Toggle Matrix rain overdrive mode',
            'clear          — Clear terminal output',
          ],
        },
      ]);
      return;
    }

    if (cmd === 'whoami') {
      appendEntries([
        promptEntry,
        {
          type: 'output',
          title: `${OWNER_PROFILE.fullName} (${OWNER_PROFILE.handle}) • ${OWNER_PROFILE.brand}`,
          lines: [
            `Role      : ${OWNER_PROFILE.headline}`,
            `Origin    : ${OWNER_PROFILE.location}`,
            `Base/Edu  : ${OWNER_PROFILE.currentBase} (${OWNER_PROFILE.education})`,
            `Local IST : ${getLiveIST()} (${OWNER_PROFILE.utcOffset})`,
            `Bio       : ${OWNER_PROFILE.bio}`,
          ],
        },
      ]);
      return;
    }

    if (cmd === 'skills') {
      const groups = TECH_STACK_CATEGORIES.filter((c) => c.items).map(
        (cat) => `${cat.label}: ${cat.items.map((i) => i.name).join(', ')}`
      );
      appendEntries([
        promptEntry,
        {
          type: 'output',
          title: 'VERIFIED TECH STACK',
          lines: groups,
        },
      ]);
      return;
    }

    if (cmd === 'projects') {
      appendEntries([
        promptEntry,
        {
          type: 'projects',
          title: 'FEATURED BUILDS (tap any project to inspect)',
          items: CURATED_PROJECTS,
        },
      ]);
      return;
    }

    if (cmd === 'contact') {
      appendEntries([
        promptEntry,
        {
          type: 'links',
          title: 'DIRECT CHANNELS',
          items: [
            { label: 'Email', text: OWNER_PROFILE.email, href: `mailto:${OWNER_PROFILE.email}` },
            { label: 'GitHub', text: 'github.com/31-nav', href: OWNER_PROFILE.socials.github },
            { label: 'LinkedIn', text: 'linkedin.com/in/31-nav', href: OWNER_PROFILE.socials.linkedin },
            { label: 'Instagram', text: '@navneet_singh.31', href: OWNER_PROFILE.socials.instagram },
          ],
        },
      ]);
      return;
    }

    if (cmd === 'matrix') {
      const nextState = !matrixIntense;
      onToggleMatrix();
      appendEntries([
        promptEntry,
        {
          type: 'accent',
          text: nextState
            ? '>> Matrix rain overdrive ENGAGED. Welcome to the grid.'
            : '>> Matrix rain overdrive disengaged. Returning to glass mode.',
        },
      ]);
      return;
    }

    if (cmd.startsWith('open ')) {
      const target = cmd.replace(/^open\s+/, '').trim();
      const match = CURATED_PROJECTS.find(
        (p) =>
          p.slug.toLowerCase().includes(target) ||
          p.title.toLowerCase().includes(target) ||
          p.id.toLowerCase() === target
      );

      if (match) {
        const urlToOpen = match.liveUrl || match.repoUrl;
        if (urlToOpen) {
          window.open(urlToOpen, '_blank', 'noopener,noreferrer');
        }
        appendEntries([
          promptEntry,
          {
            type: 'accent',
            text: `>> Launching ${match.title} -> ${urlToOpen}`,
          },
        ]);
        if (onSelectProject) {
          onSelectProject(match);
        }
      } else {
        appendEntries([
          promptEntry,
          {
            type: 'error',
            text: `Build "${target}" not found. Try: open codeboy, open pic2pdf, open radiance, open pixelplay.`,
          },
        ]);
      }
      return;
    }

    appendEntries([
      promptEntry,
      {
        type: 'error',
        text: `Command not recognized: "${trimmed}". Type "help" to see valid commands.`,
      },
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const found = KNOWN_COMMANDS.find((c) => c.startsWith(val));
      if (found) setInput(found);
    } else {
      soundEngine.playKey();
    }
  };

  return (
    /* Luminous White Frosted Outer Glass Bezel framing the Smoked Glass Terminal */
    <div className="glass-surface rounded-[22px] p-1.5 sm:p-2">
      <div
        onClick={() => inputRef.current?.focus()}
        className="relative flex flex-col overflow-hidden rounded-2xl border border-slate-800/40 bg-[#0b1118]/[0.94] text-slate-100 shadow-inner backdrop-blur-2xl dark:border-white/[0.1] dark:bg-[#080c10]"
      >
        {/* Terminal Window Bar */}
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-white/[0.04] px-3.5 py-2.5 sm:px-4">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-rose-400/90" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-300/90" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#00f5a0]/90" />
            <span className="ml-1.5 flex truncate items-center gap-1.5 font-mono text-[11px] text-slate-300 sm:text-xs">
              <TerminalIcon className="h-3.5 w-3.5 shrink-0 text-[#00f5a0]" />
              nav31@dev:~
            </span>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#00f5a0]/35 bg-[#00f5a0]/10 px-2 py-0.5 font-mono text-[10px] text-[#00f5a0]">
            <Sparkles className="h-2.5 w-2.5" />
            live shell
          </span>
        </div>

        {/* Quick Command Chips — horizontally scrollable on small mobile, wrapped on larger */}
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-b border-white/[0.06] bg-white/[0.02] px-3 py-2 sm:flex-wrap">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                runCommand(cmd);
              }}
              className="shrink-0 rounded-lg border border-white/[0.1] bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-slate-200 transition-colors hover:border-[#00f5a0]/55 hover:bg-[#00f5a0]/15 hover:text-[#00f5a0]"
            >
              $ {cmd}
            </button>
          ))}
        </div>

        {/* Terminal Output */}
        <div
          ref={scrollRef}
          className="flex-1 space-y-2.5 overflow-y-auto px-3.5 py-3 font-mono text-[11px] leading-relaxed min-h-[210px] max-h-[270px] sm:px-4 sm:text-xs sm:min-h-[250px] sm:max-h-[320px]"
        >
          {history.map((item) => {
            if (item.type === 'system') {
              return (
                <div key={item.id} className="break-words text-slate-400">
                  <span className="text-[#00d9f5]">[sys]</span> {item.text}
                </div>
              );
            }

            if (item.type === 'command') {
              return (
                <div key={item.id} className="break-words pt-1 text-slate-100">
                  <span className="text-[#00f5a0]">nav31@dev:~$</span> {item.text}
                </div>
              );
            }

            if (item.type === 'accent') {
              return (
                <div key={item.id} className="break-words text-[#00f5a0]">
                  {item.text}
                </div>
              );
            }

            if (item.type === 'error') {
              return (
                <div key={item.id} className="break-words text-rose-400">
                  {item.text}
                </div>
              );
            }

            if (item.type === 'output') {
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-2.5"
                >
                  <div className="mb-1 text-[11px] font-semibold text-[#00d9f5]">
                    {item.title}
                  </div>
                  {item.lines.map((line, i) => (
                    <div key={i} className="break-words text-slate-200 whitespace-pre-wrap">
                      {line}
                    </div>
                  ))}
                </div>
              );
            }

            if (item.type === 'projects') {
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-2.5 space-y-1.5"
                >
                  <div className="text-[11px] font-semibold text-[#00d9f5]">
                    {item.title}
                  </div>
                  {item.items.map((proj) => (
                    <div
                      key={proj.id}
                      className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.05] pb-1 last:border-none last:pb-0"
                    >
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProject?.(proj);
                        }}
                        className="text-left font-semibold text-[#00f5a0] hover:underline"
                      >
                        {proj.title}
                      </button>
                      <div className="flex items-center gap-2.5 text-[11px]">
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-cyan-300 hover:underline"
                          >
                            Live <ExternalLink className="h-2.5 w-2.5" />
                          </a>
                        )}
                        <a
                          href={proj.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-slate-400 hover:text-white hover:underline"
                        >
                          GitHub <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              );
            }

            if (item.type === 'links') {
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-2.5 space-y-1"
                >
                  <div className="text-[11px] font-semibold text-[#00d9f5]">
                    {item.title}
                  </div>
                  {item.items.map((link) => (
                    <div key={link.label} className="flex flex-wrap items-center gap-1.5">
                      <span className="w-20 shrink-0 text-slate-400">{link.label}:</span>
                      <a
                        href={link.href}
                        target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 break-all text-[#00f5a0] hover:underline"
                      >
                        {link.text}
                        <ExternalLink className="h-2.5 w-2.5 shrink-0" />
                      </a>
                    </div>
                  ))}
                </div>
              );
            }

            return null;
          })}
        </div>

        {/* Terminal Input Form */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 font-mono text-[11px] sm:px-4 sm:text-xs"
        >
          <label htmlFor="hero-terminal-input" className="shrink-0 text-[#00f5a0]">
            nav31@dev:~$
          </label>
          <input
            ref={inputRef}
            id="hero-terminal-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="help, projects, open codeboy..."
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 w-full bg-transparent text-slate-100 placeholder-slate-500 outline-none"
          />
        </form>
      </div>
    </div>
  );
}
