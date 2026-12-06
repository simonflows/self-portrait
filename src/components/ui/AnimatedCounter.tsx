import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  ecoMode?: boolean;
}

export function AnimatedCounter({
  target,
  suffix = '',
  prefix = '',
  ecoMode = false,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(ecoMode ? target : 0);
  const doneRef = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (ecoMode || reduced) {
      setValue(target);
      doneRef.current = true;
      return;
    }

    const node = ref.current;
    if (!node) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || doneRef.current) return;
        doneRef.current = true;
        const start = performance.now();
        const duration = 650;

        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setValue(Math.round(target * eased));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        io.disconnect();
      },
      { threshold: 0.2 },
    );

    io.observe(node);
    return () => io.disconnect();
  }, [target, ecoMode]);

  return (
    <span ref={ref} className="font-mono-tech">
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
