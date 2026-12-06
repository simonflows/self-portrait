import { type ReactNode, useEffect, useRef } from 'react';

interface CursorGridProps {
  children: ReactNode;
  cellSize?: number;
  ecoMode?: boolean;
  className?: string;
}

export function CursorGrid({
  children,
  cellSize = 56,
  ecoMode = false,
  className = '',
}: CursorGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!container || !canvas || !ctx) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (ecoMode || reduced) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let width = 1;
    let height = 1;
    let dpr = 1;
    let cols = 1;
    let rows = 1;
    let energy = new Float32Array(1);
    let raf = 0;
    let visible = false;
    let alive = true;
    let last = performance.now();

    const pointer = { x: -999, y: -999, inside: false };
    const pulses: { x: number; y: number; radius: number; alpha: number }[] = [];

    const resize = () => {
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      cols = Math.max(1, Math.ceil(width / cellSize));
      rows = Math.max(1, Math.ceil(height / cellSize));
      energy = new Float32Array(cols * rows);
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible || !alive) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const accent = isLight ? '5, 150, 105' : '16, 185, 129';
      const lineBase = isLight ? 'rgba(9, 9, 11, 0.045)' : 'rgba(255, 255, 255, 0.04)';

      // Advance pulses
      for (let p = pulses.length - 1; p >= 0; p--) {
        pulses[p].radius += dt * 520;
        pulses[p].alpha -= dt * 1.1;
        if (pulses[p].alpha <= 0) pulses.splice(p, 1);
      }

      let anyLit = pulses.length > 0 || pointer.inside;

      for (let r = 0; r < rows; r++) {
        const cy = (r + 0.5) * cellSize;
        for (let c = 0; c < cols; c++) {
          const cx = (c + 0.5) * cellSize;
          const idx = r * cols + c;

          let target = 0;
          if (pointer.inside) {
            const d = Math.hypot(cx - pointer.x, cy - pointer.y);
            if (d < 150) target = Math.max(target, 1 - d / 150);
          }
          for (const p of pulses) {
            const pd = Math.abs(Math.hypot(cx - p.x, cy - p.y) - p.radius);
            if (pd < 55) target = Math.max(target, (1 - pd / 55) * p.alpha);
          }

          if (target > energy[idx]) {
            energy[idx] = target;
          } else if (energy[idx] > 0.005) {
            energy[idx] = Math.max(0, energy[idx] - dt * 1.45);
          } else {
            energy[idx] = 0;
          }

          if (energy[idx] > 0.005) anyLit = true;
        }
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural grid lines
      ctx.strokeStyle = lineBase;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let c = 0; c <= cols; c++) {
        const x = c * cellSize + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let r = 0; r <= rows; r++) {
        const y = r * cellSize + 0.5;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Lit cells
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const e = energy[r * cols + c];
          if (e <= 0.01) continue;
          const x = c * cellSize;
          const y = r * cellSize;
          ctx.fillStyle = `rgba(${accent}, ${(e * 0.14).toFixed(3)})`;
          ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2);
          ctx.strokeStyle = `rgba(${accent}, ${(e * 0.48).toFixed(3)})`;
          ctx.strokeRect(x + 0.5, y + 0.5, cellSize - 1, cellSize - 1);
        }
      }

      if (anyLit && visible && alive) {
        raf = requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (!raf && visible && alive) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.inside = true;
      wake();
    };

    const onLeave = () => {
      pointer.inside = false;
      wake();
    };

    const onClick = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      pulses.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 10,
        alpha: 0.9,
      });
      wake();
    };

    container.addEventListener('pointermove', onMove, { passive: true });
    container.addEventListener('pointerleave', onLeave, { passive: true });
    container.addEventListener('click', onClick);

    const ro = new ResizeObserver(() => {
      resize();
      wake();
    });
    ro.observe(container);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
      else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(container);

    resize();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
      container.removeEventListener('click', onClick);
    };
  }, [cellSize, ecoMode]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden rounded-2xl ${className}`}>
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
