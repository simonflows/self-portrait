import { Activity, Dna, HeartPulse, ShieldCheck } from 'lucide-react';
import { CHAPTERS } from '../../data/portraitData';
import { ChapterHeader } from '../ui/ChapterHeader';
import { Reveal } from '../ui/Reveal';
import { SkewCard } from '../ui/SkewCard';

export interface ChapterProps {
  ecoMode: boolean;
  instantReveal?: boolean;
  onOpenPsychology?: () => void;
}

export function Chapter01Individ({ ecoMode, instantReveal = false }: ChapterProps) {
  const chapter = CHAPTERS[0];

  return (
    <article id={chapter.id} className="scroll-mt-24">
      <ChapterHeader chapter={chapter} instant={instantReveal} />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <Reveal instant={instantReveal} delayMs={30} className="md:col-span-5">
          <SkewCard ecoMode={ecoMode} className="flex h-full flex-col justify-between bg-[var(--surface)]/80 p-7 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Паспорт Homo sapiens
              </span>
              <Dna className="h-5 w-5 text-[var(--accent)]" />
            </div>

            <div className="my-6 space-y-3.5 text-base">
              <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-2.5">
                <span className="text-[var(--ink-muted)]">Возраст</span>
                <span className="font-semibold">16 лет</span>
              </div>
              <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-2.5">
                <span className="text-[var(--ink-muted)]">Пол</span>
                <span className="font-semibold">Мужской</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-[var(--ink-muted)]">Локация</span>
                <span className="font-semibold">Челябинск, Урал</span>
              </div>
            </div>

            <p className="text-sm text-[var(--ink-muted)]">
              Биологическая основа — «аппаратная платформа» для интеллекта и творчества.
            </p>
          </SkewCard>
        </Reveal>

        <Reveal instant={instantReveal} delayMs={70} className="md:col-span-7">
          <SkewCard ecoMode={ecoMode} className="flex h-full flex-col justify-between bg-[var(--surface)]/80 p-7 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Высшая нервная деятельность
              </span>
              <Activity className="h-5 w-5 text-[var(--accent)]" />
            </div>

            <div className="my-5">
              <h3 className="font-display text-xl font-bold sm:text-2xl">
                Сильный, уравновешенный, инертный тип ВНД
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-muted)]">
                Высокий порог возбуждения и ровный фон: долгая концентрация на сложных задачах и спокойствие при нагрузке.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 border-t border-[var(--border)] pt-5 sm:grid-cols-2">
              <div className="rounded-xl bg-[var(--surface-muted)]/80 p-4">
                <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
                  <HeartPulse className="h-4 w-4 text-[var(--accent)]" />
                  Режим и движение
                </div>
                <p className="text-sm text-[var(--ink-muted)]">
                  Сон и ежедневная физическая дисциплина без надрыва.
                </p>
              </div>
              <div className="rounded-xl bg-[var(--surface-muted)]/80 p-4">
                <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
                  <ShieldCheck className="h-4 w-4 text-[var(--accent)]" />
                  Осознанная трезвость
                </div>
                <p className="text-sm text-[var(--ink-muted)]">
                  Принципиальный отказ от зависимостей ради ясности ума.
                </p>
              </div>
            </div>
          </SkewCard>
        </Reveal>
      </div>
    </article>
  );
}
