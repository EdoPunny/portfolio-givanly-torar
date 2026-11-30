import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-light-secondary-container via-light-surface-container-low to-swatch-peach/60 text-light-primary"
      >
        <span className="material-symbols-outlined text-4xl text-light-secondary mb-2" aria-hidden="true">
          palette
        </span>
        <span className="font-headline text-xl text-light-primary">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

/**
 * Custom vector illustration for Hero Collage Panel 3:
 * Illustrated packaging and botanical motif design.
 */
export const CollagePackagingArt: React.FC = () => (
  <svg
    viewBox="0 0 400 300"
    className="w-full h-full object-cover"
    role="img"
    aria-label="Illustrated packaging and botanical motif design"
    preserveAspectRatio="xMidYMid slice"
  >
    <rect width="400" height="300" fill="#F4D9B8" />
    {/* Subtle warm cream block & diagonal botanical field */}
    <path d="M0 0 H220 L170 300 H0 Z" fill="#FAF9FA" opacity="0.55" />
    <circle cx="325" cy="70" r="46" fill="#83D3DE" />
    <circle cx="325" cy="70" r="24" fill="#0B2E3D" />

    {/* Botanical sprigs background */}
    <g stroke="#0B2E3D" strokeWidth="3" fill="none" strokeLinecap="round">
      <path d="M55 280 C65 200, 48 130, 85 52" />
      <path d="M335 285 C325 220, 352 165, 345 125" />
    </g>
    <g fill="#8B6D3B">
      <ellipse cx="45" cy="185" rx="18" ry="8" transform="rotate(-32 45 185)" />
      <ellipse cx="88" cy="148" rx="19" ry="8" transform="rotate(28 88 148)" />
      <ellipse cx="52" cy="108" rx="16" ry="7" transform="rotate(-24 52 108)" />
      <ellipse cx="95" cy="78" rx="15" ry="7" transform="rotate(35 95 78)" />
    </g>
    <g fill="#83D3DE">
      <ellipse cx="318" cy="215" rx="17" ry="8" transform="rotate(-28 318 215)" />
      <ellipse cx="358" cy="185" rx="17" ry="8" transform="rotate(25 358 185)" />
      <ellipse cx="325" cy="150" rx="15" ry="7" transform="rotate(-20 325 150)" />
    </g>

    {/* Illustrated Artisan Pouch Centerpiece */}
    <g transform="translate(128, 42)">
      <path
        d="M12 0 H132 L144 38 V206 C144 214 138 220 130 220 H14 C6 220 0 214 0 206 V38 Z"
        fill="#0B2E3D"
      />
      <path d="M12 0 H132 L140 26 H4 Z" fill="#254454" />
      <line x1="16" y1="16" x2="128" y2="16" stroke="#83D3DE" strokeWidth="3" strokeDasharray="6 5" />

      {/* Center Label */}
      <rect x="20" y="54" width="104" height="128" rx="14" fill="#FAF9FA" />
      <rect x="28" y="62" width="88" height="112" rx="10" fill="none" stroke="#8B6D3B" strokeWidth="2.5" />

      {/* Stylized Botanical Seal on Label */}
      <circle cx="72" cy="106" r="28" fill="#83D3DE" />
      <path d="M72 84 C84 96, 84 116, 72 128 C60 116, 60 96, 72 84 Z" fill="#633728" />
      <circle cx="72" cy="106" r="6" fill="#F4D9B8" />
      <rect x="40" y="146" width="64" height="8" rx="4" fill="#0B2E3D" />
      <rect x="52" y="160" width="40" height="5" rx="2.5" fill="#8B6D3B" />
    </g>

    {/* Decorative stamps */}
    <circle cx="62" cy="245" r="22" fill="#633728" />
    <circle cx="62" cy="245" r="14" fill="none" stroke="#F4D9B8" strokeWidth="2.5" strokeDasharray="4 3" />
    <circle cx="62" cy="245" r="5" fill="#83D3DE" />
  </svg>
);

/**
 * Custom vector illustration for Hero Collage Panel 4:
 * Whimsical woodland character illustration.
 */
export const CollageWoodlandArt: React.FC = () => (
  <svg
    viewBox="0 0 400 300"
    className="w-full h-full object-cover"
    role="img"
    aria-label="Whimsical woodland character illustration"
    preserveAspectRatio="xMidYMid slice"
  >
    <rect width="400" height="300" fill="#0B2E3D" />
    {/* Soft moon & rolling forest hills */}
    <circle cx="315" cy="64" r="34" fill="#F4D9B8" />
    <circle cx="302" cy="58" r="28" fill="#0B2E3D" />
    <path d="M0 225 Q100 175 215 215 T400 195 V300 H0 Z" fill="#254454" />
    <path d="M0 248 Q125 215 255 248 T400 235 V300 H0 Z" fill="#83D3DE" opacity="0.28" />

    {/* Stylized Pine Trees */}
    <g fill="#83D3DE" opacity="0.85">
      <polygon points="56,115 24,205 88,205" />
      <polygon points="56,82 32,148 80,148" />
    </g>
    <g fill="#8B6D3B">
      <polygon points="348,125 316,215 380,215" />
      <polygon points="348,92 324,158 372,158" />
    </g>

    {/* Whimsical Woodland Fox Character */}
    <g transform="translate(132, 68)">
      {/* Tail */}
      <path d="M98 158 C148 152, 165 110, 140 88 C120 72, 95 106, 88 136 Z" fill="#8B6D3B" />
      <path d="M140 88 C148 96, 148 112, 134 116 C125 106, 128 92, 140 88 Z" fill="#F4D9B8" />

      {/* Body & Scarf */}
      <path d="M36 105 C26 142, 26 176, 44 188 H94 C112 176, 112 142, 102 105 Z" fill="#633728" />
      <path d="M48 116 C44 146, 48 174, 56 188 H82 C90 174, 94 146, 90 116 Z" fill="#F4D9B8" />
      <rect x="38" y="96" width="62" height="18" rx="9" fill="#83D3DE" />
      <path d="M84 106 L104 134 L88 140 L74 112 Z" fill="#83D3DE" />

      {/* Ears */}
      <polygon points="32,48 22,6 64,28" fill="#633728" />
      <polygon points="36,42 29,17 55,31" fill="#F4D9B8" />
      <polygon points="106,48 116,6 74,28" fill="#633728" />
      <polygon points="102,42 109,17 83,31" fill="#F4D9B8" />

      {/* Head */}
      <ellipse cx="69" cy="64" rx="44" ry="36" fill="#8B6D3B" />
      <path d="M25 64 C32 92, 52 100, 69 100 C86 100, 106 92, 113 64 C94 74, 80 72, 69 60 C58 72, 44 74, 25 64 Z" fill="#F4D9B8" />

      {/* Eyes & Nose */}
      <circle cx="51" cy="58" r="4.5" fill="#0B2E3D" />
      <circle cx="87" cy="58" r="4.5" fill="#0B2E3D" />
      <circle cx="52.5" cy="56.5" r="1.5" fill="#FAF9FA" />
      <circle cx="88.5" cy="56.5" r="1.5" fill="#FAF9FA" />
      <ellipse cx="69" cy="74" rx="6" ry="4.5" fill="#0B2E3D" />
    </g>

    {/* Stars */}
    <g fill="#F4D9B8">
      <circle cx="92" cy="54" r="3" />
      <circle cx="242" cy="40" r="2.5" />
      <circle cx="115" cy="112" r="2" />
      <circle cx="292" cy="136" r="2.5" />
    </g>
  </svg>
);
