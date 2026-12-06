import { Eye, Orbit, Scale } from 'lucide-react';
import { CHAPTERS } from '../../data/portraitData';
import { ChapterHeader } from '../ui/ChapterHeader';
import { Reveal } from '../ui/Reveal';
import { SkewCard } from '../ui/SkewCard';

import type { ChapterProps } from './Chapter01Individ';

export function Chapter07Worldview({ ecoMode, instantReveal = false }: ChapterProps) {
  const chapter = CHAPTERS[6];

  return (
    <article id={chapter.id} className="scroll-mt-24">
      <ChapterHeader chapter={chapter} instant={instantReveal} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Reveal instant={instantReveal} delayMs={30} className="lg:col-span-5">
          <div className="dossier-card flex h-full flex-col justify-between rounded-2xl p-7">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                  Тип мировоззрения
                </span>
                <Eye className="h-5 w-5 text-[var(--accent)]" />
              </div>

              <h3 className="font-display text-2xl font-bold leading-snug text-[var(--ink)]">
                Научно-рациональное с гуманистическим ядром
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
                Критично-конструктивный взгляд: без наивных иллюзий, но и без цинизма. Мир — открытая система, которую можно осмыслить и улучшить трудом.
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
                Баланс оптики
              </span>
              <p className="mt-1.5 text-sm font-medium text-[var(--ink)]">
                Здравый критицизм к фактам + вера в человеческий интеллект.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal instant={instantReveal} delayMs={70} className="lg:col-span-7">
          <div className="grid grid-cols-1 gap-4">
            <SkewCard ecoMode={ecoMode} className="p-7">
              <div className="mb-2.5 flex items-center gap-2">
                <Orbit className="h-4 w-4 text-[var(--accent)]" />
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  Во что я верю
                </span>
              </div>
              <p className="text-base leading-relaxed text-[var(--ink)] sm:text-lg">
                В науку, причинно-следственные связи, силу разума и ежедневную дисциплину — а не в слепую судьбу. Результат всегда складывается из системных действий.
              </p>
            </SkewCard>

            <SkewCard ecoMode={ecoMode} className="p-7">
              <div className="mb-2.5 flex items-center gap-2">
                <Scale className="h-4 w-4 text-[var(--accent)]" />
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  Отношение к жизни и людям
                </span>
              </div>
              <p className="text-base leading-relaxed text-[var(--ink)] sm:text-lg">
                Жизнь как «Конструктор Lego»: спокойное созидание шаг за шагом и ценность настоящего момента. В отношениях ценю союз самостоятельных и цельных личностей.
              </p>
            </SkewCard>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
