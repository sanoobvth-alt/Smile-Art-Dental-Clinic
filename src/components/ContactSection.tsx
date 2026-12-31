import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export function ContactSection() {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const isOpenNow = day >= 1 && day <= 6 && hour >= 9 && hour < 19;

  return (
    <section id="contact" className="py-16 md:py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start lg:items-stretch">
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
        <div className="lg:col-span-6 rounded-[24px] bg-surface-container border border-outline-variant overflow-hidden flex flex-col relative">
          <div className="relative z-10 flex-1 min-h-64 overflow-hidden rounded-[16px] m-5 mb-0 border border-outline-variant">
            <iframe
              title={`${CLINIC_INFO.name} location map`}
              src="https://www.google.com/maps?q=11.123643302296072,76.11382702753781&z=16&output=embed"
              className="block h-64 sm:h-72 md:h-full min-h-64 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <a
            href="https://maps.app.goo.gl/Ux72XomLpbi9pG2G9"
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 m-5 inline-flex self-start rounded-full bg-deep-teal px-4 py-2 font-label text-[14px] font-semibold text-white hover:bg-primary-hover transition-colors"
          >
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}
