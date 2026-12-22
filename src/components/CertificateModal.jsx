import { useEffect } from 'react';
import { Award, Calendar, ExternalLink, FileDown, ShieldCheck, X } from 'lucide-react';

export default function CertificateModal({ certificate, onClose }) {
  useEffect(() => {
    if (!certificate) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-void/90 p-4 backdrop-blur-xl sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${certificate.title} preview`}
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-white/12 bg-surface shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-surface/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <Award className="h-4 w-4 text-highlight" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Verified Certificate
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-muted transition-colors hover:border-accent/50 hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* High-res Certificate Image */}
        <div className="bg-[#0b0d14] p-4 sm:p-8">
          <img
            src={certificate.image}
            alt={`${certificate.title} issued by ${certificate.issuer}`}
            className="mx-auto max-h-[60vh] w-auto rounded-xl border border-white/10 object-contain shadow-2xl"
          />
        </div>

        {/* Metadata Footer */}
        <div className="grid grid-cols-1 gap-6 border-t border-white/[0.08] p-6 sm:grid-cols-12 sm:p-8">
          <div className="sm:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              {certificate.issuer}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
              {certificate.title}
            </h3>
            <p className="mt-3 text-sm leading-[1.7] text-muted">
              {certificate.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {certificate.topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 sm:col-span-5">
            <div className="space-y-3 rounded-2xl border border-white/[0.08] bg-void/60 p-4">
              <div className="flex items-center gap-2 text-xs text-muted">
                <Calendar className="h-3.5 w-3.5 text-accent" />
                <span>Issued: {certificate.date}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                <span>Recipient: {certificate.recipient}</span>
              </div>
              {certificate.duration && (
                <div className="flex items-center gap-2 text-xs text-muted">
                  <Award className="h-3.5 w-3.5 text-accent" />
                  <span>Duration: {certificate.duration}</span>
                </div>
              )}

              {certificate.verification.map((item) => (
                <div key={item.label} className="border-t border-white/[0.06] pt-2.5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted/80">
                    {item.label}
                  </div>
                  <div className="mt-0.5 break-all font-mono text-xs text-highlight">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={certificate.verifyUrl || certificate.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-void transition-colors hover:bg-highlight"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{certificate.verifyUrl ? 'Verify Online' : 'Open File'}</span>
              </a>
              <a
                href={certificate.pdfUrl}
                download
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-accent/50 hover:text-highlight"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Download</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
