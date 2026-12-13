import { useMemo, useState } from 'react';
import { Expand, Heart } from 'lucide-react';
import { MemoryCategory, MemoryPhoto } from '../data/memories';
import { SafeImage } from './SafeImage';
import { MemoryLightbox } from './MemoryLightbox';

interface MemoryGalleryProps {
  photos: MemoryPhoto[];
  favorites: Record<string, boolean>;
  onToggleFavorite: (id: string) => void;
}

type FilterOption = 'all' | MemoryCategory;

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All 11 Photos' },
  { id: 'then-now', label: 'Little You & Now' },
  { id: 'candid', label: 'Cute & Cozy' },
  { id: 'joy', label: 'Favorite Smiles' },
];

export function MemoryGallery({
  photos,
  favorites,
  onToggleFavorite,
}: MemoryGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (activeFilter === 'all') return photos;
    return photos.filter((photo) => photo.category === activeFilter);
  }, [photos, activeFilter]);

  const favoriteCount = useMemo(
    () => Object.values(favorites).filter(Boolean).length,
    [favorites]
  );

  return (
    <section id="gallery" className="py-20 md:py-28 px-6 bg-[#FDF8F6]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-[#EEDCE0]">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#8C5B67] mb-2">
              Photo Scrapbook · Tap any Polaroid to read the note
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#231418] tracking-tight leading-[1.1] [text-wrap:balance]">
              All my favorite photos{' '}
              <span className="italic font-normal text-[#BE123C]">
                of you
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div
              role="tablist"
              aria-label="Filter photos"
              className="inline-flex items-center gap-1 p-1 bg-[#F5E7EA] rounded-lg"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveFilter(tab.id);
                      setLightboxIndex(null);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE123C] ${
                      isActive
                        ? 'bg-white text-[#231418] shadow-sm'
                        : 'text-[#6B4A52] hover:text-[#231418]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {favoriteCount > 0 && (
              <span className="text-xs font-medium text-[#BE123C] tabular-nums whitespace-nowrap">
                {favoriteCount} loved
              </span>
            )}
          </div>
        </div>

        {/* Polaroid Scrapbook Masonry Board - zero cropped faces, clean captions below */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-7 space-y-7">
          {visiblePhotos.map((photo, index) => {
            const isFavorited = Boolean(favorites[photo.id]);

            return (
              <article
                key={photo.id}
                className={`break-inside-avoid group relative bg-white p-3.5 pb-5 rounded-xl border border-[#EEDCE0] shadow-sm transition-transform duration-300 ease-out hover:rotate-0 hover:-translate-y-1 hover:shadow-md ${photo.tiltClass}`}
              >
                <div className="relative rounded-lg overflow-hidden bg-[#FAF1EE]">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="w-full block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE123C]"
                    aria-label={`Open photo ${photo.indexLabel}: ${photo.title}`}
                  >
                    <SafeImage
                      src={photo.src}
                      alt={photo.title}
                      fallbackTitle={photo.title}
                      objectPosition={photo.objectPosition}
                      className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onToggleFavorite(photo.id);
                    }}
                    aria-label={
                      isFavorited
                        ? `Remove ${photo.title} from favorites`
                        : `Love ${photo.title}`
                    }
                    className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isFavorited
                        ? 'bg-[#BE123C] text-white shadow-sm'
                        : 'bg-black/35 hover:bg-black/60 text-white backdrop-blur-sm'
                    }`}
                  >
                    <Heart
                      className="w-4 h-4"
                      fill={isFavorited ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="w-full text-left pt-4 px-1 flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[11px] text-[#8C5B67] tabular-nums mb-1">
                      <span>#{photo.indexLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{photo.momentTag}</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#231418] leading-snug">
                      {photo.title}
                    </h3>
                    <p className="font-display italic text-sm text-[#7D4B57] mt-0.5">
                      {photo.subtitle}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="mt-1 w-8 h-8 rounded-full bg-[#FDF8F6] border border-[#EEDCE0] text-[#8C5B67] group-hover:text-[#BE123C] group-hover:border-[#BE123C]/40 flex items-center justify-center shrink-0 transition-colors"
                  >
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      <MemoryLightbox
        photos={visiblePhotos}
        activeIndex={lightboxIndex}
        favorites={favorites}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(index) => setLightboxIndex(index)}
        onToggleFavorite={onToggleFavorite}
      />
    </section>
  );
}
