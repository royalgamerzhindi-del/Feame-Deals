import { ArrowUpRight } from 'lucide-react';
import { CaseStudy } from '../data/agencyData';
import { StudioImage } from './StudioImage';

interface CaseStudiesSectionProps {
  caseStudies: CaseStudy[];
  onInspectCaseStudy: (study: CaseStudy) => void;
}

export function CaseStudiesSection({
  caseStudies,
  onInspectCaseStudy,
}: CaseStudiesSectionProps) {
  return (
    <section
      id="case-studies"
      className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-8"
    >
      <div className="flex flex-col gap-2 max-w-2xl">
        <span className="font-mono text-xs font-medium tracking-wide text-primary">
          Selected Results
        </span>
        <h2 className="font-display font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] tracking-[-0.02em] text-ink [text-wrap:balance]">
          Built for measurable views and repeat sponsors.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {caseStudies.map((study) => (
          <article
            key={study.id}
            className="h-full flex flex-col rounded-xl bg-surface-lowest border border-outline-variant overflow-hidden"
          >
            <StudioImage
              src={study.imageSrc}
              alt={study.imageAlt}
              fallbackLabel={study.title}
              className="w-full h-64 sm:h-72 object-cover border-b border-outline-variant"
            />
            <div className="flex-1 p-6 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-2.5">
                <span
                  className={`font-mono text-xs font-medium tracking-wide ${
                    study.accent === 'primary' ? 'text-primary' : 'text-secondary'
                  }`}
                >
                  {study.kicker}
                </span>
                <h3 className="font-display font-semibold text-xl leading-snug text-ink [text-wrap:balance]">
                  {study.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-ink-muted [text-wrap:pretty]">
                  {study.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-outline-variant flex items-center justify-between gap-4">
                <div className="flex items-center gap-5">
                  {study.metrics.slice(0, 2).map((metric) => (
                    <div key={metric.label} className="flex flex-col">
                      <span className="font-mono text-base font-medium text-ink tabular-nums">
                        {metric.value}
                      </span>
                      <span className="text-xs text-ink-muted">
                        {metric.label.split(' ').slice(0, 2).join(' ')}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onInspectCaseStudy(study)}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg border border-outline-variant bg-surface-low text-sm font-semibold text-ink hover:border-ink transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Read breakdown</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
