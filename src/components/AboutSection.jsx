import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrainCircuit, Compass, Lightbulb, RefreshCw } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

gsap.registerPlugin(ScrollTrigger);

const PILLAR_ICONS = {
  journey: Compass,
  creative: Lightbulb,
  'problem-solving': BrainCircuit,
  learning: RefreshCw,
};

export default function AboutSection() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      gsap.from('[data-about-reveal]', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('[data-pillar-card]', {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-pillars-grid]',
          start: 'top 80%',
          once: true,
        },
      });

      // Animated timeline progress line tied to scroll
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-timeline-wrap]',
              start: 'top 78%',
              end: 'bottom 68%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from('[data-timeline-item]', {
        x: -24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-timeline-wrap]',
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="hairline-t relative overflow-hidden bg-void py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Intro Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <span data-about-reveal className="section-eyebrow inline-block">
              01 · About Me
            </span>
            <h2
              data-about-reveal
              className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.65rem)] font-semibold leading-[1.06] text-ink"
            >
              {siteConfig.about.heading}
            </h2>
          </div>

          <div className="lg:col-span-7 lg:pt-8">
            <p
              data-about-reveal
              className="text-lg leading-[1.78] text-ink/90 sm:text-xl"
            >
              {siteConfig.about.intro}
            </p>
            <p
              data-about-reveal
              className="mt-5 text-[15px] leading-[1.75] text-muted"
            >
              My focus bridges modern full-stack software engineering with thoughtful web design —
              shipping fast, maintainable applications backed by clean architecture, responsive
              layouts, and continuous hands-on experimentation.
            </p>
          </div>
        </div>

        {/* 4 Core Pillars */}
        <div
          data-pillars-grid
          className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {siteConfig.about.pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id] || Compass;
            return (
              <article
                key={pillar.id}
                data-pillar-card
                className="agency-card group flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-highlight transition-colors group-hover:border-highlight/50 group-hover:bg-accent/20">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.68] text-muted">
                    {pillar.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Animated Professional & Technical Journey Timeline */}
        <div className="mt-24 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="section-eyebrow inline-block">Journey</span>
            <h3 className="mt-3 font-display text-2xl font-semibold text-ink sm:text-3xl">
              Verified Milestones
            </h3>
            <p className="mt-3 text-sm leading-[1.7] text-muted">
              A timeline drawn directly from academic background, built projects, completed
              certifications, and current role.
            </p>
          </div>

          <div data-timeline-wrap className="relative lg:col-span-8">
            {/* Base rail */}
            <div className="absolute bottom-2 left-[11px] top-2 w-[1px] bg-white/[0.08]" />
            {/* Animated violet rail */}
            <div
              ref={lineRef}
              className="absolute bottom-2 left-[11px] top-2 w-[1px] origin-top bg-gradient-to-b from-highlight via-accent to-accent/30"
            />

            <div className="space-y-8">
              {siteConfig.about.timeline.map((item, idx) => (
                <div
                  key={`${item.title}-${idx}`}
                  data-timeline-item
                  className="relative pl-10"
                >
                  <span className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-accent/45 bg-void">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                  </span>

                  <div className="agency-card rounded-2xl p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-highlight">
                        {item.period}
                      </span>
                      <span className="text-xs font-medium text-muted">
                        {item.subtitle}
                      </span>
                    </div>
                    <h4 className="mt-2 font-display text-lg font-semibold text-ink sm:text-xl">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-[1.68] text-muted">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
