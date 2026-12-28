import {
  ArrowRight,
  Check,
  Image as ImageIcon,
  Lightbulb,
  MailCheck,
  Megaphone,
  Scissors,
  Sparkles,
} from 'lucide-react';
import {
  SERVICE_FILTERS,
  ServiceCategory,
  ServiceIconKey,
  ServiceItem,
} from '../data/agencyData';

interface ServicesSectionProps {
  services: ServiceItem[];
  activeFilter: ServiceCategory;
  onChangeFilter: (filter: ServiceCategory) => void;
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  onInspectService: (service: ServiceItem) => void;
  onJumpToBrief: () => void;
}

const SERVICE_ICONS: Record<ServiceIconKey, typeof ImageIcon> = {
  image: ImageIcon,
  scissors: Scissors,
  mail: MailCheck,
  megaphone: Megaphone,
  lightbulb: Lightbulb,
  sparkles: Sparkles,
};

export function ServicesSection({
  services,
  activeFilter,
  onChangeFilter,
  selectedServiceIds,
  onToggleService,
  onInspectService,
  onJumpToBrief,
}: ServicesSectionProps) {
  const visibleServices =
    activeFilter === 'all'
      ? services
      : services.filter((service) => service.category === activeFilter);

  return (
    <section
      id="services"
      className="max-w-7xl mx-auto px-6 py-16 border-t border-outline-variant flex flex-col gap-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-mono text-xs font-medium tracking-wide text-primary">
            Creator &amp; Brand Services
          </span>
          <h2 className="font-display font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] tracking-[-0.02em] text-ink [text-wrap:balance]">
            Everything between the raw idea and the paid brand deal.
          </h2>
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-surface-container border border-outline-variant self-start lg:self-auto"
        >
          {SERVICE_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onChangeFilter(filter.id)}
                className={`min-h-[40px] px-4 py-2 rounded-md text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-surface-lowest text-ink border border-outline-variant'
                    : 'text-ink-muted hover:text-ink border border-transparent'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Service Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {visibleServices.map((service) => {
          const IconComponent = SERVICE_ICONS[service.icon];
          const isSelected = selectedServiceIds.includes(service.id);

          return (
            <article
              key={service.id}
              className={`h-full flex flex-col justify-between gap-5 p-6 rounded-xl bg-surface-lowest border transition-colors duration-150 ${
                isSelected ? 'border-primary' : 'border-outline-variant hover:border-outline'
              }`}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface-low border border-outline-variant shrink-0 ${
                      service.accent === 'primary' ? 'text-primary' : 'text-secondary'
                    }`}
                  >
                    <IconComponent className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span
                    className={`font-mono text-xs font-medium tracking-wide whitespace-nowrap ${
                      service.accent === 'primary' ? 'text-ink-muted' : 'text-secondary'
                    }`}
                  >
                    {service.slaLabel}
                  </span>
                </div>

                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display font-semibold text-xl leading-snug text-ink">
                    {service.name}
                  </h3>
                  <p className="font-mono text-xs font-medium text-secondary">
                    {service.tagline}
                  </p>
                </div>

                <p className="text-[15px] leading-relaxed text-ink-muted [text-wrap:pretty]">
                  {service.description}
                </p>

                <button
                  type="button"
                  onClick={() => onInspectService(service)}
                  className="self-start inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-primary underline-offset-4 hover:underline transition-colors duration-150 cursor-pointer"
                >
                  <span>View deliverables</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="pt-4 border-t border-outline-variant flex items-center justify-between gap-3">
                <span className="font-mono text-sm font-medium text-ink tabular-nums">
                  {service.priceLabel}
                </span>

                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onToggleService(service.id)}
                  className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-on-primary border border-primary hover:bg-primary-container'
                      : 'bg-surface-low text-ink border border-outline-variant hover:bg-primary hover:text-on-primary hover:border-primary'
                  }`}
                >
                  {isSelected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                  <span>{isSelected ? 'Added' : 'Add to brief'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Contextual Summary Bar when services are pinned */}
      {selectedServiceIds.length > 0 && (
        <div className="p-4 sm:px-6 rounded-xl bg-surface-low border border-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-ink">
            <span className="font-mono font-semibold tabular-nums">
              {selectedServiceIds.length}
            </span>{' '}
            {selectedServiceIds.length === 1 ? 'service' : 'services'} pinned to your brief.
            Ready to lock scope and turnaround?
          </p>
          <button
            type="button"
            onClick={onJumpToBrief}
            className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Review brief</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
