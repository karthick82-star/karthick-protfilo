import { Github, Instagram, Linkedin, Mail, RotateCcw } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer({ onReplayIntro }) {
  const year = new Date().getFullYear();

  const socials = [
    { label: 'GitHub', href: siteConfig.socials.github, icon: Github },
    { label: 'LinkedIn', href: siteConfig.socials.linkedin, icon: Linkedin },
    { label: 'Instagram', href: siteConfig.socials.instagram, icon: Instagram },
    {
      label: 'Email',
      href: siteConfig.socials.email ? `mailto:${siteConfig.socials.email}` : '',
      icon: Mail,
    },
  ].filter((item) => Boolean(item.href));

  return (
    <footer className="hairline-t relative bg-void py-16 sm:py-20">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <a
              href="#hero"
              className="font-sora text-[clamp(2.4rem,5vw,4rem)] font-bold leading-none tracking-[-0.05em] text-ink transition-colors hover:text-highlight"
            >
              {siteConfig.brandName}
            </a>
            <p className="mt-3 text-sm text-muted">
              {siteConfig.footer.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {socials.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === 'Email' ? undefined : '_blank'}
                  rel={item.label === 'Email' ? undefined : 'noopener noreferrer'}
                  aria-label={item.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-surface text-muted transition-colors hover:border-accent/50 hover:text-highlight"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}

            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-accent/45 hover:text-highlight"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Intro</span>
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-6 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center">
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="font-mono text-[11px] text-muted/80">
            &copy; {year} {siteConfig.fullName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
