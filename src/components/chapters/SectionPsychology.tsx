import { useEffect, useRef, useState } from 'react';
import { BrainCircuit, Compass } from 'lucide-react';
import {
  BIG_FIVE_FACTORS,
  EYSENCK_QUADRANTS,
  MBTI_PROFILE,
  PSYCH_TRAITS,
} from '../../data/portraitData';
import { FluidTabs } from '../ui/FluidTabs';
import { FocusBlurText } from '../ui/FocusBlurText';
import { Reveal } from '../ui/Reveal';
import { SkewCard } from '../ui/SkewCard';

interface SectionPsychologyProps {
  ecoMode: boolean;
}

export function SectionPsychology({ ecoMode }: SectionPsychologyProps) {
  const [selectedFactorId, setSelectedFactorId] = useState(BIG_FIVE_FACTORS[0].id);
  const [selectedQuadrantId, setSelectedQuadrantId] = useState<
    'phlegmatic' | 'melancholic' | 'choleric' | 'sanguine'
  >('phlegmatic');

  const lineRef = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const node = lineRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  const selectedFactor =
    BIG_FIVE_FACTORS.find((f) => f.id === selectedFactorId) ?? BIG_FIVE_FACTORS[0];
  const selectedQuadrant =
    EYSENCK_QUADRANTS.find((q) => q.id === selectedQuadrantId) ?? EYSENCK_QUADRANTS[0];

  return (
    <section id="psychology" className="scroll-mt-24">
      {/* Section Header */}
      <div className="mb-10 pb-6">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className="font-mono-tech inline-flex items-center gap-2 rounded-lg bg-[var(--ink)] px-3 py-1 text-xs font-semibold text-[var(--bg)]">
            <BrainCircuit className="h-3.5 w-3.5" />
            ПСИХОПРОФИЛЬ
          </span>
          <span className="font-mono-tech rounded-lg border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)]">
            MBTI · Big Five · Карта Айзенка
          </span>
        </div>

        <h2 className="font-display text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-6xl">
          <FocusBlurText text="Архитектура психики и когнитивный синтез" />
        </h2>

        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[var(--ink-muted)] sm:text-xl">
          Перекрёстный разбор личности по трём независимым моделям: баланс интуиции и логики (INFP × INTJ), пятифакторный профиль и 2D-карта темперамента.
        </p>

        <div
          ref={lineRef}
          data-visible={drawn}
          className="draw-line mt-7 h-px w-full bg-[var(--border-strong)]"
        />
      </div>

      {/* 1. MBTI Synthesis */}
      <Reveal delayMs={40}>
        <div className="dossier-card mb-6 rounded-2xl bg-[var(--surface)] p-6 backdrop-blur-md sm:p-8">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--border)] pb-5">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
                Когнитивный профиль // {MBTI_PROFILE.ratio}
              </span>
              <h3 className="font-display mt-1 text-2xl font-bold text-[var(--ink)] sm:text-3xl">
                {MBTI_PROFILE.code}
              </h3>
              <p className="mt-2 text-base text-[var(--ink-muted)] sm:text-lg">
                {MBTI_PROFILE.headline}
              </p>
            </div>
          </div>

          <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MBTI_PROFILE.axes.map((ax) => (
              <div
                key={ax.label}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/70 p-4"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[var(--ink)]">{ax.label}</span>
                  <span className="font-mono-tech text-xs font-bold text-[var(--accent)]">
                    {ax.score}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)]"
                    style={{ width: `${ax.score}%` }}
                  />
                </div>
                <div className="font-mono-tech mt-2.5 flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
                  <span>{ax.left}</span>
                  <span>{ax.note}</span>
                  <span>{ax.right}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {MBTI_PROFILE.poles.map((pole) => (
              <div
                key={pole.name}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-5"
              >
                <h4 className="font-display text-lg font-bold text-[var(--ink)] sm:text-xl">
                  {pole.name}
                </h4>
                <ul className="mt-3 space-y-2 text-base leading-relaxed text-[var(--ink-muted)]">
                  {pole.points.map((pt) => (
                    <li key={pt}>• {pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* 2. Big Five + 3. Eysenck 2D Map */}
      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Reveal delayMs={80} className="lg:col-span-7">
          <div className="dossier-card h-full rounded-2xl bg-[var(--surface)] p-6 backdrop-blur-md sm:p-7">
            <div className="mb-5 flex flex-col gap-3 border-b border-[var(--border)] pb-5">
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
                Пятифакторная модель // Big Five (IPIP-NEO)
              </span>
              <FluidTabs
                ariaLabel="Шкалы Big Five"
                activeId={selectedFactorId}
                onChange={setSelectedFactorId}
                tabs={BIG_FIVE_FACTORS.map((f) => ({
                  id: f.id,
                  label: `${f.name.split(' ')[0]} ${f.score}%`,
                }))}
              />
            </div>

            <div className="mb-6">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl font-bold text-[var(--ink)] sm:text-3xl">
                  {selectedFactor.name}
                </h3>
                <span className="font-mono-tech text-2xl font-extrabold text-[var(--accent)] sm:text-3xl">
                  {selectedFactor.score}%
                </span>
              </div>
              <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
                {selectedFactor.summary}
              </p>
            </div>

            <div className="space-y-4">
              {selectedFactor.facets.map((facet) => (
                <div key={facet.name}>
                  <div className="mb-1.5 flex items-center justify-between text-sm sm:text-base">
                    <span className="font-medium text-[var(--ink)]">{facet.name}</span>
                    <span className="font-mono-tech font-semibold text-[var(--ink)]">
                      {facet.value}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-300 ease-out"
                      style={{ width: `${facet.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Interactive Eysenck 2D Quadrant Map */}
        <Reveal delayMs={140} className="lg:col-span-5">
          <div className="dossier-card flex h-full flex-col justify-between rounded-2xl bg-[var(--surface)] p-6 backdrop-blur-md sm:p-7">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
                2D-карта темперамента // Айзенк (EPQ-RS)
              </span>
              <h3 className="font-display mt-1 text-2xl font-bold text-[var(--ink)]">
                Флегматик · 6/24 × 6/24
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[var(--ink-muted)]">
                Нажмите на любой сектор графика, чтобы сравнить динамику нервной системы.
              </p>
            </div>

            <div className="my-5 rounded-xl border border-[var(--border)] bg-[var(--bg)]/75 p-4">
              <svg
                viewBox="0 0 260 220"
                className="mx-auto h-auto w-full max-w-[270px]"
                role="img"
                aria-label="Интерактивный квадрант темперамента по Айзенку"
              >
                {/* Interactive Quadrant Rects */}
                <rect
                  x="20"
                  y="16"
                  width="110"
                  height="94"
                  rx="6"
                  className="cursor-pointer transition-opacity"
                  fill={selectedQuadrantId === 'melancholic' ? 'var(--accent-soft)' : 'transparent'}
                  onClick={() => setSelectedQuadrantId('melancholic')}
                />
                <rect
                  x="130"
                  y="16"
                  width="110"
                  height="94"
                  rx="6"
                  className="cursor-pointer transition-opacity"
                  fill={selectedQuadrantId === 'choleric' ? 'var(--accent-soft)' : 'transparent'}
                  onClick={() => setSelectedQuadrantId('choleric')}
                />
                <rect
                  x="20"
                  y="110"
                  width="110"
                  height="94"
                  rx="6"
                  className="cursor-pointer transition-opacity"
                  fill={selectedQuadrantId === 'phlegmatic' ? 'var(--accent-soft)' : 'transparent'}
                  onClick={() => setSelectedQuadrantId('phlegmatic')}
                />
                <rect
                  x="130"
                  y="110"
                  width="110"
                  height="94"
                  rx="6"
                  className="cursor-pointer transition-opacity"
                  fill={selectedQuadrantId === 'sanguine' ? 'var(--accent-soft)' : 'transparent'}
                  onClick={() => setSelectedQuadrantId('sanguine')}
                />

                {/* Axes */}
                <line x1="130" y1="16" x2="130" y2="204" stroke="var(--border-strong)" strokeWidth="1.5" />
                <line x1="20" y1="110" x2="240" y2="110" stroke="var(--border-strong)" strokeWidth="1.5" />

                {/* Labels */}
                <text
                  x="75"
                  y="42"
                  textAnchor="middle"
                  fill={selectedQuadrantId === 'melancholic' ? 'var(--accent)' : 'var(--ink-muted)'}
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="JetBrains Mono"
                  className="pointer-events-none"
                >
                  МЕЛАНХОЛИК
                </text>
                <text
                  x="185"
                  y="42"
                  textAnchor="middle"
                  fill={selectedQuadrantId === 'choleric' ? 'var(--accent)' : 'var(--ink-muted)'}
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="JetBrains Mono"
                  className="pointer-events-none"
                >
                  ХОЛЕРИК
                </text>
                <text
                  x="75"
                  y="188"
                  textAnchor="middle"
                  fill={selectedQuadrantId === 'phlegmatic' ? 'var(--accent)' : 'var(--ink-muted)'}
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="JetBrains Mono"
                  className="pointer-events-none"
                >
                  ФЛЕГМАТИК
                </text>
                <text
                  x="185"
                  y="188"
                  textAnchor="middle"
                  fill={selectedQuadrantId === 'sanguine' ? 'var(--accent)' : 'var(--ink-muted)'}
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="JetBrains Mono"
                  className="pointer-events-none"
                >
                  САНГВИНИК
                </text>

                <text x="130" y="10" textAnchor="middle" fill="var(--ink-muted)" fontSize="8.5" fontFamily="JetBrains Mono">
                  Эмоц. возбудимость
                </text>
                <text x="130" y="216" textAnchor="middle" fill="var(--ink-muted)" fontSize="8.5" fontFamily="JetBrains Mono">
                  Стабильность
                </text>

                {/* Marker in Phlegmatic */}
                <circle cx="75" cy="152" r="14" fill="var(--accent)" opacity="0.22" className="pointer-events-none" />
                <circle cx="75" cy="152" r="6" fill="var(--accent)" className="pointer-events-none" />
                <text x="75" y="135" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono" className="pointer-events-none">
                  6 × 6
                </text>
              </svg>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-base font-bold text-[var(--ink)]">
                  {selectedQuadrant.label}
                </span>
                <span className="font-mono-tech text-[11px] font-semibold text-[var(--accent)]">
                  {selectedQuadrant.tag}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                {selectedQuadrant.description}
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* 4. Structural Character Traits */}
      <div className="mb-4 flex items-center gap-2">
        <Compass className="h-4 w-4 text-[var(--accent)]" />
        <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
          Структурные особенности характера
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PSYCH_TRAITS.map((trait, idx) => (
          <Reveal key={trait.code} delayMs={idx * 70}>
            <SkewCard
              ecoMode={ecoMode}
              className="flex h-full flex-col justify-between bg-[var(--surface)] p-6 backdrop-blur-md"
            >
              <div>
                <span className="font-mono-tech text-xs font-bold text-[var(--accent)]">
                  {trait.code}
                </span>
                <h3 className="font-display mt-2 text-lg font-bold text-[var(--ink)] sm:text-xl">
                  {trait.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-muted)]">
                  {trait.text}
                </p>
              </div>
            </SkewCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
