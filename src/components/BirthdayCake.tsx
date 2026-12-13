import { useCallback, useEffect, useRef, useState } from 'react';
import { Flame, Heart, Music, RotateCcw, Sparkles, VolumeX, Wind } from 'lucide-react';

interface BirthdayCakeProps {
  recipientName: string;
  onCelebrate: (
    mode: 'grand' | 'mini',
    originX?: number,
    originY?: number
  ) => void;
}

const CANDLE_POSITIONS = [96, 138, 180, 222, 264];

const HAPPY_BIRTHDAY_MELODY: { freq: number; duration: number }[] = [
  { freq: 392.0, duration: 0.28 }, // G4
  { freq: 392.0, duration: 0.22 }, // G4
  { freq: 440.0, duration: 0.48 }, // A4
  { freq: 392.0, duration: 0.48 }, // G4
  { freq: 523.25, duration: 0.48 }, // C5
  { freq: 493.88, duration: 0.85 }, // B4

  { freq: 392.0, duration: 0.28 }, // G4
  { freq: 392.0, duration: 0.22 }, // G4
  { freq: 440.0, duration: 0.48 }, // A4
  { freq: 392.0, duration: 0.48 }, // G4
  { freq: 587.33, duration: 0.48 }, // D5
  { freq: 523.25, duration: 0.85 }, // C5

  { freq: 392.0, duration: 0.28 }, // G4
  { freq: 392.0, duration: 0.22 }, // G4
  { freq: 783.99, duration: 0.48 }, // G5
  { freq: 659.25, duration: 0.48 }, // E5
  { freq: 523.25, duration: 0.48 }, // C5
  { freq: 493.88, duration: 0.48 }, // B4
  { freq: 440.0, duration: 0.72 }, // A4

  { freq: 698.46, duration: 0.28 }, // F5
  { freq: 698.46, duration: 0.22 }, // F5
  { freq: 659.25, duration: 0.48 }, // E5
  { freq: 523.25, duration: 0.48 }, // C5
  { freq: 587.33, duration: 0.48 }, // D5
  { freq: 523.25, duration: 1.0 }, // C5
];

