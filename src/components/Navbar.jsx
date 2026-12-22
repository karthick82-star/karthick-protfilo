import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, RotateCcw, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import MagneticButton from './MagneticButton';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
];

export default function Navbar({ onReplayIntro }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = ['hero', 'about', 'certificates', 'projects', 'skills', 'experience', 'contact'];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -50% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-void/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Monogram */}
          <a
            href="#hero"
            className="group flex items-center gap-3 font-sora text-sm font-semibold tracking-[0.18em] text-ink"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/40 bg-surface text-xs font-bold tracking-tight text-highlight transition-colors group-hover:border-highlight group-hover:bg-accent/15">
              {siteConfig.monogram}
            </span>
            <span className="hidden sm:inline">{siteConfig.brandName}</span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-4 bottom-1 h-[1.5px] rounded-full bg-accent" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={onReplayIntro}
              title="Replay cinematic intro"
              aria-label="Replay cinematic intro"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-accent/40 hover:text-highlight"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            <MagneticButton
              as="a"
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-5 py-2 text-[13px] font-medium text-ink transition-all hover:border-highlight hover:bg-accent hover:text-void"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-surface/70 text-ink lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-void/98 px-6 pb-10 pt-28 backdrop-blur-2xl transition-all duration-300 lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-white/[0.06]">
          {[...NAV_ITEMS, { label: 'Contact', href: '#contact' }].map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="flex items-center justify-between py-5 font-display text-2xl font-medium tracking-tight text-ink transition-colors hover:text-highlight"
            >
              <span>{item.label}</span>
              <span className="font-mono text-xs text-muted">0{idx + 1}</span>
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onReplayIntro();
            }}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 py-3 text-sm font-medium text-muted transition-colors hover:border-accent/40 hover:text-ink"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Replay Cinematic Intro</span>
          </button>
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {siteConfig.rolesLine}
          </p>
        </div>
      </div>
    </>
  );
}
