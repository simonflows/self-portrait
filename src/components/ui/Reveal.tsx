import { type ReactNode, useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
  instant?: boolean;
}

export function Reveal({ children, delayMs = 0, className = '', instant = false }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(instant);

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
      { rootMargin: '-40px 0px', threshold: 0.08 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [instant]);

  return (
    <div
      ref={ref}
      data-visible={visible}
      className={`reveal-item ${className}`}
      style={{ '--reveal-delay': `${delayMs}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
