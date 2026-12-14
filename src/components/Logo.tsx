interface LogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function Logo({ variant = 'dark', compact = false }: LogoProps) {
  const isLight = variant === 'light';

  return (
    <a
      href="#home"
      className="inline-flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A64F] rounded-lg py-1"
      aria-label="Shree Mahakali Tours And Travels — Home"
    >
      {/* Bespoke geometric coach & horizon emblem */}
      <div
        className={`relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
          isLight
            ? 'bg-white/10 border-[#D6A64F]/50 text-white'
            : 'bg-[#101B2B] border-[#D6A64F]/40 text-white shadow-sm'
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className="w-6 h-6"
          aria-hidden="true"
        >
          <path
            d="M8 26V14.5C8 11.4624 10.4624 9 13.5 9H26.5C29.5376 9 32 11.4624 32 14.5V26"
            stroke="#D6A64F"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M11 21H29"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M14 30.5H26"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="13.5" cy="25.5" r="1.8" fill="#D6A64F" />
          <circle cx="26.5" cy="25.5" r="1.8" fill="#D6A64F" />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-bold tracking-tight transition-colors ${
            compact ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'
          } ${isLight ? 'text-white' : 'text-[#101B2B]'}`}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Shree Mahakali
        </span>
        <span
          className={`text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] mt-1 ${
            isLight ? 'text-[#D6A64F]' : 'text-[#174B82]'
          }`}
        >
          Tours And Travels
        </span>
      </div>
    </a>
  );
}
