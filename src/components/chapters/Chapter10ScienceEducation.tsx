import { useState } from 'react';
import { Atom, Binary, GraduationCap } from 'lucide-react';
import { CHAPTERS, ROADMAP_STEPS } from '../../data/portraitData';
import { ChapterHeader } from '../ui/ChapterHeader';
import { Reveal } from '../ui/Reveal';
import { SkewCard } from '../ui/SkewCard';

import type { ChapterProps } from './Chapter01Individ';

export function Chapter10ScienceEducation({ ecoMode, instantReveal = false }: ChapterProps) {
  const chapter = CHAPTERS[9];
  const [activeStep, setActiveStep] = useState(0);

  return (
    <article id={chapter.id} className="scroll-mt-24">
      <ChapterHeader chapter={chapter} instant={instantReveal} />

      <div className="mb-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        <Reveal instant={instantReveal} delayMs={30}>
          <SkewCard ecoMode={ecoMode} className="h-full bg-[var(--surface)] p-7 backdrop-blur-md">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Роль науки
              </span>
              <Atom className="h-5 w-5 text-[var(--accent)]" />
            </div>
            <h3 className="font-display text-2xl font-bold">Системное и логическое мышление</h3>
            <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
              Математика, физика, когнитивная психология и алгоритмы учат опираться на факты и решать творческие задачи инженерно.
            </p>
          </SkewCard>
        </Reveal>

        <Reveal instant={instantReveal} delayMs={95}>
          <SkewCard ecoMode={ecoMode} className="h-full bg-[var(--surface)] p-7 backdrop-blur-md">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Роль образования
              </span>
              <Binary className="h-5 w-5 text-[var(--accent)]" />
            </div>
            <h3 className="font-display text-2xl font-bold">База МИДиС и практика</h3>
            <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
              Учёба в колледже объединяется с самостоятельной практикой на Python, TypeScript, React и проектированием интерфейсов.
            </p>
          </SkewCard>
        </Reveal>
      </div>

      <Reveal instant={instantReveal} delayMs={150}>
        <div className="dossier-card rounded-2xl bg-[var(--surface)] p-7 backdrop-blur-md">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Образовательные цели // нажмите на этап
              </span>
              <h3 className="font-display mt-1 text-2xl font-bold text-[var(--ink)]">
                Траектория 2026–2030
              </h3>
            </div>
            <GraduationCap className="h-5 w-5 text-[var(--accent)]" />
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {ROADMAP_STEPS.map((step, idx) => {
              const selected = idx === activeStep;
              return (
                <button
                  key={step.period}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`flex cursor-pointer flex-col justify-between rounded-xl border p-5 text-left transition-colors duration-200 ${
                    selected
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                      : 'border-[var(--border)] bg-[var(--surface-muted)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-bold text-[var(--accent)]">
                        {step.period}
                      </span>
                      <span className="font-mono-tech text-xs text-[var(--ink-muted)]">0{idx + 1}</span>
                    </div>
                    <div className="font-display mt-2 text-xl font-bold text-[var(--ink)]">
                      {step.stage}
                    </div>
                    <div className="font-mono-tech text-xs text-[var(--ink-muted)]">{step.course}</div>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                      {step.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>
    </article>
  );
}
