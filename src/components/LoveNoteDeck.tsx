import { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Shuffle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LOVE_REASONS, MEMORY_PHOTOS } from '../data/memories';
import { SafeImage } from './SafeImage';

interface LoveNoteDeckProps {
  onSendKiss: (originX?: number, originY?: number) => void;
}

export function LoveNoteDeck({ onSendKiss }: LoveNoteDeckProps) {
  const [index, setIndex] = useState(0);
  const [kissesCount, setKissesCount] = useState(0);

  const reason = LOVE_REASONS[index];
  const matchedPhoto =
    MEMORY_PHOTOS.find((p) => p.id === reason.photoId) || MEMORY_PHOTOS[0];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + LOVE_REASONS.length) % LOVE_REASONS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % LOVE_REASONS.length);
  };

  const handleRandom = () => {
    if (LOVE_REASONS.length <= 1) return;
    let next = Math.floor(Math.random() * LOVE_REASONS.length);
    if (next === index) {
      next = (index + 1) % LOVE_REASONS.length;
    }
    setIndex(next);
  };

  return (
    <section
      id="reasons"
      className="py-20 md:py-28 px-6 bg-white border-y border-[#EEDCE0]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#8C5B67] mb-2">
              Little Things I Love About You
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#231418] tracking-tight [text-wrap:balance]">
              8 reasons why I love you so much
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={(e) => {
                setKissesCount((c) => c + 1);
                const rect = e.currentTarget.getBoundingClientRect();
                onSendKiss(rect.left + rect.width / 2, rect.top);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#BE123C] bg-[#FFF1F3] hover:bg-[#FFE4E8] border border-[#F5C2CB] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE123C]"
            >
              <Heart className="w-3.5 h-3.5" fill="currentColor" />
              <span>
                Send a Kiss{kissesCount > 0 ? ` (${kissesCount})` : ''}
              </span>
            </button>
          </div>
        </div>

        <div className="bg-[#FDF8F6] border border-[#EEDCE0] rounded-2xl p-6 md:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={reason.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-5">
                <div className="bg-white p-3 pb-5 rounded-xl border border-[#EEDCE0] shadow-sm max-w-sm mx-auto">
                  <div className="aspect-[4/5] rounded-lg overflow-hidden mb-3">
                    <SafeImage
                      src={matchedPhoto.src}
                      alt={matchedPhoto.title}
                      fallbackTitle={matchedPhoto.title}
                      objectPosition={matchedPhoto.objectPosition}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-center font-display italic text-sm text-[#6B4A52]">
                    {matchedPhoto.title}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#8C5B67] tabular-nums mb-4">
                    <span>
                      Reason {reason.number} of{' '}
                      {String(LOVE_REASONS.length).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{matchedPhoto.momentTag}</span>
                  </div>

                  <h3 className="font-display text-2xl md:text-4xl font-semibold text-[#231418] leading-tight mb-5 [text-wrap:balance]">
                    {reason.heading}
                  </h3>

                  <p className="text-[16px] md:text-[17px] leading-[1.75] text-[#4E353B] max-w-[54ch] mb-8">
                    {reason.note}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#EEDCE0] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous reason"
                      className="w-10 h-10 rounded-lg bg-white border border-[#EEDCE0] hover:border-[#BE123C] text-[#231418] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next reason"
                      className="w-10 h-10 rounded-lg bg-white border border-[#EEDCE0] hover:border-[#BE123C] text-[#231418] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleRandom}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#231418] hover:bg-[#3A2228] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>Show Me Another</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
