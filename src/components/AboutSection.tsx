import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/clinic';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

interface AboutSectionProps {
  onBookClick: () => void;
}

export function AboutSection({ onBookClick }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-stretch">
          {/* Left architectural photograph */}
          <Reveal className="lg:col-span-6 flex flex-col">
            <figure className="flex flex-1 flex-col">
              <div className="relative flex-1 overflow-hidden rounded-2xl bg-[#F5F7FA] shadow-[var(--shadow-card)] min-h-[320px] sm:min-h-[420px]">
                <ResilientImage
                  src={CLINIC_IMAGES.interiorCorridor}
                  alt="Illustrative photograph of a bright modern dental clinic interior corridor leading into a glass-enclosed treatment room"
                  fallbackTitle="Clinic Interior Visual"
                  className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
                />
              </div>
              <figcaption className="mt-3 text-[12px] text-[#5A6D80]">
                Illustrative interior imagery — actual clinic photographs to be added upon verification.
              </figcaption>
            </figure>
          </Reveal>

          {/* Right editorial copy */}
          <Reveal delayMs={80} className="lg:col-span-6 flex flex-col justify-center lg:py-4">
            <p className="text-[13px] font-medium tracking-[0.04em] text-[#7B602F]">
              About Our Clinic
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-serif text-[clamp(2rem,3.3vw,3rem)] font-medium leading-[1.14] tracking-[-0.015em] text-[#102C46]"
            >
              Where Healthy Smiles Begin.
            </h2>

            <div className="mt-5 h-px w-16 bg-[#C6A66B]" aria-hidden="true" />

            <p className="mt-7 text-[16.5px] leading-[1.78] text-[#3A4D60]">
              CITY DENTAL CLINIC is dedicated to providing quality dental care in a comfortable and
              welcoming environment. Our focus is on patient comfort, professional care, and helping
              every patient maintain a healthy smile.
            </p>

            <p className="mt-4 text-[15.5px] leading-[1.75] text-[#5A6D80]">
              Located in A-Zone along Kanishka Road in Durgapur, the clinic welcomes patients
              seeking attentive consultations, supportive staff, and calm, well-equipped treatment
              rooms.
            </p>

            {/* Verified clinic metadata — crisp hairline separations, no pills */}
            <dl className="mt-9 grid grid-cols-3 gap-4 border-y border-[#102C46]/10 py-6">
              <div>
                <dt className="text-[12px] text-[#5A6D80]">Google Rating</dt>
                <dd className="mt-1 font-serif text-[24px] sm:text-[26px] font-semibold tabular-nums text-[#102C46]">
                  {CLINIC_INFO.googleRating}/{CLINIC_INFO.googleRatingScale}
                </dd>
              </div>
              <div className="border-l border-[#102C46]/10 pl-4">
                <dt className="text-[12px] text-[#5A6D80]">Patient Reviews</dt>
                <dd className="mt-1 font-serif text-[24px] sm:text-[26px] font-semibold tabular-nums text-[#102C46]">
                  {CLINIC_INFO.googleReviewCount}
                </dd>
              </div>
              <div className="border-l border-[#102C46]/10 pl-4">
                <dt className="text-[12px] text-[#5A6D80]">Listing Status</dt>
                <dd className="mt-1 font-serif text-[22px] sm:text-[24px] font-medium text-[#102C46]">
                  {CLINIC_INFO.googleStatus}
                </dd>
              </div>
            </dl>

            <div className="mt-7 space-y-2.5 text-[14px] text-[#3A4D60]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9C7D43]" aria-hidden="true" />
                <span>{CLINIC_INFO.fullAddress}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#9C7D43]" aria-hidden="true" />
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="font-medium tabular-nums text-[#102C46] hover:text-[#7B602F] transition-colors"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onBookClick}
                className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-[#102C46] px-6 py-3 text-[14px] font-medium text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#1B3E5E]"
              >
                <span>Schedule a Consultation</span>
                <ArrowRight className="h-4 w-4 text-[#DFC89A] transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
