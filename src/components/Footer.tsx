import { Globe, Instagram, Share2 } from 'lucide-react';
import { CLINIC_INFO, NAV_LINKS, TREATMENTS } from '../data/clinicData';
import clinicLogo from '../assets/images/smile-art-logo.jpeg';

interface FooterProps {
  onOpenPolicy: (policy: 'privacy' | 'consent') => void;
  onSelectTreatmentByName: (name: string) => void;
}

export function Footer({ onOpenPolicy, onSelectTreatmentByName }: FooterProps) {
  return (
    <footer className="bg-dark-charcoal text-warm-white py-16 border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-outline-soft/40">
        <div className="md:col-span-4 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <img
              src={clinicLogo}
              alt="Smile Art Dental Clinic"
              className="w-16 h-16 rounded-lg object-cover"
            />
          </div>
          <p className="font-body text-[15px] leading-[24px] text-soft-mint max-w-xs text-pretty">
            Modern, gentle dental care focused on patient comfort, strict sterilisation, and
            lasting oral health.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a
              href="#contact"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full border border-outline-soft flex items-center justify-center text-warm-white hover:bg-deep-teal hover:border-deep-teal transition-colors"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              aria-label="Website"
              className="w-9 h-9 rounded-full border border-outline-soft flex items-center justify-center text-warm-white hover:bg-deep-teal hover:border-deep-teal transition-colors"
            >
              <Globe className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              aria-label="Share"
              className="w-9 h-9 rounded-full border border-outline-soft flex items-center justify-center text-warm-white hover:bg-deep-teal hover:border-deep-teal transition-colors"
            >
              <Share2 className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="md:col-span-2 flex flex-col gap-3">
          <h3 className="font-label text-[13px] font-semibold text-muted-gold">Navigation</h3>
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="font-body text-[15px] text-soft-mint hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="md:col-span-3 flex flex-col gap-3 items-start">
          <h3 className="font-label text-[13px] font-semibold text-muted-gold">Treatments</h3>
          {TREATMENTS.slice(0, 5).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTreatmentByName(item.name)}
              className="font-body text-[15px] text-soft-mint hover:text-white transition-colors cursor-pointer text-left"
            >
              {item.name}
            </button>
          ))}
        </div>

        <div className="md:col-span-3 flex flex-col gap-3">
          <h3 className="font-label text-[13px] font-semibold text-muted-gold">Contact</h3>
          <p className="font-body text-[15px] text-soft-mint">
            {CLINIC_INFO.address}
            <br />
            {CLINIC_INFO.cityPostal}
          </p>
          <a
            href={CLINIC_INFO.phoneHref}
            className="font-body text-[15px] text-soft-mint hover:text-white transition-colors tabular-nums"
          >
            {CLINIC_INFO.phone}
          </a>
          <a
            href={`mailto:${CLINIC_INFO.email}`}
            className="font-body text-[15px] text-soft-mint hover:text-white transition-colors break-all"
          >
            {CLINIC_INFO.email}
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-8">
        <div className="overflow-hidden rounded-[16px] border border-outline-soft/40">
          <iframe
            title={`${CLINIC_INFO.name} location map`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(`${CLINIC_INFO.address}, ${CLINIC_INFO.cityPostal}`)}&output=embed`}
            className="block h-64 sm:h-72 md:h-80 w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <a
          href="https://maps.app.goo.gl/Ux72XomLpbi9pG2G9"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex font-label text-[14px] font-semibold text-soft-mint hover:text-white underline underline-offset-4 transition-colors"
        >
          Get Directions
        </a>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-label text-[12px] font-medium text-soft-mint">
          © 2026 {CLINIC_INFO.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-3 font-label text-[12px] font-medium text-soft-mint">
          <button
            type="button"
            onClick={() => onOpenPolicy('privacy')}
            className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
          >
            Privacy Policy
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onOpenPolicy('consent')}
            className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
          >
            Patient Consent
          </button>
        </div>
      </div>
    </footer>
  );
}
