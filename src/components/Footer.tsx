import { ArrowUp, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onBackToTop: () => void;
}

export function Footer({ onBackToTop }: FooterProps) {
  return (
    <footer className="mt-24 border-t border-[var(--border)] bg-[var(--surface)] py-12 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-end sm:px-6">
        <div className="max-w-xl">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            РЕЗЮМЕ АВТОПОРТРЕТА // 2026
          </span>
          <p className="font-display mt-2 text-2xl font-bold text-[var(--ink)] sm:text-3xl">
            «Автопортрет в системе координат мира — живая архитектура в развитии.»
          </p>
          <p className="mt-3 text-base text-[var(--ink-muted)]">
            Семён Мельников · Итоговая работа по обществознанию · МИДиС · Челябинск
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="https://simonflows.github.io/"
            target="_blank"
            rel="noreferrer"
            className="action-btn inline-flex h-11 items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)]/70 px-4 text-sm font-medium text-[var(--ink)] hover:border-[var(--border-strong)]"
          >
            <span>Портфолио</span>
            <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" />
          </a>

          <button
            type="button"
            onClick={onBackToTop}
            aria-label="Наверх"
            className="action-btn inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl bg-[var(--ink)] text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
