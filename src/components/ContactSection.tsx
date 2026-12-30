import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    const full = `${CLINIC_INFO.address}, ${CLINIC_INFO.cityPostal}`;
    try {
      await navigator.clipboard.writeText(full);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const isOpenNow = day >= 1 && day <= 6 && hour >= 9 && hour < 19;

  return (
    <section id="contact" className="py-16 md:py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-3">
            <span className="font-label text-[13px] font-semibold text-deep-teal tracking-[0.2px]">
              Visit Us
            </span>
            <h2 className="font-headline text-[30px] leading-[38px] md:text-[40px] md:leading-[48px] font-semibold tracking-[-0.25px] text-dark-charcoal">
              Contact Smile Art
            </h2>
            <p className="font-body text-[17px] leading-[28px] text-on-surface-variant">
              Reach our front desk directly by phone, WhatsApp, or email for appointments, urgent
              dental concerns, or directions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-5 rounded-[16px] bg-surface-low border border-outline-variant flex flex-col gap-2">
              <MapPin className="w-5 h-5 text-deep-teal" aria-hidden="true" />
              <h3 className="font-title text-[18px] font-semibold text-dark-charcoal">
                Clinic Address
              </h3>
              <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                {CLINIC_INFO.address}
                <br />
                {CLINIC_INFO.cityPostal}
              </p>
            </div>

            <div className="p-5 rounded-[16px] bg-surface-low border border-outline-variant flex flex-col gap-2">
              <Clock className="w-5 h-5 text-deep-teal" aria-hidden="true" />
              <h3 className="font-title text-[18px] font-semibold text-dark-charcoal">
                Working Hours
              </h3>
              <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                {CLINIC_INFO.hoursWeekday}
                <br />
                {CLINIC_INFO.hoursSunday}
              </p>
              <span
                className={`font-label text-[12px] font-semibold ${
                  isOpenNow ? 'text-clinic-success' : 'text-on-surface-variant'
                }`}
              >
                {isOpenNow ? 'Open today until 7:00 PM' : 'Currently closed · Opens 9:00 AM Mon–Sat'}
              </span>
            </div>

            <div className="p-5 rounded-[16px] bg-surface-low border border-outline-variant flex flex-col gap-2">
              <Phone className="w-5 h-5 text-deep-teal" aria-hidden="true" />
              <h3 className="font-title text-[18px] font-semibold text-dark-charcoal">
                Phone &amp; WhatsApp
              </h3>
              <a
                href={CLINIC_INFO.phoneHref}
                className="font-body text-[15px] text-deep-teal hover:underline tabular-nums"
              >
                {CLINIC_INFO.phone}
              </a>
              <a
                href="#book-appointment"
                className="font-label text-[13px] font-semibold text-deep-teal hover:underline inline-flex items-center gap-1"
              >
                <span>{CLINIC_INFO.whatsappDisplay}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="p-5 rounded-[16px] bg-surface-low border border-outline-variant flex flex-col gap-2">
              <Mail className="w-5 h-5 text-deep-teal" aria-hidden="true" />
              <h3 className="font-title text-[18px] font-semibold text-dark-charcoal">Email</h3>
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="font-body text-[15px] text-deep-teal hover:underline break-all"
              >
                {CLINIC_INFO.email}
              </a>
            </div>
          </div>
        </div>

        {/* Clean Clinic Location Map Card */}
        <div className="lg:col-span-6 rounded-[24px] bg-surface-container border border-outline-variant overflow-hidden flex flex-col justify-between min-h-80 relative">
          {/* Subtle Architectural Map Illustration */}
          <div className="relative flex-1 min-h-64 overflow-hidden">
            <svg
              viewBox="0 0 600 360"
              className="w-full h-full object-cover"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <rect width="600" height="360" fill="#EBF4F2" />
              {/* Park / Water accents */}
              <path d="M0 280 Q140 250 260 310 T600 290 L600 360 L0 360 Z" fill="#DDF3EF" />
              <rect x="40" y="36" width="120" height="80" rx="12" fill="#DDF3EF" />
              <rect x="410" y="54" width="145" height="92" rx="12" fill="#DDF3EF" />
              {/* Street grid */}
              <g stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round">
                <line x1="0" y1="150" x2="600" y2="150" />
                <line x1="0" y1="240" x2="600" y2="210" />
                <line x1="190" y1="0" x2="210" y2="360" />
                <line x1="360" y1="0" x2="340" y2="360" />
              </g>
              <g stroke="#D5E2E0" strokeWidth="4" strokeLinecap="round">
                <line x1="0" y1="80" x2="600" y2="80" />
                <line x1="90" y1="0" x2="90" y2="360" />
                <line x1="490" y1="0" x2="490" y2="360" />
              </g>
              {/* Street Labels */}
              <text x="230" y="140" fill="#516165" fontSize="11" fontWeight="600">
                Harbourview Avenue
              </text>
              <text x="220" y="238" fill="#516165" fontSize="11" fontWeight="600">
                Central Marina Way
              </text>
            </svg>

            {/* Centered Clinic Pin */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="flex flex-col items-center">
                <div className="px-3.5 py-1.5 rounded-full bg-surface-bright border border-outline-variant shadow-sm mb-2">
                  <span className="font-label text-[12px] font-semibold text-dark-charcoal whitespace-nowrap">
                    Smile Art Dental Clinic
                  </span>
                </div>
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-deep-teal text-white shadow-md border-4 border-surface-bright">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>

          <div className="bg-surface-bright border-t border-outline-variant p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-title text-[16px] font-semibold text-dark-charcoal">
                Suite 200, Harbourview Avenue
              </h3>
              <p className="font-body text-[14px] text-on-surface-variant">
                Basement visitor parking &amp; step-free lift access available.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface-low border border-outline-variant text-dark-charcoal hover:bg-soft-mint font-label text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-clinic-success" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
              <a
                href="#book-appointment"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-deep-teal text-white hover:bg-primary-hover font-label text-[13px] font-semibold transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Book Visit</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
