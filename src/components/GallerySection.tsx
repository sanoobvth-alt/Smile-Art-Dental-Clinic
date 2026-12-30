import { Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/clinicData';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  onOpenLightbox: (index: number) => void;
}

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  return (
    <section id="gallery" className="py-16 md:py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col gap-3 max-w-2xl mb-12">
          <span className="font-label text-[13px] font-semibold text-deep-teal tracking-[0.2px]">
            Inside Smile Art
          </span>
          <h2 className="font-headline text-[30px] leading-[38px] md:text-[40px] md:leading-[48px] font-semibold tracking-[-0.25px] text-dark-charcoal text-balance">
            Our Clinic Gallery
          </h2>
          <p className="font-body text-[17px] leading-[28px] text-on-surface-variant text-pretty">
            Step inside a bright, calming clinical space built for hygiene, privacy, and patient
            comfort. Select any photo to enlarge.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              className={`${item.spanClass} group rounded-[24px] overflow-hidden border border-outline-variant bg-surface-bright hover:border-deep-teal transition-colors duration-150`}
            >
              <button
                type="button"
                onClick={() => onOpenLightbox(idx)}
                className="relative w-full block text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-teal focus-visible:ring-inset"
                aria-label={`Open full view of ${item.title}`}
              >
                <div className={`overflow-hidden w-full ${item.heightClass}`}>
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackLabel={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-bright/90 text-dark-charcoal border border-outline-variant opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150"
                >
                  <Maximize2 className="w-4 h-4" />
                </span>
              </button>
              <figcaption className="px-5 py-3.5 border-t border-outline-variant flex items-center justify-between gap-2">
                <span className="font-label text-[13px] font-semibold text-dark-charcoal">
                  {item.title}
                </span>
                <span className="font-label text-[12px] font-medium text-on-surface-variant whitespace-nowrap">
                  View
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
