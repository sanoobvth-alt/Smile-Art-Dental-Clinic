import { Armchair, Cpu, Heart, MessageSquareText, Sparkles, Stethoscope } from 'lucide-react';
import { CLINIC_IMAGES, WHY_CHOOSE_ITEMS } from '../data/clinicData';
import { SafeImage } from './SafeImage';

const whyIcons = {
  stethoscope: Stethoscope,
  cpu: Cpu,
  sparkles: Sparkles,
  heart: Heart,
  armchair: Armchair,
  message: MessageSquareText,
};

export function WhyChooseSection() {
  return (
    <section id="why-choose" className="py-16 md:py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-5 lg:sticky lg:top-28">
          <span className="font-label text-[13px] font-semibold text-deep-teal tracking-[0.2px]">
            The Smile Art Standard
          </span>
          <h2 className="font-headline text-[30px] leading-[38px] md:text-[40px] md:leading-[48px] font-semibold tracking-[-0.25px] text-dark-charcoal text-balance">
            Why Choose Smile Art
          </h2>
          <p className="font-body text-[17px] leading-[28px] text-on-surface-variant text-pretty">
            Every detail of our practice is structured to remove uncertainty—combining clinical
            rigour with genuine warmth.
          </p>
          <div className="rounded-[24px] overflow-hidden border border-outline-variant mt-2 bg-surface-bright">
            <SafeImage
              src={CLINIC_IMAGES.galleryEquipment}
              alt="Smile Art sterilisation and diagnostic suite"
              fallbackLabel="Diagnostic & Sterilisation Suite"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = whyIcons[item.icon];
            return (
              <div
                key={item.id}
                className="p-6 rounded-[16px] bg-surface-bright border border-outline-variant flex flex-col gap-3"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-soft-mint text-deep-teal shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-title text-[18px] leading-[26px] font-semibold text-dark-charcoal">
                  {item.title}
                </h3>
                <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
