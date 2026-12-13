import { useState } from 'react';
import { Heart, Mail, MailOpen } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BIRTHDAY_LETTERS } from '../data/memories';

function WaxSealIcon({ broken }: { broken: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
        broken
          ? 'bg-[#BE123C]/12 text-[#BE123C] border border-[#BE123C]/30'
          : 'bg-[#9F1239] text-[#FDF8F6] shadow-sm'
      }`}
    >
      {broken ? (
        <MailOpen className="w-4 h-4" strokeWidth={1.7} />
      ) : (
        <Heart className="w-4 h-4" fill="currentColor" />
      )}
    </span>
  );
}

export function BirthdayLetters() {
  const [selectedId, setSelectedId] = useState<string>(BIRTHDAY_LETTERS[0].id);
  const [openedIds, setOpenedIds] = useState<Record<string, boolean>>({
    [BIRTHDAY_LETTERS[0].id]: true,
  });

  const activeLetter =
    BIRTHDAY_LETTERS.find((letter) => letter.id === selectedId) ||
    BIRTHDAY_LETTERS[0];

  const handleSelectLetter = (id: string) => {
    setSelectedId(id);
    setOpenedIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="letters"
      className="py-20 md:py-28 px-6 bg-[#FAF1EE] border-t border-[#EEDCE0]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[#8C5B67] mb-2">
            Open When Letters
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#231418] tracking-tight leading-[1.1] [text-wrap:balance]">
            Four little letters{' '}
            <span className="italic font-normal text-[#BE123C]">
              I wrote for you
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col divide-y divide-[#EEDCE0] border border-[#EEDCE0] rounded-2xl overflow-hidden bg-white shadow-sm">
            {BIRTHDAY_LETTERS.map((letter) => {
              const isSelected = letter.id === activeLetter.id;
              const isOpened = Boolean(openedIds[letter.id]);
              return (
                <button
                  key={letter.id}
                  type="button"
                  onClick={() => handleSelectLetter(letter.id)}
                  className={`w-full text-left p-6 transition-colors flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#BE123C] ${
                    isSelected
                      ? 'bg-[#FFF5F7]'
                      : 'bg-white hover:bg-[#FDF8F6]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#8C5B67] tabular-nums mb-1.5">
                      <span>Letter {letter.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{isOpened ? 'Opened' : 'Tap to open'}</span>
                    </div>
                    <p
                      className={`font-display text-lg font-medium leading-snug ${
                        isSelected ? 'text-[#9F1239]' : 'text-[#231418]'
                      }`}
                    >
                      {letter.prompt}
                    </p>
                  </div>

                  <WaxSealIcon broken={isOpened} />
                </button>
              );
            })}
          </div>

          <article className="lg:col-span-7 bg-white border border-[#EEDCE0] rounded-2xl p-8 md:p-12 shadow-sm flex flex-col justify-between relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLetter.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-6 mb-8 border-b border-[#F3E5E8]">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#8C5B67] tabular-nums">
                      <Mail className="w-3.5 h-3.5 text-[#BE123C]" />
                      <span>Letter {activeLetter.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>Just for you</span>
                    </div>
                    <span className="text-xs text-[#8C5B67] tabular-nums">
                      {Object.keys(openedIds).length} /{' '}
                      {BIRTHDAY_LETTERS.length} read
                    </span>
                  </div>

                  <p className="font-display italic text-lg text-[#BE123C] mb-3">
                    {activeLetter.salutation}
                  </p>

                  <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#231418] mb-6 [text-wrap:balance]">
                    {activeLetter.title}
                  </h3>

                  <div className="space-y-4 text-[16px] leading-[1.8] text-[#432B31] max-w-[65ch]">
                    {activeLetter.body.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div className="mt-10 pt-6 border-t border-[#F3E5E8] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="font-display italic text-lg text-[#9F1239]">
                      {activeLetter.closing}
                    </p>
                    <p className="text-xs text-[#8C5B67] mt-1">
                      {activeLetter.postscript}
                    </p>
                  </div>
                  <Heart
                    className="w-5 h-5 text-[#BE123C] shrink-0"
                    fill="currentColor"
                    aria-hidden="true"
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </article>
        </div>
      </div>
    </section>
  );
}
