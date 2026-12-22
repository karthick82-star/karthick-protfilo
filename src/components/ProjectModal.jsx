import { useEffect } from 'react';
import { CheckCircle2, ExternalLink, FolderCode, Github, Layers, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-void/90 p-4 backdrop-blur-xl sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/12 bg-surface shadow-[0_40px_120px_-20px_rgba(0,0,0,0.92)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-surface/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-highlight">{project.index}</span>
            <span className="h-3 w-[1px] bg-white/15" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              {project.category}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-muted transition-colors hover:border-accent/50 hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Hero Preview */}
        <div className="border-b border-white/[0.08] bg-[#0b0d14] p-4 sm:p-6">
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.75] text-muted">
                {project.shortDescription}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-void transition-colors hover:bg-highlight"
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
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-accent/50 hover:text-highlight"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>

          {/* Highlights */}
          <div className="mt-8 border-t border-white/[0.08] pt-6">
            <h4 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-highlight">
              <Layers className="h-3.5 w-3.5" />
              <span>Architecture &amp; Highlights</span>
            </h4>
            <ul className="mt-4 space-y-3">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-[1.68] text-muted"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="mt-8 border-t border-white/[0.08] pt-6">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Technology Stack
            </h4>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-accent/25 bg-accent/[0.07] px-3.5 py-1.5 font-mono text-xs text-highlight"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Source Reference & Optional Links Notice */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-void/60 px-4 py-3 text-xs text-muted">
            <span className="inline-flex items-center gap-2 font-mono">
              <FolderCode className="h-3.5 w-3.5 text-accent" />
              <span>Source: {project.sourceFolder}</span>
            </span>
            {!project.githubUrl && (
              <span className="text-[11px] text-muted/80">
                Add repo link in <code className="text-highlight">src/data/projectsData.js</code>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
