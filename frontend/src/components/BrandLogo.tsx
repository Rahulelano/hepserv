type BrandLogoProps = {
  brand: string;
  className?: string;
  variant?: 'full' | 'icon' | 'badge';
};

export default function BrandLogo({ brand, className = 'h-6', variant = 'full' }: BrandLogoProps) {
  const norm = brand.toLowerCase().trim();

  // 1. SAMSUNG (Authentic Blue Oval with White Stylized Lettering)
  if (norm === 'samsung') {
    if (variant === 'icon') {
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="40" height="40" rx="10" fill="#004fa0" />
          <path
            d="M8 20C8 14.5 13.4 10 20 10C26.6 10 32 14.5 32 20C32 25.5 26.6 30 20 30C13.4 30 8 25.5 8 20Z"
            fill="#004fa0"
          />
          <text
            x="20"
            y="23"
            textAnchor="middle"
            fill="white"
            fontFamily="Arial, sans-serif"
            fontWeight="900"
            fontSize="7"
            letterSpacing="0.8"
          >
            SAMSUNG
          </text>
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 160 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="80" cy="24" rx="76" ry="21" fill="#004fa0" />
        <g fill="white">
          <path d="M28 27.5C28.5 29 29.8 30 31.8 30C33.8 30 35 29 35 27.5C35 24 28 24.5 28 19.5C28 16.5 30.5 15 33.5 15C36 15 38 16.2 38.8 18.2L36 19.5C35.5 18.2 34.5 17.5 33.5 17.5C32 17.5 31 18.2 31 19.2C31 22.5 38 22 38 27C38 30.5 35 32 31.8 32C28.2 32 26 30 25.2 27.5L28 27.5Z" />
          <path d="M44.5 15.5L50.5 31.5H47.2L45.8 27.5H41.2L39.8 31.5H36.8L42.8 15.5H44.5ZM43.5 20.5L42.2 24.8H44.8L43.5 20.5Z" />
          <path d="M52 15.5H55.2L58.5 25.2L61.8 15.5H65V31.5H62.2V20.2L59.2 29H57.8L54.8 20.2V31.5H52V15.5Z" />
          <path d="M70 27.5C70.5 29 71.8 30 73.8 30C75.8 30 77 29 77 27.5C77 24 70 24.5 70 19.5C70 16.5 72.5 15 75.5 15C78 15 80 16.2 80.8 18.2L78 19.5C77.5 18.2 76.5 17.5 75.5 17.5C74 17.5 73 18.2 73 19.2C73 22.5 80 22 80 27C80 30.5 77 32 73.8 32C70.2 32 68 30 67.2 27.5L70 27.5Z" />
          <path d="M84 15.5H87V25C87 28 88.5 29.5 91 29.5C93.5 29.5 95 28 95 25V15.5H98V25C98 29.8 95 32 91 32C87 32 84 29.8 84 25V15.5Z" />
          <path d="M102 15.5H105.2L111.5 26.2V15.5H114.5V31.5H111.2L105 20.8V31.5H102V15.5Z" />
          <path d="M125 15C130 15 133 18.5 133 23.5C133 28.5 129.5 32 124.5 32C119.5 32 116.5 28.5 116.5 23.5C116.5 18.5 119.5 15 124.5 15H125ZM124.5 17.5C121.2 17.5 119.5 20 119.5 23.5C119.5 27 121.2 29.5 124.5 29.5C127.8 29.5 129.8 27.2 129.8 24.5V23.5H124.5V21.2H132.5C132.6 22 132.6 22.8 132.6 23.5C132.6 28.8 129.2 32 124.5 32" />
        </g>
      </svg>
    );
  }

  // 2. LG (Authentic Red Smiling Face Circle + White LG Typography)
  if (norm === 'lg') {
    return (
      <svg viewBox="0 0 120 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="18" fill="#A50034" />
        <circle cx="15" cy="14" r="2.2" fill="#E8E8E8" />
        <path
          d="M17 19.5V23H23"
          stroke="#E8E8E8"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 7C12.8 7 7 12.8 7 20C7 27.2 12.8 33 20 33C27.2 33 33 27.2 33 20C33 16 31 13 28.5 11"
          stroke="#E8E8E8"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {variant !== 'icon' && (
          <g fill="#004fa0">
            <path d="M50 8H56V27H69V32H50V8Z" />
            <path d="M86 8C76 8 70 14 70 20C70 26 76 32 86 32C95 32 101 27 101 20V19H86V24H95C94.5 26.5 91 28 86 28C80 28 76.5 24.5 76.5 20C76.5 15.5 80 12 86 12C91 12 94 14 95 16.5L100 13.5C98 10 93 8 86 8Z" />
          </g>
        )}
      </svg>
    );
  }

  // 3. BOSCH (Authentic Red Magnet Ring + Bold White BOSCH Typography)
  if (norm === 'bosch') {
    return (
      <svg viewBox="0 0 140 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(4, 4)">
          <circle cx="16" cy="16" r="14.5" stroke="#EA1B23" strokeWidth="3" fill="none" />
          <path d="M8 12H24M8 20H24" stroke="#EA1B23" strokeWidth="2.8" strokeLinecap="square" />
          <path d="M12 7V25M20 7V25" stroke="#EA1B23" strokeWidth="2.8" strokeLinecap="square" />
        </g>
        {variant !== 'icon' && (
          <g fill="#004fa0">
            <path d="M44 8H53C56.5 8 59 9.5 59 13C59 15 57.5 16.5 55.5 17C58 17.5 60 19.5 60 23C60 27 56.5 28.5 52.5 28.5H44V8ZM49 13V16.5H52C53.5 16.5 54.5 15.8 54.5 14.8C54.5 13.8 53.5 13 52 13H49ZM49 20V24H53C54.5 24 55.5 23.2 55.5 22C55.5 20.8 54.5 20 53 20H49Z" />
            <path d="M72 8C65.5 8 61 12.8 61 18.5C61 24.2 65.5 29 72 29C78.5 29 83 24.2 83 18.5C83 12.8 78.5 8 72 8ZM72 13C75.5 13 77.5 15.5 77.5 18.5C77.5 21.5 75.5 24 72 24C68.5 24 66.5 21.5 66.5 18.5C66.5 15.5 68.5 13 72 13Z" />
            <path d="M88 23C88.5 24.2 90 25 92 25C94 25 95 24.2 95 23C95 20 86 20.5 86 14.5C86 10.5 89.5 8 93.5 8C97 8 99.5 10 100.5 12.5L96 14C95.5 13 94.5 12 93.5 12C92 12 91 12.8 91 14C91 16.5 100 16 100 22.5C100 26.8 96.5 29 92 29C87.5 29 84.5 26.5 83.5 23.5L88 23Z" />
            <path d="M112 13C115 13 116.5 14.5 117 16L121 14C119.5 10.5 116.5 8 112 8C105.5 8 101 12.8 101 18.5C101 24.2 105.5 29 112 29C116.5 29 120 26.5 121.5 23L117 21C116.5 22.8 114.5 24 112 24C108.5 24 106.5 21.5 106.5 18.5C106.5 15.5 108.5 13 112 13Z" />
            <path d="M125 8H130V16H135V8H140V28.5H135V20.5H130V28.5H125V8Z" />
          </g>
        )}
      </svg>
    );
  }

  // 4. IFB (Authentic Red Solid Badge with Crisp White IFB Lettering)
  if (norm === 'ifb') {
    return (
      <svg viewBox="0 0 110 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="4" width="106" height="32" rx="6" fill="#ED1C24" />
        <text
          x="55"
          y="27"
          textAnchor="middle"
          fill="white"
          fontFamily="Arial, sans-serif"
          fontWeight="900"
          fontSize="23"
          letterSpacing="2"
        >
          IFB
        </text>
      </svg>
    );
  }

  // 5. SIEMENS (Luminous Teal Typography)
  if (norm === 'siemens' || norm === 'seimens') {
    return (
      <svg viewBox="0 0 140 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <g fill="#00d4e5">
          <path d="M10 25C10.5 27 12.5 28.5 15 28.5C17.5 28.5 19 27.2 19 25C19 21.5 10 21.8 10 15C10 11 13 8.5 17 8.5C21 8.5 23.5 10.5 24.5 13.5L20.8 15C20.2 13.5 18.8 12.2 17 12.2C15 12.2 13.8 13.2 13.8 14.8C13.8 18 22.8 17.5 22.8 24.5C22.8 28.8 19.5 31.5 15 31.5C10 31.5 7 28.8 6 25.5L10 25Z" />
          <path d="M29 9H33V31H29V9Z" />
          <path d="M38 9H49V12.8H42V17.8H48V21.5H42V27.2H49V31H38V9Z" />
          <path d="M54 9H58.5L64 21L69.5 9H74V31H70V17.5L65.5 27.5H62.5L58 17.5V31H54V9Z" />
          <path d="M79 9H90V12.8H83V17.8H89V21.5H83V27.2H90V31H79V9Z" />
          <path d="M95 9H99.5L107 22V9H111V31H106.8L99 18V31H95V9Z" />
          <path d="M118 25C118.5 27 120.5 28.5 123 28.5C125.5 28.5 127 27.2 127 25C127 21.5 118 21.8 118 15C118 11 121 8.5 125 8.5C129 8.5 131.5 10.5 132.5 13.5L128.8 15C128.2 13.5 126.8 12.2 125 12.2C123 12.2 121.8 13.2 121.8 14.8C121.8 18 130.8 17.5 130.8 24.5C130.8 28.8 127.5 31.5 123 31.5C118 31.5 115 28.8 114 25.5L118 25Z" />
        </g>
      </svg>
    );
  }

  // 6. GODREJ
  if (norm === 'godrej') {
    return (
      <img
        src="/images/brands/godrej.svg"
        alt="Godrej"
        className={`${className} object-contain filter brightness-110`}
      />
    );
  }

  // 7. BAJAJ (Authentic Blue Badge Typography)
  if (norm === 'bajaj') {
    return (
      <svg viewBox="0 0 130 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="4" width="126" height="32" rx="6" fill="#004fa0" />
        <text
          x="65"
          y="27"
          textAnchor="middle"
          fill="white"
          fontFamily="Arial, sans-serif"
          fontWeight="900"
          fontSize="20"
          letterSpacing="2.5"
        >
          BAJAJ
        </text>
      </svg>
    );
  }

  // 8. HAIER (Authentic Haier Cyan-Blue Wordmark)
  if (norm === 'haier') {
    return (
      <svg viewBox="0 0 130 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <text
          x="65"
          y="29"
          textAnchor="middle"
          fill="#0099ff"
          fontFamily="Arial, Helvetica, sans-serif"
          fontWeight="900"
          fontSize="28"
          letterSpacing="-0.5"
        >
          Haier
        </text>
      </svg>
    );
  }

  // 9. WHIRLPOOL (Gold Swirl + Royal Blue Wordmark)
  if (norm === 'whirlpool') {
    return (
      <svg viewBox="0 0 150 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="75" cy="20" rx="70" ry="17" stroke="#EDB630" strokeWidth="2.5" fill="none" transform="rotate(-5 75 20)" />
        <text
          x="75"
          y="27"
          textAnchor="middle"
          fill="#004fa0"
          fontFamily="Arial, Helvetica, sans-serif"
          fontWeight="900"
          fontSize="22"
          letterSpacing="0.5"
        >
          Whirlpool
        </text>
      </svg>
    );
  }

  // 10. SONY (Crisp Royal Blue Serif Wordmark)
  if (norm === 'sony') {
    return (
      <svg viewBox="0 0 140 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <text
          x="70"
          y="29"
          textAnchor="middle"
          fill="#004fa0"
          fontFamily="'Times New Roman', Georgia, serif"
          fontWeight="900"
          fontSize="30"
          letterSpacing="4"
        >
          SONY
        </text>
      </svg>
    );
  }

  // 11. MI / XIAOMI (Orange Icon + Royal Blue Wordmark)
  if (norm === 'mi' || norm === 'xiaomi') {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <svg viewBox="0 0 36 36" className="h-full w-auto aspect-square shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="36" height="36" rx="9" fill="#FF6700" />
          <path d="M10 11V25M15 11V25M15 16C15 13 18 11 21 11C24 11 25.5 13 25.5 16V25M25.5 19V25" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {variant !== 'icon' && (
          <span className="font-extrabold text-[#004fa0] text-sm tracking-wide">Mi TV</span>
        )}
      </div>
    );
  }

  // 12. DAIKIN (Cyan Triangle + Royal Blue Wordmark)
  if (norm === 'daikin') {
    return (
      <svg viewBox="0 0 150 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="10,32 30,8 38,32" fill="#0097E2" />
        {variant !== 'icon' && (
          <text x="48" y="28" fill="#004fa0" fontFamily="'Arial Black', Impact, sans-serif" fontWeight="900" fontStyle="italic" fontSize="21" letterSpacing="1">DAIKIN</text>
        )}
      </svg>
    );
  }

  // 13. O-GENERAL (Red Dot Ring + Crisp Deep Blue Wordmark)
  if (norm === 'o-general' || norm === 'ogeneral' || norm === 'general') {
    return (
      <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="20" r="12" stroke="#004fa0" strokeWidth="3" fill="none" />
        <circle cx="16" cy="20" r="6" fill="#ED1C24" />
        {variant !== 'icon' && (
          <text x="35" y="27" fill="#004fa0" fontFamily="'Helvetica Neue', Arial, sans-serif" fontWeight="900" fontSize="19" letterSpacing="1.5">GENERAL</text>
        )}
      </svg>
    );
  }

  // Fallback
  return (
    <span className={`inline-flex items-center justify-center font-bold px-2.5 py-1 rounded-lg bg-[#004fa0] text-white border border-[#004fa0] ${className}`}>
      {brand}
    </span>
  );
}
