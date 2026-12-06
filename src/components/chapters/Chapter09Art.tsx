import { useState } from 'react';
import { ArrowUpRight, Music4 } from 'lucide-react';
import {
  CHAPTERS,
  PORTFOLIO_ARTWORKS,
  PORTFOLIO_CASES,
  type PortfolioArtwork,
} from '../../data/portraitData';
import { ChapterHeader } from '../ui/ChapterHeader';
import { LightboxModal } from '../ui/LightboxModal';
import { OrbitImages } from '../ui/OrbitImages';
import { Reveal } from '../ui/Reveal';

import type { ChapterProps } from './Chapter01Individ';

export function Chapter09Art({ ecoMode, instantReveal = false }: ChapterProps) {
  const chapter = CHAPTERS[8];
  const [lightboxItem, setLightboxItem] = useState<PortfolioArtwork | null>(null);

  return (
    <article id={chapter.id} className="scroll-mt-24">
      <ChapterHeader chapter={chapter} instant={instantReveal} />

      {/* Interactive 3D Orbit of Real Portfolio Artworks with the rotating-ring quote */}
      <Reveal instant={instantReveal} delayMs={20}>
        <OrbitImages
          items={PORTFOLIO_ARTWORKS}
          ecoMode={ecoMode}
          onSelectItem={setLightboxItem}
          centerContent={
            <div className="mx-auto max-w-md rounded-2xl border border-[var(--border)] bg-[var(--bg)]/85 px-6 py-4 backdrop-blur-md">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
                ВИЗУАЛЬНЫЙ ЯЗЫК // 300+ РАБОТ
              </span>
              <p className="font-display mt-1 text-lg font-bold text-[var(--ink)] sm:text-2xl">
                «Звук имеет форму. Визуал имеет частоту.»
              </p>
            </div>
          }
        />
      </Reveal>

      {/* Real Web Projects from Portfolio */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {PORTFOLIO_CASES.map((item, idx) => (
          <Reveal key={item.id} instant={instantReveal} delayMs={idx * 45}>
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="dossier-card dossier-card-interactive group flex h-full flex-col overflow-hidden rounded-2xl bg-[var(--surface)]/80 backdrop-blur-sm"
            >
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--surface-muted)]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs text-[var(--accent)]">{item.tag}</span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink)]" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[var(--ink)]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {item.summary}
                  </p>
                </div>
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      {/* Concise Sound & Influence Strip */}
      <Reveal instant={instantReveal} delayMs={90}>
        <div className="dossier-card mt-4 flex items-center gap-3.5 rounded-2xl bg-[var(--surface)]/80 p-5 backdrop-blur-sm">
          <Music4 className="h-5 w-5 shrink-0 text-[var(--accent)]" />
          <p className="text-base text-[var(--ink-muted)]">
            <strong className="text-[var(--ink)]">Звук и ориентиры:</strong> 150+ треков (FL Studio, гитара, альбом <em>Duality</em>), генеративный код и атмосферные истории (<em>Steins;Gate</em>, <em>Oregairu</em>, <em>Bleach</em>).
          </p>
        </div>
      </Reveal>

      <LightboxModal artwork={lightboxItem} onClose={() => setLightboxItem(null)} />
    </article>
  );
}
