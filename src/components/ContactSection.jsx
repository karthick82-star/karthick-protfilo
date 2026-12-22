import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

export default function ContactSection() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const hasEndpoint = Boolean(siteConfig.contact.endpoint);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('[data-contact-reveal]', {
        y: 36,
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCardMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--cx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--cy', `${e.clientY - rect.top}px`);
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters.';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus({ type: 'error', message: 'Please review the highlighted fields.' });
      return;
    }

    if (!hasEndpoint) {
      setStatus({
        type: 'unconfigured',
        message: siteConfig.socials.email
          ? 'No form API endpoint is configured yet. Please send your message directly via the email link beside this form, or set VITE_CONTACT_ENDPOINT.'
          : 'Contact form endpoint is not configured yet. Add VITE_CONTACT_ENDPOINT (Formspree, Web3Forms, or your backend URL) in .env or src/config/siteConfig.js to enable real submissions.',
      });
      return;
    }

    setStatus({ type: 'submitting', message: 'Sending your message...' });

    try {
      const payload = siteConfig.contact.accessKey
        ? { access_key: siteConfig.contact.accessKey, ...form }
        : form;

      const res = await fetch(siteConfig.contact.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Submission failed (${res.status})`);
      }

      setForm(INITIAL_FORM);
      setStatus({
        type: 'success',
        message: 'Message sent successfully. Thank you for reaching out!',
      });
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to send right now. Please try again later or reach out via a direct social link.',
      });
    }
  };

  const socialItems = [
    { label: 'GitHub', href: siteConfig.socials.github, icon: Github },
    { label: 'LinkedIn', href: siteConfig.socials.linkedin, icon: Linkedin },
    { label: 'Instagram', href: siteConfig.socials.instagram, icon: Instagram },
    {
      label: 'Email',
      href: siteConfig.socials.email ? `mailto:${siteConfig.socials.email}` : '',
      display: siteConfig.socials.email,
      icon: Mail,
    },
  ];

  const configuredSocials = socialItems.filter((s) => Boolean(s.href));

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="hairline-t relative overflow-hidden py-24 sm:py-32"
      style={{ backgroundColor: '#0b0d13' }}
    >
      {/* Subtle violet bottom aura */}
      <div
        className="pointer-events-none absolute -bottom-44 right-1/4 h-[380px] w-[620px] rounded-full bg-accent/[0.08] blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Copy & Socials */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span data-contact-reveal className="section-eyebrow inline-block">
                06 · Contact
              </span>
              <h2
                data-contact-reveal
                className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.5rem)] font-semibold leading-[1.06] text-ink"
              >
                Have an Idea? Let&apos;s Build Something Great.
              </h2>
              <p
                data-contact-reveal
                className="mt-5 text-[15px] leading-[1.75] text-muted"
              >
                Interested in collaborating on a web application, creative frontend experience, or
                developer opportunity? Send a message using the form or connect directly via
                configured channels.
              </p>
            </div>

            <div data-contact-reveal className="mt-10 space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                Social &amp; Direct Links
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {socialItems.map((item) => {
                  const Icon = item.icon;
                  if (item.href) {
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.label === 'Email' ? undefined : '_blank'}
                        rel={item.label === 'Email' ? undefined : 'noopener noreferrer'}
                        className="agency-card group flex items-center gap-3 rounded-2xl px-4 py-3.5 text-sm text-ink transition-colors hover:text-highlight"
                      >
                        <Icon className="h-4 w-4 text-accent" />
                        <span className="truncate font-medium">
                          {item.display || item.label}
                        </span>
                      </a>
                    );
                  }
                  return (
                    <div
                      key={item.label}
                      className="flex items-center justify-between rounded-2xl border border-dashed border-white/[0.09] bg-void/45 px-4 py-3.5 text-xs text-muted"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Icon className="h-4 w-4 text-muted/60" />
                        <span>{item.label}</span>
                      </span>
                      <span className="font-mono text-[10px] text-muted/60">Unset</span>
                    </div>
                  );
                })}
              </div>

              {configuredSocials.length === 0 && (
                <p className="text-[11px] leading-[1.6] text-muted/75">
                  Configure your real GitHub, LinkedIn, Instagram, and Email inside{' '}
                  <code className="font-mono text-highlight">src/config/siteConfig.js</code>.
                </p>
              )}
            </div>
          </div>

          {/* Right Animated Glow Contact Card */}
          <div className="lg:col-span-7">
            <form
              ref={cardRef}
              onMouseMove={handleCardMove}
              onSubmit={handleSubmit}
              noValidate
              data-contact-reveal
              className="contact-glow-card rounded-[2rem] p-7 sm:p-10"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`w-full rounded-xl border bg-void/75 px-4 py-3 text-sm text-ink placeholder:text-muted/45 transition-colors focus:border-accent focus:outline-none ${
                      errors.name ? 'border-rose-400/70' : 'border-white/10'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`w-full rounded-xl border bg-void/75 px-4 py-3 text-sm text-ink placeholder:text-muted/45 transition-colors focus:border-accent focus:outline-none ${
                      errors.email ? 'border-rose-400/70' : 'border-white/10'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry, opportunity, or collaboration"
                  className={`w-full rounded-xl border bg-void/75 px-4 py-3 text-sm text-ink placeholder:text-muted/45 transition-colors focus:border-accent focus:outline-none ${
                    errors.subject ? 'border-rose-400/70' : 'border-white/10'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your idea, timeline, or how we can work together..."
                  className={`w-full resize-y rounded-xl border bg-void/75 px-4 py-3 text-sm text-ink placeholder:text-muted/45 transition-colors focus:border-accent focus:outline-none ${
                    errors.message ? 'border-rose-400/70' : 'border-white/10'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {/* Status Banner — Honest, zero fake success */}
              {status.type !== 'idle' && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-[1.6] ${
                    status.type === 'success'
                      ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200'
                      : status.type === 'error'
                        ? 'border-rose-400/30 bg-rose-400/10 text-rose-200'
                        : 'border-accent/30 bg-accent/10 text-highlight'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-current" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <MagneticButton
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="inline-flex items-center gap-2.5 rounded-full bg-accent px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-void shadow-[0_14px_38px_-10px_rgba(167,139,250,0.5)] transition-colors hover:bg-highlight disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>
                    {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                </MagneticButton>

                {!hasEndpoint && (
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted/75">
                    Endpoint ready via VITE_CONTACT_ENDPOINT
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
