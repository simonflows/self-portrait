import { useEffect, useRef, useState } from 'react';
import { ArrowRight, BatteryCharging, BatteryLow, Brain, Shield } from 'lucide-react';
import { CHAPTERS, TEMPERAMENT_METRICS } from '../../data/portraitData';
import { ChapterHeader } from '../ui/ChapterHeader';
import { FluidTabs } from '../ui/FluidTabs';
import { Reveal } from '../ui/Reveal';

import type { ChapterProps } from './Chapter01Individ';

export function Chapter04Temperament({
  ecoMode,
  instantReveal = false,
  onOpenPsychology,
}: ChapterProps) {
  const chapter = CHAPTERS[3];
  const [energyTab, setEnergyTab] = useState<'charge' | 'drain'>('charge');
  const barsRef = useRef<HTMLDivElement>(null);
  const [barsVisible, setBarsVisible] = useState(instantReveal || ecoMode);

  useEffect(() => {
    if (instantReveal || ecoMode) {
      setBarsVisible(true);
      return;
    }
    const node = barsRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBarsVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [instantReveal, ecoMode]);

  return (
    <article id={chapter.id} className="scroll-mt-24">
      <ChapterHeader chapter={chapter} instant={instantReveal} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Reveal instant={instantReveal} delayMs={30} className="lg:col-span-7">
          <div ref={barsRef} className="dossier-card flex h-full flex-col justify-between rounded-2xl bg-[var(--surface)]/80 p-7 backdrop-blur-sm">
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                    Нейродинамика (Айзенк + Big Five)
                  </span>
                  <h3 className="font-display mt-1 text-2xl font-bold text-[var(--ink)] sm:text-3xl">
                    Флегматик
                  </h3>
                </div>
                <Brain className="h-5 w-5 text-[var(--accent)]" />
              </div>

              <div className="space-y-4">
                {TEMPERAMENT_METRICS.map((m, idx) => (
                  <div key={m.label}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="font-medium text-[var(--ink)]">{m.label}</span>
                      <span className="font-mono-tech font-semibold text-[var(--accent)]">{m.value}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
                      <div
                        data-visible={barsVisible}
                        className="metric-bar-fill h-full rounded-full bg-[var(--ink)]"
                        style={
                          {
                            '--metric-scale': m.value / 100,
                            '--bar-delay': `${idx * 45}ms`,
                          } as React.CSSProperties
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {onOpenPsychology && (
              <div className="mt-6 border-t border-[var(--border)] pt-5">
                <button
                  type="button"
                  onClick={onOpenPsychology}
                  className="action-btn inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-4 py-2.5 text-sm font-semibold text-[var(--accent)] hover:border-[var(--accent)]"
                >
                  <span>Смотреть полный психопрофиль (MBTI, Big Five, 2D-карта) ↓</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </Reveal>

        <Reveal instant={instantReveal} delayMs={70} className="lg:col-span-5">
          <div className="flex h-full flex-col gap-4">
            <div className="dossier-card rounded-2xl bg-[var(--surface)]/80 p-7 backdrop-blur-sm">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                  Реакция на стресс
                </span>
                <Shield className="h-5 w-5 text-[var(--accent)]" />
              </div>
              <h4 className="font-display text-xl font-bold">Режим «Режиссёра»</h4>
              <p className="mt-2 text-base leading-relaxed text-[var(--ink-muted)]">
                В кризисе паника не включается: смотрю на ситуацию со стороны, оцениваю варианты и спокойно действую.
              </p>
            </div>

            <div className="dossier-card flex-1 rounded-2xl bg-[var(--surface)]/80 p-7 backdrop-blur-sm">
              <div className="mb-5">
                <FluidTabs
                  ariaLabel="Энергообмен"
                  activeId={energyTab}
                  onChange={(id) => setEnergyTab(id as 'charge' | 'drain')}
                  tabs={[
                    { id: 'charge', label: 'Заряжает' },
                    { id: 'drain', label: 'Разряжает' },
                  ]}
                />
              </div>

              {energyTab === 'charge' ? (
                <ul className="space-y-2 text-base text-[var(--ink-muted)]">
                  <li className="flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
                    <BatteryCharging className="h-4 w-4" /> Источники ресурса
                  </li>
                  <li>• Тишина и автономный гиперфокус</li>
                  <li>• Создание музыки, кода и дизайна</li>
                  <li>• Содержательный диалог 1-на-1</li>
                </ul>
              ) : (
                <ul className="space-y-2 text-base text-[var(--ink-muted)]">
                  <li className="flex items-center gap-2 text-sm font-semibold text-[var(--ink-muted)]">
                    <BatteryLow className="h-4 w-4" /> Потеря энергии
                  </li>
                  <li>• Шумная суета и толпа</li>
                  <li>• Бессмысленная бюрократия</li>
                  <li>• Шаблонная рутина без свободы</li>
                </ul>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
