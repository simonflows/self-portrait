import { BookOpen, Compass, GraduationCap, Sparkles } from 'lucide-react';
import { CHAPTERS } from '../../data/portraitData';
import { ChapterHeader } from '../ui/ChapterHeader';
import { Reveal } from '../ui/Reveal';
import { SkewCard } from '../ui/SkewCard';

import type { ChapterProps } from './Chapter01Individ';

const QUADRANTS = [
  {
    code: 'I',
    icon: Compass,
    title: 'Моральные принципы',
    text: 'Ясность сознания и трезвость, единство слова и дела, уважение границ.',
  },
  {
    code: 'II',
    icon: GraduationCap,
    title: 'Самообразование и системность',
    text: 'Учёба в МИДиС и самостоятельная практика как способ глубже понимать устройство мира.',
  },
  {
    code: 'III',
    icon: BookOpen,
    title: 'Интеллектуальные интересы',
    text: 'Психология, теория систем, алгоритмы, физика, визуальная семиотика и базы знаний.',
  },
  {
    code: 'IV',
    icon: Sparkles,
    title: 'Что питает разум',
    text: 'Книги, разбор сложных произведений, сочинение музыки и проектирование со смыслом.',
  },
];

export function Chapter08SpiritualCulture({ ecoMode, instantReveal = false }: ChapterProps) {
  const chapter = CHAPTERS[7];

  return (
    <article id={chapter.id} className="scroll-mt-24">
      <ChapterHeader chapter={chapter} instant={instantReveal} />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {QUADRANTS.map((q, idx) => {
          const Icon = q.icon;
          return (
            <Reveal key={q.code} instant={instantReveal} delayMs={idx * 40}>
              <SkewCard ecoMode={ecoMode} className="h-full bg-[var(--surface)]/80 p-7 backdrop-blur-sm">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-bold text-[var(--accent)]">
                    СЕКТОР {q.code}
                  </span>
                  <Icon className="h-5 w-5 text-[var(--ink-muted)]" />
                </div>
                <h3 className="font-display text-xl font-bold text-[var(--ink)]">{q.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[var(--ink-muted)]">{q.text}</p>
              </SkewCard>
            </Reveal>
          );
        })}
      </div>
    </article>
  );
}
