interface AgencyHeaderProps {
  onBookCall: () => void;
}

export function AgencyHeader({ onBookCall }: AgencyHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-ink whitespace-nowrap shrink-0 rounded-sm"
        >
          Frame &amp; Deal
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          <a
            href="#services"
            className="text-sm font-semibold text-ink-muted hover:text-ink underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Services
          </a>
          <a
            href="#bridge"
            className="text-sm font-semibold text-ink-muted hover:text-ink underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            How it works
          </a>
          <a
            href="#case-studies"
            className="text-sm font-semibold text-ink-muted hover:text-ink underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Case studies
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onBookCall}
            className="inline-flex items-center justify-center min-h-[40px] px-5 py-2 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book a call
          </button>
        </div>
      </div>
    </header>
  );
}
