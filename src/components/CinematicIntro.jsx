import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, FastForward, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import FloatingTechIcons from './FloatingTechIcons';
import MagneticButton from './MagneticButton';
import ProfileEmblem from './ProfileEmblem';

/**
 * Sample target pixel coordinates for large bold display text ("KARTHICK").
 */
function sampleTextPoints(text, width, height, step) {
  const off = document.createElement('canvas');
  off.width = width;
  off.height = height;
  const ctx = off.getContext('2d', { willReadFrequently: true });

  const fontSize = Math.min(Math.max(width * 0.145, 54), 190);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${fontSize}px "Space Grotesk", "Sora", sans-serif`;
  ctx.fillText(text, width / 2, height / 2);

  const img = ctx.getImageData(0, 0, width, height).data;
  const pts = [];
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const a = img[(y * width + x) * 4 + 3];
      if (a > 120) {
        pts.push({ x, y, r: 255, g: 255, b: 255 });
      }
    }
  }
  return pts;
}

/**
 * Sample target coordinates either from Karthick's actual uploaded profile/sticker image
 * or from the geometric KV monogram emblem if the image isn't placed in /public/images yet.
 */
function sampleEmblemPoints(width, height, step, loadedImg, targetRect) {
  const size = targetRect
    ? Math.round(Math.min(targetRect.width, targetRect.height) * 0.86)
    : Math.min(Math.max(Math.min(width, height) * 0.34, 150), 230);
  const off = document.createElement('canvas');
  off.width = Math.round(size);
  off.height = Math.round(size);
  const ctx = off.getContext('2d', { willReadFrequently: true });

  if (loadedImg) {
    // Fit image proportionally inside square canvas
    const scale = Math.min(size / loadedImg.width, size / loadedImg.height);
    const drawW = loadedImg.width * scale;
    const drawH = loadedImg.height * scale;
    ctx.drawImage(loadedImg, (size - drawW) / 2, (size - drawH) / 2, drawW, drawH);
  } else {
    // Draw crisp geometric hexagon + KV crest matching ProfileEmblem fallback
    const c = size / 2;
    const r = size * 0.42;
    ctx.strokeStyle = '#c4b5fd';
    ctx.lineWidth = Math.max(4, size * 0.025);
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i - Math.PI / 2;
      const px = c + Math.cos(angle) * r;
      const py = c + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${Math.round(size * 0.34)}px "Sora", "Space Grotesk", sans-serif`;
    ctx.fillText(siteConfig.monogram, c, c + size * 0.02);
  }

  const data = ctx.getImageData(0, 0, off.width, off.height).data;
  const pts = [];
  const centerX = targetRect ? targetRect.left + targetRect.width / 2 : width / 2;
  const centerY = targetRect
    ? targetRect.top + targetRect.height / 2
    : height / 2 - (height > 640 ? 44 : 32);
  const offsetX = centerX - off.width / 2;
  const offsetY = centerY - off.height / 2;

  for (let y = 0; y < off.height; y += step) {
    for (let x = 0; x < off.width; x += step) {
      const i = (y * off.width + x) * 4;
      const a = data[i + 3];
      if (a > 90) {
        pts.push({
          x: offsetX + x,
          y: offsetY + y,
          r: data[i],
          g: data[i + 1],
          b: data[i + 2],
        });
      }
    }
  }
  return pts;
}

