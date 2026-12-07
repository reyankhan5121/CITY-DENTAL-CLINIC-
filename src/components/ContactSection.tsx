import { useState } from 'react';
import { Check, Clock, Copy, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';
import { buildGeneralWhatsAppUrl } from '../utils/booking';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ContactSection() {
  const [addressCopied, setAddressCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${CLINIC_INFO.name}, ${CLINIC_INFO.fullAddress}`);
      setAddressCopied(true);
      window.setTimeout(() => setAddressCopied(false), 2400);
    } catch {
      setAddressCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white py-16 sm:py-20 lg:py-24 border-t border-[#102C46]/6"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium tracking-[0.04em] text-[#7B602F]">
            Visit &amp; Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-3 font-serif text-[clamp(2rem,3.3vw,3rem)] font-medium leading-[1.14] tracking-[-0.015em] text-[#102C46]"
          >
            Find CITY DENTAL CLINIC in Durgapur.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.72] text-[#3A4D60]">
            Reach out by phone or WhatsApp for appointments, directions, or service verification.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Left column: clinic contact details */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#F5F7FA] p-7 sm:p-9 border border-[#102C46]/8">
            <div>
              <h3 className="font-serif text-[24px] font-semibold tracking-[0.02em] text-[#102C46]">
                {CLINIC_INFO.name}
              </h3>
              <p className="mt-1 text-[13px] text-[#5A6D80]">
                {CLINIC_INFO.category} · Google Status: {CLINIC_INFO.googleStatus}
              </p>

              <div className="mt-8 space-y-6 divide-y divide-[#102C46]/8">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#9C7D43] shadow-[0_1px_2px_rgba(16,44,70,0.06)]">
                    <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="flex-1">
                    <p className="text-[12.5px] font-medium text-[#5A6D80]">Address</p>
                    <address className="mt-1 not-italic text-[15px] leading-[1.6] text-[#102C46]">
                      {CLINIC_INFO.addressLine1},{' '}
                      <br />
                      {CLINIC_INFO.addressLine2}
                    </address>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#7B602F] hover:text-[#102C46] transition-colors"
                    >
                      {addressCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Address copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy address</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4 pt-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#9C7D43] shadow-[0_1px_2px_rgba(16,44,70,0.06)]">
                    <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-medium text-[#5A6D80]">Phone &amp; WhatsApp</p>
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="mt-1 inline-block font-serif text-[22px] font-semibold tabular-nums text-[#102C46] hover:text-[#7B602F] transition-colors"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* Business Hours (only verified facts — never invent hours) */}
                <div className="flex items-start gap-4 pt-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#9C7D43] shadow-[0_1px_2px_rgba(16,44,70,0.06)]">
                    <Clock className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-medium text-[#5A6D80]">Clinic Hours</p>
                    <p className="mt-1 text-[14px] leading-[1.6] text-[#3A4D60]">
                      Listed as <span className="font-medium text-[#102C46]">Open</span> on Google.
                      Exact daily opening hours will be added once verified by the clinic—please
                      call{' '}
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="font-medium tabular-nums text-[#102C46] underline decoration-[#C6A66B]/60 underline-offset-2 hover:text-[#7B602F]"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>{' '}
                      to confirm today’s timings.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#102C46] px-4 py-3 text-[13.5px] font-semibold text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#1B3E5E]"
              >
                <Phone className="h-4 w-4 text-[#DFC89A]" aria-hidden="true" />
                <span>Call Clinic</span>
              </a>
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#102C46]/20 bg-white px-4 py-3 text-[13.5px] font-semibold text-[#102C46] whitespace-nowrap transition-colors duration-200 hover:border-[#102C46]/45 hover:bg-[#EAF5FA]/60"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#9C7D43]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right column: Bespoke architectural location plate with real Google Maps & Directions links */}
          <div className="lg:col-span-7 flex flex-col overflow-hidden rounded-2xl border border-[#102C46]/10 bg-[#EAF5FA] shadow-[var(--shadow-card)] min-h-[400px]">
            <div className="relative flex-1 overflow-hidden p-6 sm:p-10 flex flex-col justify-between bg-[linear-gradient(155deg,#EAF5FA_0%,#F4FAFD_52%,#E2EFF6_100%)]">
              {/* Architectural cartographic schematic (non-API fallback respecting user's preference not to enable Google Maps API) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 800 500"
                fill="none"
                preserveAspectRatio="xMidYMid slice"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                {/* Soft land blocks */}
                <rect x="60" y="50" width="170" height="120" rx="8" fill="#102C46" fillOpacity="0.035" />
                <rect x="260" y="65" width="210" height="105" rx="8" fill="#102C46" fillOpacity="0.03" />
                <rect x="505" y="55" width="230" height="125" rx="8" fill="#102C46" fillOpacity="0.04" />
                <rect x="85" y="215" width="145" height="150" rx="8" fill="#102C46" fillOpacity="0.03" />
                <rect x="275" y="210" width="195" height="135" rx="8" fill="#C6A66B" fillOpacity="0.09" />
                <rect x="515" y="220" width="215" height="145" rx="8" fill="#102C46" fillOpacity="0.035" />
                <rect x="120" y="395" width="260" height="75" rx="8" fill="#102C46" fillOpacity="0.03" />
                <rect x="425" y="395" width="290" height="75" rx="8" fill="#102C46" fillOpacity="0.025" />

                {/* Minor architectural grid lines */}
                <path
                  d="M0 110H800M0 290H800M0 430H800M155 0V500M372 0V500M615 0V500"
                  stroke="#102C46"
                  strokeOpacity="0.07"
                  strokeWidth="1"
                />

                {/* Primary avenues */}
                <path
                  d="M-20 192 C 210 186, 460 198, 820 184"
                  stroke="#FFFFFF"
                  strokeWidth="14"
                />
                <path
                  d="M-20 192 C 210 186, 460 198, 820 184"
                  stroke="#102C46"
                  strokeOpacity="0.14"
                  strokeWidth="1.2"
                />

                <path
                  d="M-20 374 C 240 366, 520 382, 820 368"
                  stroke="#FFFFFF"
                  strokeWidth="10"
                />
                <path
                  d="M245 -20 C 248 165, 255 320, 260 520"
                  stroke="#FFFFFF"
                  strokeWidth="11"
                />
                <path
                  d="M492 -20 C 490 175, 488 330, 495 520"
                  stroke="#FFFFFF"
                  strokeWidth="13"
                />

                {/* Highlighted route arc toward Kanishka Rd */}
                <path
                  d="M80 370 Q 252 365 252 250 T 386 248"
                  stroke="#C6A66B"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />

                {/* Concentric location beacon rings */}
                <circle cx="386" cy="248" r="64" stroke="#C6A66B" strokeOpacity="0.28" strokeWidth="1" />
                <circle cx="386" cy="248" r="36" fill="#C6A66B" fillOpacity="0.14" />

                {/* Subtle road labels */}
                <text
                  x="530"
                  y="175"
                  fill="#102C46"
                  fillOpacity="0.45"
                  fontSize="11"
                  fontFamily="Inter, sans-serif"
                  letterSpacing="0.08em"
                >
                  A-ZONE · DURGAPUR
                </text>
                <text
                  x="290"
                  y="186"
                  fill="#102C46"
                  fillOpacity="0.58"
                  fontSize="10.5"
                  fontFamily="Inter, sans-serif"
                  fontWeight="600"
                  letterSpacing="0.06em"
                >
                  KANISHKA RD
                </text>
              </svg>

              {/* Top quiet metadata bar */}
              <div className="relative flex flex-wrap items-center justify-between gap-2 text-[12px] font-medium text-[#3A4D60]">
                <span>A-Zone · Durgapur 713204</span>
                <span className="tabular-nums text-[#5A6D80]">West Bengal, India</span>
              </div>

              {/* Center architectural pin marker card */}
              <div className="relative my-10 mx-auto max-w-sm rounded-2xl bg-white/95 backdrop-blur-sm p-6 text-center shadow-[0_18px_42px_-18px_rgba(16,44,70,0.28)] border border-[#102C46]/10">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#102C46] text-[#DFC89A] shadow-md">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-3.5 font-serif text-[20px] font-semibold text-[#102C46]">
                  {CLINIC_INFO.name}
                </p>
                <p className="mt-1 text-[13.5px] leading-[1.55] text-[#3A4D60]">
                  {CLINIC_INFO.fullAddress}
                </p>
                <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-2.5">
                  <a
                    href={CLINIC_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#C6A66B] px-4 py-2 text-[13px] font-semibold text-[#0B1F32] whitespace-nowrap transition-colors hover:bg-[#D1B57D]"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                  <a
                    href={CLINIC_INFO.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-lg border border-[#102C46]/18 bg-white px-4 py-2 text-[13px] font-medium text-[#102C46] whitespace-nowrap transition-colors hover:bg-[#F5F7FA]"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#7B602F]" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Bottom honest note regarding embedded Google Maps */}
              <div className="relative text-center sm:text-left text-[12px] text-[#5A6D80]">
                Illustrative locality diagram — open Google Maps for live turn-by-turn navigation.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
