import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Heart } from 'lucide-react';
import { BIRTHDAY_LETTERS, MEMORY_PHOTOS } from './data/memories';
import { Navbar } from './components/Navbar';
import { SafeImage } from './components/SafeImage';
import { ThenAndNow } from './components/ThenAndNow';
import { LoveNoteDeck } from './components/LoveNoteDeck';
import { MemoryGallery } from './components/MemoryGallery';
import { BirthdayLetters } from './components/BirthdayLetters';
import { BirthdayCake } from './components/BirthdayCake';
import {
  CelebrationBurst,
  CelebrationBurstRequest,
} from './components/CelebrationBurst';

const STORAGE_KEY_FAVORITES = 'birthday_keepsake_favorites_v1';

const MARQUEE_ITEMS = [
  'happy birthday, babe',
  'from little you on the beach',
  'pretty in the afternoon sun',
  'cozy car rides with you',
  'my favorite smile',
  'love you always',
];

const AMBIENT_PETALS = [
  { left: '8%', delay: '0s', duration: '15s', size: 12 },
  { left: '22%', delay: '4s', duration: '18s', size: 10 },
  { left: '41%', delay: '1.5s', duration: '16s', size: 14 },
  { left: '63%', delay: '6s', duration: '19s', size: 11 },
  { left: '78%', delay: '2.5s', duration: '14s', size: 13 },
  { left: '91%', delay: '7s', duration: '17s', size: 10 },
];

