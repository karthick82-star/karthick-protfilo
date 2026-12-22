import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';

/**
 * Renders Karthick's real die-cut sticker image (`public/images/karthick-profile.png`)
 * cleanly with transparent background and subtle vinyl sticker drop shadow.
 * Falls back to a geometric KV monogram crest only if the image file is missing.
 */
export default function ProfileEmblem({
  className = '',
  imgClassName = '',
  onImageResolved,
  variant = 'hero',
}) {
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let active = true;
    const probe = new Image();
    probe.src = siteConfig.profileImage;
    probe.onload = () => {
      if (!active) return;
      setStatus('ready');
      onImageResolved?.(true);
    };
    probe.onerror = () => {
      if (!active) return;
      setStatus('missing');
      onImageResolved?.(false);
    };
    return () => {
      active = false;
    };
  }, [onImageResolved]);

  if (status === 'ready') {
    return (
      <img
        src={siteConfig.profileImage}
        alt={siteConfig.profileImageAlt}
        className={`h-full w-full select-none object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.75)] drop-shadow-[0_0_28px_rgba(167,139,250,0.28)] ${imgClassName} ${className}`}
        draggable="false"
      />
    );
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[1.8rem] bg-[#0c0e15] ${className}`}
      role="img"
      aria-label={`${siteConfig.fullName} monogram emblem`}
    >
      <svg
        viewBox="0 0 360 360"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`crestGlow-${variant}`} cx="50%" cy="42%" r="55%">
            <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#6D5DD3" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#08090D" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="360" height="360" fill={`url(#crestGlow-${variant})`} />
        <polygon
          points="180,68 278,124 278,236 180,292 82,236 82,124"
          fill="rgba(167,139,250,0.035)"
          stroke="rgba(196,181,253,0.34)"
          strokeWidth="1.2"
        />
      </svg>
      <div className="relative z-10 flex flex-col items-center text-center">
        <span className="font-sora text-6xl font-bold tracking-[-0.06em] text-ink sm:text-7xl">
          {siteConfig.monogram}
        </span>
        <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.28em] text-highlight/85">
          {siteConfig.brandName}
        </span>
      </div>
    </div>
  );
}
