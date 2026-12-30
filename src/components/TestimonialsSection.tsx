import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/clinicData';

export function TestimonialsSection() {
  return (
    <section
      aria-label="Patient Testimonials"
      className="py-16 md:py-24 bg-surface-low border-y border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col gap-3 max-w-2xl mb-12">
          <span className="font-label text-[13px] font-semibold text-deep-teal tracking-[0.2px]">
            Patient Stories
          </span>
          <h2 className="font-headline text-[30px] leading-[38px] md:text-[40px] md:leading-[48px] font-semibold tracking-[-0.25px] text-dark-charcoal text-balance">
            Trusted by Our Patients
          </h2>
          <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
            Reflections from individuals and families cared for across our preventive, orthodontic,
            and restorative clinics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {TESTIMONIALS.map((review) => (
            <article
              key={review.id}
              className="bg-surface-bright border border-outline-variant rounded-[16px] p-6 flex flex-col justify-between gap-6 h-full"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-muted-gold"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-muted-gold text-muted-gold"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="font-label text-[12px] font-medium text-on-surface-variant">
                    {review.source}
                  </span>
                </div>
                <p className="font-body text-[15px] leading-[24px] text-dark-charcoal text-pretty">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <footer className="pt-4 border-t border-outline-variant">
                <p className="font-label text-[13px] font-semibold text-dark-charcoal">
                  {review.patientName}
                </p>
                <p className="font-label text-[12px] font-medium text-on-surface-variant">
                  {review.treatment}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
