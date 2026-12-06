import { type ReactNode, useEffect, useRef } from 'react';

interface SkewCardProps {
  children: ReactNode;
  className?: string;
  ecoMode?: boolean;
}

export function SkewCard({ children, className = '', ecoMode = false }: SkewCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const canInteractiveRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fine = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    canInteractiveRef.current = Boolean(fine && !reduced && !ecoMode);
    if (!canInteractiveRef.current && cardRef.current) {
      cardRef.current.style.transform = '';
    }
  }, [ecoMode]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canInteractiveRef.current || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = x - cx;
    const dy = y - cy;
    const factor = Math.hypot(dx, dy) / Math.max(1, Math.hypot(cx, cy));
    const rotY = ((-dx / Math.max(1, cx)) * 3.4 * factor).toFixed(2);
    const rotX = ((dy / Math.max(1, cy)) * 2.5 * factor).toFixed(2);
    cardRef.current.style.transitionDuration = '0ms';
    cardRef.current.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    cardRef.current.style.setProperty('--spot-x', `${Math.round(x)}px`);
    cardRef.current.style.setProperty('--spot-y', `${Math.round(y)}px`);
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transitionDuration = '240ms';
    cardRef.current.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`dossier-card dossier-card-interactive spotlight-card rounded-2xl p-6 ${className}`}
      style={{
        transitionProperty: 'transform, border-color, background-color',
        transitionTimingFunction: 'var(--ease-out)',
        transitionDuration: '240ms',
      }}
    >
      {children}
    </div>
  );
}
