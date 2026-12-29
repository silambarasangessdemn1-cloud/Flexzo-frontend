import { useState } from 'react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackClassName?: string;
  fallbackText?: string;
  loading?: 'lazy' | 'eager';
  objectFit?: 'cover' | 'contain';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackClassName = '',
  fallbackText,
  loading = 'lazy',
  objectFit = 'cover',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    const label = fallbackText || alt || 'FLEXZO';
    const initials = label
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('');

    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#e7f0ea] to-[#d6e5db] text-[#02361c] font-semibold select-none ${fallbackClassName || className}`}
      >
        {objectFit === 'contain' ? (
          <span className="text-xs tracking-wide px-2 text-center truncate max-w-full">
            {label}
          </span>
        ) : (
          <>
            <svg
              aria-hidden="true"
              viewBox="0 0 320 220"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 h-full w-full"
            >
              <circle cx="260" cy="28" r="85" fill="#d4a246" opacity=".28" />
              <circle cx="28" cy="204" r="105" fill="#02361c" opacity=".09" />
              <path
                d="M92 154c0-38 30-68 68-68s68 30 68 68v66H92z"
                fill="#02361c"
                opacity=".84"
              />
              <circle cx="160" cy="72" r="38" fill="#f3c98b" />
              <path
                d="M122 69c0-24 16-42 38-42s38 18 38 42c-11-8-24-12-38-12s-27 4-38 12z"
                fill="#123c2d"
              />
              <path
                d="M33 176h254"
                stroke="#d4a246"
                strokeWidth="3"
                strokeLinecap="round"
                opacity=".75"
              />
            </svg>
            <span className="relative mt-auto mb-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] tracking-wide shadow-sm">
              {initials || 'UG'}
            </span>
          </>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
