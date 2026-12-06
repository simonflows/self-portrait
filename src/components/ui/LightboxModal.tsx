import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { PortfolioArtwork } from '../../data/portraitData';

interface LightboxModalProps {
  artwork: PortfolioArtwork | null;
  onClose: () => void;
}

export function LightboxModal({ artwork, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!artwork) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [artwork, onClose]);

  if (!artwork) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={artwork.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="modal-card relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#101013] p-4 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[#10b981]">
              {artwork.category}
            </span>
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
              {artwork.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть просмотр"
            className="action-btn inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl bg-black/50">
          <img
            src={artwork.src}
            alt={artwork.title}
            className="max-h-[70vh] w-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
}
