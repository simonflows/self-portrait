import { ArrowRight } from 'lucide-react';

interface ActionButtonProps {
  text: string;
  onClick?: () => void;
  className?: string;
}

export function ActionButton({ text, onClick, className = '' }: ActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`action-btn group/btn inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-3 rounded-xl bg-[var(--ink)] px-5 text-sm font-semibold whitespace-nowrap text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${className}`}
    >
      <span>{text}</span>
      <span className="relative flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--accent)] text-[var(--accent-ink)] transition-colors duration-200 group-hover/btn:bg-[var(--accent-ink)] group-hover/btn:text-[var(--accent)]">
        <ArrowRight className="absolute h-4 w-4 translate-x-0 transition-transform duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/btn:translate-x-7" />
        <ArrowRight className="absolute h-4 w-4 -translate-x-7 transition-transform duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/btn:translate-x-0" />
      </span>
    </button>
  );
}
