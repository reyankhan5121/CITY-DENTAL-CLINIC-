import { Armchair, Heart, Microscope, Users } from 'lucide-react';
import { WHY_CHOOSE_ITEMS, type WhyChooseItem } from '../data/clinic';
import { Reveal } from './Reveal';

function PillarIcon({ name }: { name: WhyChooseItem['iconName'] }) {
  const props = { className: 'h-5 w-5 text-[#DFC89A]', 'aria-hidden': true as const };
  switch (name) {
    case 'heart':
      return <Heart {...props} />;
    case 'armchair':
      return <Armchair {...props} />;
    case 'microscope':
      return <Microscope {...props} />;
    case 'users':
      return <Users {...props} />;
  }
}

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="relative overflow-hidden bg-[#102C46] py-16 sm:py-20 lg:py-24 text-white"
    >
      {/* Subtle architectural radial sheen — never neon or garish */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(198,166,107,0.12)_0%,rgba(16,44,70,0)_52%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium tracking-[0.04em] text-[#DFC89A]">
            Why Choose Us
          </p>
          <h2
            id="why-choose-heading"
            className="mt-3 font-serif text-[clamp(2rem,3.3vw,3rem)] font-medium leading-[1.14] tracking-[-0.015em] text-white"
          >
            Built Around Patient Comfort and Trust.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.74] text-white/80 tracking-[0.005em]">
            Patients across Durgapur visit CITY DENTAL CLINIC for attentive treatment, well-kept
            equipment, and the warm, respectful behaviour of the doctors and staff.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 60} className="h-full">
              <article className="group flex h-full flex-col rounded-2xl border border-white/12 bg-white/[0.04] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C6A66B]/45 hover:bg-white/[0.07]">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C6A66B]/30 bg-[#0B1F32]/70">
                    <PillarIcon name={item.iconName} />
                  </span>
                  <span className="font-serif text-[14px] tabular-nums text-[#DFC89A]/85">
                    {item.index}.
                  </span>
                </div>

                <h3 className="mt-7 font-serif text-[21px] font-medium leading-[1.28] text-white">
                  {item.title}
                </h3>

                <div
                  aria-hidden="true"
                  className="mt-4 h-px w-10 bg-[#C6A66B]/55 transition-all duration-200 group-hover:w-14 group-hover:bg-[#C6A66B]"
                />

                <p className="mt-4 text-[14.5px] leading-[1.72] text-white/78 tracking-[0.005em]">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
