import { type KeyboardEvent, useCallback, useLayoutEffect, useRef, useState } from 'react';

export interface TabOption {
  id: string;
  label: string;
}

interface FluidTabsProps {
  tabs: TabOption[];
  activeId: string;
  onChange: (id: string) => void;
  ariaLabel?: string;
}

export function FluidTabs({ tabs, activeId, onChange, ariaLabel = 'Вкладки' }: FluidTabsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [clipInset, setClipInset] = useState('inset(0 100% 0 0 round 999px)');

  const activeIndex = Math.max(
    0,
    tabs.findIndex((t) => t.id === activeId),
  );

  const measureClip = useCallback(() => {
    const container = containerRef.current;
    const activeBtn = buttonRefs.current[activeIndex];
    if (!container || !activeBtn) return;

    const totalW = container.offsetWidth;
    if (totalW <= 0) return;

    const left = activeBtn.offsetLeft;
    const right = Math.max(0, totalW - (left + activeBtn.offsetWidth));
    const top = activeBtn.offsetTop;
    const bottom = Math.max(0, container.offsetHeight - (top + activeBtn.offsetHeight));

    setClipInset(`inset(${top}px ${right}px ${bottom}px ${left}px round 10px)`);
  }, [activeIndex]);

  useLayoutEffect(() => {
    measureClip();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measureClip) : null;
    if (ro && containerRef.current) ro.observe(containerRef.current);
    return () => ro?.disconnect();
  }, [measureClip, tabs]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (tabs.length < 2) return;
    let next = -1;
    if (e.key === 'ArrowRight') next = (activeIndex + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (activeIndex - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;

    if (next >= 0) {
      e.preventDefault();
      onChange(tabs[next].id);
      buttonRefs.current[next]?.focus();
    }
  };

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      className="relative inline-flex flex-wrap gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-1"
    >
      {/* Base inactive layer */}
      {tabs.map((tab, i) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              buttonRefs.current[i] = el;
            }}
            role="tab"
            type="button"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.id)}
            className="relative z-10 cursor-pointer whitespace-nowrap rounded-[10px] px-3.5 py-2 text-xs font-semibold text-[var(--ink-muted)] transition-colors duration-150 hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] sm:text-sm"
          >
            {tab.label}
          </button>
        );
      })}

      {/* Synchronized clipped active overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 flex flex-wrap gap-1 bg-[var(--ink)] p-1 text-[var(--bg)]"
        style={{
          clipPath: clipInset,
          transition: 'clip-path 240ms var(--ease-in-out)',
        }}
      >
        {tabs.map((tab) => (
          <span
            key={tab.id}
            className="whitespace-nowrap rounded-[10px] px-3.5 py-2 text-xs font-semibold sm:text-sm"
          >
            {tab.label}
          </span>
        ))}
      </div>
    </div>
  );
}
