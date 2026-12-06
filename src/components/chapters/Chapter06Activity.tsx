import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ACTIVITY_SCHEMAS, CHAPTERS } from '../../data/portraitData';
import { ChapterHeader } from '../ui/ChapterHeader';
import { CursorGrid } from '../ui/CursorGrid';
import { FluidTabs } from '../ui/FluidTabs';
import { Reveal } from '../ui/Reveal';

import type { ChapterProps } from './Chapter01Individ';

export function Chapter06Activity({ ecoMode, instantReveal = false }: ChapterProps) {
  const chapter = CHAPTERS[5];
  const [activeId, setActiveId] = useState(ACTIVITY_SCHEMAS[0].id);

  const current = ACTIVITY_SCHEMAS.find((a) => a.id === activeId) ?? ACTIVITY_SCHEMAS[0];

  const steps = [
    { step: '01', label: 'Субъект', text: current.subject },
    { step: '02', label: 'Мотив', text: current.motive },
    { step: '03', label: 'Цель', text: current.goal },
    { step: '04', label: 'Средства', text: current.means },
    { step: '05', label: 'Действия', text: current.actions },
    { step: '06', label: 'Результат', text: current.result, highlight: true },
  ];

  return (
    <article id={chapter.id} className="scroll-mt-24">
      <ChapterHeader chapter={chapter} instant={instantReveal} />

      <Reveal instant={instantReveal} delayMs={30}>
        <CursorGrid
          ecoMode={ecoMode}
          className="border border-[var(--border)] bg-[var(--surface)]"
        >
          <div className="p-6 sm:p-8">
            <div className="mb-6 flex flex-col gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                  Структурная схема // интерактивная сетка
                </span>
                <h3 className="font-display mt-1 text-xl font-bold text-[var(--ink)] sm:text-2xl">
                  {current.kind}
                </h3>
              </div>

              <FluidTabs
                ariaLabel="Виды деятельности"
                activeId={activeId}
                onChange={setActiveId}
                tabs={ACTIVITY_SCHEMAS.map((a) => ({ id: a.id, label: a.tabLabel }))}
              />
            </div>

            <div className="mb-5 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/75 px-4 py-3 text-sm sm:text-base">
              <span className="font-mono-tech mr-2 text-xs font-semibold text-[var(--accent)]">
                ОБЪЕКТ:
              </span>
              <span className="text-[var(--ink)]">{current.object}</span>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {steps.map((node, i) => (
                <div
                  key={node.step}
                  className={`flex flex-col justify-between rounded-xl border p-5 backdrop-blur-xs transition-colors duration-200 ${
                    node.highlight
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                      : 'border-[var(--border)] bg-[var(--bg)]/80'
                  }`}
                >
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-bold text-[var(--accent)]">
                      {node.step} // {node.label.toUpperCase()}
                    </span>
                    {i < steps.length - 1 && (
                      <ArrowRight className="h-4 w-4 text-[var(--ink-muted)]" />
                    )}
                  </div>
                  <p className="text-base leading-relaxed text-[var(--ink)]">{node.text}</p>
                </div>
              ))}
            </div>
          </div>
        </CursorGrid>
      </Reveal>
    </article>
  );
}
