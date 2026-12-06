import { useEffect, useRef, useState } from 'react';
import type { ChapterMeta } from '../../data/portraitData';
import { FocusBlurText } from './FocusBlurText';

interface ChapterHeaderProps {
  chapter: ChapterMeta;
  instant?: boolean;
}

export function ChapterHeader({ chapter, instant = false }: ChapterHeaderProps) {
  const lineRef = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(instant);

  useEffect(() => {
    if (instant) {
      setDrawn(true);
      return;
    }
    const node = lineRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { rootMargin: '-20px 0px', threshold: 0.1 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [instant]);

  return (
    <div className="mb-10 pb-6">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span className="font-mono-tech rounded-lg bg-[var(--ink)] px-3 py-1 text-xs font-semibold text-[var(--bg)]">
          {chapter.num} / 11
        </span>
        <span className="font-mono-tech rounded-lg border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)]">
          {chapter.concept}
        </span>
      </div>

      <h2 className="font-display text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-6xl">
        <FocusBlurText text={chapter.title} instant={instant} />
      </h2>

      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[var(--ink-muted)] sm:text-xl">
        {chapter.theoryAnchor}
      </p>

      <div
        ref={lineRef}
        data-visible={drawn}
        className="draw-line mt-7 h-px w-full bg-[var(--border-strong)]"
      />
    </div>
  );
}
