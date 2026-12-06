import { Anchor, Flame, ShieldAlert } from 'lucide-react';
import { CHAPTERS } from '../../data/portraitData';
import { ChapterHeader } from '../ui/ChapterHeader';
import { Reveal } from '../ui/Reveal';
import { SkewCard } from '../ui/SkewCard';

import type { ChapterProps } from './Chapter01Individ';

const TOP_VALUES = [
  {
    rank: '01',
    icon: ShieldAlert,
    title: 'Свобода и суверенитет',
    motto: '«Думать своей головой»',
    why: 'Независимость мышления, осознанная трезвость и отказ от слепого следования толпе.',
  },
  {
    rank: '02',
    icon: Flame,
    title: 'Созидание и система',
    motto: '«Система важнее настроения»',
    why: 'Ежедневное превращение идей в реальные результаты — дизайн, звук, код и знания.',
  },
  {
    rank: '03',
    icon: Anchor,
    title: 'Честность и слово',
    motto: '«Слово = Дело»',
    why: 'Ответственность за каждое обещание, подлинность без масок и уважение границ.',
  },
];

export function Chapter05Values({ ecoMode, instantReveal = false }: ChapterProps) {
  const chapter = CHAPTERS[4];

  return (
    <article id={chapter.id} className="scroll-mt-24">
      <ChapterHeader chapter={chapter} instant={instantReveal} />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {TOP_VALUES.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.rank} instant={instantReveal} delayMs={idx * 45}>
              <SkewCard ecoMode={ecoMode} className="flex h-full flex-col justify-between p-7">
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-mono-tech rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 text-xs font-bold text-[var(--accent)]">
                      ТОП {item.rank}
                    </span>
                    <Icon className="h-5 w-5 text-[var(--ink-muted)]" />
                  </div>

                  <h3 className="font-display text-xl font-bold text-[var(--ink)] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="font-mono-tech mt-2.5 text-sm text-[var(--accent)]">{item.motto}</p>
                </div>

                <p className="mt-6 border-t border-[var(--border)] pt-5 text-base leading-relaxed text-[var(--ink-muted)]">
                  {item.why}
                </p>
              </SkewCard>
            </Reveal>
          );
        })}
      </div>
    </article>
  );
}
