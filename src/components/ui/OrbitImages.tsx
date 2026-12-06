import { type ReactNode, useEffect, useRef, useState } from 'react';
import type { PortfolioArtwork } from '../../data/portraitData';

interface OrbitImagesProps {
  items: PortfolioArtwork[];
  centerContent?: ReactNode;
  onSelectItem?: (item: PortfolioArtwork) => void;
  ecoMode?: boolean;
}

export function OrbitImages({
  items,
  centerContent,
  onSelectItem,
  ecoMode = false,
}: OrbitImagesProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [useGrid, setUseGrid] = useState(() => {
    if (typeof window === 'undefined') return true;
    const narrow = window.innerWidth < 720;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return Boolean(ecoMode || narrow || reduced);
  });

  const angleRef = useRef(0);
  const velRef = useRef(0.18);
  const hoverRef = useRef(false);
  const dragRef = useRef({ active: false, lastX: 0, moved: false });

  useEffect(() => {
    const check = () => {
      const narrow = window.innerWidth < 720;
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      setUseGrid(Boolean(ecoMode || narrow || reduced));
    };
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, [ecoMode]);

  useEffect(() => {
    if (useGrid) return;
    const stage = stageRef.current;
    if (!stage) return;

    let raf = 0;
    let last = 0;
    let visible = false;

    const layoutOrbit = () => {
      const rect = stage.getBoundingClientRect();
      const rx = Math.min(430, rect.width * 0.4);
      const ry = Math.min(125, rect.height * 0.28);
      const count = items.length;

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const theta = angleRef.current + (i / count) * Math.PI * 2;
        const x = Math.cos(theta) * rx;
        const y = Math.sin(theta) * ry;
        const depth = (Math.sin(theta) + 1) * 0.5; // 0 = back, 1 = front

        const scale = 0.66 + depth * 0.44;
        const opacity = 0.4 + depth * 0.6;
        const zIndex = Math.round(depth * 30) + 5;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(2);
        el.style.zIndex = String(zIndex);
      }
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;

      if (!dragRef.current.active) {
        const targetVel = hoverRef.current ? 0.05 : 0.22;
        velRef.current += (targetVel - velRef.current) * (1 - Math.exp(-dt * 3));
        angleRef.current += velRef.current * dt;
      }

      layoutOrbit();
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      } else if (!visible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(stage);

    const ro = new ResizeObserver(layoutOrbit);
    ro.observe(stage);
    layoutOrbit();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [items.length, useGrid]);

  if (useGrid) {
    return (
      <div className="space-y-6">
        {centerContent && <div className="text-center">{centerContent}</div>}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectItem?.(item)}
              className="group relative aspect-square cursor-pointer overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] text-left"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3">
                <div className="font-mono-tech text-[11px] font-semibold text-white">
                  {item.title}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={stageRef}
      onPointerDown={(e) => {
        dragRef.current = { active: true, lastX: e.clientX, moved: false };
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.active) return;
        const dx = e.clientX - dragRef.current.lastX;
        if (Math.abs(dx) > 3) dragRef.current.moved = true;
        dragRef.current.lastX = e.clientX;
        angleRef.current += dx * 0.005;
        velRef.current = dx * 0.08;
      }}
      onPointerUp={() => {
        dragRef.current.active = false;
      }}
      onPointerCancel={() => {
        dragRef.current.active = false;
      }}
      onPointerEnter={() => {
        hoverRef.current = true;
      }}
      onPointerLeave={() => {
        hoverRef.current = false;
        dragRef.current.active = false;
      }}
      className="relative flex h-[430px] w-full cursor-grab items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] select-none active:cursor-grabbing"
      style={{ touchAction: 'pan-y' }}
    >
      {/* Subtle orbital ring */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        viewBox="0 0 1000 430"
        aria-hidden="true"
      >
        <ellipse
          cx="500"
          cy="215"
          rx="400"
          ry="120"
          fill="none"
          stroke="var(--border-strong)"
          strokeDasharray="4 6"
          strokeWidth="1.5"
        />
      </svg>

      {/* Center focal content */}
      <div className="pointer-events-none relative z-20 px-4 text-center">{centerContent}</div>

      {/* Orbiting artwork cards */}
      {items.map((item, i) => (
        <button
          key={item.id}
          ref={(el) => {
            cardRefs.current[i] = el;
          }}
          type="button"
          onClick={() => {
            if (!dragRef.current.moved) onSelectItem?.(item);
          }}
          aria-label={`Открыть работу ${item.title}`}
          className="group absolute top-1/2 left-1/2 -mt-[68px] -ml-[68px] h-[136px] w-[136px] cursor-pointer overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-muted)] shadow-xl transition-colors hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
        >
          <img
            src={item.src}
            alt={item.title}
            loading="lazy"
            draggable={false}
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-2.5 py-2 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
            <span className="font-mono-tech block truncate text-[10px] font-semibold text-white">
              {item.title}
            </span>
          </div>
        </button>
      ))}

      <span className="font-mono-tech pointer-events-none absolute right-4 bottom-3 z-40 text-[11px] text-[var(--ink-muted)]">
        Потяните орбиту · Клик для увеличения
      </span>
    </div>
  );
}
