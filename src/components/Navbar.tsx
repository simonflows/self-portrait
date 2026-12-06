import { Menu, Moon, Sun, X, Zap } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CHAPTERS } from '../data/portraitData';
import { LedBadge } from './ui/LedBadge';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  ecoMode: boolean;
  onToggleEco: () => void;
  activeSectionId: string;
  onNavigate: (id: string | null) => void;
}

export function Navbar({
  theme,
  onToggleTheme,
  ecoMode,
  onToggleEco,
  activeSectionId,
  onNavigate,
}: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          {/* Left */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate(null)}
              className="font-mono-tech cursor-pointer text-xs font-semibold tracking-wider text-[var(--ink)] hover:text-[var(--accent)]"
            >
              <span className="sm:hidden">СМ // 2026</span>
              <span className="hidden sm:inline">СЕМЁН МЕЛЬНИКОВ</span>
            </button>
            <LedBadge text="2026" className="hidden sm:inline-flex" />
          </div>

          {/* Center: Unified single-page index 01..04 · ПСИХО · 05..11 */}
          <nav
            aria-label="Навигация по разделам"
            className="sibling-focus-nav hidden items-center lg:flex"
          >
            {CHAPTERS.slice(0, 4).map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => onNavigate(ch.id)}
                title={`${ch.num} — ${ch.concept}`}
                className={`font-mono-tech cursor-pointer px-1.5 py-2 text-xs transition-colors ${
                  activeSectionId === ch.id
                    ? 'font-bold text-[var(--accent)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {ch.num}
              </button>
            ))}

            <button
              type="button"
              onClick={() => onNavigate('psychology')}
              title="Психопрофиль: MBTI, Big Five, Карта Айзенка"
              className={`font-mono-tech mx-1 cursor-pointer rounded-md px-2 py-1 text-[11px] font-semibold tracking-wider transition-colors ${
                activeSectionId === 'psychology'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'border border-[var(--accent)]/35 bg-[var(--accent-soft)] text-[var(--accent)]'
              }`}
            >
              ПСИХО
            </button>

            {CHAPTERS.slice(4).map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => onNavigate(ch.id)}
                title={`${ch.num} — ${ch.concept}`}
                className={`font-mono-tech cursor-pointer px-1.5 py-2 text-xs transition-colors ${
                  activeSectionId === ch.id
                    ? 'font-bold text-[var(--accent)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {ch.num}
              </button>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => onNavigate('psychology')}
              className="action-btn font-mono-tech inline-flex h-8 cursor-pointer items-center rounded-lg border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-2.5 text-[11px] font-semibold text-[var(--accent)] lg:hidden"
            >
              Психо
            </button>

            <button
              type="button"
              onClick={onToggleEco}
              aria-pressed={ecoMode}
              title={ecoMode ? 'Эко-режим включён' : 'Включить эко-режим'}
              className={`action-btn font-mono-tech inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border px-2.5 text-[11px] font-medium ${
                ecoMode
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              <Zap className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Эко</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'light' ? 'Включить тёмную тему' : 'Включить светлую тему'}
              className="action-btn inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--border-strong)]"
            >
              {theme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Открыть оглавление"
              className="action-btn inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Ultra-thin scroll progress bar */}
        <div
          ref={progressRef}
          aria-hidden="true"
          className="h-[2px] w-full origin-left bg-[var(--accent)]"
          style={{ transform: 'scaleX(0)' }}
        />
      </header>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/55"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="drawer-panel fixed top-0 right-0 bottom-0 flex w-72 max-w-[85vw] flex-col border-l border-[var(--border)] bg-[var(--surface-solid)] p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[var(--border)] pb-3">
              <span className="font-mono-tech text-xs font-bold uppercase tracking-wider">
                Разделы лендинга
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Закрыть меню"
                className="rounded-lg p-1 text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-1 overflow-y-auto">
              {CHAPTERS.slice(0, 4).map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    onNavigate(ch.id);
                    setDrawerOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-baseline gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm ${
                    activeSectionId === ch.id
                      ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                      : 'text-[var(--ink)] hover:bg-[var(--surface-muted)]'
                  }`}
                >
                  <span className="font-mono-tech text-xs opacity-70">{ch.num}</span>
                  <span>{ch.concept}</span>
                </button>
              ))}

              <button
                type="button"
                onClick={() => {
                  onNavigate('psychology');
                  setDrawerOpen(false);
                }}
                className="my-1.5 flex w-full cursor-pointer items-center justify-between rounded-lg border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-3 py-2 text-left text-sm font-semibold text-[var(--accent)]"
              >
                <span>Психопрофиль</span>
                <span className="font-mono-tech text-xs">MBTI · Big5</span>
              </button>

              {CHAPTERS.slice(4).map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    onNavigate(ch.id);
                    setDrawerOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-baseline gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm ${
                    activeSectionId === ch.id
                      ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                      : 'text-[var(--ink)] hover:bg-[var(--surface-muted)]'
                  }`}
                >
                  <span className="font-mono-tech text-xs opacity-70">{ch.num}</span>
                  <span>{ch.concept}</span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
