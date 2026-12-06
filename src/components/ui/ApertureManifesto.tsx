import { useEffect, useRef } from 'react';
import { PORTFOLIO_ARTWORKS } from '../../data/portraitData';

interface ApertureManifestoProps {
  ecoMode?: boolean;
  onJumpToPart2?: () => void;
}

const QUOTE_WORDS = [
  'Тишина',
  'внутри.',
  'Архитектура',
  'снаружи.',
  'Человек',
  'становится',
  'тем,',
  'что',
  'он',
  'создаёт.',
];

export function ApertureManifesto({ ecoMode = false, onJumpToPart2 }: ApertureManifestoProps) {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (ecoMode || reduced) {
      root.setAttribute('data-static', 'true');
      stage.style.setProperty('--e', '1');
      stage.style.setProperty('--q', '1');
      return;
    }

    root.removeAttribute('data-static');
    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = root.getBoundingClientRect();
      const total = Math.max(1, root.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / total));
      const e = Math.min(1, Math.max(0, progress / 0.55));
      const q = Math.min(1, Math.max(0, (progress - 0.35) / 0.55));
      stage.style.setProperty('--e', e.toFixed(3));
      stage.style.setProperty('--q', q.toFixed(3));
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
  }, [ecoMode]);

  const backdropSrc = PORTFOLIO_ARTWORKS[3].src;

  return (
    <section
      ref={rootRef}
      className="aperture relative my-16 min-h-[145vh] sm:my-24"
      aria-label="Переход между частями досье"
    >
      <div
        ref={stageRef}
        className="aperture__stage sticky top-14 flex h-[calc(100vh-3.5rem)] items-center justify-center overflow-hidden px-4 sm:px-8"
      >
        <div className="relative flex h-[66vh] w-full max-w-6xl items-center justify-center overflow-hidden rounded-3xl border border-[var(--border)]">
          <span className="aperture__lead font-display pointer-events-none absolute left-4 z-20 text-3xl font-black uppercase tracking-tight text-[var(--ink)] sm:left-10 sm:text-6xl">
            ТИШИНА
          </span>
          <span className="aperture__trail font-display pointer-events-none absolute right-4 z-20 text-3xl font-black uppercase tracking-tight text-[var(--ink)] sm:right-10 sm:text-6xl">
            СИСТЕМА
          </span>

          <div className="aperture__media relative z-10 flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#0a0a0d] px-6 text-center text-[#f5f5f7] sm:px-14">
            <img
              src={backdropSrc}
              alt=""
              loading="lazy"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070709]/80 via-[#070709]/65 to-[#070709]/90" />

            <div className="relative z-10 max-w-3xl">
              <p className="font-mono-tech mb-5 text-xs tracking-[0.22em] uppercase text-[#10b981]">
                ЧАСТЬ II // ПРАКТИКА И КУЛЬТУРА (06 — 11)
              </p>

              <p
                className="aperture__caption font-display text-2xl leading-snug font-bold sm:text-4xl md:text-5xl"
                style={{ '--n': QUOTE_WORDS.length } as React.CSSProperties}
              >
                {QUOTE_WORDS.map((word, idx) => (
                  <span
                    key={idx}
                    className="aperture__word mr-[0.28em] inline-block"
                    style={{ '--i': idx } as React.CSSProperties}
                  >
                    {word}
                  </span>
                ))}
              </p>

              {onJumpToPart2 && (
                <div className="aperture__action mt-9">
                  <button
                    type="button"
                    onClick={onJumpToPart2}
                    className="action-btn font-mono-tech inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs uppercase tracking-wider text-white hover:bg-white/20"
                  >
                    Раздел 06 / Деятельность ↓
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
