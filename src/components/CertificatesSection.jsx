import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Calendar, Maximize2, ShieldCheck } from 'lucide-react';
import { certificates } from '../data/certificatesData';
import CertificateModal from './CertificateModal';

gsap.registerPlugin(ScrollTrigger);

export default function CertificatesSection() {
  const sectionRef = useRef(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('[data-cert-header]', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('[data-cert-card]', {
        y: 44,
        opacity: 0,
        duration: 0.9,
        stagger: 0.16,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '[data-cert-grid]',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="hairline-t relative bg-secondary/40 py-24 sm:py-32"
      style={{ backgroundColor: '#0b0d13' }}
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span data-cert-header className="section-eyebrow inline-block">
              02 · Credentials
            </span>
            <h2
              data-cert-header
              className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.5rem)] font-semibold leading-[1.06] text-ink"
            >
              Certificates &amp; Simulations.
            </h2>
          </div>
          <p data-cert-header className="max-w-md text-sm leading-[1.7] text-muted">
            Verified certificates in full-stack web development, Python programming, and Generative
            AI. Select any card to inspect full resolution and credential IDs.
          </p>
        </div>

        <div
          data-cert-grid
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {certificates.map((cert) => (
            <button
              key={cert.id}
              type="button"
              data-cert-card
              data-cursor="Inspect"
              onClick={() => setSelected(cert)}
              className="agency-card group flex flex-col overflow-hidden rounded-3xl text-left"
            >
              {/* Certificate Preview Image */}
              <div className="relative aspect-[16/11] w-full overflow-hidden border-b border-white/[0.08] bg-[#0e1119] p-4 sm:p-5">
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate by ${cert.issuer}`}
                  loading="lazy"
                  className="h-full w-full rounded-xl object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-void/75 text-ink opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" />
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                      <Award className="h-3.5 w-3.5" />
                      <span>{cert.issuer}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
                      <Calendar className="h-3 w-3" />
                      <span>{cert.date}</span>
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-highlight sm:text-xl">
                    {cert.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.68] text-muted">
                    {cert.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-2 border-t border-white/[0.07] pt-4 text-xs">
                  <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-muted">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span className="truncate">{cert.verification[0].value}</span>
                  </span>
                  <span className="shrink-0 font-mono uppercase tracking-[0.15em] text-highlight transition-transform duration-300 group-hover:translate-x-1">
                    View →
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <CertificateModal certificate={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
