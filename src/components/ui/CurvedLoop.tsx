import { Fragment, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';

interface CurvedLoopProps {
  marqueeText: string;
  separator?: string;
  speed?: number;
  curveAmount?: number;
  ecoMode?: boolean;
  className?: string;
}

const VIEW_WIDTH = 1440;
const VIEW_HEIGHT = 110;
const wrapOffset = (value: number, length: number) =>
  length > 0 ? (((value % length) + length) % length) - length : value;

export function CurvedLoop({
  marqueeText,
  separator = '✦',
  speed = 1.4,
  curveAmount = 140,
  ecoMode = false,
  className = '',
}: CurvedLoopProps) {
  const body = useMemo(() => marqueeText.trim(), [marqueeText]);
  const phrase = `${body}\u00A0${separator}\u00A0`;
  const pathId = `curve-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const wrapperRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const measureRef = useRef<SVGTextElement>(null);
  const textPathRef = useRef<SVGTextPathElement>(null);

  const [spacing, setSpacing] = useState(0);
  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const hoverRef = useRef(false);
  const dragRef = useRef({ active: false, x: 0, time: 0, scale: 1 });

  const pathD = useMemo(() => `M-100,40 Q720,${40 + curveAmount} 1540,40`, [curveAmount]);

  useLayoutEffect(() => {
    const measure = () => {
      if (measureRef.current) {
        const len = measureRef.current.getComputedTextLength();
        if (len > 0) setSpacing(len);
      }
    };
    measure();
    document.fonts?.ready.then(measure);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (ro && svgRef.current) ro.observe(svgRef.current);
    return () => ro?.disconnect();
  }, [phrase]);

  useEffect(() => {
    if (!spacing) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (ecoMode || reduced) {
      if (textPathRef.current) {
        textPathRef.current.setAttribute('startOffset', '0px');
      }
      return;
    }

    let raf = 0;
    let last = 0;
    let visible = false;

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;

      if (!dragRef.current.active) {
        const target = hoverRef.current ? 0 : -speed * 56;
        velocityRef.current += (target - velocityRef.current) * (1 - Math.exp(-dt * 3));
        const step = velocityRef.current * dt;
        if (Math.abs(step) > 0.001) {
          offsetRef.current = wrapOffset(offsetRef.current + step, spacing);
          textPathRef.current?.setAttribute('startOffset', `${offsetRef.current}px`);
        }
      }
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

    if (wrapperRef.current) io.observe(wrapperRef.current);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [spacing, speed, ecoMode]);

  const copies = spacing > 0 ? Math.ceil(2200 / spacing) + 2 : 3;

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (ecoMode || !spacing) return;
    const rect = svgRef.current?.getBoundingClientRect();
    dragRef.current = {
      active: true,
      x: e.clientX,
      time: performance.now(),
      scale: VIEW_WIDTH / (rect?.width || VIEW_WIDTH),
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !spacing) return;
    const delta = (e.clientX - dragRef.current.x) * dragRef.current.scale;
    dragRef.current.x = e.clientX;
    offsetRef.current = wrapOffset(offsetRef.current + delta, spacing);
    textPathRef.current?.setAttribute('startOffset', `${offsetRef.current}px`);
  };

  const endDrag = () => {
    dragRef.current.active = false;
  };

  return (
    <div
      ref={wrapperRef}
      className={`relative w-full select-none overflow-hidden py-2 ${className}`}
      style={{ cursor: ecoMode ? 'default' : 'grab', touchAction: 'pan-y' }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerEnter={() => {
        hoverRef.current = true;
      }}
      onPointerLeave={() => {
        hoverRef.current = false;
        endDrag();
      }}
    >
      <svg
        ref={svgRef}
        className="block h-auto w-full overflow-visible"
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        role="img"
        aria-label={marqueeText}
      >
        <text
          ref={measureRef}
          xmlSpace="preserve"
          className="font-display text-[28px] font-bold uppercase tracking-wider"
          style={{ visibility: 'hidden', opacity: 0, pointerEvents: 'none' }}
        >
          {phrase}
        </text>
        <defs>
          <path id={pathId} d={pathD} fill="none" stroke="transparent" />
        </defs>
        <text
          xmlSpace="preserve"
          className="font-display text-[28px] font-bold uppercase tracking-wider"
          fill="currentColor"
          opacity={0.85}
        >
          <textPath ref={textPathRef} href={`#${pathId}`} startOffset="0px">
            {Array.from({ length: copies }, (_, i) => (
              <Fragment key={i}>
                {`${body}\u00A0`}
                <tspan fill="var(--accent)">{separator}</tspan>
                {'\u00A0'}
              </Fragment>
            ))}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
