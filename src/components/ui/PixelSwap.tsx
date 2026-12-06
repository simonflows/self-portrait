import { type ReactNode, useMemo, useRef, useState } from 'react';

interface PixelSwapProps {
  firstContent: ReactNode;
  secondContent: ReactNode;
  active?: boolean;
  onToggle?: (next: boolean) => void;
  ecoMode?: boolean;
  className?: string;
}

const COLS = 8;
const ROWS = 5;

export function PixelSwap({
  firstContent,
  secondContent,
  active: controlledActive,
  onToggle,
  ecoMode = false,
  className = '',
}: PixelSwapProps) {
  const [uncontrolled, setUncontrolled] = useState(false);
  const active = controlledActive ?? uncontrolled;
  const rootRef = useRef<HTMLDivElement>(null);
  const [origin, setOrigin] = useState({ x: 0.5, y: 0.5 });
  const [pulseKey, setPulseKey] = useState(0);

  const cells = useMemo(() => {
    const list: { key: number; gx: number; gy: number }[] = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        list.push({
          key: r * COLS + c,
          gx: (c + 0.5) / COLS,
          gy: (r + 0.5) / ROWS,
        });
      }
    }
    return list;
  }, []);

  const updateOrigin = (clientX: number, clientY: number) => {
    const rect = rootRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return;
    setOrigin({
      x: Math.min(1, Math.max(0, (clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (clientY - rect.top) / rect.height)),
    });
  };

  const setSwap = (next: boolean) => {
    if (next !== active) setPulseKey((k) => k + 1);
    onToggle?.(next);
    if (controlledActive === undefined) setUncontrolled(next);
  };

  return (
    <div
      ref={rootRef}
      role="button"
      tabIndex={0}
      aria-pressed={active}
      aria-label="Интерактивное переключение визуальных полюсов"
      onMouseEnter={(e) => {
        if (window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) {
          updateOrigin(e.clientX, e.clientY);
          setSwap(true);
        }
      }}
      onMouseLeave={(e) => {
        if (window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) {
          updateOrigin(e.clientX, e.clientY);
          setSwap(false);
        }
      }}
      onClick={(e) => {
        updateOrigin(e.clientX, e.clientY);
        setSwap(!active);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setSwap(!active);
        }
      }}
      className={`relative cursor-pointer overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] select-none focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${className}`}
    >
      <div className="h-full w-full">{firstContent}</div>

      <div
        className="absolute inset-0 h-full w-full transition-opacity duration-250 ease-out"
        style={{ opacity: active ? 1 : 0 }}
      >
        {secondContent}
      </div>

      {!ecoMode && pulseKey > 0 && (
        <div
          key={pulseKey}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 grid"
          style={{
            gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${ROWS}, minmax(0, 1fr))`,
          }}
        >
          {cells.map((cell) => {
            const dist = Math.hypot(cell.gx - origin.x, cell.gy - origin.y) / Math.SQRT2;
            const delay = Math.round(dist * 210);
            return (
              <div
                key={cell.key}
                className="pixel-ripple-cell bg-[var(--accent)]/60"
                style={{ animationDelay: `${delay}ms` }}
              />
            );
          })}
        </div>
      )}

      <div className="font-mono-tech pointer-events-none absolute right-3 bottom-3 z-20 rounded-lg border border-white/20 bg-black/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
        {active ? 'АРХИТЕКТОР // НАЖМИТЕ' : 'ТВОРЕЦ // НАВЕДИТЕ'}
      </div>
    </div>
  );
}
