import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Download, CheckCircle2, Info } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import AmbientThreeField from './AmbientThreeField';
import FloatingTechIcons from './FloatingTechIcons';
import MagneticButton from './MagneticButton';
import ProfileEmblem from './ProfileEmblem';

export default function HeroSection({ introDone }) {
  const sectionRef = useRef(null);
  const portraitRef = useRef(null);
  const [hasPhoto, setHasPhoto] = useState(false);
  const [resumeNote, setResumeNote] = useState('');

  // Split headline words cleanly for GSAP entrance
  const headlineWords = siteConfig.hero.heading.split(' ');

  useEffect(() => {
    if (!introDone) return;
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        gsap.set('[data-hero-reveal]', { opacity: 1, y: 0, rotateX: 0, scale: 1 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.fromTo(
        '[data-hero-badge]',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.7 }
      )
        .fromTo(
          '[data-hero-word]',
          { opacity: 0, y: 48, rotateX: -25 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.95,
            stagger: 0.055,
          },
          '-=0.45'
        )
        .fromTo(
          '[data-hero-sub]',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.75 },
          '-=0.62'
        )
        .fromTo(
          '[data-hero-actions]',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.55'
        )
        .fromTo(
          '[data-hero-portrait]',
          { opacity: 0, scale: 0.92, y: 28 },
          { opacity: 1, scale: 1, y: 0, duration: 1.05 },
          '-=0.88'
        )
        .fromTo(
          '[data-hero-scroll]',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.65 },
          '-=0.4'
        );

      // Gentle continuous levitation on the sticker image
      if (portraitRef.current) {
        gsap.to(portraitRef.current, {
          y: -12,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [introDone]);

  const handleMouseMove = (e) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);

    // Subtle 3D tilt on desktop portrait frame
    if (
      portraitRef.current &&
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const rx = ((y / rect.height) - 0.5) * -8;
      const ry = ((x / rect.width) - 0.5) * 10;
      gsap.to(portraitRef.current, {
        rotateX: rx,
        rotateY: ry,
        duration: 0.55,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
  };

  const handleMouseLeave = () => {
    if (portraitRef.current) {
      gsap.to(portraitRef.current, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.75,
        ease: 'power3.out',
      });
    }
  };

  const handleDownloadResume = async () => {
    setResumeNote('');
    try {
      const res = await fetch(siteConfig.resumeUrl, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('pdf')) {
        const a = document.createElement('a');
        a.href = siteConfig.resumeUrl;
        a.download = siteConfig.resumeFileName;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setResumeNote('Resume download started.');
      } else {
        setResumeNote('Resume PDF not added yet — place your file at public/resume/karthick-resume.pdf.');
      }
    } catch {
      setResumeNote('Resume PDF not added yet — place your file at public/resume/karthick-resume.pdf.');
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-void pt-24"
    >
      {/* Lightweight Three.js depth dust field */}
      <AmbientThreeField />

      {/* Interactive mouse-following spotlight */}
      <div className="hero-spotlight pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Faint architectural grid */}
      <div
        className="editorial-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_76%)]"
        aria-hidden="true"
      />

      {/* Restrained violet top atmospheric rim */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[380px] w-[780px] -translate-x-1/2 rounded-full bg-accent/[0.11] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-12 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-16">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          {siteConfig.availability.active && (
            <div
              data-hero-badge
              data-hero-reveal
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-surface/80 px-4 py-2 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.75)] animate-pulse-soft" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                {siteConfig.availability.label}
              </span>
            </div>
          )}

          <h1
            className="font-display text-[clamp(2.5rem,5.7vw,4.95rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-ink"
            style={{ perspective: '900px' }}
          >
            {headlineWords.map((word, idx) => {
              const isHighlight = word === 'Impact.' || word === 'Experiences';
              return (
                <span
                  key={`${word}-${idx}`}
                  className="mr-[0.22em] inline-block overflow-hidden pb-1 align-bottom"
                >
                  <span
                    data-hero-word
                    data-hero-reveal
                    className={`inline-block ${isHighlight ? 'text-highlight' : 'text-ink'}`}
                  >
                    {word}
                  </span>
                </span>
              );
            })}
          </h1>

          <p
            data-hero-sub
            data-hero-reveal
            className="mt-7 max-w-[600px] text-base leading-[1.72] text-muted sm:text-[17px]"
          >
            {siteConfig.hero.intro}
          </p>

          <div
            data-hero-actions
            data-hero-reveal
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              as="a"
              href="#projects"
              data-cursor="Explore"
              className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-void shadow-[0_14px_38px_-10px_rgba(167,139,250,0.55)] transition-colors hover:bg-highlight"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              type="button"
              onClick={handleDownloadResume}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-surface/75 px-7 py-3.5 text-sm font-medium text-ink backdrop-blur-sm transition-colors hover:border-accent/55 hover:text-highlight"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </MagneticButton>
          </div>

          {resumeNote && (
            <div
              role="status"
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-accent/25 bg-surface/90 px-3.5 py-2 text-xs text-muted"
            >
              {resumeNote.includes('started') ? (
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              ) : (
                <Info className="h-3.5 w-3.5 shrink-0 text-accent" />
              )}
              <span>{resumeNote}</span>
            </div>
          )}

          {/* Subtle Roles Line */}
          <div
            data-hero-sub
            data-hero-reveal
            className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.08] pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted"
          >
            <span>Creative Developer</span>
            <span className="h-1 w-1 rounded-full bg-accent/70" />
            <span>Full Stack Developer</span>
            <span className="h-1 w-1 rounded-full bg-accent/70" />
            <span>Web Designer</span>
          </div>
        </div>

        {/* Right Editorial Floating Sticker Showcase */}
        <div
          data-hero-portrait
          data-hero-reveal
          className="flex justify-center lg:col-span-5 lg:justify-end"
          style={{ perspective: '1100px' }}
        >
          <div className="relative mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center sm:max-w-[430px] lg:max-w-[460px]">
            {/* Luminous atmospheric glow behind the floating die-cut sticker */}
            <div className="pointer-events-none absolute inset-8 rounded-full bg-accent/20 blur-[70px]" />
            <div className="pointer-events-none absolute inset-14 rounded-full border border-white/[0.06]" />
            <div className="pointer-events-none absolute inset-4 rounded-full border border-dashed border-accent/18" />

            {/* Floating Die-Cut Sticker Image */}
            <div
              ref={portraitRef}
              className={`relative z-10 flex items-center justify-center ${
                hasPhoto
                  ? 'h-[86%] w-[86%]'
                  : 'h-[78%] w-[78%] overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl'
              }`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <ProfileEmblem
                variant="hero"
                onImageResolved={setHasPhoto}
                imgClassName="drop-shadow-[0_26px_45px_rgba(0,0,0,0.75)]"
              />
            </div>

            {/* Surrounding Floating Stack Icons (React, Node, MongoDB, Firebase, HTML, CSS, React Native) */}
            <FloatingTechIcons variant="hero" />

            {/* Subtle grounded shadow beneath floating sticker */}
            <div
              className="pointer-events-none absolute bottom-1 left-1/2 h-5 w-48 -translate-x-1/2 rounded-full bg-black/70 blur-xl"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <div
        data-hero-scroll
        data-hero-reveal
        className="relative z-10 mx-auto flex w-full max-w-[1320px] items-center justify-between px-5 pb-8 sm:px-8 lg:px-12"
      >
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-muted/70 sm:inline">
          {siteConfig.location}
        </span>

        <a
          href="#about"
          aria-label="Scroll to About section"
          className="mx-auto inline-flex items-center gap-3 text-muted transition-colors hover:text-highlight sm:mx-0"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.22em]">Scroll</span>
          <span className="flex h-8 w-5 justify-center rounded-full border border-white/20 p-1">
            <span className="animate-scroll-wheel h-1.5 w-1 rounded-full bg-accent" />
          </span>
        </a>
      </div>
    </section>
  );
}