export default function App() {
  const [favorites, setFavorites] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_FAVORITES);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [burstRequest, setBurstRequest] =
    useState<CelebrationBurstRequest | null>(null);

  const triggerCelebration = (
    mode: 'grand' | 'mini' = 'grand',
    originX?: number,
    originY?: number
  ) => {
    setBurstRequest((prev) => ({
      id: (prev?.id ?? 0) + 1,
      mode,
      originX,
      originY,
    }));
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_FAVORITES, JSON.stringify(favorites));
    } catch {
      // ignore storage errors
    }
  }, [favorites]);

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const heroPhoto = MEMORY_PHOTOS[0];
  const childhoodPeek = MEMORY_PHOTOS[2];

  return (
    <div className="min-h-screen bg-[#FDF8F6] text-[#231418] flex flex-col">
      <CelebrationBurst request={burstRequest} />
      <Navbar
        recipientName=""
        onCelebrate={(originX, originY) =>
          triggerCelebration('grand', originX, originY)
        }
      />

      <main className="flex-1">
        {/* Hero */}
        <section
          id="story"
          className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 px-6"
        >
          {/* Ambient drifting rose petals */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            {AMBIENT_PETALS.map((petal, idx) => (
              <svg
                key={idx}
                viewBox="0 0 24 24"
                style={{
                  left: petal.left,
                  width: petal.size,
                  height: petal.size,
                  animationDelay: petal.delay,
                  animationDuration: petal.duration,
                }}
                className="ambient-petal absolute -top-6 text-[#FDA4AF]/60"
                fill="currentColor"
              >
                <path d="M12 2C8 6 5 10.5 7 15.5C8.5 19.2 12 21 12 21C12 21 15.5 19.2 17 15.5C19 10.5 16 6 12 2Z" />
              </svg>
            ))}
          </div>

          <div className="max-w-6xl mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between py-2">
                <div>
                  <p className="inline-flex items-center gap-2 text-xs font-medium text-[#8C5B67] mb-5">
                    <Heart
                      className="w-3.5 h-3.5 text-[#BE123C]"
                      fill="currentColor"
                      aria-hidden="true"
                    />
                    <span>Made for Your Birthday</span>
                  </p>

                  <h1 className="font-display text-[clamp(2.5rem,4.5vw,4.15rem)] font-semibold leading-[1.06] tracking-tight text-[#231418] mb-6 [text-wrap:balance]">
                    Happy Birthday{' '}
                    <span className="italic font-normal text-[#BE123C]">
                      to my favorite person.
                    </span>
                  </h1>

                  <p className="text-[16px] md:text-[17px] leading-[1.75] text-[#4E353B] max-w-[52ch] mb-6">
                    I put my favorite photos of you in one place for your
                    birthday—starting with the one I have kept in my gallery for
                    nearly 7 years since I started loving you, all the way to
                    your cute selfies today.
                  </p>
                  <p className="font-display italic text-[17px] text-[#9F1239] max-w-[46ch] mb-9">
                    Hope this makes you smile today. I love you so much.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#then-and-now"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#231418] hover:bg-[#3A2228] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE123C]"
                  >
                    <span>See Your Photos</span>
                    <ArrowDown className="w-4 h-4" />
                  </a>

                  <a
                    href="#letters"
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-[#9F1239] hover:text-[#231418] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Read Your Letters</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Layered Portrait & Kid Polaroid Peek */}
              <div className="lg:col-span-6 relative">
                <a
                  href="#gallery"
                  className="group relative block h-[430px] sm:h-[510px] lg:h-full lg:min-h-[540px] rounded-2xl overflow-hidden border border-[#EEDCE0] bg-white shadow-md"
                >
                  <SafeImage
                    src={heroPhoto.src}
                    alt={heroPhoto.title}
                    fallbackTitle={heroPhoto.title}
                    objectPosition={heroPhoto.objectPosition}
                    priority
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1F1014]/80 via-[#1F1014]/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 pl-6 sm:pl-44 text-right sm:text-left">
                    <p className="text-xs text-[#F7D7DF] mb-1">
                      Saved in my gallery for nearly 7 years
                    </p>
                    <p className="font-display text-xl md:text-2xl font-semibold text-white">
                      {heroPhoto.title}
                    </p>
                  </div>
                </a>

                {/* Tucked Kid Photo Polaroid */}
                <a
                  href="#then-and-now"
                  className="hidden sm:block absolute -bottom-5 left-5 w-36 bg-white p-2 pb-3.5 rounded-xl border border-[#EEDCE0] shadow-lg -rotate-3 hover:rotate-0 transition-transform duration-300"
                  aria-label="Jump to kid photos"
                >
                  <div className="aspect-square rounded-lg overflow-hidden mb-2">
                    <SafeImage
                      src={childhoodPeek.src}
                      alt={childhoodPeek.title}
                      fallbackTitle={childhoodPeek.title}
                      objectPosition={childhoodPeek.objectPosition}
                      priority
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-center font-display italic text-[11px] text-[#8C5B67]">
                    Little you
                  </p>
                </a>
              </div>
            </div>

            {/* 4-Column Quick Highlights */}
            <div className="mt-16 pt-10 border-t border-[#EEDCE0] grid grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <p className="font-display text-3xl md:text-4xl font-semibold text-[#231418] tabular-nums">
                  {String(MEMORY_PHOTOS.length).padStart(2, '0')}
                </p>
                <p className="text-xs font-medium text-[#8C5B67] mt-1">
                  Favorite Photos
                </p>
              </div>
              <div>
                <p className="font-display text-3xl md:text-4xl font-semibold text-[#231418] tabular-nums">
                  07
                </p>
                <p className="text-xs font-medium text-[#8C5B67] mt-1">
                  Years Saving That Photo
                </p>
              </div>
              <div>
                <p className="font-display text-3xl md:text-4xl font-semibold text-[#231418] tabular-nums">
                  {String(BIRTHDAY_LETTERS.length).padStart(2, '0')}
                </p>
                <p className="text-xs font-medium text-[#8C5B67] mt-1">
                  Letters for You
                </p>
              </div>
              <div>
                <p className="font-display text-3xl md:text-4xl font-semibold text-[#BE123C] tabular-nums">
                  365
                </p>
                <p className="text-xs font-medium text-[#8C5B67] mt-1">
                  More Days to Love You
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Subtle Romantic Marquee Divider */}
        <div
          aria-hidden="true"
          className="border-y border-[#EEDCE0] bg-white py-3.5 overflow-hidden select-none"
        >
          <div className="animate-marquee font-display italic text-sm tracking-wide text-[#8C5B67]">
            {[0, 1].map((loopIndex) => (
              <div key={loopIndex} className="flex items-center gap-6 pr-6">
                {MARQUEE_ITEMS.map((item, idx) => (
                  <span
                    key={`${loopIndex}-${idx}`}
                    className="flex items-center gap-6 whitespace-nowrap"
                  >
                    <span>{item}</span>
                    <span className="text-[#BE123C]">♥</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Then & Now Kid Photos + Grown-Up Photos */}
        <ThenAndNow />

        {/* Interactive 7 Reasons Card Deck */}
        <LoveNoteDeck
          onSendKiss={(originX, originY) =>
            triggerCelebration('mini', originX, originY)
          }
        />

        {/* All 10 Photos Polaroid Scrapbook + Lightbox */}
        <MemoryGallery
          photos={MEMORY_PHOTOS}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />

        {/* 4 Open When Love Letters */}
        <BirthdayLetters />

        {/* Candlelit Birthday Cake & Confetti Finale */}
        <BirthdayCake recipientName="" onCelebrate={triggerCelebration} />
      </main>

      <footer className="border-t border-[#4A2731] bg-[#1F1014] py-8 px-6 text-[#D8B4BD]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="font-display italic text-sm text-[#F5D0D8]">
            Made with love just for you on your birthday.
          </p>
          <div className="flex items-center gap-6">
            <a href="#story" className="hover:text-white transition-colors">
              Back to top
            </a>
            <a
              href="#then-and-now"
              className="hover:text-white transition-colors"
            >
              Then &amp; Now
            </a>
            <a href="#gallery" className="hover:text-white transition-colors">
              All 11 Photos
            </a>
            <a href="#letters" className="hover:text-white transition-colors">
              Letters
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
