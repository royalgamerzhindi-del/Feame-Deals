import { FormEvent, useMemo, useState } from 'react';
import { CheckCircle2, Mail, X } from 'lucide-react';
import { ServiceItem, SubmittedBrief } from '../data/agencyData';

interface BriefSectionProps {
  services: ServiceItem[];
  selectedServiceIds: string[];
  onRemoveService: (serviceId: string) => void;
  onClearServices: () => void;
  track: 'creator' | 'brand';
  onChangeTrack: (track: 'creator' | 'brand') => void;
  lastSubmittedBrief: SubmittedBrief | null;
  onSubmitBrief: (brief: SubmittedBrief) => void;
  onResetBriefView: () => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function BriefSection({
  services,
  selectedServiceIds,
  onRemoveService,
  onClearServices,
  track,
  onChangeTrack,
  lastSubmittedBrief,
  onSubmitBrief,
  onResetBriefView,
}: BriefSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const selectedServices = useMemo(
    () => services.filter((s) => selectedServiceIds.includes(s.id)),
    [services, selectedServiceIds]
  );

  const estimateSummary = useMemo(() => {
    let monthly = 0;
    let onetime = 0;
    let campaign = 0;
    let hasCommission = false;

    selectedServices.forEach((service) => {
      if (service.pricingModel === 'monthly') monthly += service.priceValue;
      if (service.pricingModel === 'onetime') onetime += service.priceValue;
      if (service.pricingModel === 'campaign') campaign += service.priceValue;
      if (service.pricingModel === 'commission') hasCommission = true;
    });

    const parts: string[] = [];
    if (monthly > 0) parts.push(`$${monthly.toLocaleString()}/mo`);
    if (campaign > 0) parts.push(`$${campaign.toLocaleString()}/campaign`);
    if (onetime > 0) parts.push(`$${onetime.toLocaleString()} one-time`);
    if (hasCommission) parts.push('15% deal fee');

    return parts.join(' + ');
  }, [selectedServices]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: { name?: string; email?: string } = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name and channel or brand.';
    }
    if (!email.trim() || !EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const brief: SubmittedBrief = {
      id: `FD-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      email: email.trim(),
      track,
      selectedServices: selectedServices.map((s) => s.name),
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    onSubmitBrief(brief);
    setName('');
    setEmail('');
    setNotes('');
  };

  return (
    <section id="book-call" className="max-w-7xl mx-auto px-6 pb-16">
      <div className="p-6 sm:p-8 lg:p-10 rounded-2xl bg-surface-low border border-outline-variant grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left column: Copy + Pinned Services Summary */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-medium tracking-wide text-primary">
              Start a Brief
            </span>
            <h2 className="font-display font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] tracking-[-0.02em] text-ink [text-wrap:balance]">
              Tell us what you need shipped.
            </h2>
          </div>

          <p className="text-[15px] leading-relaxed text-ink-muted [text-wrap:pretty]">
            Pick your track and any services you want to bundle. We reply within one business day
            with a concrete scope, turnaround SLA, and discovery call link.
          </p>

          <div className="p-5 rounded-xl bg-surface-lowest border border-outline-variant flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-medium tracking-wide text-ink-muted">
                Selected services
              </span>
              {selectedServices.length > 0 && (
                <button
                  type="button"
                  onClick={onClearServices}
                  className="text-xs font-semibold text-ink-muted hover:text-primary underline-offset-4 hover:underline cursor-pointer"
                >
                  Clear all
                </button>
              )}
            </div>

            {selectedServices.length === 0 ? (
              <p className="text-sm leading-relaxed text-ink-muted">
                No specific services pinned yet — click &ldquo;Add to brief&rdquo; on any card
                above or describe your goals.
              </p>
            ) : (
              <div className="flex flex-col gap-2.5">
                <ul className="flex flex-col divide-y divide-outline-variant">
                  {selectedServices.map((service) => (
                    <li
                      key={service.id}
                      className="py-2 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                    >
                      <div className="flex flex-col min-w-0">
                        <span className="text-sm font-semibold text-ink truncate">
                          {service.name}
                        </span>
                        <span className="font-mono text-xs text-ink-muted tabular-nums">
                          {service.priceLabel}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveService(service.id)}
                        aria-label={`Remove ${service.name} from brief`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-md text-ink-muted hover:text-primary hover:bg-surface-low transition-colors duration-150 shrink-0 cursor-pointer"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>

                {estimateSummary && (
                  <div className="pt-3 border-t border-outline-variant flex items-baseline justify-between gap-3">
                    <span className="text-xs font-semibold text-ink-muted">
                      Estimated starting scope
                    </span>
                    <span className="font-mono text-xs font-medium text-ink tabular-nums text-right">
                      {estimateSummary}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right column: Brief Form or Confirmation Receipt */}
        {lastSubmittedBrief ? (
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-surface-lowest border border-outline-variant flex flex-col gap-5">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="w-6 h-6 text-secondary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <h3 className="font-display font-semibold text-xl text-ink">
                  Brief received — check your inbox for calendar times.
                </h3>
                <p className="font-mono text-xs text-ink-muted tabular-nums">
                  Ref {lastSubmittedBrief.id} · {lastSubmittedBrief.submittedAt} ·{' '}
                  {lastSubmittedBrief.track === 'creator'
                    ? 'Creator / Influencer'
                    : 'Brand / Sponsor'}
                </p>
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-outline-variant text-sm">
              <div>
                <dt className="text-xs text-ink-muted">Contact</dt>
                <dd className="font-semibold text-ink mt-0.5">{lastSubmittedBrief.name}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Email</dt>
                <dd className="font-mono text-xs text-ink mt-1 break-all">
                  {lastSubmittedBrief.email}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-ink-muted">Services pinned</dt>
                <dd className="text-ink mt-0.5">
                  {lastSubmittedBrief.selectedServices.length > 0
                    ? lastSubmittedBrief.selectedServices.join(' · ')
                    : 'Custom scope requested in notes'}
                </dd>
              </div>
              {lastSubmittedBrief.notes && (
                <div className="sm:col-span-2">
                  <dt className="text-xs text-ink-muted">Project notes</dt>
                  <dd className="text-ink-muted mt-0.5 leading-relaxed">
                    {lastSubmittedBrief.notes}
                  </dd>
                </div>
              )}
            </dl>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onResetBriefView}
                className="inline-flex items-center justify-center min-h-[40px] px-5 py-2 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors duration-150 cursor-pointer"
              >
                Send another brief
              </button>
              <a
                href="#services"
                className="inline-flex items-center justify-center min-h-[40px] px-5 py-2 rounded-lg border border-outline-variant bg-surface-low text-ink text-sm font-semibold hover:border-ink transition-colors duration-150"
              >
                Browse services
              </a>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-surface-lowest border border-outline-variant flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-ink">
                  Your name &amp; channel or brand
                </span>
                <input
                  type="text"
                  name="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="e.g., Maya Lin / Northstar Gear"
                  aria-invalid={Boolean(errors.name)}
                  className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-surface-lowest border text-[15px] text-ink placeholder:text-ink-muted/70 focus:outline-none focus:ring-1 ${
                    errors.name
                      ? 'border-error focus:border-error focus:ring-error'
                      : 'border-outline-variant focus:border-primary focus:ring-primary'
                  }`}
                />
                {errors.name && (
                  <span className="text-xs font-medium text-error">{errors.name}</span>
                )}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-ink">Work or creator email</span>
                <div className="relative flex items-center">
                  <Mail
                    className="w-4 h-4 text-ink-muted absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    name="email"
                    inputMode="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="deals@yourchannel.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-lg bg-surface-lowest border text-[15px] text-ink placeholder:text-ink-muted/70 focus:outline-none focus:ring-1 ${
                      errors.email
                        ? 'border-error focus:border-error focus:ring-error'
                        : 'border-outline-variant focus:border-primary focus:ring-primary'
                    }`}
                  />
                </div>
                {errors.email && (
                  <span className="text-xs font-medium text-error">{errors.email}</span>
                )}
              </label>
            </div>

            <fieldset className="flex flex-col gap-2">
              <legend className="text-xs font-semibold text-ink">I am reaching out as a</legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  className={`flex items-center gap-3 min-h-[48px] px-4 py-3 rounded-lg border cursor-pointer transition-colors duration-150 ${
                    track === 'creator'
                      ? 'border-primary bg-surface-low'
                      : 'border-outline-variant bg-surface-lowest hover:bg-surface-low'
                  }`}
                >
                  <input
                    type="radio"
                    name="track"
                    value="creator"
                    checked={track === 'creator'}
                    onChange={() => onChangeTrack('creator')}
                    className="accent-[#93000B] w-4 h-4"
                  />
                  <span className="text-sm font-semibold text-ink">Creator / Influencer</span>
                </label>

                <label
                  className={`flex items-center gap-3 min-h-[48px] px-4 py-3 rounded-lg border cursor-pointer transition-colors duration-150 ${
                    track === 'brand'
                      ? 'border-secondary bg-surface-low'
                      : 'border-outline-variant bg-surface-lowest hover:bg-surface-low'
                  }`}
                >
                  <input
                    type="radio"
                    name="track"
                    value="brand"
                    checked={track === 'brand'}
                    onChange={() => onChangeTrack('brand')}
                    className="accent-[#006A61] w-4 h-4"
                  />
                  <span className="text-sm font-semibold text-ink">Brand / Sponsor</span>
                </label>
              </div>
            </fieldset>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-ink">
                Project notes &amp; monthly volume
              </span>
              <textarea
                name="notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us your upload cadence, target launch date, or sponsorship budget..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-surface-lowest border border-outline-variant text-[15px] text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-y"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                className={`inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  track === 'brand'
                    ? 'bg-secondary text-on-secondary hover:opacity-90'
                    : 'bg-primary text-on-primary hover:bg-primary-container'
                }`}
              >
                Book a discovery call
              </button>
              <span className="text-xs text-ink-muted">
                One-business-day response guaranteed.
              </span>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