export function BirthdayCake({
  recipientName,
  onCelebrate,
}: BirthdayCakeProps) {
  const [litCandles, setLitCandles] = useState<boolean[]>([
    true,
    true,
    true,
    true,
    true,
  ]);
  const [hasWished, setHasWished] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  const cakeSvgRef = useRef<SVGSVGElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const musicTimerRef = useRef<number | null>(null);

  const getCakeCenter = useCallback(() => {
    const rect = cakeSvgRef.current?.getBoundingClientRect();
    if (!rect) return { x: undefined, y: undefined };
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height * 0.35,
    };
  }, []);

  const stopMusic = useCallback(() => {
    if (musicTimerRef.current) {
      window.clearTimeout(musicTimerRef.current);
      musicTimerRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setIsPlayingMusic(false);
  }, []);

  useEffect(() => {
    return () => {
      stopMusic();
    };
  }, [stopMusic]);

  const toggleMusicBox = async () => {
    if (isPlayingMusic) {
      stopMusic();
      return;
    }

    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    if (ctx.state === 'suspended') {
      await ctx.resume().catch(() => {});
    }
    audioCtxRef.current = ctx;
    setIsPlayingMusic(true);

    let offset = ctx.currentTime + 0.06;
    let totalDuration = 0;

    for (const note of HAPPY_BIRTHDAY_MELODY) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, offset);

      gain.gain.setValueAtTime(0.0001, offset);
      gain.gain.exponentialRampToValueAtTime(0.14, offset + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, offset + note.duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(offset);
      osc.stop(offset + note.duration + 0.02);

      offset += note.duration + 0.04;
      totalDuration += note.duration + 0.04;
    }

    musicTimerRef.current = window.setTimeout(() => {
      stopMusic();
    }, totalDuration * 1000 + 200);
  };

  const litCount = litCandles.filter(Boolean).length;

  const handleToggleCandle = (idx: number) => {
    const rect = cakeSvgRef.current?.getBoundingClientRect();
    const candleX = rect
      ? rect.left + (CANDLE_POSITIONS[idx] / 360) * rect.width
      : undefined;
    const candleY = rect ? rect.top + (45 / 270) * rect.height : undefined;

    const wasLit = litCandles[idx];
    const next = [...litCandles];
    next[idx] = !wasLit;
    setLitCandles(next);

    if (next.every((c) => !c)) {
      setHasWished(true);
      const center = getCakeCenter();
      onCelebrate('grand', center.x, center.y);
    } else if (wasLit) {
      onCelebrate('mini', candleX, candleY);
    }
  };

  const handleBlowAll = () => {
    setLitCandles([false, false, false, false, false]);
    setHasWished(true);
    const center = getCakeCenter();
    onCelebrate('grand', center.x, center.y);
  };

  const handleRelight = () => {
    setLitCandles([true, true, true, true, true]);
    setHasWished(false);
  };

  const displayName = recipientName.trim() || 'my love';

  return (
    <section
      id="cake"
      className="py-24 md:py-32 px-6 bg-[#1F1014] text-[#FDF8F6] relative overflow-hidden"
    >
      {/* Warm candlelight ambient aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-12 mx-auto w-[520px] h-[520px] rounded-full opacity-25 blur-3xl transition-opacity duration-700"
        style={{
          background:
            litCount > 0
              ? 'radial-gradient(circle, rgba(245,158,11,0.55) 0%, rgba(225,29,72,0.28) 45%, transparent 72%)'
              : 'radial-gradient(circle, rgba(225,29,72,0.4) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <p className="text-xs font-medium tracking-[0.01em] text-[#E6B8C2] mb-2">
          Birthday Cake · Make a Wish
        </p>
        <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#FDF8F6] tracking-tight mb-4 [text-wrap:balance]">
          Close your eyes{' '}
          <span className="italic font-normal text-[#FDA4AF]">
            &amp; make a wish
          </span>
        </h2>
        <p className="text-[15px] text-[#E6CDD3] max-w-xl mx-auto mb-12 tracking-[0.01em]">
          Play the birthday song, think of what you want most this year, and
          blow out all five candles.
        </p>

        <div className="bg-[#2B171D]/90 border border-[#4A2731] rounded-2xl p-8 md:p-12 shadow-2xl">
          <div className="flex justify-center mb-8">
            <svg
              ref={cakeSvgRef}
              viewBox="0 0 360 270"
              className="w-full max-w-[360px] h-auto select-none"
              role="img"
              aria-label="Interactive birthday cake with five candles"
            >
              {/* Warm candlelight halo behind candles */}
              {litCount > 0 && (
                <ellipse
                  cx="180"
                  cy="54"
                  rx="115"
                  ry="42"
                  fill="#F59E0B"
                  opacity={0.07 + litCount * 0.025}
                />
              )}

              {/* Plate */}
              <ellipse cx="180" cy="242" rx="142" ry="15" fill="#462630" />
              <ellipse cx="180" cy="238" rx="134" ry="12" fill="#F8ECEF" />

              {/* Bottom cake tier */}
              <rect
                x="66"
                y="164"
                width="228"
                height="70"
                rx="14"
                fill="#F7D2DA"
                stroke="#E5A9B6"
                strokeWidth="1.5"
              />
              {/* Bottom frosting drip */}
              <path
                d="M66 176 Q85 192 104 176 Q123 194 142 176 Q161 190 180 176 Q199 194 218 176 Q237 190 256 176 Q275 192 294 176 L294 164 L66 164 Z"
                fill="#FFF8F9"
              />

              {/* Top cake tier */}
              <rect
                x="92"
                y="108"
                width="176"
                height="58"
                rx="12"
                fill="#FCE6EA"
                stroke="#E5A9B6"
                strokeWidth="1.5"
              />
              {/* Top frosting drip */}
              <path
                d="M92 120 Q110 135 128 120 Q145 137 163 120 Q180 135 198 120 Q215 136 233 120 Q250 134 268 120 L268 108 L92 108 Z"
                fill="#FFFFFF"
              />

              {/* Berry / rose pearl details */}
              <circle cx="122" cy="198" r="4.5" fill="#BE123C" />
              <circle cx="180" cy="202" r="4.5" fill="#BE123C" />
              <circle cx="238" cy="198" r="4.5" fill="#BE123C" />

              {/* 5 interactive candles */}
              {CANDLE_POSITIONS.map((cx, index) => {
                const isLit = litCandles[index];
                return (
                  <g
                    key={cx}
                    onClick={() => handleToggleCandle(index)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={
                      isLit
                        ? `Blow out candle ${index + 1}`
                        : `Relight candle ${index + 1}`
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleToggleCandle(index);
                      }
                    }}
                  >
                    <rect
                      x={cx - 5}
                      y="64"
                      width="10"
                      height="44"
                      rx="3"
                      fill={index % 2 === 0 ? '#E11D48' : '#FB7185'}
                    />
                    <line
                      x1={cx - 4}
                      y1="76"
                      x2={cx + 4}
                      y2="72"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      opacity="0.7"
                    />
                    <line
                      x1={cx - 4}
                      y1="90"
                      x2={cx + 4}
                      y2="86"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      opacity="0.7"
                    />
                    <line
                      x1={cx}
                      y1="64"
                      x2={cx}
                      y2="56"
                      stroke="#2B2623"
                      strokeWidth="1.5"
                    />

                    {isLit ? (
                      <g className="candle-flame">
                        <ellipse
                          cx={cx}
                          cy="42"
                          rx="13"
                          ry="16"
                          fill="#F59E0B"
                          opacity="0.28"
                        />
                        <path
                          d={`M ${cx} 27 C ${cx + 7.5} 40 ${cx + 6} 53 ${cx} 54 C ${cx - 6} 53 ${cx - 7.5} 40 ${cx} 27 Z`}
                          fill="#F59E0B"
                        />
                        <path
                          d={`M ${cx} 35 C ${cx + 3.5} 43 ${cx + 3} 51 ${cx} 52 C ${cx - 3} 51 ${cx - 3.5} 43 ${cx} 35 Z`}
                          fill="#FEF08A"
                        />
                      </g>
                    ) : (
                      <g className="candle-smoke">
                        <circle
                          cx={cx}
                          cy="46"
                          r="3.5"
                          fill="#E6CDD3"
                          opacity="0.45"
                        />
                        <circle
                          cx={cx + 3}
                          cy="36"
                          r="4.5"
                          fill="#E6CDD3"
                          opacity="0.25"
                        />
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {litCount > 0 ? (
              <button
                type="button"
                onClick={handleBlowAll}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDA4AF]"
              >
                <Wind className="w-4 h-4" />
                <span>Blow Out Candles ({litCount})</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    const center = getCakeCenter();
                    onCelebrate('grand', center.x, center.y);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDA4AF]"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Celebrate</span>
                </button>
                <button
                  type="button"
                  onClick={handleRelight}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#231418] bg-[#FDF8F6] hover:bg-white rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDA4AF]"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Relight Candles</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={toggleMusicBox}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#FDF8F6] bg-[#3A1F27] hover:bg-[#4C2933] border border-[#5C3440] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDA4AF]"
            >
              {isPlayingMusic ? (
                <>
                  <VolumeX className="w-4 h-4 text-[#FDA4AF]" />
                  <span>Stop Song</span>
                </>
              ) : (
                <>
                  <Music className="w-4 h-4 text-[#FDA4AF]" />
                  <span>Play Birthday Song</span>
                </>
              )}
            </button>
          </div>

          {hasWished && (
            <div className="mt-10 pt-8 border-t border-[#4A2731] max-w-xl mx-auto">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#FDA4AF] mb-3">
                <Heart className="w-3.5 h-3.5" fill="currentColor" />
                <span>Happy Birthday</span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#FDF8F6] mb-3">
                I hope every wish comes true, {displayName}.
              </h3>
              <p className="font-display italic text-[16px] md:text-[17px] leading-relaxed text-[#F3D9DF]">
                Thank you for being in my life and making me so happy every
                single day. I love you so much, today and always.
              </p>
            </div>
          )}

          {!hasWished && litCount < 5 && (
            <p className="mt-6 text-xs text-[#E6B8C2] tabular-nums inline-flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-[#FDA4AF]" />
              <span>{litCount} candles left</span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
