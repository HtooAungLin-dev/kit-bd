interface NavbarProps {
  recipientName: string;
  onCelebrate: (originX?: number, originY?: number) => void;
}

export function Navbar({ recipientName, onCelebrate }: NavbarProps) {
  const brandLabel = recipientName.trim()
    ? `For ${recipientName.trim()}, With Love`
    : 'For You, With Love';

  return (
    <header className="sticky top-0 z-40 bg-[#FDF8F6]/90 backdrop-blur-md border-b border-[#EEDCE0]">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
        <a
          href="#story"
          className="font-display italic text-lg font-semibold tracking-tight text-[#231418] whitespace-nowrap shrink-0 truncate max-w-[220px]"
        >
          {brandLabel}
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6B4A52]"
        >
          <a
            href="#story"
            className="hover:text-[#BE123C] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4"
          >
            Story
          </a>
          <a
            href="#then-and-now"
            className="hover:text-[#BE123C] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4"
          >
            Then &amp; Now
          </a>
          <a
            href="#gallery"
            className="hover:text-[#BE123C] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4"
          >
            Memories
          </a>
          <a
            href="#letters"
            className="hover:text-[#BE123C] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4"
          >
            Letters
          </a>
          <a
            href="#cake"
            className="hover:text-[#BE123C] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4"
          >
            Candles
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              onCelebrate(rect.left + rect.width / 2, rect.bottom + 8);
            }}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#BE123C] hover:bg-[#9F1239] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE123C]"
          >
            Celebrate
          </button>
        </div>
      </div>
    </header>
  );
}
