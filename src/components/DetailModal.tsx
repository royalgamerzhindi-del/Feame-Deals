import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { CaseStudy, ServiceItem } from '../data/agencyData';
import { StudioImage } from './StudioImage';

interface DetailModalProps {
  service: ServiceItem | null;
  caseStudy: CaseStudy | null;
  isServiceSelected: boolean;
  onClose: () => void;
  onToggleService: (serviceId: string) => void;
  onStartBriefWithService: (serviceId: string) => void;
}

export function DetailModal({
  service,
  caseStudy,
  isServiceSelected,
  onClose,
  onToggleService,
  onStartBriefWithService,
}: DetailModalProps) {
  const isOpen = Boolean(service || caseStudy);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-surface-lowest border border-outline-variant flex flex-col"
      >
        {service && (
          <>
            <div className="p-6 border-b border-outline-variant flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span
                  className={`font-mono text-xs font-medium tracking-wide ${
                    service.accent === 'primary' ? 'text-primary' : 'text-secondary'
                  }`}
                >
                  {service.categoryLabel} · {service.slaLabel}
                </span>
                <h2
                  id="detail-modal-title"
                  className="font-display font-bold text-2xl text-ink"
                >
                  {service.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close service details"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-outline-variant bg-surface-low text-ink hover:border-ink transition-colors duration-150 shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 flex flex-col gap-6">
              <p className="text-[15px] leading-relaxed text-ink">{service.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-outline-variant">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs text-ink-muted">Starting investment</span>
                  <span className="font-mono text-base font-medium text-ink tabular-nums">
                    {service.priceLabel}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs text-ink-muted">Turnaround</span>
                  <span className="text-sm text-ink">{service.turnaroundNote}</span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="font-display font-semibold text-base text-ink">
                  Included deliverables
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink-muted">
                      <Check
                        className="w-4 h-4 text-secondary shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-surface-low border border-outline-variant flex flex-col gap-1">
                <span className="font-mono text-xs text-ink-muted">Typical outcome</span>
                <p className="text-sm font-medium text-ink">{service.typicalOutcome}</p>
                <p className="text-xs text-ink-muted mt-1">{service.idealFor}</p>
              </div>
            </div>

            <div className="p-6 border-t border-outline-variant bg-surface-low flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onToggleService(service.id)}
                className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-lg border border-outline bg-surface-lowest text-sm font-semibold text-ink hover:bg-surface-container transition-colors duration-150 cursor-pointer"
              >
                {isServiceSelected && <Check className="w-4 h-4 text-primary" aria-hidden="true" />}
                <span>{isServiceSelected ? 'Remove from brief' : 'Pin to brief'}</span>
              </button>

              <button
                type="button"
                onClick={() => onStartBriefWithService(service.id)}
                className="inline-flex items-center justify-center min-h-[40px] px-5 py-2 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors duration-150 cursor-pointer"
              >
                Book with this service
              </button>
            </div>
          </>
        )}

        {caseStudy && (
          <>
            <div className="relative">
              <StudioImage
                src={caseStudy.imageSrc}
                alt={caseStudy.imageAlt}
                fallbackLabel={caseStudy.title}
                className="w-full h-56 sm:h-64 object-cover border-b border-outline-variant"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study breakdown"
                className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-lg border border-outline-variant bg-surface-lowest/95 text-ink hover:bg-surface-lowest transition-colors duration-150 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 flex flex-col gap-6">
              <div className="flex flex-col gap-1.5">
                <span
                  className={`font-mono text-xs font-medium tracking-wide ${
                    caseStudy.accent === 'primary' ? 'text-primary' : 'text-secondary'
                  }`}
                >
                  {caseStudy.kicker}
                </span>
                <h2
                  id="detail-modal-title"
                  className="font-display font-bold text-2xl leading-snug text-ink [text-wrap:balance]"
                >
                  {caseStudy.title}
                </h2>
                <p className="text-xs font-mono text-ink-muted">
                  {caseStudy.clientProfile} · {caseStudy.timeframe}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-outline-variant rounded-xl border border-outline-variant bg-surface-low">
                {caseStudy.metrics.map((metric) => (
                  <div key={metric.label} className="p-4 flex flex-col gap-1">
                    <span className="font-mono text-xl font-medium text-ink tabular-nums">
                      {metric.value}
                    </span>
                    <span className="text-xs leading-snug text-ink-muted">{metric.label}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="font-display font-semibold text-base text-ink">The brief</h3>
                <p className="text-[15px] leading-relaxed text-ink-muted">
                  {caseStudy.challenge}
                </p>
              </div>

              <div className="flex flex-col gap-2.5">
                <h3 className="font-display font-semibold text-base text-ink">What we shipped</h3>
                <ul className="flex flex-col gap-2">
                  {caseStudy.approach.map((step) => (
                    <li key={step} className="flex items-start gap-2.5 text-sm text-ink-muted">
                      <Check
                        className="w-4 h-4 text-secondary shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <blockquote className="p-5 rounded-xl bg-surface-low border border-outline-variant flex flex-col gap-2">
                <p className="text-[15px] leading-relaxed text-ink">
                  &ldquo;{caseStudy.quote.text}&rdquo;
                </p>
                <footer className="text-xs text-ink-muted">
                  <span className="font-semibold text-ink">{caseStudy.quote.author}</span> ·{' '}
                  {caseStudy.quote.role}
                </footer>
              </blockquote>
            </div>

            <div className="p-6 border-t border-outline-variant bg-surface-low flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center min-h-[40px] px-5 py-2 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors duration-150 cursor-pointer"
              >
                Close breakdown
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
