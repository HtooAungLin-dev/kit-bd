import { Heart } from 'lucide-react';
import { MEMORY_PHOTOS } from '../data/memories';
import { SafeImage } from './SafeImage';

export function ThenAndNow() {
  const beachBall = MEMORY_PHOTOS.find((p) => p.id === 'white-dress-beach-ball')!;
  const goldenHour = MEMORY_PHOTOS.find((p) => p.id === 'golden-hour-pagoda')!;
  const beachGrin = MEMORY_PHOTOS.find((p) => p.id === 'little-sunshine-beach')!;
  const peaceSmile = MEMORY_PHOTOS.find((p) => p.id === 'signature-peace-smile')!;

  return (
    <section
      id="then-and-now"
      className="py-20 md:py-28 px-6 bg-[#FAF1EE] border-b border-[#EEDCE0]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium text-[#8C5B67] mb-2">
            Then &amp; Now
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#231418] tracking-tight leading-[1.1] [text-wrap:balance]">
            From cute little kid,{' '}
            <span className="italic font-normal text-[#BE123C]">
              to the girl I love
            </span>
          </h2>
          <p className="text-[15px] leading-relaxed text-[#5C4148] mt-4 max-w-[56ch]">
            Putting your kid photos next to your photos today honestly makes my
            heart melt. You grew up so sweet, and you still have the exact same
            happy face.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Pairing 1 */}
          <article className="bg-white border border-[#EEDCE0] rounded-2xl p-6 md:p-8 shadow-sm">
            <div className="grid grid-cols-2 gap-4 mb-6">
              <figure className="bg-[#FDF8F6] p-2.5 pb-4 rounded-xl border border-[#F0E2E5] -rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="aspect-[3/4] rounded-lg overflow-hidden mb-3">
                  <SafeImage
                    src={beachBall.src}
                    alt={beachBall.title}
                    fallbackTitle={beachBall.title}
                    objectPosition={beachBall.objectPosition}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-center font-display italic text-xs text-[#6B4A52]">
                  Little you &amp; your beach ball
                </figcaption>
              </figure>

              <figure className="bg-[#FDF8F6] p-2.5 pb-4 rounded-xl border border-[#F0E2E5] rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="aspect-[3/4] rounded-lg overflow-hidden mb-3">
                  <SafeImage
                    src={goldenHour.src}
                    alt={goldenHour.title}
                    fallbackTitle={goldenHour.title}
                    objectPosition={goldenHour.objectPosition}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-center font-display italic text-xs text-[#BE123C]">
                  You in the afternoon sun
                </figcaption>
              </figure>
            </div>

            <div className="pt-2 border-t border-[#F3E5E8]">
              <h3 className="font-display text-xl font-semibold text-[#231418] mb-2">
                Same sweet eyes, all grown up
              </h3>
              <p className="text-sm leading-relaxed text-[#5C4148]">
                Little you hugging that beach ball had no idea how much someone
                would love you one day. Looking at how sweet you turned out
                makes me smile so much.
              </p>
            </div>
          </article>

          {/* Pairing 2 */}
          <article className="bg-white border border-[#EEDCE0] rounded-2xl p-6 md:p-8 shadow-sm">
            <div className="grid grid-cols-2 gap-4 mb-6">
              <figure className="bg-[#FDF8F6] p-2.5 pb-4 rounded-xl border border-[#F0E2E5] rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="aspect-[3/4] rounded-lg overflow-hidden mb-3">
                  <SafeImage
                    src={beachGrin.src}
                    alt={beachGrin.title}
                    fallbackTitle={beachGrin.title}
                    objectPosition={beachGrin.objectPosition}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-center font-display italic text-xs text-[#6B4A52]">
                  Big beach grin
                </figcaption>
              </figure>

              <figure className="bg-[#FDF8F6] p-2.5 pb-4 rounded-xl border border-[#F0E2E5] -rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="aspect-[3/4] rounded-lg overflow-hidden mb-3">
                  <SafeImage
                    src={peaceSmile.src}
                    alt={peaceSmile.title}
                    fallbackTitle={peaceSmile.title}
                    objectPosition={peaceSmile.objectPosition}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-center font-display italic text-xs text-[#BE123C]">
                  Still my favorite smile
                </figcaption>
              </figure>
            </div>

            <div className="pt-2 border-t border-[#F3E5E8] flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#231418] mb-2">
                  That smile never changed
                </h3>
                <p className="text-sm leading-relaxed text-[#5C4148]">
                  Years later, you still smile with your whole face like that.
                  It is still the prettiest thing to see.
                </p>
              </div>
              <Heart
                className="w-4 h-4 text-[#BE123C] shrink-0 mt-1"
                fill="currentColor"
                aria-hidden="true"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
