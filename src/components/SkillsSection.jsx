import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { Database, Layout, Server, Smartphone, Wrench } from 'lucide-react';
import { skillCategories } from '../data/skillsData';
import { SkillStickerIcon } from './SkillStickerIcon';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  Layout,
  Server,
  Database,
  Smartphone,
  Wrench,
};

export default function SkillsSection() {
  const sectionRef = useRef(null);
  const [selectedId, setSelectedId] = useState('all');

  const visibleCategories =
    selectedId === 'all'
      ? skillCategories
      : skillCategories.filter((c) => c.id === selectedId);

  // GSAP ScrollTrigger choreography for section reveal & gentle sticker levitation
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('[data-skills-header]', {
        y: 34,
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

      gsap.from('[data-skill-sticker]', {
        y: 26,
        scale: 0.86,
        opacity: 0,
        duration: 0.65,
        stagger: 0.045,
        ease: 'back.out(1.6)',
        scrollTrigger: {
          trigger: '[data-skills-grid]',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="hairline-t relative overflow-hidden py-24 sm:py-32"
      style={{ backgroundColor: '#0b0d13' }}
    >
      {/* Subtle atmospheric glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-24 h-[340px] w-[720px] -translate-x-1/2 rounded-full bg-accent/[0.08] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span data-skills-header className="section-eyebrow inline-block">
              04 · Capabilities
            </span>
            <h2
              data-skills-header
              className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.5rem)] font-semibold leading-[1.06] text-ink"
            >
              My Technical Arsenal.
            </h2>
          </div>
          <p data-skills-header className="max-w-md text-sm leading-[1.7] text-muted">
            Core software, frontend, backend, database, mobile, and developer tools styled as
            interactive icon stickers with GSAP &amp; Framer Motion choreography.
          </p>
        </div>

        {/* Framer Motion Shared-Element Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mt-10 flex flex-wrap gap-2"
        >
          {[{ id: 'all', label: 'All Skills' }, ...skillCategories].map((tab) => {
            const active = selectedId === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(tab.id)}
                className={`relative rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'border-highlight/60 text-void font-semibold'
                    : 'border-white/10 bg-surface/60 text-muted hover:border-accent/40 hover:text-ink'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeSkillTab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-accent shadow-[0_6px_22px_-6px_rgba(167,139,250,0.65)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Category Cards + Die-Cut Skill Icon Stickers */}
        <motion.div
          layout
          data-skills-grid
          className={`mt-10 grid grid-cols-1 gap-5 ${
            visibleCategories.length === 1
              ? 'md:grid-cols-1'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((cat) => {
              const Icon = ICON_MAP[cat.icon] || Layout;
              const spanWide =
                visibleCategories.length > 1 && cat.id === 'frontend' ? 'lg:col-span-2' : '';

              return (
                <motion.article
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, y: 22, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                  className={`agency-card flex flex-col rounded-3xl p-6 sm:p-7 ${spanWide}`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-highlight">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-ink">
                          {cat.label}
                        </h3>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                          {cat.skills.length} {cat.skills.length === 1 ? 'skill' : 'skills'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3.5 text-sm leading-[1.65] text-muted">
                    {cat.description}
                  </p>

                  {/* Icon Stickers Grid */}
                  <div className="mt-6 flex flex-wrap gap-3">
                    {cat.skills.map((skill, idx) => (
                      <motion.div
                        key={skill.id}
                        data-skill-sticker
                        whileHover={{
                          y: -6,
                          scale: 1.07,
                          rotate: idx % 2 === 0 ? -2.5 : 2.5,
                        }}
                        whileTap={{ scale: 0.96 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                        className="group/sticker relative flex cursor-default items-center gap-2.5 rounded-2xl border-2 bg-[#141722] px-3.5 py-2.5 shadow-[0_10px_28px_-10px_rgba(0,0,0,0.8)]"
                        style={{
                          borderColor: 'rgba(255, 255, 255, 0.92)',
                          boxShadow: `0 12px 30px -12px ${skill.glow}, 0 0 0 1px ${skill.border}, 0 6px 18px rgba(0,0,0,0.6)`,
                        }}
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-void/80 p-1.5 transition-transform duration-300 group-hover/sticker:scale-110">
                          <SkillStickerIcon id={skill.id} className="h-full w-full" />
                        </div>
                        <span className="whitespace-nowrap font-display text-sm font-semibold tracking-tight text-ink">
                          {skill.name}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
