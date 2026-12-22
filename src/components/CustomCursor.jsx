import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [label, setLabel] = useState('');
  const [enabled, setEnabled] = useState(false);

  // Step 1: Detect desktop fine pointer & reduced motion before rendering cursor nodes
  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
  }, []);

  // Step 2: Once cursor elements are actually mounted, attach listeners & hide native cursor
  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.body.classList.add('has-custom-cursor');

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.06, ease: 'power3.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.06, ease: 'power3.out' });
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.24, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.24, ease: 'power3.out' });

    let visible = false;

    const onMove = (e) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
      if (!visible) {
        visible = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.18, overwrite: 'auto' });
      }
    };

    const getInteractive = (node) =>
      node instanceof Element
        ? node.closest('[data-cursor], a, button, [role="button"], [role="tab"]')
        : null;

    const onOver = (e) => {
      const target = getInteractive(e.target);
      if (!target) return;

      const isTextField =
        e.target instanceof Element && e.target.closest('input, textarea, select');
      if (isTextField) return;

      const customLabel = target.getAttribute('data-cursor') || '';
      setLabel(customLabel);

      gsap.to(ring, {
        width: customLabel ? 78 : 44,
        height: customLabel ? 78 : 44,
        borderColor: 'rgba(196, 181, 253, 0.8)',
        backgroundColor: customLabel
          ? 'rgba(167, 139, 250, 0.18)'
          : 'rgba(167, 139, 250, 0.08)',
        duration: 0.22,
        ease: 'power2.out',
        overwrite: 'auto',
      });
      gsap.to(dot, { scale: customLabel ? 0 : 0.75, duration: 0.18, overwrite: 'auto' });
    };

    const onOut = (e) => {
      const target = getInteractive(e.target);
      if (!target) return;
      const related = getInteractive(e.relatedTarget);
      if (related === target) return;

      setLabel('');
      gsap.to(ring, {
        width: 30,
        height: 30,
        borderColor: 'rgba(167, 139, 250, 0.5)',
        backgroundColor: 'transparent',
        duration: 0.22,
        ease: 'power2.out',
        overwrite: 'auto',
      });
      gsap.to(dot, { scale: 1, duration: 0.18, overwrite: 'auto' });
    };

    const onDown = () => {
      gsap.to(ring, { scale: 0.86, duration: 0.12, ease: 'power2.out', overwrite: 'auto' });
    };

    const onUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.18, ease: 'power2.out', overwrite: 'auto' });
    };

    const onLeaveWindow = () => {
      visible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.18, overwrite: 'auto' });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    document.addEventListener('mouseleave', onLeaveWindow);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      document.removeEventListener('mouseleave', onLeaveWindow);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[120] hidden md:block" aria-hidden="true">
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-2 w-2 rounded-full bg-highlight shadow-[0_0_12px_rgba(196,181,253,0.9)]"
      />
      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex h-[30px] w-[30px] items-center justify-center rounded-full border border-accent/50 backdrop-blur-[1px]"
      >
        {label && (
          <span className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-ink">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
