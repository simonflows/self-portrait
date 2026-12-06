import { useState } from 'react';
import { CHAPTERS, PORTFOLIO_ARTWORKS } from '../../data/portraitData';
import { ChapterHeader } from '../ui/ChapterHeader';
import { PixelSwap } from '../ui/PixelSwap';
import { Reveal } from '../ui/Reveal';
import { SkewCard } from '../ui/SkewCard';

import type { ChapterProps } from './Chapter01Individ';

export function Chapter02Individuality({ ecoMode, instantReveal = false }: ChapterProps) {
  const chapter = CHAPTERS[1];
  const [swapped, setSwapped] = useState(false);

  const artA = PORTFOLIO_ARTWORKS[1]; // STABILITY
  const artB = PORTFOLIO_ARTWORKS[5]; // VISION

  return (
    <article id={chapter.id} className="scroll-mt-24">
      <ChapterHeader chapter={chapter} instant={instantReveal} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Interactive PixelSwap Duality */}
        <Reveal instant={instantReveal} delayMs={30} className="lg:col-span-6">
          <div className="dossier-card flex h-full flex-col justify-between rounded-2xl p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Визуальная дуальность // PixelSwap
              </span>
              <span className="font-mono-tech text-xs text-[var(--accent)]">
                {swapped ? 'Полюс B: Стратег' : 'Полюс A: Творец'}
              </span>
            </div>

            <PixelSwap
              active={swapped}
              onToggle={setSwapped}
              ecoMode={ecoMode}
              className="aspect-[16/10] w-full"
              firstContent={
                <img
                  src={artA.src}
                  alt={artA.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              }
              secondContent={
                <img
                  src={artB.src}
                  alt={artB.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              }
            />

            <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
              {swapped
                ? 'Системный архитектор: превращаю замысел в чёткий алгоритм, код и завершённый продукт.'
                : 'Творец и эстет: чувствую форму, ритм звука и тонкие детали визуальной композиции.'}
            </p>
          </div>
        </Reveal>

        {/* Signature traits */}
        <Reveal instant={instantReveal} delayMs={70} className="lg:col-span-6">
          <SkewCard ecoMode={ecoMode} className="flex h-full flex-col justify-between p-7">
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
              Отличительные черты и привычки
            </span>

            <ul className="my-6 space-y-5">
              <li className="border-l-2 border-[var(--accent)] pl-4">
                <h3 className="text-lg font-bold text-[var(--ink)]">Междисциплинарный синтез</h3>
                <p className="mt-1 text-base leading-relaxed text-[var(--ink-muted)]">
                  Редко сочетаю в одном лице UX/UI-дизайн, написание музыки и разработку собственных программных движков.
                </p>
              </li>

              <li className="border-l-2 border-[var(--border-strong)] pl-4">
                <h3 className="text-lg font-bold text-[var(--ink)]">«Второй мозг» в Obsidian</h3>
                <p className="mt-1 text-base leading-relaxed text-[var(--ink-muted)]">
                  Веду структурированную базу знаний по методам Zettelkasten и PARA — все идеи связаны в единую сеть.
                </p>
              </li>

              <li className="border-l-2 border-[var(--border-strong)] pl-4">
                <h3 className="text-lg font-bold text-[var(--ink)]">Принцип «Конструктора Lego»</h3>
                <p className="mt-1 text-base leading-relaxed text-[var(--ink-muted)]">
                  Спокойное ежедневное развитие и правило одного фокуса вместо хаотичного распыления сил.
                </p>
              </li>
            </ul>

            <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
              // Наведите или нажмите на арт слева для смены полюса
            </span>
          </SkewCard>
        </Reveal>
      </div>
    </article>
  );
}
