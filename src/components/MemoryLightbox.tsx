import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react';
import { MemoryPhoto } from '../data/memories';
import { SafeImage } from './SafeImage';

interface MemoryLightboxProps {
  photos: MemoryPhoto[];
  activeIndex: number | null;
  favorites: Record<string, boolean>;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
  onToggleFavorite: (id: string) => void;
}

export function MemoryLightbox({
  photos,
  activeIndex,
  favorites,
  onClose,
  onSelectIndex,
  onToggleFavorite,
}: MemoryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % photos.length);
      } else if (event.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, photos.length, onClose, onSelectIndex]);

  if (activeIndex === null || !photos[activeIndex]) {
    return null;
  }

  const photo = photos[activeIndex];
  const isFavorited = Boolean(favorites[photo.id]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1A1715]/92 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#FDF8F6] rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 max-h-[90vh] border border-[#EEDCE0]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close memory viewer"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#231418] flex items-center justify-center border border-[#EEDCE0] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE123C]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="lg:col-span-7 bg-[#1A0E12] relative flex items-center justify-center min-h-[320px] max-h-[60vh] lg:max-h-[90vh]">
          <SafeImage
            src={photo.src}
            alt={photo.title}
            fallbackTitle={photo.title}
            objectPosition={photo.objectPosition}
            priority
            className="w-full h-full object-contain max-h-[60vh] lg:max-h-[85vh]"
          />

          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between pointer-events-none">
            <button
              type="button"
              onClick={() =>
                onSelectIndex((activeIndex - 1 + photos.length) % photos.length)
              }
              aria-label="Previous memory"
              className="pointer-events-auto w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex + 1) % photos.length)}
              aria-label="Next memory"
              className="pointer-events-auto w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 md:p-10 flex flex-col justify-between overflow-y-auto bg-[#FDF8F6]">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#8C5B67] tabular-nums mb-4">
              <span>
                Photo {String(activeIndex + 1).padStart(2, '0')} of{' '}
                {String(photos.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{photo.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{photo.momentTag}</span>
            </div>

            <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#231418] leading-tight mb-2 [text-wrap:balance]">
              {photo.title}
            </h3>
            <p className="font-display italic text-base text-[#BE123C] mb-6">
              {photo.subtitle}
            </p>
            <p className="text-[15px] leading-[1.75] text-[#432B31]">
              {photo.story}
            </p>
          </div>

          <div className="pt-8 mt-8 border-t border-[#EEDCE0] flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onToggleFavorite(photo.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE123C] ${
                isFavorited
                  ? 'bg-[#BE123C] text-white hover:bg-[#9F1239]'
                  : 'bg-white border border-[#EEDCE0] text-[#231418] hover:border-[#BE123C]'
              }`}
            >
              <Heart
                className="w-4 h-4"
                fill={isFavorited ? 'currentColor' : 'none'}
              />
              <span>{isFavorited ? 'Loved' : 'Love This Photo'}</span>
            </button>

            <span className="text-xs text-[#8C5B67] hidden sm:inline">
              Use arrow keys to flip
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
