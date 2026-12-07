import { ExternalLink, Quote, Star } from 'lucide-react';
import { CLINIC_INFO, PATIENT_REVIEWS } from '../data/clinic';
import { Reveal } from './Reveal';

function GoogleMark() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3.01h3.87c2.26-2.08 3.56-5.15 3.56-8.66z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3.01c-1.07.72-2.45 1.14-4.06 1.14-3.12 0-5.77-2.11-6.72-4.95H1.28v3.11A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.27A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.27V6.62H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.38l4-3.11z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.62l4 3.11c.95-2.84 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

export function TestimonialsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-[#EAF5FA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Heading + real Google rating summary */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between border-b border-[#102C46]/10 pb-10">
          <div className="max-w-xl">
            <p className="text-[13px] font-medium tracking-[0.04em] text-[#7B602F]">
              Patient Testimonials
            </p>
            <h2
              id="reviews-heading"
              className="mt-3 font-serif text-[clamp(2rem,3.3vw,3rem)] font-medium leading-[1.14] tracking-[-0.015em] text-[#102C46]"
            >
              Trusted by Patients in Durgapur.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.72] text-[#3A4D60]">
              Real excerpts from Google reviews highlighting treatment quality, well-maintained
              equipment, and welcoming staff.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">
            <div className="flex items-center gap-4">
              <span className="font-serif text-[52px] font-semibold leading-none tabular-nums text-[#102C46]">
                {CLINIC_INFO.googleRating}
                <span className="text-[26px] font-normal text-[#5A6D80]">
                  /{CLINIC_INFO.googleRatingScale}
                </span>
              </span>
              <div>
                <div
                  className="flex items-center gap-1 text-[#C6A66B]"
                  aria-label="4.9 out of 5 stars on Google"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-1.5 flex items-center gap-2 text-[14px] font-medium text-[#102C46]">
                  <GoogleMark />
                  <span>Google Rating</span>
                </p>
                <p className="text-[13px] text-[#5A6D80] tabular-nums">
                  {CLINIC_INFO.googleReviewCount} Google Reviews
                </p>
              </div>
            </div>

            <a
              href={CLINIC_INFO.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#102C46]/18 bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#102C46] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#102C46]/40 hover:bg-[#F5F7FA]"
            >
              <span>View on Google</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#7B602F]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Exact 3 real Google review excerpts — no invented patient names */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {PATIENT_REVIEWS.map((review, idx) => (
            <Reveal key={review.id} delayMs={idx * 70} className="h-full">
              <figure className="flex h-full flex-col justify-between rounded-2xl bg-white p-8 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]">
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className="flex items-center gap-1 text-[#C6A66B]"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-[#C6A66B]/55" aria-hidden="true" />
                  </div>

                  <blockquote className="mt-7 font-serif text-[21px] sm:text-[22px] font-normal italic leading-[1.48] text-[#102C46]">
                    “{review.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-8 flex items-center justify-between border-t border-[#102C46]/8 pt-4 text-[12.5px] text-[#5A6D80]">
                  <span className="font-medium text-[#102C46]">Patient Excerpt</span>
                  <span className="flex items-center gap-1.5">
                    <GoogleMark />
                    <span>{review.source}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <p className="mt-7 text-[12.5px] text-[#5A6D80]">
          Displayed quotes are verbatim excerpts from published Google reviews for CITY DENTAL
          CLINIC. Reviewer names are omitted where not supplied.
        </p>
      </div>
    </section>
  );
}
