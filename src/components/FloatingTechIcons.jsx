import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Floating developer stack icons requested by Karthick:
 * React.js, Node.js, MongoDB, Firebase, HTML5, CSS3, React Native.
 * Subtle GSAP floating drift + hover pop + gentle pointer parallax.
 */

function ReactIcon({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="5" fill="#61DAFB" />
      <ellipse cx="32" cy="32" rx="24" ry="9.5" stroke="#61DAFB" strokeWidth="2.8" />
      <ellipse
        cx="32"
        cy="32"
        rx="24"
        ry="9.5"
        stroke="#61DAFB"
        strokeWidth="2.8"
        transform="rotate(60 32 32)"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="24"
        ry="9.5"
        stroke="#61DAFB"
        strokeWidth="2.8"
        transform="rotate(120 32 32)"
      />
    </svg>
  );
}

function NodeIcon({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 6 54 18.7v26.6L32 58 10 45.3V18.7L32 6Z"
        fill="rgba(104,160,99,0.16)"
        stroke="#68A063"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <text
        x="32"
        y="37"
        textAnchor="middle"
        fill="#83CD29"
        fontSize="16"
        fontWeight="700"
        fontFamily="Space Grotesk, sans-serif"
      >
        JS
      </text>
    </svg>
  );
}

function MongoIcon({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 6c0 0 15 15.5 15 30.5C47 47.4 40.3 53.5 32 55c-8.3-1.5-15-7.6-15-18.5C17 21.5 32 6 32 6Z"
        fill="rgba(71,162,72,0.18)"
        stroke="#47A248"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M32 14v44" stroke="#69B569" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

function FirebaseIcon({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 46 23 11c.3-1.5 2.4-1.8 3-.3l7.2 14.5 9.8-10.2c1-1 2.7-.5 3 .9L50 46 32 56 16 46Z"
        fill="rgba(255,202,40,0.18)"
        stroke="#FFCA28"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M16 46 33.2 25.2 46 15.9 50 46 32 56 16 46Z"
        fill="rgba(255,143,0,0.22)"
      />
      <path d="M16 46 32 56l18-10" stroke="#FFA000" strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  );
}

function HtmlIcon({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 8h40l-4 40-16 6-16-6L12 8Z"
        fill="rgba(227,79,38,0.18)"
        stroke="#E34F26"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M42 20H22l1 11h18l-1.5 11L32 45l-7.5-3-.5-5"
        stroke="#F16529"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CssIcon({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 8h40l-4 40-16 6-16-6L12 8Z"
        fill="rgba(38,77,228,0.18)"
        stroke="#38BDF8"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M21 20h22l-1.4 10H23.5M40.8 30l-1.3 12L32 45l-7.5-3-.6-5.5"
        stroke="#60A5FA"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReactNativeIcon({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect
        x="18"
        y="7"
        width="28"
        height="50"
        rx="6"
        fill="rgba(167,139,250,0.14)"
        stroke="#C4B5FD"
        strokeWidth="2.4"
      />
      <circle cx="32" cy="31" r="2.8" fill="#61DAFB" />
      <ellipse cx="32" cy="31" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.8" />
      <ellipse
        cx="32"
        cy="31"
        rx="10"
        ry="4"
        stroke="#61DAFB"
        strokeWidth="1.8"
        transform="rotate(60 32 31)"
      />
      <ellipse
        cx="32"
        cy="31"
        rx="10"
        ry="4"
        stroke="#61DAFB"
        strokeWidth="1.8"
        transform="rotate(120 32 31)"
      />
      <line x1="28" y1="50" x2="36" y2="50" stroke="#C4B5FD" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const HERO_BADGES = [
  {
    id: 'react',
    label: 'React.js',
    Icon: ReactIcon,
    glow: 'rgba(97, 218, 251, 0.28)',
    border: 'rgba(97, 218, 251, 0.38)',
    pos: 'left-[-4%] top-[8%] sm:left-[-8%] sm:top-[6%]',
    floatY: -12,
    duration: 3.6,
    delay: 0,
  },
  {
    id: 'node',
    label: 'Node.js',
    Icon: NodeIcon,
    glow: 'rgba(104, 160, 99, 0.28)',
    border: 'rgba(104, 160, 99, 0.42)',
    pos: 'right-[-3%] top-[4%] sm:right-[-8%] sm:top-[8%]',
    floatY: 11,
    duration: 4.1,
    delay: 0.4,
  },
  {
    id: 'mongodb',
    label: 'MongoDB',
    Icon: MongoIcon,
    glow: 'rgba(71, 162, 72, 0.28)',
    border: 'rgba(71, 162, 72, 0.42)',
    pos: 'left-[-6%] top-[46%] sm:left-[-12%] sm:top-[44%]',
    floatY: -10,
    duration: 3.9,
    delay: 0.8,
  },
  {
    id: 'firebase',
    label: 'Firebase',
    Icon: FirebaseIcon,
    glow: 'rgba(255, 202, 40, 0.26)',
    border: 'rgba(255, 202, 40, 0.4)',
    pos: 'right-[-5%] top-[42%] sm:right-[-11%] sm:top-[44%]',
    floatY: 13,
    duration: 4.3,
    delay: 0.25,
  },
  {
    id: 'html',
    label: 'HTML5',
    Icon: HtmlIcon,
    glow: 'rgba(227, 79, 38, 0.28)',
    border: 'rgba(227, 79, 38, 0.42)',
    pos: 'left-[2%] bottom-[8%] sm:left-[-4%] sm:bottom-[10%]',
    floatY: -9,
    duration: 3.5,
    delay: 1.1,
  },
  {
    id: 'css',
    label: 'CSS3',
    Icon: CssIcon,
    glow: 'rgba(56, 189, 248, 0.28)',
    border: 'rgba(56, 189, 248, 0.42)',
    pos: 'right-[4%] bottom-[6%] sm:right-[-2%] sm:bottom-[8%]',
    floatY: 10,
    duration: 4.0,
    delay: 0.6,
  },
  {
    id: 'react-native',
    label: 'React Native',
    Icon: ReactNativeIcon,
    glow: 'rgba(196, 181, 253, 0.32)',
    border: 'rgba(167, 139, 250, 0.46)',
    pos: 'left-1/2 top-[-5%] -translate-x-1/2 sm:top-[-7%]',
    floatY: -8,
    duration: 4.4,
    delay: 0.9,
  },
];

const INTRO_BADGES = [
  { id: 'react', label: 'React', Icon: ReactIcon, pos: 'left-[-18%] top-[10%]', glow: 'rgba(97,218,251,0.32)', border: 'rgba(97,218,251,0.42)', floatY: -8, duration: 3.2, delay: 0 },
  { id: 'node', label: 'Node.js', Icon: NodeIcon, pos: 'right-[-20%] top-[14%]', glow: 'rgba(104,160,99,0.32)', border: 'rgba(104,160,99,0.42)', floatY: 9, duration: 3.8, delay: 0.3 },
  { id: 'mongodb', label: 'MongoDB', Icon: MongoIcon, pos: 'left-[-24%] top-[50%]', glow: 'rgba(71,162,72,0.32)', border: 'rgba(71,162,72,0.42)', floatY: -7, duration: 3.6, delay: 0.5 },
  { id: 'firebase', label: 'Firebase', Icon: FirebaseIcon, pos: 'right-[-24%] top-[52%]', glow: 'rgba(255,202,40,0.3)', border: 'rgba(255,202,40,0.42)', floatY: 8, duration: 4.0, delay: 0.2 },
  { id: 'html', label: 'HTML5', Icon: HtmlIcon, pos: 'left-[-8%] bottom-[-8%]', glow: 'rgba(227,79,38,0.3)', border: 'rgba(227,79,38,0.42)', floatY: -6, duration: 3.4, delay: 0.7 },
  { id: 'css', label: 'CSS3', Icon: CssIcon, pos: 'right-[-8%] bottom-[-8%]', glow: 'rgba(56,189,248,0.3)', border: 'rgba(56,189,248,0.42)', floatY: 7, duration: 3.9, delay: 0.45 },
  { id: 'rn', label: 'React Native', Icon: ReactNativeIcon, pos: 'left-1/2 top-[-16%] -translate-x-1/2', glow: 'rgba(196,181,253,0.36)', border: 'rgba(167,139,250,0.48)', floatY: -7, duration: 4.2, delay: 0.6 },
];

export default function FloatingTechIcons({ variant = 'hero' }) {
  const wrapRef = useRef(null);
  const badges = variant === 'intro' ? INTRO_BADGES : HERO_BADGES;

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('[data-float-badge]');
      items.forEach((item, idx) => {
        const cfg = badges[idx];
        gsap.to(item, {
          y: cfg.floatY,
          rotation: idx % 2 === 0 ? 3 : -3,
          duration: cfg.duration,
          delay: cfg.delay,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      if (variant === 'intro') {
        gsap.fromTo(
          items,
          { opacity: 0, scale: 0.35 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.07,
            ease: 'back.out(1.7)',
            delay: 0.25,
          }
        );
      }
    }, wrapRef);

    return () => ctx.revert();
  }, [badges, variant]);

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none absolute inset-0 z-20"
      aria-label="Core technology stack icons"
    >
      {badges.map(({ id, label, Icon, pos, glow, border }) => (
        <div
          key={id}
          data-float-badge
          className={`pointer-events-auto absolute ${pos} group flex items-center gap-1.5 rounded-2xl border bg-[#0e1018]/88 px-2.5 py-2 backdrop-blur-md transition-transform duration-300 hover:scale-110 sm:gap-2 sm:px-3 sm:py-2`}
          style={{
            borderColor: border,
            boxShadow: `0 12px 30px -10px ${glow}, 0 4px 16px rgba(0,0,0,0.6)`,
          }}
        >
          <Icon className={variant === 'intro' ? 'h-5 w-5 sm:h-6 sm:w-6' : 'h-5 w-5 sm:h-6 sm:w-6'} />
          <span
            className={`font-mono font-medium tracking-[0.06em] text-ink/95 ${
              variant === 'intro'
                ? 'hidden text-[10px] sm:inline'
                : 'hidden text-[10px] sm:inline md:text-[11px]'
            }`}
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
