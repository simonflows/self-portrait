import { Award, Compass, Users } from 'lucide-react';
import { CHAPTERS } from '../../data/portraitData';
import { ChapterHeader } from '../ui/ChapterHeader';
import { Reveal } from '../ui/Reveal';
import { SkewCard } from '../ui/SkewCard';

import type { ChapterProps } from './Chapter01Individ';

const ROLES = [
  { role: 'Студент МИДиС', desc: 'Изучение дизайна, визуальных систем и IT-инструментов' },
  { role: 'Дизайнер и артист', desc: 'Создание интерфейсов, графических работ и музыки' },
  { role: 'Инди-разработчик', desc: 'Разработка авторских веб-сервисов и генеративного ПО' },
  { role: 'Друг и сын', desc: 'Равноправное партнёрство, самостоятельность и надёжность' },
];

export function Chapter03Personality({ ecoMode, instantReveal = false }: ChapterProps) {
  const chapter = CHAPTERS[2];

  return (
    <article id={chapter.id} className="scroll-mt-24">
      <ChapterHeader chapter={chapter} instant={instantReveal} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Reveal instant={instantReveal} delayMs={30} className="lg:col-span-7">
          <SkewCard ecoMode={ecoMode} className="h-full bg-[var(--surface)]/80 p-7 backdrop-blur-sm">
            <div className="mb-5 flex items-center justify-between">
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Социальные роли
              </span>
              <Users className="h-5 w-5 text-[var(--accent)]" />
            </div>

            <div className="divide-y divide-[var(--border)]">
              {ROLES.map((item) => (
                <div
                  key={item.role}
                  className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <span className="text-base font-semibold text-[var(--ink)]">{item.role}</span>
                  <span className="text-sm text-[var(--ink-muted)] sm:text-right">{item.desc}</span>
                </div>
              ))}
            </div>
          </SkewCard>
        </Reveal>

        <Reveal instant={instantReveal} delayMs={70} className="lg:col-span-5">
          <SkewCard ecoMode={ecoMode} className="flex h-full flex-col justify-between bg-[var(--surface)]/80 p-7 backdrop-blur-sm">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                  Ответственность и вклад
                </span>
                <Award className="h-5 w-5 text-[var(--accent)]" />
              </div>

              <p className="text-base leading-relaxed text-[var(--ink-muted)]">
                Главное правило взаимодействия — <strong className="text-[var(--ink)]">«Слово = Дело»</strong>. Влияние на окружение строится через качество работы, честность и уважение границ.
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] p-4">
              <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                <Compass className="h-4 w-4" />
                Социальный ориентир
              </div>
              <p className="text-sm leading-relaxed text-[var(--ink)]">
                Идея будущего — «Дом созидания»: открытая среда, где подростки могут бесплатно учиться дизайну, музыке и коду.
              </p>
            </div>
          </SkewCard>
        </Reveal>
      </div>
    </article>
  );
}
