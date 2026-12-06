const CHAR_MAP: Record<string, number[][]> = {
  '0': [
    [1, 1, 1],
    [1, 0, 1],
    [1, 0, 1],
    [1, 0, 1],
    [1, 1, 1],
  ],
  '1': [
    [0, 1, 0],
    [1, 1, 0],
    [0, 1, 0],
    [0, 1, 0],
    [1, 1, 1],
  ],
  '2': [
    [1, 1, 1],
    [0, 0, 1],
    [1, 1, 1],
    [1, 0, 0],
    [1, 1, 1],
  ],
  '6': [
    [1, 1, 1],
    [1, 0, 0],
    [1, 1, 1],
    [1, 0, 1],
    [1, 1, 1],
  ],
  '-': [
    [0, 0],
    [0, 0],
    [1, 1],
    [0, 0],
    [0, 0],
  ],
};

interface LedBadgeProps {
  text?: string;
  className?: string;
}

export function LedBadge({ text = '2026', className = '' }: LedBadgeProps) {
  const chars = text.split('');
  const cols = chars.reduce((acc, ch) => acc + ((CHAR_MAP[ch]?.[0].length ?? 2) + 1), 0) - 1;
  const rows = 5;

  const dots: { x: number; y: number; lit: boolean }[] = [];
  let offsetX = 0;
  for (const ch of chars) {
    const pattern = CHAR_MAP[ch] ?? CHAR_MAP['-'];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < pattern[r].length; c++) {
        dots.push({ x: offsetX + c, y: r, lit: Boolean(pattern[r][c]) });
      }
    }
    offsetX += pattern[0].length + 1;
  }

  return (
    <div
      className={`group/led inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-2 py-1 ${className}`}
      title={`Год выпуска: ${text}`}
      aria-label={`LED индикатор ${text}`}
    >
      <svg
        className="h-3.5 w-auto"
        viewBox={`-0.3 -0.3 ${cols + 0.6} ${rows + 0.6}`}
        aria-hidden="true"
      >
        {dots.map((d, idx) => (
          <circle
            key={idx}
            cx={d.x + 0.35}
            cy={d.y + 0.35}
            r={0.32}
            className={
              d.lit
                ? 'fill-[var(--ink)] transition-colors duration-200 group-hover/led:fill-[var(--accent)]'
                : 'fill-[var(--border)]'
            }
          />
        ))}
      </svg>
    </div>
  );
}
