import { Code2, Radio } from 'lucide-react';
import { CHAPTERS } from '../../data/portraitData';
import { ChapterHeader } from '../ui/ChapterHeader';
import { Reveal } from '../ui/Reveal';
import { SkewCard } from '../ui/SkewCard';

import type { ChapterProps } from './Chapter01Individ';

export function Chapter11Subculture({ ecoMode, instantReveal = false }: ChapterProps) {
  const chapter = CHAPTERS[10];

  return (
    <article id={chapter.id} className="scroll-mt-24">
      <ChapterHeader chapter={chapter} instant={instantReveal} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Reveal instant={instantReveal} delayMs={30} className="lg:col-span-7">
          <div className="dossier-card flex h-full flex-col justify-between rounded-2xl bg-[var(--surface)]/80 p-7 backdrop-blur-sm">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
                  Субкультура созидания
                </span>
                <Radio className="h-5 w-5 text-[var(--accent)]" />
              </div>

              <h3 className="font-display text-2xl font-bold leading-snug text-[var(--ink)]">
                Цифровая инди-субкультура
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
                Мне не близка деструктивная контркультура протеста. Моя среда — <strong className="text-[var(--ink)]">созидательная цифровая инди-культура</strong> на стыке кода, звука и дизайна.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/70 p-4">
                <div className="font-mono-tech text-xs font-bold text-[var(--accent)]">
                  CREATIVE CODING
                </div>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">Код как визуальная среда</p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/70 p-4">
                <div className="font-mono-tech text-xs font-bold text-[var(--accent)]">
                  INDIE SOUND
                </div>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">Независимый продакшн</p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/70 p-4">
                <div className="font-mono-tech text-xs font-bold text-[var(--accent)]">
                  SECOND BRAIN
                </div>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">Системы знаний PKM</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal instant={instantReveal} delayMs={70} className="lg:col-span-5">
          <SkewCard ecoMode={ecoMode} className="flex h-full flex-col justify-between bg-[var(--surface)]/80 p-7 backdrop-blur-sm">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                  Моё место в ней
                </span>
                <Code2 className="h-5 w-5 text-[var(--accent)]" />
              </div>

              <h4 className="font-display text-xl font-bold text-[var(--ink)] sm:text-2xl">
                Создатель инструментов
              </h4>

              <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-muted)]">
                От собственного генеративного визуального движка на Python и веб-лабораторий до 150+ музыкальных треков.
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/80 p-4 text-sm text-[var(--ink-muted)]">
              Независимость от массовых трендов и открытость к равному диалогу с единомышленниками.
            </div>
          </SkewCard>
        </Reveal>
      </div>
    </article>
  );
}
