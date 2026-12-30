import { ArrowRight, BadgeCheck, Clock, ShieldCheck, Star } from "lucide-react";
import { CLINIC_IMAGES } from "../data/clinicData";
import { SafeImage } from "./SafeImage";

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-x-clip bg-warm-white py-12 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-6 flex flex-col items-start gap-6">
          <div className="inline-flex items-center gap-2.5 text-on-primary-container">
            <BadgeCheck
              className="w-5 h-5 text-deep-teal shrink-0"
              aria-hidden="true"
            />
            <span className="font-label text-[13px] font-semibold tracking-[0.2px]">
              Experienced Dental Professionals &amp; Modern Care
            </span>
          </div>

          <h1 className="font-display text-[38px] leading-[1.15] md:text-[56px] md:leading-[64px] tracking-[-0.5px] font-semibold text-dark-charcoal text-balance">
            Your Smile Deserves the Best Care.
          </h1>

          <p className="font-body text-[17px] leading-[28px] text-on-surface-variant max-w-prose text-pretty">
            Experience personalised dental care with modern technology, expert
            hands and a commitment to healthy, confident smiles.
          </p>

          {/* Hero CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-deep-teal text-white hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-teal focus-visible:ring-offset-2 transition-colors duration-150 cursor-pointer font-label text-[15px] font-semibold whitespace-nowrap shrink-0"
            >
              <span>Book Your Appointment</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href="#treatments"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-surface-bright text-deep-teal border border-deep-teal hover:bg-soft-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-teal focus-visible:ring-offset-2 transition-colors duration-150 font-label text-[15px] font-semibold whitespace-nowrap shrink-0"
            >
              Find Your Treatment
            </a>
          </div>

          {/* Subtle Editorial Reassurance Row */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-5 border-t border-outline-variant w-full">
            <div className="flex items-center gap-2 text-on-surface-variant">
              <Clock
                className="w-4 h-4 text-deep-teal shrink-0"
                aria-hidden="true"
              />
              <span className="font-label text-[12px] font-medium">
                24/7 Online Request
              </span>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant">
              <ShieldCheck
                className="w-4 h-4 text-deep-teal shrink-0"
                aria-hidden="true"
              />
              <span className="font-label text-[12px] font-medium">
                Strict Sterilisation Protocol
              </span>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant">
              <Star
                className="w-4 h-4 text-muted-gold fill-muted-gold shrink-0"
                aria-hidden="true"
              />
              <span className="font-label text-[12px] font-medium">
                Gentle, Anxiety-Free Visits
              </span>
            </div>
          </div>
        </div>

        {/* Right Editorial Photography Frame */}
        <div className="lg:col-span-6 relative">
          <div
            data-amber-speed="0.72"
            className="hidden md:block absolute -top-4 -right-4 w-full h-full rounded-[24px] bg-soft-mint border border-outline-variant -z-10"
            aria-hidden="true"
          />
          <div className="relative rounded-[24px] overflow-hidden border border-outline-variant bg-surface-bright shadow-sm">
            <SafeImage
              src={CLINIC_IMAGES.heroSmileCare}
              alt="Smile Art dentist consulting warmly with a smiling patient in a bright modern clinic"
              fallbackLabel="Smile Art Consultation Suite"
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="bg-surface-bright border-t border-outline-variant px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-soft-mint text-deep-teal shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-label text-[13px] font-semibold text-dark-charcoal">
                    Patient-First Comfort
                  </p>
                  <p className="font-label text-[12px] font-medium text-on-surface-variant">
                    Digital diagnostics &amp; gentle care
                  </p>
                </div>
              </div>
              {/* <span className="font-label text-[12px] font-semibold text-muted-gold whitespace-nowrap shrink-0">
                5.0 Rated Care
              </span> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
