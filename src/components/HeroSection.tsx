import { KeyboardEvent } from 'react';
import { Handshake, Video } from 'lucide-react';
import {
  AUDIENCE_CONTENT,
  AudienceMode,
  HERO_IMAGE,
  HERO_METRICS,
} from '../data/agencyData';
import { StudioImage } from './StudioImage';

interface HeroSectionProps {
  audienceMode: AudienceMode;
  onChangeAudience: (mode: AudienceMode) => void;
  onSelectBrandBrief: () => void;
}

export function HeroSection({
  audienceMode,
  onChangeAudience,
  onSelectBrandBrief,
}: HeroSectionProps) {
  const activePanel = AUDIENCE_CONTENT[audienceMode];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, current: AudienceMode) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const next: AudienceMode = current === 'creators' ? 'brands' : 'creators';
      onChangeAudience(next);
      document.getElementById(`tab-${next}`)?.focus();
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-6 pt-14 md:pt-16 pb-10 flex flex-col items-center text-center gap-6">
      <p className="font-mono text-xs font-medium tracking-wide text-ink-muted">
        Q1 Roster Open · Creator Production &amp; Brand Sponsorships
      </p>

      <h1 className="font-display font-bold text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.08] tracking-[-0.025em] text-ink max-w-4xl [text-wrap:balance]">
        The studio behind creators. The bridge to brands.
      </h1>

      <p className="text-base md:text-lg leading-relaxed text-ink-muted max-w-[62ch] [text-wrap:pretty]">
        Frame &amp; Deal runs your daily production—thumbnails, editing, video ideas, AI prompts,
        and sponsor inbox—while matching top channels with vetted brand budgets.
      </p>

      {/* Dual Audience Toggle */}
      <div className="w-full max-w-3xl flex flex-col items-center gap-4 pt-1">
        <div
          role="tablist"
          aria-label="Audience mode"
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-surface-container border border-outline-variant"
        >
          <button
            role="tab"
            type="button"
            id="tab-creators"
            aria-selected={audienceMode === 'creators'}
            aria-controls="panel-audience"
            tabIndex={audienceMode === 'creators' ? 0 : -1}
            onClick={() => onChangeAudience('creators')}
            onKeyDown={(e) => handleTabKeyDown(e, 'creators')}
            className={`inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-md text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              audienceMode === 'creators'
                ? 'bg-primary text-on-primary'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            <Video className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>For Creators</span>
          </button>

          <button
            role="tab"
            type="button"
            id="tab-brands"
            aria-selected={audienceMode === 'brands'}
            aria-controls="panel-audience"
            tabIndex={audienceMode === 'brands' ? 0 : -1}
            onClick={() => onChangeAudience('brands')}
            onKeyDown={(e) => handleTabKeyDown(e, 'brands')}
            className={`inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-md text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              audienceMode === 'brands'
                ? 'bg-secondary text-on-secondary'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            <Handshake className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>For Brands</span>
          </button>
        </div>

        <div
          role="tabpanel"
          id="panel-audience"
          aria-labelledby={`tab-${audienceMode}`}
          className="w-full p-6 rounded-xl bg-surface-lowest border border-outline-variant flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-left"
        >
          <div className="flex flex-col gap-1.5">
            <span
              className={`font-mono text-xs font-medium tracking-wide ${
                activePanel.accent === 'primary' ? 'text-primary' : 'text-secondary'
              }`}
            >
              {activePanel.kicker}
            </span>
            <p className="text-[15px] leading-relaxed text-ink max-w-[60ch]">
              {activePanel.description}
            </p>
          </div>

          {audienceMode === 'creators' ? (
            <a
              href={activePanel.ctaHref}
              className="shrink-0 inline-flex items-center justify-center min-h-[40px] px-5 py-2 rounded-lg border border-outline bg-surface-lowest text-ink text-sm font-semibold hover:bg-surface-low transition-colors duration-150 whitespace-nowrap"
            >
              {activePanel.ctaLabel}
            </a>
          ) : (
            <button
              type="button"
              onClick={onSelectBrandBrief}
              className="shrink-0 inline-flex items-center justify-center min-h-[40px] px-5 py-2 rounded-lg bg-secondary text-on-secondary text-sm font-semibold hover:opacity-90 transition-opacity duration-150 whitespace-nowrap cursor-pointer"
            >
              {activePanel.ctaLabel}
            </button>
          )}
        </div>
      </div>

      {/* Hero Studio Visual + Metrics Bar */}
      <div className="w-full mt-2 rounded-2xl overflow-hidden border border-outline-variant bg-surface-lowest">
        <StudioImage
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          fallbackLabel="Frame & Deal Production Studio"
          className="w-full h-[260px] sm:h-[340px] lg:h-[400px] object-cover object-center"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline-variant border-t border-outline-variant bg-surface-low">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="p-6 flex flex-col items-center md:items-start gap-1"
            >
              <span className="font-mono text-2xl font-medium text-ink tabular-nums tracking-tight">
                {metric.value}
              </span>
              <span className="text-[13px] leading-snug text-ink-muted">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