export default function CinematicIntro({ onComplete }) {
  const overlayRef = useRef(null);
  const canvasRef = useRef(null);
  const revealWrapRef = useRef(null);
  const cardRef = useRef(null);
  const copyRef = useRef(null);
  const ctaRef = useRef(null);
  const progressRef = useRef(null);
  const [stage, setStage] = useState('particles'); // particles -> reveal -> exiting
  const [hasPhoto, setHasPhoto] = useState(false);

  const handlePhotoStatus = useCallback((ready) => {
    setHasPhoto(ready);
  }, []);

  const enterPortfolio = useCallback(() => {
    setStage('exiting');
    const overlay = overlayRef.current;
    if (!overlay) {
      onComplete();
      return;
    }

    gsap.to(overlay, {
      opacity: 0,
      scale: 1.04,
      duration: 0.75,
      ease: 'power3.inOut',
      onComplete: () => onComplete(),
    });
  }, [onComplete]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setStage('reveal');
      if (revealWrapRef.current) {
        gsap.set(revealWrapRef.current, { opacity: 1, scale: 1 });
      }
      if (cardRef.current) {
        gsap.set(cardRef.current, { opacity: 1, scale: 1, rotateY: 0 });
      }
      if (copyRef.current) gsap.set(copyRef.current, { opacity: 1, y: 0 });
      if (ctaRef.current) gsap.set(ctaRef.current, { opacity: 1, y: 0 });
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const width = window.innerWidth;
    const height = window.innerHeight;
    const isMobile = width < 768;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let rafId = 0;
    let disposed = false;
    let revealTriggered = false;

    const triggerReveal = () => {
      if (revealTriggered || disposed) return;
      revealTriggered = true;
      setStage('reveal');

      const tl = gsap.timeline();
      tl.to(canvas, { opacity: 0.08, duration: 0.9, ease: 'power2.out' }, 0)
        .fromTo(
          cardRef.current,
          { opacity: 0, scale: 0.45, rotateY: -60, rotateX: 10 },
          {
            opacity: 1,
            scale: 1,
            rotateY: 0,
            rotateX: 0,
            duration: 1.0,
            ease: 'expo.out',
          },
          0.02
        )
        .fromTo(
          copyRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' },
          0.26
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 16, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.4)' },
          0.42
        );
    };

    const startAnimation = (loadedImg) => {
      if (disposed) return;

      const textStep = isMobile ? 5 : 4;
      const emblemStep = isMobile ? 5 : 4;

      const textPts = sampleTextPoints(siteConfig.brandName, width, height, textStep);
      const cardRect = cardRef.current?.getBoundingClientRect() || null;
      const emblemPts = sampleEmblemPoints(width, height, emblemStep, loadedImg, cardRect);

      const maxParticles = isMobile ? 680 : 1450;
      const shuffle = (arr) => {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
      };

      const tShuffled = shuffle(textPts);
      const eShuffled = shuffle(emblemPts);
      const count = Math.min(maxParticles, Math.max(tShuffled.length, eShuffled.length, 420));

      const particles = Array.from({ length: count }, (_, i) => {
        const tp = tShuffled[i % tShuffled.length] || { x: width / 2, y: height / 2 };
        const ep = eShuffled[i % eShuffled.length] || {
          x: width / 2,
          y: height / 2,
          r: 196,
          g: 181,
          b: 253,
        };
        const angle = Math.random() * Math.PI * 2;
        const burstDist = 110 + Math.random() * Math.min(width, height) * 0.34;
        const tint = Math.random();

        return {
          sx: Math.random() * width,
          sy: Math.random() * height,
          tx: tp.x,
          ty: tp.y,
          bx: tp.x + Math.cos(angle) * burstDist,
          by: tp.y + Math.sin(angle) * burstDist,
          ex: ep.x,
          ey: ep.y,
          x: Math.random() * width,
          y: Math.random() * height,
          baseR: tint < 0.45 ? 167 : tint < 0.78 ? 255 : 196,
          baseG: tint < 0.45 ? 139 : tint < 0.78 ? 255 : 181,
          baseB: tint < 0.45 ? 250 : tint < 0.78 ? 255 : 253,
          er: ep.r,
          eg: ep.g,
          eb: ep.b,
          size: Math.random() * 1.9 + 0.9,
          phase: Math.random() * Math.PI * 2,
          delay: Math.random() * 0.16,
        };
      });

      // Ambient sparkles around letters during explosion
      const sparkles = Array.from({ length: isMobile ? 35 : 70 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.5,
        speed: 0.4 + Math.random() * 1.2,
        phase: Math.random() * Math.PI * 2,
      }));

      const totalMs = 5600;
      const startTime = performance.now();

      const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
      const easeInOutQuart = (t) =>
        t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
      const clamp01 = (v) => Math.max(0, Math.min(1, v));

      const drawFrame = (now) => {
        if (disposed) return;
        const elapsed = now - startTime;
        const progress = clamp01(elapsed / totalMs);

        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${progress})`;
        }

        ctx.clearRect(0, 0, width, height);

        // Soft ambient radial glow behind focal center
        const glowRadius = Math.min(width, height) * (elapsed > 3200 ? 0.48 : 0.36);
        const grad = ctx.createRadialGradient(
          width / 2,
          height / 2 - (elapsed > 3200 ? 32 : 0),
          10,
          width / 2,
          height / 2 - (elapsed > 3200 ? 32 : 0),
          glowRadius
        );
        const glowAlpha = elapsed < 700 ? 0.04 : elapsed < 2500 ? 0.12 : 0.18;
        grad.addColorStop(0, `rgba(167, 139, 250, ${glowAlpha})`);
        grad.addColorStop(0.55, `rgba(109, 93, 211, ${glowAlpha * 0.28})`);
        grad.addColorStop(1, 'rgba(8, 9, 13, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        // Background twinkles
        for (let s = 0; s < sparkles.length; s++) {
          const sp = sparkles[s];
          const tw = 0.2 + 0.8 * Math.abs(Math.sin(now * 0.002 * sp.speed + sp.phase));
          ctx.fillStyle = `rgba(196, 181, 253, ${tw * 0.52})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Shockwave sparkle ring during burst (2.4s - 3.3s)
        if (elapsed > 2350 && elapsed < 3350) {
          const bt = (elapsed - 2350) / 1000;
          const ringR = bt * Math.min(width, height) * 0.58;
          ctx.strokeStyle = `rgba(196, 181, 253, ${(1 - bt) * 0.35})`;
          ctx.lineWidth = 1.5 * (1 - bt);
          ctx.beginPath();
          ctx.arc(width / 2, height / 2, ringR, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Particle choreography:
        // 0.0s - 0.65s : appear slowly drifting
        // 0.65s - 2.1s : gather into bold KARTHICK typography
        // 2.1s - 2.55s : crisp luminous hold
        // 2.55s - 3.35s: sophisticated sparkle burst around letters
        // 3.35s - 4.75s: spiral inward and morph into profile sticker / crest
        // 4.75s+       : gentle shimmering orbit behind 3D revealed emblem
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          let px = p.sx;
          let py = p.sy;
          let alpha = 0.9;
          let cr = p.baseR;
          let cg = p.baseG;
          let cb = p.baseB;
          let sz = p.size;

          if (elapsed < 650) {
            const t = clamp01(elapsed / 650);
            px = p.sx + Math.sin(now * 0.001 + p.phase) * 18;
            py = p.sy + Math.cos(now * 0.0012 + p.phase) * 18;
            alpha = t * 0.8;
          } else if (elapsed < 2100) {
            const t = easeInOutQuart(clamp01((elapsed - 650 - p.delay * 1000) / 1280));
            px = p.sx + (p.tx - p.sx) * t;
            py = p.sy + (p.ty - p.sy) * t;
            alpha = 0.55 + t * 0.45;
          } else if (elapsed < 2550) {
            const shimmer = Math.sin(now * 0.008 + p.phase);
            px = p.tx + shimmer * 0.7;
            py = p.ty + Math.cos(now * 0.007 + p.phase) * 0.7;
            alpha = 0.88 + 0.12 * shimmer;
            sz = p.size * (1.05 + 0.18 * shimmer);
          } else if (elapsed < 3350) {
            const t = easeOutCubic(clamp01((elapsed - 2550) / 800));
            px = p.tx + (p.bx - p.tx) * t;
            py = p.ty + (p.by - p.ty) * t;
            alpha = 0.95 - t * 0.2;
            sz = p.size * (1.15 - t * 0.2);
          } else if (elapsed < 4750) {
            const t = easeInOutQuart(clamp01((elapsed - 3350 - p.delay * 500) / 1250));
            // Subtle swirl factor during inward convergence
            const swirl = Math.sin(t * Math.PI) * (isMobile ? 28 : 54);
            const ang = p.phase + t * Math.PI * 0.9;
            px = p.bx + (p.ex - p.bx) * t + Math.cos(ang) * swirl;
            py = p.by + (p.ey - p.by) * t + Math.sin(ang) * swirl;
            // Transition color smoothly into sampled sticker/emblem color
            cr = Math.round(p.baseR + (p.er - p.baseR) * t);
            cg = Math.round(p.baseG + (p.eg - p.baseG) * t);
            cb = Math.round(p.baseB + (p.eb - p.baseB) * t);
            alpha = 0.78 + t * 0.22;
          } else {
            const drift = Math.sin(now * 0.0018 + p.phase);
            px = p.ex + drift * 2.4;
            py = p.ey + Math.cos(now * 0.0015 + p.phase) * 2.4;
            cr = p.er;
            cg = p.eg;
            cb = p.eb;
            alpha = 0.65;
          }

          ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha})`;
          ctx.beginPath();
          ctx.arc(px, py, sz, 0, Math.PI * 2);
          ctx.fill();
        }

        if (elapsed >= 4550 && !revealTriggered) {
          triggerReveal();
        }

        rafId = requestAnimationFrame(drawFrame);
      };

      rafId = requestAnimationFrame(drawFrame);
    };

    // Attempt to load Karthick's actual sticker image to sample real pixels for particle morph
    const img = new Image();
    img.src = siteConfig.profileImage;
    let settled = false;
    const timeout = setTimeout(() => {
      if (!settled) {
        settled = true;
        startAnimation(null);
      }
    }, 350);

    img.onload = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      startAnimation(img);
    };
    img.onerror = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      startAnimation(null);
    };

    return () => {
      disposed = true;
      clearTimeout(timeout);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-void"
      role="dialog"
      aria-modal="true"
      aria-label="Cinematic Portfolio Introduction"
    >
      {/* Fullscreen particle canvas */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0" />

      {/* Top minimal chrome */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-3 px-4 py-4 sm:px-10 sm:py-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent animate-pulse-soft" />
          <span className="truncate font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            {siteConfig.brandName}
            <span className="hidden sm:inline"> · Portfolio Experience</span>
          </span>
        </div>

        <button
          type="button"
          onClick={enterPortfolio}
          className="pointer-events-auto inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-surface/80 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted backdrop-blur-md transition-colors hover:border-accent/50 hover:text-ink sm:px-4 sm:text-[11px] sm:tracking-[0.16em]"
        >
          <span>Skip Intro</span>
          <FastForward className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Revealed 3D Sticker / Emblem & Entry CTA */}
      <div
        ref={revealWrapRef}
        className={`relative z-10 flex max-w-2xl flex-col items-center px-6 text-center transition-opacity duration-500 ${
          stage === 'particles' ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
        style={{ perspective: '1200px' }}
      >
        <div
          ref={cardRef}
          className="relative mb-10 h-56 w-56 opacity-0 sm:h-64 sm:w-64"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Ambient halo behind revealed sticker */}
          <div className="pointer-events-none absolute -inset-8 rounded-full bg-accent/25 blur-3xl" />

          <div
            className={`relative flex h-full w-full items-center justify-center ${
              hasPhoto
                ? 'p-1'
                : 'overflow-hidden rounded-[2rem] border border-highlight/30 bg-[#0c0e15] shadow-[0_30px_90px_-20px_rgba(167,139,250,0.42)]'
            }`}
          >
            <ProfileEmblem variant="intro" onImageResolved={handlePhotoStatus} />
          </div>

          {stage !== 'particles' && <FloatingTechIcons variant="intro" />}
        </div>

        <div ref={copyRef} className="opacity-0">
          <h1 className="font-sora text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-5xl">
            {siteConfig.brandName}
          </h1>
          <p className="mt-3 max-w-xl text-sm font-medium tracking-[0.04em] text-highlight/90 sm:text-base">
            {siteConfig.rolesLine}
          </p>
        </div>

        <div ref={ctaRef} className="mt-8 opacity-0">
          <MagneticButton
            type="button"
            onClick={enterPortfolio}
            data-cursor="Enter"
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-highlight/50 bg-accent px-8 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-void shadow-[0_12px_40px_-8px_rgba(167,139,250,0.6)] transition-all hover:bg-highlight"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Explore My World</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>
        </div>
      </div>

      {/* Bottom progress hairline */}
      <div className="fixed inset-x-0 bottom-0 z-20 h-[2px] bg-white/5">
        <div
          ref={progressRef}
          className="h-full origin-left bg-gradient-to-r from-accent via-highlight to-white"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </div>
  );
}
