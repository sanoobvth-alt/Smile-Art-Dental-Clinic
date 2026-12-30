import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TREATMENTS, type Treatment, type TreatmentCategory } from '../data/clinicData';
import { SafeImage } from './SafeImage';

const CATEGORIES: TreatmentCategory[] = ['All', 'Preventive', 'Cosmetic', 'Restorative', 'Specialty'];

interface TreatmentsSectionProps {
  onSelectTreatment: (treatment: Treatment) => void;
  onBookClick: () => void;
}

export function TreatmentsSection({ onSelectTreatment, onBookClick }: TreatmentsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="treatments"
      className="py-16 md:py-24 bg-surface-low border-y border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-[13px] font-semibold text-deep-teal tracking-[0.2px]">
              Comprehensive Care
            </span>
            <h2 className="font-headline text-[30px] leading-[38px] md:text-[40px] md:leading-[48px] font-semibold tracking-[-0.25px] text-dark-charcoal text-balance">
              Our Dental Treatments
            </h2>
            <p className="font-body text-[17px] leading-[28px] text-on-surface-variant text-pretty">
              From preventive family check-ups to precision restorative and cosmetic procedures,
              every treatment is delivered with clinical clarity.
            </p>
          </div>
          <button
            type="button"
            onClick={onBookClick}
            className="font-label text-[15px] font-semibold text-deep-teal hover:text-primary-hover inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Book a Consultation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter dental treatments"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-[12px] bg-surface-container border border-outline-variant mb-10"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-[8px] font-label text-[13px] font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-surface-bright text-deep-teal shadow-sm'
                    : 'text-on-surface-variant hover:text-dark-charcoal'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {filtered.map((treatment) => (
            <article
              key={treatment.id}
              className="group bg-surface-bright border border-outline-variant rounded-[16px] overflow-hidden flex flex-col justify-between hover:border-deep-teal transition-colors duration-150 h-full"
            >
              <div>
                <div className="overflow-hidden aspect-[4/3]">
                  <SafeImage
                    src={treatment.image}
                    alt={treatment.imageAlt}
                    fallbackLabel={treatment.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex flex-col gap-2">
                  <span className="font-label text-[12px] font-medium text-on-surface-variant">
                    {treatment.category} · {treatment.duration}
                  </span>
                  <h3 className="font-title text-[20px] leading-[28px] font-semibold tracking-[-0.1px] text-dark-charcoal">
                    {treatment.name}
                  </h3>
                  <p className="font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
                    {treatment.shortDescription}
                  </p>
                </div>
              </div>
              <footer className="px-5 py-4 border-t border-outline-variant">
                <button
                  type="button"
                  onClick={() => onSelectTreatment(treatment)}
                  className="inline-flex items-center gap-1.5 text-deep-teal hover:text-primary-hover font-label text-[13px] font-semibold cursor-pointer whitespace-nowrap"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
