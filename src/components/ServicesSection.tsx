import { useState } from 'react';
import {
  ArrowUpRight,
  ClipboardCheck,
  Crown,
  HeartHandshake,
  Info,
  Layers,
  ShieldCheck,
  ShieldPlus,
  Smile,
  Sparkles,
  Stethoscope,
  Sun,
} from 'lucide-react';
import {
  DENTAL_SERVICES,
  SERVICE_CATEGORIES,
  type ArchitecturalMotif,
  type DentalService,
  type ServiceCategory,
} from '../data/clinic';
import { filterServicesByCategory } from '../utils/booking';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectTreatment: (treatmentTitle: string) => void;
}

function ServiceIcon({ name }: { name: DentalService['iconName'] }) {
  const props = { className: 'h-4 w-4 text-[#9C7D43]', 'aria-hidden': true as const };
  switch (name) {
    case 'stethoscope':
      return <Stethoscope {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'sun':
      return <Sun {...props} />;
    case 'shield-plus':
      return <ShieldPlus {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'heart-handshake':
      return <HeartHandshake {...props} />;
    case 'crown':
      return <Crown {...props} />;
    case 'smile':
      return <Smile {...props} />;
    case 'shield-check':
      return <ShieldCheck {...props} />;
    case 'clipboard-check':
      return <ClipboardCheck {...props} />;
  }
}

function ArchitecturalPlate({ motif, title }: { motif: ArchitecturalMotif; title: string }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#EAF5FA] via-[#F4FAFD] to-[#E6F1F7] border-b border-[#102C46]/6"
    >
      {/* Subtle architectural coordinate hairline grid */}
      <svg
        className="absolute inset-0 h-full w-full opacity-45"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${motif}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="#102C46"
              strokeOpacity="0.06"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${motif})`} />
      </svg>

      {/* Minimalist thin-line clinical geometry motif */}
      {motif === 'filling' && (
        <svg viewBox="0 0 120 88" fill="none" className="relative h-24 w-32">
          <path
            d="M36 22C25 22 18 32 19 46C20 59 26 67 30 78H90C94 67 100 59 101 46C102 32 95 22 84 22C75 22 69 27 60 27C51 27 45 22 36 22Z"
            stroke="#102C46"
            strokeWidth="1.25"
            strokeOpacity="0.82"
          />
          <path
            d="M44 26C48 37 54 42 60 42C66 42 72 37 76 26"
            stroke="#C6A66B"
            strokeWidth="1.6"
            fill="#C6A66B"
            fillOpacity="0.14"
          />
          <line x1="20" y1="53" x2="100" y2="53" stroke="#102C46" strokeOpacity="0.2" strokeDasharray="3 4" />
        </svg>
      )}

      {motif === 'extraction' && (
        <svg viewBox="0 0 120 88" fill="none" className="relative h-24 w-32">
          <circle cx="60" cy="44" r="30" stroke="#C6A66B" strokeWidth="1" strokeDasharray="3 4" />
          <circle cx="60" cy="44" r="22" stroke="#102C46" strokeOpacity="0.18" strokeWidth="1" />
          <path
            d="M49 28C43 28 39 34 40 41C41 48 44 53 46 61C47 64 49 66 51 66C53 66 54 62 56 57C57 53 58.5 51 60 51C61.5 51 63 53 64 57C66 62 67 66 69 66C71 66 73 64 74 61C76 53 79 48 80 41C81 34 77 28 71 28C67 28 64 30.5 60 30.5C56 30.5 53 28 49 28Z"
            stroke="#102C46"
            strokeWidth="1.3"
            fill="#FFFFFF"
            fillOpacity="0.72"
          />
          <path d="M60 12V20M56 15L60 11L64 15" stroke="#C6A66B" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}

      {motif === 'crown' && (
        <svg viewBox="0 0 120 88" fill="none" className="relative h-24 w-32">
          {/* Three-unit bridge arc */}
          <path
            d="M18 60C28 34 42 26 60 26C78 26 92 34 102 60"
            stroke="#C6A66B"
            strokeWidth="1.2"
            strokeDasharray="3 4"
          />
          <rect x="24" y="34" width="20" height="28" rx="7" stroke="#102C46" strokeWidth="1.25" fill="#FFFFFF" fillOpacity="0.65" />
          <rect x="50" y="30" width="20" height="32" rx="7" stroke="#C6A66B" strokeWidth="1.6" fill="#FFFFFF" />
          <rect x="76" y="34" width="20" height="28" rx="7" stroke="#102C46" strokeWidth="1.25" fill="#FFFFFF" fillOpacity="0.65" />
          <line x1="44" y1="45" x2="50" y2="45" stroke="#C6A66B" strokeWidth="1.5" />
          <line x1="70" y1="45" x2="76" y2="45" stroke="#C6A66B" strokeWidth="1.5" />
        </svg>
      )}

      {motif === 'cosmetic' && (
        <svg viewBox="0 0 120 88" fill="none" className="relative h-24 w-32">
          {/* Balanced golden-ratio smile symmetry curves */}
          <path
            d="M18 36C34 62 86 62 102 36"
            stroke="#102C46"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M26 33C40 52 80 52 94 33"
            stroke="#C6A66B"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <line x1="60" y1="18" x2="60" y2="68" stroke="#102C46" strokeOpacity="0.22" strokeDasharray="2 3" />
          <line x1="45" y1="30" x2="45" y2="54" stroke="#102C46" strokeOpacity="0.16" />
          <line x1="75" y1="30" x2="75" y2="54" stroke="#102C46" strokeOpacity="0.16" />
          <circle cx="60" cy="46" r="2.2" fill="#C6A66B" />
        </svg>
      )}

      <span className="sr-only">{title}</span>
    </div>
  );
}

function ServiceCard({
  service,
  onSelectTreatment,
  compact = false,
}: {
  service: DentalService;
  onSelectTreatment: (treatmentTitle: string) => void;
  compact?: boolean;
}) {
  return (
    <article
      data-testid="service-card"
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]"
    >
      {service.image ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAF5FA]">
          <ResilientImage
            src={service.image}
            alt={service.imageAlt ?? service.title}
            fallbackTitle={service.title}
            className={`h-full w-full object-cover ${service.imagePosition ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#102C46]/25 via-transparent to-transparent"
          />
        </div>
      ) : service.motif ? (
        <ArchitecturalPlate motif={service.motif} title={service.title} />
      ) : null}

      <div className={`flex flex-1 flex-col ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-7'}`}>
        <div className="flex items-center justify-between gap-3">
          <p className="text-[12px] font-medium text-[#5A6D80] tabular-nums">
            <span className="text-[#7B602F]">{service.index}</span>
            <span aria-hidden="true" className="mx-1.5 text-[#102C46]/25">
              ·
            </span>
            <span>{service.categoryLabel}</span>
          </p>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF5FA]/80">
            <ServiceIcon name={service.iconName} />
          </span>
        </div>

        <h3 className="mt-3.5 font-serif text-[21px] font-medium leading-[1.25] text-[#102C46]">
          {service.title}
        </h3>

        <p className="mt-2.5 flex-1 text-[14.5px] leading-[1.68] text-[#3A4D60]">
          {service.description}
        </p>

        <div className="mt-6 border-t border-[#102C46]/8 pt-4">
          <button
            type="button"
            onClick={() => onSelectTreatment(service.title)}
            aria-label={`Book Appointment for ${service.title}`}
            className="group/btn inline-flex min-h-[40px] w-full items-center justify-between rounded-lg px-1 py-1.5 text-[13.5px] font-semibold text-[#102C46] transition-colors duration-200 hover:text-[#7B602F]"
          >
            <span className="whitespace-nowrap">Book Appointment</span>
            <ArrowUpRight className="h-4 w-4 text-[#9C7D43] transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function ServicesSection({ onSelectTreatment }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const filteredServices = filterServicesByCategory(DENTAL_SERVICES, activeCategory);

  const photoServices = filteredServices.filter((s) => Boolean(s.image));
  const motifServices = filteredServices.filter((s) => !s.image);

  return (
    <section
      id="treatments"
      aria-labelledby="treatments-heading"
      className="bg-[#F5F7FA] py-16 sm:py-20 lg:py-24 border-t border-[#102C46]/6"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header + interactive filter bar */}
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="max-w-xl">
            <p className="text-[13px] font-medium tracking-[0.04em] text-[#7B602F]">
              Our Dental Services
            </p>
            <h2
              id="treatments-heading"
              className="mt-3 font-serif text-[clamp(2rem,3.2vw,2.85rem)] font-medium leading-[1.14] tracking-[-0.015em] text-[#102C46]"
            >
              Thoughtful Treatments for Every Smile.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-[#3A4D60]">
              Explore standard dental care categories from routine hygiene and consultations to
              restorative and cosmetic dentistry. Select any service to pre-fill your enquiry.
            </p>
          </div>

          {/* Interactive segmented filter control — single row on desktop */}
          <div
            role="group"
            aria-label="Filter dental treatments by category"
            className="inline-flex flex-wrap lg:flex-nowrap shrink-0 items-center gap-1 rounded-xl bg-white p-1.5 shadow-[0_1px_2px_rgba(16,44,70,0.05)] border border-[#102C46]/8 self-start lg:self-end"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              const count = filterServicesByCategory(DENTAL_SERVICES, category.id).length;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isActive}
                  className={`min-h-[40px] rounded-lg px-3 py-2 text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                    isActive
                      ? 'bg-[#102C46] text-white shadow-sm'
                      : 'text-[#3A4D60] hover:bg-[#EAF5FA]/70 hover:text-[#102C46]'
                  }`}
                >
                  {category.label}{' '}
                  <span
                    className={`ml-0.5 tabular-nums text-[11.5px] ${
                      isActive ? 'text-[#DFC89A]' : 'text-[#5A6D80]'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Transparent clinic verification notice (required so treatments aren't misrepresented before clinic confirms) */}
        <div className="mt-8 flex items-start gap-3 rounded-xl bg-[#EAF5FA]/80 px-4 py-3.5 text-[13px] leading-[1.6] text-[#102C46]/90 border border-[#102C46]/8">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#7B602F]" aria-hidden="true" />
          <p>
            <span className="font-medium text-[#102C46]">Service verification note:</span> The
            treatments listed below represent standard dental care categories included for proposal
            review. Confirmed service availability should be verified directly with CITY DENTAL
            CLINIC when booking.
          </p>
        </div>

        {/* Balanced grid layout avoiding orphan gaps */}
        {activeCategory === 'all' ? (
          <div className="mt-10 space-y-8">
            {/* 6 unique photographic cards (2 rows x 3 cols) */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {photoServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onSelectTreatment={onSelectTreatment}
                />
              ))}
            </div>

            {/* 4 architectural schematic cards (1 balanced row of 4 on desktop, 2x2 on tablet) */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {motifServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onSelectTreatment={onSelectTreatment}
                  compact
                />
              ))}
            </div>
          </div>
        ) : (
          <div
            className={`mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 ${
              filteredServices.length === 2 ? 'lg:grid-cols-2 lg:max-w-4xl' : 'lg:grid-cols-4'
            }`}
          >
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onSelectTreatment={onSelectTreatment}
                compact={filteredServices.length === 4}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
