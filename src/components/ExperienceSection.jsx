import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, MapPin, PenLine } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('[data-exp-reveal]', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="hairline-t relative overflow-hidden bg-void py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Heading Column */}
          <div className="lg:col-span-5">
            <span data-exp-reveal className="section-eyebrow inline-block">
              05 · Experience
            </span>
            <h2
              data-exp-reveal
              className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.5rem)] font-semibold leading-[1.06] text-ink"
            >
              Where I Create Impact.
            </h2>
            <p data-exp-reveal className="mt-5 max-w-md text-sm leading-[1.72] text-muted">
              Verified professional experience details. Dates, responsibilities, and production stack
              can be maintained directly in{' '}
              <code className="font-mono text-xs text-highlight">src/config/siteConfig.js</code>.
            </p>
          </div>

          {/* Experience Card Column */}
          <div className="space-y-6 lg:col-span-7">
            {siteConfig.experience.map((exp, idx) => {
              const hasDetails =
                exp.description ||
                (exp.responsibilities && exp.responsibilities.length > 0) ||
                (exp.technologies && exp.technologies.length > 0);

              return (
                <article
                  key={`${exp.company}-${idx}`}
                  data-exp-reveal
                  className="agency-card relative overflow-hidden rounded-3xl p-7 sm:p-9"
                >
                  {/* Subtle top violet accent line */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-accent/60 to-transparent" />

                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-highlight">
                        <Briefcase className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                          {exp.company}
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-[26px]">
                          {exp.role}
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-col items-start gap-1.5 sm:items-end">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] ${
                          exp.period?.toLowerCase().includes('current')
                            ? 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300'
                            : 'border-white/10 bg-white/[0.03] text-muted'
                        }`}
                      >
                        {exp.period?.toLowerCase().includes('current') ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
                        ) : (
                          <Calendar className="h-3 w-3 text-accent" />
                        )}
                        <span>{exp.period || 'Dates editable in config'}</span>
                      </span>
                      {exp.location && (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
                          <MapPin className="h-3 w-3 text-accent" />
                          <span>{exp.location}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {exp.description ? (
                    <p className="mt-6 text-[15px] leading-[1.75] text-muted">
                      {exp.description}
                    </p>
                  ) : null}

                  {exp.responsibilities && exp.responsibilities.length > 0 && (
                    <div className="mt-6 border-t border-white/[0.07] pt-5">
                      <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                        Key Responsibilities
                      </h4>
                      <ul className="mt-3 space-y-2.5">
                        {exp.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm leading-[1.68] text-ink/90"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-accent/25 bg-accent/[0.07] px-3 py-1 font-mono text-xs text-highlight"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {!hasDetails && (
                    <div className="mt-6 flex items-start gap-3 rounded-2xl border border-dashed border-white/12 bg-void/50 p-4 text-xs leading-[1.68] text-muted">
                      <PenLine className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>
                        Exact employment dates, role summary, responsibilities, and technologies
                        used at <strong className="text-ink">{exp.company}</strong> are
                        intentionally left blank instead of invented. Edit{' '}
                        <code className="font-mono text-highlight">experience</code> inside{' '}
                        <code className="font-mono text-highlight">src/config/siteConfig.js</code>{' '}
                        to populate your verified details.
                      </span>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
