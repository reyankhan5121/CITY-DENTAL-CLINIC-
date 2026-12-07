import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/clinic';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex]);

  const showPrevious = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium tracking-[0.04em] text-[#7B602F]">
              Clinic Gallery
            </p>
            <h2
              id="gallery-heading"
              className="mt-3 font-serif text-[clamp(2rem,3.3vw,3rem)] font-medium leading-[1.14] tracking-[-0.015em] text-[#102C46]"
            >
              A Calm, Modern Space Designed for Care.
            </h2>
          </div>

          <p className="max-w-md text-[13px] leading-[1.6] text-[#5A6D80] lg:text-right">
            Illustrative high-resolution clinical photography shown for presentation. Replace with
            actual CITY DENTAL CLINIC premises photos once available.
          </p>
        </div>

        {/* Asymmetric editorial bento grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12 lg:gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <Reveal
              key={item.id}
              delayMs={idx * 50}
              className={`${item.spanClass} flex`}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Inspect ${item.title} photograph in lightbox`}
                className={`group relative w-full overflow-hidden rounded-2xl bg-[#F5F7FA] text-left shadow-[var(--shadow-card)] focus-visible:outline-offset-4 ${item.aspectClass}`}
              >
                <ResilientImage
                  src={item.image}
                  alt={item.alt}
                  fallbackTitle={item.title}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                />
                {/* Measured bottom scrim for crisp white text contrast */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#081725]/90 via-[#081725]/35 to-transparent transition-opacity duration-200 group-hover:from-[#081725]/94"
                />

                <span
                  aria-hidden="true"
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1F32]/55 text-white backdrop-blur-sm opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                  <p className="text-[11.5px] font-medium tracking-[0.03em] text-[#DFC89A] tabular-nums">
                    {item.areaLabel}
                  </p>
                  <h3 className="mt-1 font-serif text-[20px] sm:text-[22px] font-medium leading-[1.2] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.5] text-white/82">
                    {item.caption}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedItem.title} — Gallery Lightbox`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081725]/92 p-4 sm:p-8 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-[#0B1F32] text-white shadow-2xl border border-white/12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
              <div>
                <p className="text-[12px] text-[#DFC89A] tabular-nums">
                  {selectedIndex + 1} / {GALLERY_ITEMS.length} · Illustrative Studio Photograph
                </p>
                <h3 className="mt-0.5 font-serif text-[20px] font-medium text-white">
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close gallery lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] max-h-[68vh] w-full bg-[#081725]">
              <ResilientImage
                src={selectedItem.image}
                alt={selectedItem.alt}
                fallbackTitle={selectedItem.title}
                loading="eager"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-white/10 px-5 py-4 sm:px-6">
              <p className="text-[13.5px] leading-[1.55] text-white/82">
                {selectedItem.caption}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous gallery photograph"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next gallery photograph"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
