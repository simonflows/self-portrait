import { useEffect, useRef, useState } from 'react';

interface FocusBlurTextProps {
  text: string;
  className?: string;
  instant?: boolean;
  staggerMs?: number;
}

export function FocusBlurText({
  text,
  className = '',
  instant = false,
  staggerMs = 45,
}: FocusBlurTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(instant);
  const words = text.split(' ');

  useEffect(() => {
    if (instant) {
      setVisible(true);
      return;
    }
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '-30px 0px', threshold: 0.1 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [instant]);

  return (
    <span ref={ref} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          data-visible={visible}
          className="focus-blur-word mr-[0.26em] last:mr-0"
          style={{ '--word-delay': `${Math.min(idx * staggerMs, 360)}ms` } as React.CSSProperties}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
