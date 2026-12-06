import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_STATS } from '../data/portraitData';
import { ActionButton } from './ui/ActionButton';
import { AnimatedCounter } from './ui/AnimatedCounter';
import { Reveal } from './ui/Reveal';
import { SkewCard } from './ui/SkewCard';
import { TechText } from './ui/TechText';

interface HeroProps {
  ecoMode: boolean;
  onStartDossier: () => void;
  onJumpToPsychology: () => void;
}

export function Hero({ ecoMode, onStartDossier, onJumpToPsychology }: HeroProps) {
  return (
    <section className="relative pt-24 pb-12 sm:pt-32 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-4 sm:py-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono-tech inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[var(--ink-muted)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              ЧЕЛЯБИНСК · МИДиС · ДИЗАЙН, КОД &amp; ЗВУК
            </span>

            <span className="font-mono-tech text-xs tracking-wider uppercase text-[var(--ink-muted)]">
              ОБЩЕСТВОВЕДЧЕСКИЙ АВТОПОРТРЕТ // 2026
            </span>
          </div>

          <TechText text="СЕМЁН МЕЛЬНИКОВ" ecoMode={ecoMode} />

          <div className="mt-8 flex flex-col justify-between gap-6 border-t border-[var(--border)] pt-7 lg:flex-row lg:items-end">
            <p className="max-w-2xl text-xl leading-snug font-medium text-[var(--ink)] sm:text-3xl">
              Личность в системе координат мира: цифровой дизайн, музыкальный продакшн, инженерия и структурная психология.
            </p>

            {/* Clean single-row aligned action bar */}
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <ActionButton text="Открыть досье" onClick={onStartDossier} />

              <button
                type="button"
                onClick={onJumpToPsychology}
                className="action-btn inline-flex h-12 shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-4 text-sm font-semibold whitespace-nowrap text-[var(--accent)] hover:border-[var(--accent)]"
              >
                <span>Психопрофиль</span>
                <ArrowDown className="h-4 w-4" />
              </button>

              <a
                href="https://simonflows.github.io/"
                target="_blank"
                rel="noreferrer"
                className="action-btn inline-flex h-12 shrink-0 items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-medium whitespace-nowrap text-[var(--ink)] backdrop-blur-sm hover:border-[var(--border-strong)]"
              >
                <span>Портфолио</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" />
              </a>
            </div>
          </div>
        </div>

        {/* Staggered 4-card craft bar */}
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {HERO_STATS.map((stat, idx) => (
            <Reveal key={stat.label} delayMs={idx * 75} instant>
              <SkewCard
                ecoMode={ecoMode}
                className="h-full bg-[var(--surface)] p-5 backdrop-blur-md sm:p-6"
              >
                <div className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                  {stat.label}
                </div>
                <div className="mt-2.5 text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    ecoMode={ecoMode}
                  />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                  {stat.note}
                </p>
              </SkewCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
