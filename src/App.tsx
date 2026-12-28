import { useEffect, useState } from 'react';
import {
  AudienceMode,
  CASE_STUDIES,
  CaseStudy,
  SERVICE_FILTERS,
  SERVICES,
  ServiceCategory,
  ServiceItem,
  SubmittedBrief,
} from './data/agencyData';
import { AgencyHeader } from './components/AgencyHeader';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { BridgeSection } from './components/BridgeSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { BriefSection } from './components/BriefSection';
import { DetailModal } from './components/DetailModal';
import { AgencyFooter } from './components/AgencyFooter';

const STORAGE_KEYS = {
  selectedServices: 'frame_and_deal_selected_services',
  lastBrief: 'frame_and_deal_last_brief',
};

function readStoredServices(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.selectedServices);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(SERVICES.map((s) => s.id));
    return parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id));
  } catch {
    return [];
  }
}

function readStoredBrief(): SubmittedBrief | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.lastBrief);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.id === 'string' && typeof parsed.email === 'string') {
      return parsed as SubmittedBrief;
    }
    return null;
  } catch {
    return null;
  }
}

export default function App() {
  const [audienceMode, setAudienceMode] = useState<AudienceMode>('creators');
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>(SERVICE_FILTERS[0].id);
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>(readStoredServices);
  const [briefTrack, setBriefTrack] = useState<'creator' | 'brand'>('creator');
  const [lastSubmittedBrief, setLastSubmittedBrief] = useState<SubmittedBrief | null>(
    readStoredBrief
  );
  const [activeServiceDetail, setActiveServiceDetail] = useState<ServiceItem | null>(null);
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudy | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.selectedServices, JSON.stringify(selectedServiceIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedServiceIds]);

  const scrollToBrief = () => {
    document.getElementById('book-call')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAudienceChange = (mode: AudienceMode) => {
    setAudienceMode(mode);
    setBriefTrack(mode === 'creators' ? 'creator' : 'brand');
  };

  const handleToggleService = (serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleRemoveService = (serviceId: string) => {
    setSelectedServiceIds((prev) => prev.filter((id) => id !== serviceId));
  };

  const handleStartBriefWithService = (serviceId: string) => {
    setSelectedServiceIds((prev) => (prev.includes(serviceId) ? prev : [...prev, serviceId]));
    setActiveServiceDetail(null);
    setLastSubmittedBrief(null);
    window.setTimeout(scrollToBrief, 60);
  };

  const handleSubmitBrief = (brief: SubmittedBrief) => {
    setLastSubmittedBrief(brief);
    try {
      localStorage.setItem(STORAGE_KEYS.lastBrief, JSON.stringify(brief));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleResetBriefView = () => {
    setLastSubmittedBrief(null);
    try {
      localStorage.removeItem(STORAGE_KEYS.lastBrief);
    } catch {
      // Ignore storage quota errors
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-surface text-ink">
      <AgencyHeader onBookCall={scrollToBrief} />

      <main className="flex-1">
        <HeroSection
          audienceMode={audienceMode}
          onChangeAudience={handleAudienceChange}
          onSelectBrandBrief={() => {
            setBriefTrack('brand');
            scrollToBrief();
          }}
        />

        <ServicesSection
          services={SERVICES}
          activeFilter={activeFilter}
          onChangeFilter={setActiveFilter}
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
          onInspectService={(service) => {
            setActiveCaseStudy(null);
            setActiveServiceDetail(service);
          }}
          onJumpToBrief={scrollToBrief}
        />

        <BridgeSection />

        <CaseStudiesSection
          caseStudies={CASE_STUDIES}
          onInspectCaseStudy={(study) => {
            setActiveServiceDetail(null);
            setActiveCaseStudy(study);
          }}
        />

        <BriefSection
          services={SERVICES}
          selectedServiceIds={selectedServiceIds}
          onRemoveService={handleRemoveService}
          onClearServices={() => setSelectedServiceIds([])}
          track={briefTrack}
          onChangeTrack={(track) => {
            setBriefTrack(track);
            setAudienceMode(track === 'creator' ? 'creators' : 'brands');
          }}
          lastSubmittedBrief={lastSubmittedBrief}
          onSubmitBrief={handleSubmitBrief}
          onResetBriefView={handleResetBriefView}
        />
      </main>

      <AgencyFooter />

      <DetailModal
        service={activeServiceDetail}
        caseStudy={activeCaseStudy}
        isServiceSelected={
          activeServiceDetail ? selectedServiceIds.includes(activeServiceDetail.id) : false
        }
        onClose={() => {
          setActiveServiceDetail(null);
          setActiveCaseStudy(null);
        }}
        onToggleService={handleToggleService}
        onStartBriefWithService={handleStartBriefWithService}
      />
    </div>
  );
}
