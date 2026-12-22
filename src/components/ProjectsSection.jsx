import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { featuredProjects } from '../data/projectsData';
import ProjectModal from './ProjectModal';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('[data-projects-header]', {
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

      gsap.utils.toArray('[data-project-card]').forEach((card) => {
        gsap.from(card, {
          y: 52,
          opacity: 0,
          duration: 0.95,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 84%',
            once: true,
          },
        });

        const img = card.querySelector('[data-project-img]');
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.09, yPercent: -3 },
            {
              scale: 1,
              yPercent: 3,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="hairline-t relative overflow-hidden bg-void py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span data-projects-header className="section-eyebrow inline-block">
              03 · Selected Work
            </span>
            <h2
              data-projects-header
              className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.65rem)] font-semibold leading-[1.06] text-ink"
            >
              Featured Projects.
            </h2>
          </div>
          <p data-projects-header className="max-w-md text-sm leading-[1.7] text-muted">
            Four live deployed projects spanning full-stack academic ERP, installable PWA maps,
            institutional web design, and interactive JavaScript apps.
          </p>
        </div>

        {/* 4 Editorial Project Cards */}
        <div className="mt-16 space-y-10 sm:space-y-12">
          {featuredProjects.map((project, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={project.id}
                data-project-card
                className="agency-card group grid grid-cols-1 overflow-hidden rounded-[2rem] lg:grid-cols-12"
              >
                {/* Media Side */}
                <button
                  type="button"
                  data-cursor="View"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Inspect ${project.title}`}
                  className={`relative block overflow-hidden bg-[#0c0e15] text-left lg:col-span-7 ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      data-project-img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-30" />

                  <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-void/75 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-highlight backdrop-blur-md">
                    {project.index} · {project.category}
                  </span>
                </button>

                {/* Editorial Details Side */}
                <div
                  className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-5 ${
                    reverse ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                        Case {project.index}
                      </span>
                      <span className="font-mono text-[11px] text-muted/80">
                        {project.technologies.length} stack items
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-semibold leading-[1.15] text-ink transition-colors group-hover:text-highlight sm:text-[28px]">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-sm leading-[1.75] text-muted sm:text-[15px]">
                      {project.shortDescription}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 6 && (
                        <span className="rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-highlight">
                          +{project.technologies.length - 6}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-void transition-colors hover:bg-highlight"
                    >
                      <span>View Project Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-accent/50 hover:text-highlight"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-accent/50 hover:text-highlight"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
