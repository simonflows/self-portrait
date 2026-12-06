import { useEffect, useRef, useState } from 'react';

interface TechTextProps {
  text: string;
  ecoMode?: boolean;
  className?: string;
}

interface GlyphBox {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

interface GlyphSprite {
  image: HTMLCanvasElement;
  left: number;
  top: number;
}

interface GlyphState {
  char: string;
  x: number;
  box: GlyphBox;
  offset: { x: number; y: number };
  velocity: { x: number; y: number };
  outline: number;
  index: number;
  fill: GlyphSprite;
  dashes: GlyphSprite;
}

const LABEL_FONT = '10px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
const SPRING = 320;
const KICK_DECAY = 0.62;

const approach = (current: number, target: number, dt: number, seconds: number) =>
  current + (target - current) * (1 - Math.exp(-dt / seconds));

const noise = (...values: number[]) => {
  let h = 2166136261;
  for (const value of values) {
    h = Math.imul(h ^ (value | 0), 16777619);
    h ^= h >>> 13;
    h = Math.imul(h, 0x5bd1e995);
    h ^= h >>> 15;
  }
  return (h >>> 0) / 4294967296;
};

export function TechText({ text, ecoMode = false, className = '' }: TechTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [useFallback, setUseFallback] = useState(() => {
    if (typeof window === 'undefined') return true;
    const narrow = window.innerWidth < 640;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return Boolean(ecoMode || narrow || reduced);
  });

  useEffect(() => {
    const updateFallback = () => {
      const narrow = window.innerWidth < 640;
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      setUseFallback(Boolean(ecoMode || narrow || reduced));
    };
    updateFallback();
    window.addEventListener('resize', updateFallback, { passive: true });
    return () => window.removeEventListener('resize', updateFallback);
  }, [ecoMode]);

  useEffect(() => {
    if (useFallback) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const scratch = document.createElement('canvas');
    const scratchCtx = scratch.getContext('2d');
    if (!container || !canvas || !ctx || !scratchCtx) return;

    let width = 1;
    let height = 1;
    let dpr = 1;
    let raf = 0;
    let last = performance.now();
    let visible = false;
    let alive = true;
    let layoutKey = '';
    let sizeDirty = true;
    let glyphs: GlyphState[] = [];
    let wordBounds = { left: 0, right: 0, top: 0, bottom: 0, baseline: 0, size: 80 };
    let clock = 0;
    let pulse = 0;
    let placed = false;
    let dragging = -1;
    let cursor = '';
    const kicks: { index: number; at: number; velocity: number }[] = [];
    const press = { x: 0, y: 0, time: 0, index: -1 };
    const pointer = { x: 0, y: 0, inside: false };
    const grab = { x: 0, y: 0 };
    const lens = { x: 0, y: 0 };
    const frame = { x1: 0, y1: 0, x2: 0, y2: 0, alpha: 0, index: -1 };

    let wake = () => {};

    const invalidateLayout = () => {
      layoutKey = '';
      wake();
    };

    const getPalette = () => {
      const style = getComputedStyle(document.documentElement);
      const ink = style.getPropertyValue('--ink').trim() || '#111114';
      const accent = style.getPropertyValue('--accent').trim() || '#e8471c';
      return { ink, accent };
    };

    const setFont = (target: CanvasRenderingContext2D, size: number) => {
      target.font = `800 ${size}px "Inter", system-ui, -apple-system, sans-serif`;
      if ('letterSpacing' in target) {
        (target as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${-0.04 * size}px`;
      }
      target.textAlign = 'left';
      target.textBaseline = 'alphabetic';
    };

    const makeSprite = (
      size: number,
      baseline: number,
      char: string,
      gx: number,
      box: GlyphBox,
      stroke: boolean,
      ink: string,
    ): GlyphSprite => {
      const pad = 8;
      const left = box.x1 - pad;
      const top = box.y1 - pad;
      const w = Math.max(1, box.x2 - box.x1 + pad * 2);
      const h = Math.max(1, box.y2 - box.y1 + pad * 2);
      const image = document.createElement('canvas');
      image.width = Math.max(1, Math.ceil(w * dpr));
      image.height = Math.max(1, Math.ceil(h * dpr));
      const c = image.getContext('2d');
      if (!c) return { image, left, top };
      c.setTransform(dpr, 0, 0, dpr, -left * dpr, -top * dpr);
      setFont(c, size);
      if (stroke) {
        c.lineJoin = 'round';
        c.lineWidth = 3;
        c.lineCap = 'butt';
        c.strokeStyle = ink;
        c.setLineDash([5, 3]);
        c.strokeText(char, gx, baseline);
        c.setLineDash([]);
        c.globalCompositeOperation = 'destination-out';
        c.fillStyle = '#000000';
        c.fillText(char, gx, baseline);
        c.globalCompositeOperation = 'source-over';
      } else {
        c.fillStyle = ink;
        c.fillText(char, gx, baseline);
      }
      return { image, left, top };
    };

    const ensureLayout = (ink: string) => {
      const key = `${text}|${ink}|${width}|${height}|${dpr}`;
      if (key === layoutKey && glyphs.length > 0) return;
      layoutKey = key;

      const probe = scratchCtx;
      const baseSize = 128;
      setFont(probe, baseSize);
      let m = probe.measureText(text);
      const measuredW = Math.max(m.actualBoundingBoxLeft + m.actualBoundingBoxRight, m.width, 1);
      const measuredH = Math.max(m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, baseSize * 0.8);
      const fit = Math.min(1, (width * 0.94) / measuredW, (height * 0.72) / measuredH);
      const size = Math.max(30, baseSize * fit);
      setFont(probe, size);
      m = probe.measureText(text);
      const inkWidth = Math.max(m.actualBoundingBoxLeft + m.actualBoundingBoxRight, m.width);
      const inkHeight = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
      const start = Math.max(8, (width - inkWidth) / 2);
      const x = start + m.actualBoundingBoxLeft;
      const baseline = (height - inkHeight) / 2 + m.actualBoundingBoxAscent;

      wordBounds = {
        size,
        baseline,
        left: x - m.actualBoundingBoxLeft,
        right: x + m.actualBoundingBoxRight,
        top: baseline - m.actualBoundingBoxAscent,
        bottom: baseline + m.actualBoundingBoxDescent,
      };

      const chars = Array.from(text);
      const previous = glyphs;
      glyphs = [];
      let prefix = '';
      chars.forEach((char, i) => {
        prefix += char;
        const own = probe.measureText(char);
        const gx = x + probe.measureText(prefix).width - own.width;
        if (!char.trim()) return;
        const box: GlyphBox = {
          x1: gx - own.actualBoundingBoxLeft,
          y1: baseline - own.actualBoundingBoxAscent,
          x2: gx + own.actualBoundingBoxRight,
          y2: baseline + own.actualBoundingBoxDescent,
        };
        const kept = previous[glyphs.length];
        const same = kept?.char === char && kept.index === i;
        glyphs.push({
          char,
          x: gx,
          box,
          offset: same ? kept.offset : { x: 0, y: 0 },
          velocity: same ? kept.velocity : { x: 0, y: 0 },
          outline: same ? kept.outline : 0,
          index: i,
          fill: makeSprite(size, baseline, char, gx, box, false, ink),
          dashes: makeSprite(size, baseline, char, gx, box, true, ink),
        });
      });
    };

    const glyphAt = (x: number, y: number) => {
      if (y < wordBounds.top - 24 || y > wordBounds.bottom + 24) return -1;
      let best = -1;
      let bestDist = Infinity;
      glyphs.forEach((g, i) => {
        const x1 = g.box.x1 + g.offset.x;
        const x2 = g.box.x2 + g.offset.x;
        const d = x < x1 ? x1 - x : x > x2 ? x - x2 : 0;
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      return bestDist < 26 ? best : -1;
    };

    const crisp = (v: number) => (Math.round(v * dpr) + 0.5) / dpr;

    const perimeterPoint = (distance: number, w: number, h: number): [number, number, number, number] => {
      let d = ((distance % (2 * (w + h))) + 2 * (w + h)) % (2 * (w + h));
      if (d < w) return [frame.x1 + d, frame.y1, 0, -1];
      d -= w;
      if (d < h) return [frame.x2, frame.y1 + d, 1, 0];
      d -= h;
      if (d < w) return [frame.x2 - d, frame.y2, 0, 1];
      d -= w;
      return [frame.x1, frame.y2 - d, -1, 0];
    };

    const drawSpecks = (alpha: number, accent: string) => {
      const w = frame.x2 - frame.x1;
      const h = frame.y2 - frame.y1;
      if (w < 2 || h < 2) return;
      const perimeter = 2 * (w + h);
      const seed = frame.index + 1;
      const grid = 3;
      ctx.fillStyle = accent;
      ctx.strokeStyle = accent;

      for (let k = 0; k < 10; k++) {
        const period = 0.6 + noise(seed, k, 11) * 1.1;
        const t = pulse / period + noise(seed, k, 17);
        const cycle = Math.floor(t);
        const life = t - cycle;
        if (life > 0.68) continue;
        const [px, py, nx, ny] = perimeterPoint(noise(seed, k, cycle) * perimeter, w, h);
        const pick = noise(seed, k, cycle, 2);
        const size = pick < 0.5 ? 2 : pick < 0.8 ? 4 : 6;
        const out = 4 + Math.floor(noise(seed, k, cycle, 1) * 4) * grid;
        const x = frame.x1 + Math.round((px + nx * out - frame.x1) / grid) * grid;
        const y = frame.y1 + Math.round((py + ny * out - frame.y1) / grid) * grid;
        ctx.globalAlpha = alpha * (0.35 + 0.5 * noise(seed, k, cycle, 3));
        ctx.fillRect(Math.round(x - size / 2), Math.round(y - size / 2), size, size);
      }
      ctx.globalAlpha = 1;
    };

    const drawFrame = (accent: string) => {
      const glyph = glyphs[frame.index];
      if (!glyph || frame.alpha < 0.01) return;
      const a = frame.alpha;
      const x1 = crisp(frame.x1);
      const y1 = crisp(frame.y1);
      const x2 = crisp(frame.x2);
      const y2 = crisp(frame.y2);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = accent;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1;

      const moved = Math.hypot(glyph.offset.x, glyph.offset.y);
      if (moved > 1) {
        const hx = (glyph.box.x1 + glyph.box.x2) / 2;
        const hy = (glyph.box.y1 + glyph.box.y2) / 2;
        ctx.beginPath();
        ctx.moveTo(hx, hy);
        ctx.lineTo(hx + glyph.offset.x, hy + glyph.offset.y);
        ctx.setLineDash([3, 4]);
        ctx.globalAlpha = 0.45 * a;
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.beginPath();
      ctx.rect(x1, y1, x2 - x1, y2 - y1);
      ctx.globalAlpha = 0.55 * a;
      ctx.stroke();

      ctx.globalAlpha = 0.95 * a;
      for (const [cx, cy] of [
        [x1, y1],
        [x2, y1],
        [x2, y2],
        [x1, y2],
      ]) {
        ctx.fillRect(Math.round(cx) - 2, Math.round(cy) - 2, 5, 5);
      }
      ctx.globalAlpha = 1;

      drawSpecks(a, accent);

      ctx.font = LABEL_FONT;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'bottom';
      ctx.fillStyle = accent;
      ctx.globalAlpha = 0.78 * a;
      const label = `${glyph.char}  ${Math.round(glyph.box.x2 - glyph.box.x1)}×${Math.round(glyph.box.y2 - glyph.box.y1)}`;
      ctx.fillText(label, Math.round(frame.x1), Math.round(frame.y1) - 6);
      ctx.globalAlpha = 1;
    };

    const kick = (index: number) => {
      const strength = wordBounds.size * 9.5;
      kicks.push({ index, at: pulse, velocity: strength });
      for (let d = 1; d < glyphs.length; d++) {
        const velocity = strength * Math.pow(KICK_DECAY, d);
        if (velocity < 28) break;
        for (const j of [index - d, index + d]) {
          if (j >= 0 && j < glyphs.length) kicks.push({ index: j, at: pulse + d * 0.05, velocity });
        }
      }
      wake();
    };

    const tick = (now: number) => {
      raf = 0;
      if (sizeDirty) {
        sizeDirty = false;
        width = Math.max(1, container.clientWidth);
        height = Math.max(1, container.clientHeight);
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const pw = Math.round(width * dpr);
        const ph = Math.round(height * dpr);
        if (canvas.width !== pw) canvas.width = pw;
        if (canvas.height !== ph) canvas.height = ph;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      const { ink, accent } = getPalette();
      ensureLayout(ink);

      const damping = 2 * Math.sqrt(SPRING) * 0.62;
      const sweeping = !pointer.inside && dragging < 0;
      if (sweeping) clock += dt * 0.85;
      pulse += dt;

      let targetX = pointer.x;
      let targetY = pointer.y;
      if (sweeping) {
        targetX = wordBounds.left + (wordBounds.right - wordBounds.left) * (0.5 - 0.5 * Math.cos(clock * 0.45));
        targetY = wordBounds.top + (wordBounds.bottom - wordBounds.top) * 0.5;
      }

      const active = pointer.inside || sweeping || dragging >= 0;
      if (active && !placed) {
        lens.x = targetX;
        lens.y = targetY;
      }
      if (active) {
        const lag = pointer.inside ? 0.05 : 0.22;
        lens.x = approach(lens.x, targetX, dt, lag);
        lens.y = approach(lens.y, targetY, dt, lag);
      }
      placed = active;

      for (let k = kicks.length - 1; k >= 0; k--) {
        if (kicks[k].at > pulse) continue;
        const g = glyphs[kicks[k].index];
        if (g) g.velocity.y -= kicks[k].velocity;
        kicks.splice(k, 1);
      }

      let moving = false;
      glyphs.forEach((g, i) => {
        if (i === dragging) {
          g.offset.x = approach(g.offset.x, pointer.x - grab.x, dt, 0.03);
          g.offset.y = approach(g.offset.y, pointer.y - grab.y, dt, 0.03);
          g.velocity.x = 0;
          g.velocity.y = 0;
          moving = true;
          return;
        }
        if (
          Math.abs(g.offset.x) < 0.05 &&
          Math.abs(g.offset.y) < 0.05 &&
          Math.hypot(g.velocity.x, g.velocity.y) < 0.5
        ) {
          g.offset.x = 0;
          g.offset.y = 0;
          g.velocity.x = 0;
          g.velocity.y = 0;
          return;
        }
        g.velocity.x += (-SPRING * g.offset.x - damping * g.velocity.x) * dt;
        g.velocity.y += (-SPRING * g.offset.y - damping * g.velocity.y) * dt;
        g.offset.x += g.velocity.x * dt;
        g.offset.y += g.velocity.y * dt;
        moving = true;
      });

      const focus = dragging >= 0 ? dragging : active ? glyphAt(lens.x, lens.y) : -1;
      if (focus >= 0) {
        const g = glyphs[focus];
        const bx1 = g.box.x1 + g.offset.x - 6;
        const by1 = g.box.y1 + g.offset.y - 6;
        const bx2 = g.box.x2 + g.offset.x + 6;
        const by2 = g.box.y2 + g.offset.y + 6;
        if (frame.index < 0 || frame.alpha < 0.02) {
          frame.x1 = bx1;
          frame.y1 = by1;
          frame.x2 = bx2;
          frame.y2 = by2;
        }
        const glide = focus === dragging ? 0.02 : 0.08;
        frame.x1 = approach(frame.x1, bx1, dt, glide);
        frame.y1 = approach(frame.y1, by1, dt, glide);
        frame.x2 = approach(frame.x2, bx2, dt, glide);
        frame.y2 = approach(frame.y2, by2, dt, glide);
        frame.index = focus;
      }
      frame.alpha = approach(frame.alpha, focus >= 0 ? 1 : 0, dt, 0.1);

      glyphs.forEach((g, i) => {
        const target = i === focus && i !== dragging ? 1 : 0;
        g.outline = approach(g.outline, target, dt, 0.09);
        if (Math.abs(g.outline - target) > 0.002) moving = true;
        else g.outline = target;
      });

      const hovering = focus >= 0 && pointer.inside;
      const nextCursor = dragging >= 0 ? 'grabbing' : hovering ? 'grab' : '';
      if (nextCursor !== cursor) {
        cursor = nextCursor;
        container.style.cursor = nextCursor;
      }

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const g of glyphs) {
        if (g.outline < 0.999) {
          ctx.globalAlpha = 1 - g.outline;
          ctx.drawImage(
            g.fill.image,
            Math.round((g.fill.left + g.offset.x) * dpr),
            Math.round((g.fill.top + g.offset.y) * dpr),
          );
        }
        if (g.outline > 0.001) {
          ctx.globalAlpha = g.outline;
          ctx.drawImage(
            g.dashes.image,
            Math.round((g.dashes.left + g.offset.x) * dpr),
            Math.round((g.dashes.top + g.offset.y) * dpr),
          );
        }
      }
      ctx.globalAlpha = 1;
      drawFrame(accent);

      const settling = moving || kicks.length > 0 || (frame.alpha > 0.01 && frame.alpha < 0.99);
      if ((active || settling) && visible && alive) {
        raf = requestAnimationFrame(tick);
      }
    };

    wake = () => {
      if (raf || !visible || !alive) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const resize = () => {
      sizeDirty = true;
      wake();
    };

    const locate = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const onMove = (e: PointerEvent) => {
      locate(e);
      pointer.inside = true;
      wake();
    };

    const onLeave = () => {
      if (dragging >= 0) return;
      pointer.inside = false;
      wake();
    };

    const onDown = (e: PointerEvent) => {
      locate(e);
      pointer.inside = true;
      const index = glyphAt(pointer.x, pointer.y);
      press.x = pointer.x;
      press.y = pointer.y;
      press.time = performance.now();
      press.index = index;
      if (index >= 0) {
        dragging = index;
        grab.x = pointer.x - glyphs[index].offset.x;
        grab.y = pointer.y - glyphs[index].offset.y;
        container.setPointerCapture?.(e.pointerId);
      }
      wake();
    };

    const onUp = (e: PointerEvent) => {
      if (dragging >= 0) {
        dragging = -1;
        container.releasePointerCapture?.(e.pointerId);
        const rect = container.getBoundingClientRect();
        pointer.inside =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom;
      }
      if (e.type === 'pointerup' && press.index >= 0 && performance.now() - press.time < 450) {
        const rect = container.getBoundingClientRect();
        if (Math.hypot(e.clientX - rect.left - press.x, e.clientY - rect.top - press.y) < 6) {
          kick(press.index);
        }
      }
      press.index = -1;
      wake();
    };

    container.addEventListener('pointermove', onMove, { passive: true });
    container.addEventListener('pointerenter', onMove, { passive: true });
    container.addEventListener('pointerdown', onDown, { passive: true });
    container.addEventListener('pointerup', onUp, { passive: true });
    container.addEventListener('pointercancel', onUp, { passive: true });
    container.addEventListener('pointerleave', onLeave, { passive: true });

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (visible) {
        wake();
      }
    });
    io.observe(container);

    const themeObs = new MutationObserver(() => {
      layoutKey = '';
      wake();
    });
    themeObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    if (document.fonts) {
      document.fonts.ready.then(invalidateLayout, invalidateLayout);
    }

    resize();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      themeObs.disconnect();
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerenter', onMove);
      container.removeEventListener('pointerdown', onDown);
      container.removeEventListener('pointerup', onUp);
      container.removeEventListener('pointercancel', onUp);
      container.removeEventListener('pointerleave', onLeave);
    };
  }, [text, useFallback]);

  if (useFallback) {
    return (
      <div className={`py-4 sm:py-6 ${className}`}>
        <h1 className="font-display text-3xl font-extrabold tracking-tight uppercase sm:text-6xl md:text-7xl">
          {text}
        </h1>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative h-[135px] w-full select-none sm:h-[175px] md:h-[205px] ${className}`}
      aria-label={text}
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
      <span className="sr-only">{text}</span>
    </div>
  );
}
