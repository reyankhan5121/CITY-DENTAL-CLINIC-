import { MapPin, Navigation, Phone } from 'lucide-react';
import { CLINIC_INFO, DENTAL_SERVICES, NAV_LINKS } from '../data/clinic';
import { buildGeneralWhatsAppUrl } from '../utils/booking';
import { ClinicLogo } from './ClinicLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onSelectTreatment: (treatmentTitle: string) => void;
}

export function Footer({ onSelectTreatment }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const featuredTreatments = DENTAL_SERVICES.slice(0, 6);

  return (
    <footer className="bg-[#0B1F32] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              aria-label="CITY DENTAL CLINIC — Back to top"
              className="inline-flex items-center rounded-md"
            >
              <ClinicLogo variant="light" size="md" />
            </a>
            <p className="mt-5 max-w-sm text-[14px] leading-[1.75] text-white/75 tracking-[0.005em]">
              Dedicated to providing quality dental care in a comfortable and welcoming environment
              in A-Zone, Durgapur, West Bengal.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with CITY DENTAL CLINIC on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-[#DFC89A] transition-colors duration-200 hover:border-[#C6A66B] hover:bg-white/10"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={CLINIC_INFO.phoneHref}
                aria-label={`Call CITY DENTAL CLINIC at ${CLINIC_INFO.phoneDisplay}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-[#DFC89A] transition-colors duration-200 hover:border-[#C6A66B] hover:bg-white/10"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={CLINIC_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get directions to CITY DENTAL CLINIC on Google Maps"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-[#DFC89A] transition-colors duration-200 hover:border-[#C6A66B] hover:bg-white/10"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-[13px] font-semibold tracking-[0.04em] text-[#DFC89A]">
              Quick Links
            </h2>
            <ul className="mt-5 space-y-3 text-[14px] text-white/75">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors duration-150 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#gallery"
                  className="transition-colors duration-150 hover:text-white"
                >
                  Gallery
                </a>
              </li>
            </ul>
          </div>

          {/* Treatment Links */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-[13px] font-semibold tracking-[0.04em] text-[#DFC89A]">
              Treatments
            </h2>
            <ul className="mt-5 space-y-3 text-[14px] text-white/75">
              {featuredTreatments.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectTreatment(service.title)}
                    className="text-left transition-colors duration-150 hover:text-white"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="#treatments"
                  className="inline-block pt-0.5 text-[13px] font-medium text-[#DFC89A] hover:text-white transition-colors"
                >
                  View all 10 categories →
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-[13px] font-semibold tracking-[0.04em] text-[#DFC89A]">
              Contact
            </h2>
            <div className="mt-5 space-y-4 text-[14px] leading-[1.65] text-white/75">
              <p className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C6A66B]" aria-hidden="true" />
                <span>{CLINIC_INFO.fullAddress}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C6A66B]" aria-hidden="true" />
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="font-medium tabular-nums text-white hover:text-[#DFC89A] transition-colors"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#C6A66B]" />
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp Enquiries
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Quiet bottom copyright bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-[12.5px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {CLINIC_INFO.name}. All rights reserved.
          </p>
          <p>
            Rated {CLINIC_INFO.googleRating}/{CLINIC_INFO.googleRatingScale} on Google (
            {CLINIC_INFO.googleReviewCount} reviews) · Durgapur, West Bengal
          </p>
        </div>
      </div>
    </footer>
  );
}
