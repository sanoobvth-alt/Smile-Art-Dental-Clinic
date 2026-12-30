import { MILESTONES } from '../data/clinicData';

export function MilestonesBand() {
  return (
    <section
      aria-label="Clinic Milestones"
      className="bg-soft-mint border-y border-outline-variant py-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {MILESTONES.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <span className="font-headline text-[30px] leading-[36px] md:text-[40px] md:leading-[48px] font-semibold text-deep-teal tabular-nums">
                {item.value}
              </span>
              <span className="font-label text-[13px] font-semibold text-dark-charcoal">
                {item.label}
              </span>
              <span className="font-label text-[12px] font-medium text-on-surface-variant">
                {item.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
