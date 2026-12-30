import { ArrowRight, Microscope, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import { ABOUT_PILLARS, CLINIC_IMAGES } from '../data/clinicData';
import { SafeImage } from './SafeImage';

const pillarIcons = {
  spa: Sparkles,
  biotech: Microscope,
  shield: ShieldCheck,
  user: UserCheck,
};

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <div className="rounded-[24px] overflow-hidden border border-outline-variant bg-surface-bright">
            <SafeImage
              src={CLINIC_IMAGES.aboutInterior}
              alt="Bright, serene interior of Smile Art Dental Clinic reception lounge"
              fallbackLabel="Smile Art Dental Clinic Interior"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col items-start gap-6">
          <span className="font-label text-[13px] font-semibold text-deep-teal tracking-[0.2px]">
            About Smile Art
          </span>
          <h2 className="font-headline text-[30px] leading-[38px] md:text-[40px] md:leading-[48px] font-semibold tracking-[-0.25px] text-dark-charcoal text-balance">
            Creating Healthy Smiles with Care and Expertise.
          </h2>
          <p className="font-body text-[17px] leading-[28px] text-on-surface-variant text-pretty">
            At Smile Art Dental Clinic, we combine evidence-based dentistry with a calm, restorative
            environment. Every visit is designed around your comfort—from unhurried consultations
            and digital diagnostics to transparent treatment plans tailored to your long-term oral
            health.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full pt-2">
            {ABOUT_PILLARS.map((pillar) => {
              const Icon = pillarIcons[pillar.icon];
              return (
                <div
                  key={pillar.id}
                  className="flex items-start gap-3 p-4 rounded-[16px] bg-surface-low border border-outline-variant"
                >
                  <Icon className="w-5 h-5 text-deep-teal shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-title text-[16px] font-semibold text-dark-charcoal">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-[14px] leading-[22px] text-on-surface-variant">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <a
            href="#why-choose"
            className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-surface-bright text-deep-teal border border-deep-teal hover:bg-soft-mint transition-colors duration-150 font-label text-[15px] font-semibold whitespace-nowrap shrink-0"
          >
            <span>Discover Our Clinic</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
