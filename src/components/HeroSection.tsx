import { ArrowRight, Star } from 'lucide-react';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/clinic';
import { buildGeneralWhatsAppUrl } from '../utils/booking';
import { ResilientImage } from './ResilientImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const whatsappUrl = buildGeneralWhatsAppUrl();

  return (
    <section
      id="home"
      aria-label="Welcome to CITY DENTAL CLINIC"
      className="relative overflow-hidden bg-[#0B1F32] text-white"
    >
      {/* Full-bleed architectural dental suite backdrop */}
      <div className="absolute inset-0">
        <ResilientImage
          src={CLINIC_IMAGES.heroSuite}
          alt="Illustrative wide photograph of a calm modern private dental clinic treatment suite in natural daylight"
          fallbackTitle="CITY DENTAL CLINIC · Durgapur"
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover object-[70%_50%] sm:object-[64%_50%]"
        />
        {/* Measured luxury contrast scrim: deep legibility on left, sunlit suite gleaming on right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#081725]/58 md:hidden"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 bg-[linear-gradient(96deg,rgba(8,23,37,0.94)_0%,rgba(16,44,70,0.84)_36%,rgba(16,44,70,0.32)_58%,rgba(16,44,70,0.04)_82%,rgba(16,44,70,0)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,23,37,0.12)_0%,rgba(8,23,37,0)_45%,rgba(8,23,37,0.82)_100%)]"
        />
      </div>

      {/* Main editorial container filling desktop 1440x900 first paint cleanly */}
      <div className="relative mx-auto flex min-h-[600px] sm:min-h-[660px] lg:h-[calc(100svh-74px)] lg:min-h-[680px] lg:max-h-[840px] max-w-7xl flex-col justify-between px-4 pb-8 pt-14 sm:px-6 sm:pb-10 sm:pt-16 lg:px-10 lg:pb-10 lg:pt-20">
        <div className="my-auto max-w-2xl py-4">
          <p className="hero-reveal mb-5 flex flex-wrap items-center gap-x-2 sm:gap-x-2.5 gap-y-1 text-[12.5px] sm:text-[13px] font-medium tracking-[0.04em] text-[#DFC89A]">
            <span className="whitespace-nowrap">A-Zone, Durgapur</span>
            <span aria-hidden="true" className="text-white/45">
              ·
            </span>
            <span className="whitespace-nowrap">West Bengal</span>
            <span aria-hidden="true" className="hidden sm:inline text-white/45">
              ·
            </span>
            <span className="basis-full sm:basis-auto whitespace-nowrap text-white/80 sm:text-[#DFC89A]">
              Private Dental Clinic
            </span>
          </p>

          <h1 className="hero-reveal-d1 font-serif text-[clamp(2.45rem,4.7vw,4.25rem)] font-medium leading-[1.08] tracking-[-0.015em] text-white">
            Your Smile Deserves the Best Care.
          </h1>

          <p className="hero-reveal-d2 mt-6 max-w-xl text-[16px] sm:text-[17.5px] leading-[1.68] text-white/88 tracking-[0.005em]">
            Experience professional dental care in a comfortable, welcoming environment at{' '}
            <span className="font-medium text-white">{CLINIC_INFO.name}</span>, Durgapur.
          </p>

          <div className="hero-reveal-d3 mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={onBookClick}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#C6A66B] px-7 py-3.5 text-[14.5px] font-semibold text-[#0B1F32] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#D1B57D] active:scale-[0.99] shadow-[0_14px_30px_-12px_rgba(8,23,37,0.65)]"
            >
              <span>Book an Appointment</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg border border-white/35 bg-[#0B1F32]/40 backdrop-blur-sm px-6 py-3.5 text-[14.5px] font-medium text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:border-white/70 hover:bg-white/12"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#DFC89A]" />
              <span>Contact Us on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Clean architectural trust indicator bar (zero pill capsules) */}
        <div className="hero-reveal-d4 mt-8 border-t border-white/18 pt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-8 lg:gap-12">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-serif text-[26px] font-semibold leading-none tabular-nums text-white">
                  {CLINIC_INFO.googleRating}/{CLINIC_INFO.googleRatingScale}
                </span>
                <span className="inline-flex items-center gap-0.5 text-[#DFC89A]" aria-label="4.9 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </span>
              </div>
              <p className="mt-1.5 text-[13px] text-white/78">Google Rating</p>
            </div>

            <div className="sm:border-l sm:border-white/15 sm:pl-8">
              <p className="font-serif text-[26px] font-semibold leading-none tabular-nums text-white">
                {CLINIC_INFO.googleReviewCount}
              </p>
              <p className="mt-1.5 text-[13px] text-white/78">Patient Reviews</p>
            </div>

            <div className="sm:border-l sm:border-white/15 sm:pl-8">
              <p className="font-serif text-[20px] font-medium leading-[1.3] text-white">
                Professional Dental Care
              </p>
              <p className="mt-1 text-[13px] text-white/78">Kanishka Rd, A-Zone, Durgapur</p>
            </div>
          </div>

          <p className="text-[11.5px] text-white/60 lg:text-right">
            Illustrative dental suite imagery
          </p>
        </div>
      </div>
    </section>
  );
}
