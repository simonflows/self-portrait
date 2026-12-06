import { useEffect, useRef } from 'react';

interface BackgroundWaveProps {
  ecoMode?: boolean;
}

const ASCII_RAMP = '  ·:-=+~*#';
const CELL = 24;

function hashCell(c: number, r: number, step: number) {
  let h = Math.imul(c * 374761393 + r * 668265263 + step * 1442695041, 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

export function BackgroundWave({ ecoMode = false }: BackgroundWaveProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const staticOnly = Boolean(ecoMode || reduced);

    let width = 1;
    let height = 1;
    let dpr = 1;
    let cols = 1;
    let rows = 1;
    let raf = 0;
    let alive = true;
    let lastDraw = 0;
    let time = 0;

    const pointer = { x: -999, y: -999, inside: false };

    const resize = () => {
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      cols = Math.max(8, Math.ceil(width / CELL));
      rows = Math.max(6, Math.ceil(height / CELL));
      if (staticOnly) drawFrame(0);
    };

    const drawFrame = (t: number) => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Whisper-soft ambient wave sheen
      const sheen = ctx.createRadialGradient(
        width * (0.5 + 0.16 * Math.sin(t * 0.25)),
        height * (0.42 + 0.12 * Math.cos(t * 0.3)),
        40,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.72,
      );
      if (isLight) {
        sheen.addColorStop(0, 'rgba(4, 120, 87, 0.035)');
        sheen.addColorStop(1, 'rgba(4, 120, 87, 0)');
      } else {
        sheen.addColorStop(0, 'rgba(45, 212, 163, 0.045)');
        sheen.addColorStop(0.55, 'rgba(56, 189, 248, 0.015)');
        sheen.addColorStop(1, 'rgba(5, 6, 7, 0)');
      }
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, width, height);

      ctx.font = '500 13px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const cellW = width / cols;
      const cellH = height / rows;
      const rampLen = ASCII_RAMP.length;
      const scrambleStep = Math.floor(t * 10);

      for (let r = 0; r < rows; r++) {
        const ny = (r + 0.5) / rows;
        const cy = (r + 0.5) * cellH;
        for (let c = 0; c < cols; c++) {
          const nx = (c + 0.5) / cols;
          const cx = (c + 0.5) * cellW;

          // Two interfering drifting sine waves
          const w1Center = 0.36 + 0.12 * Math.sin(nx * 5.2 + t * 0.55) + 0.05 * Math.cos(nx * 2.4 - t * 0.35);
          const w2Center = 0.68 + 0.11 * Math.cos(nx * 4.4 - t * 0.45) + 0.05 * Math.sin(nx * 7.0 + t * 0.6);

          const d1 = Math.abs(ny - w1Center);
          const d2 = Math.abs(ny - w2Center);

          const band1 = Math.exp(-d1 * d1 * 62);
          const band2 = Math.exp(-d2 * d2 * 52);
          const shimmer = 0.72 + 0.28 * Math.sin(nx * 9.0 + ny * 5.0 - t * 1.1);
          let intensity = Math.min(1, (band1 * 0.85 + band2 * 0.72) * shimmer);

          // Soft pointer disturbance
          let cursorMix = 0;
          if (pointer.inside) {
            const pd = Math.hypot(cx - pointer.x, cy - pointer.y);
            if (pd < 95) {
              cursorMix = 1 - pd / 95;
              intensity = Math.min(1, intensity + cursorMix * 0.45);
            }
          }

          if (intensity < 0.14) continue;

          let idx = Math.min(rampLen - 1, Math.floor(intensity * (rampLen - 1)));
          if (cursorMix > 0.25) {
            idx = Math.floor(hashCell(c, r, scrambleStep) * (rampLen - 2)) + 2;
          }

          const ch = ASCII_RAMP[idx];
          if (!ch || ch === ' ') continue;

          // Intentionally dim & luxury-subtle
          const maxAlpha = isLight ? 0.12 : 0.18;
          const alpha = Math.min(maxAlpha + cursorMix * 0.06, intensity * maxAlpha);

          if (isLight) {
            const emerald = intensity > 0.6 || cursorMix > 0.2;
            ctx.fillStyle = emerald
              ? `rgba(4, 120, 87, ${alpha.toFixed(3)})`
              : `rgba(10, 11, 13, ${alpha.toFixed(3)})`;
          } else {
            const emerald = intensity > 0.58 || cursorMix > 0.2;
            ctx.fillStyle = emerald
              ? `rgba(45, 212, 163, ${alpha.toFixed(3)})`
              : `rgba(220, 228, 232, ${(alpha * 0.85).toFixed(3)})`;
          }

          ctx.fillText(ch, cx, cy);
        }
      }
    };

    const tick = (now: number) => {
      raf = 0;
      if (!alive || staticOnly || document.hidden) return;
      if (now - lastDraw >= 42) {
        const dt = lastDraw ? Math.min(0.06, (now - lastDraw) / 1000) : 0.042;
        lastDraw = now;
        time += dt;
        drawFrame(time);
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!raf && alive && !staticOnly && !document.hidden) {
        lastDraw = 0;
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (staticOnly) return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.inside = true;
    };

    const onLeave = () => {
      pointer.inside = false;
    };

    const onVisibility = () => {
      if (document.hidden && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (!document.hidden) {
        start();
      }
    };

    const themeObs = new MutationObserver(() => {
      if (staticOnly) drawFrame(0);
    });
    themeObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    resize();
    start();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      themeObs.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [ecoMode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
