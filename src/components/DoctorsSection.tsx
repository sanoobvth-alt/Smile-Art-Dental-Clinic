import { ArrowRight } from 'lucide-react';
import { DOCTORS, type Doctor } from '../data/clinicData';
import { SafeImage } from './SafeImage';

interface DoctorsSectionProps {
  onSelectDoctor: (doctor: Doctor) => void;
}

export function DoctorsSection({ onSelectDoctor }: DoctorsSectionProps) {
  return (
    <section
      id="doctors"
      className="py-16 md:py-24 bg-surface-low border-y border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col gap-3 max-w-2xl mb-12">
          <span className="font-label text-[13px] font-semibold text-deep-teal tracking-[0.2px]">
            Clinical Team
          </span>
          <h2 className="font-headline text-[30px] leading-[38px] md:text-[40px] md:leading-[48px] font-semibold tracking-[-0.25px] text-dark-charcoal text-balance">
            Meet Our Doctors
          </h2>
          <p className="font-body text-[17px] leading-[28px] text-on-surface-variant text-pretty">
            Dedicated dental clinicians committed to gentle care, unhurried consultations, and
            continuing clinical excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {DOCTORS.map((doctor) => (
            <article
              key={doctor.id}
              className="group bg-surface-bright border border-outline-variant rounded-[16px] overflow-hidden flex flex-col justify-between h-full hover:border-deep-teal transition-colors duration-150"
            >
              <div>
                <div className="overflow-hidden aspect-[3/4]">
                  <SafeImage
                    src={doctor.image}
                    alt={doctor.imageAlt}
                    fallbackLabel={doctor.name}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6 flex flex-col gap-2">
                  <span className="font-label text-[12px] font-medium text-deep-teal">
                    {doctor.credentials} · {doctor.experience}
                  </span>
                  <h3 className="font-title text-[20px] leading-[28px] font-semibold tracking-[-0.1px] text-dark-charcoal">
                    {doctor.name}
                  </h3>
                  <p className="font-label text-[13px] font-semibold text-on-surface-variant">
                    {doctor.specialty}
                  </p>
                  <p className="font-body text-[15px] leading-[24px] text-on-surface-variant pt-1">
                    {doctor.bio}
                  </p>
                </div>
              </div>
              <footer className="px-6 py-4 border-t border-outline-variant">
                <button
                  type="button"
                  onClick={() => onSelectDoctor(doctor)}
                  className="inline-flex items-center gap-1.5 text-deep-teal hover:text-primary-hover font-label text-[13px] font-semibold cursor-pointer whitespace-nowrap"
                >
                  <span>View Profile</span>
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
