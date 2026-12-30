import { useEffect } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Languages,
  X,
} from 'lucide-react';
import { GALLERY_ITEMS, type Doctor, type Treatment } from '../data/clinicData';
import { SafeImage } from './SafeImage';

interface TreatmentModalProps {
  treatment: Treatment | null;
  onClose: () => void;
  onBook: (treatmentName: string) => void;
}

export function TreatmentModal({ treatment, onClose, onBook }: TreatmentModalProps) {
  useEffect(() => {
    if (!treatment) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [treatment, onClose]);

  if (!treatment) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="treatment-modal-title"
      className="clinic-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-dark-charcoal/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="clinic-modal-panel bg-surface-bright border border-outline-variant rounded-[24px] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] overflow-hidden bg-surface-container">
          <SafeImage
            src={treatment.image}
            alt={treatment.imageAlt}
            fallbackLabel={treatment.name}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close treatment details"
            className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-bright/95 text-dark-charcoal border border-outline-variant hover:bg-soft-mint transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 md:p-8 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <span className="font-label text-[13px] font-semibold text-deep-teal">
              {treatment.category} · {treatment.duration} · {treatment.visits}
            </span>
            <h2
              id="treatment-modal-title"
              className="font-headline text-[28px] leading-[36px] md:text-[34px] md:leading-[42px] font-semibold text-dark-charcoal"
            >
              {treatment.name}
            </h2>
            <p className="font-body text-[16px] leading-[26px] text-on-surface-variant">
              {treatment.fullDescription}
            </p>
          </div>

          <div className="border-t border-outline-variant pt-5">
            <h3 className="font-title text-[16px] font-semibold text-dark-charcoal mb-3">
              What&apos;s Included
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {treatment.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 font-body text-[14px] leading-[21px] text-on-surface-variant"
                >
                  <CheckCircle2 className="w-4 h-4 text-deep-teal shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-[12px] bg-surface-low border border-outline-variant">
            <p className="font-label text-[13px] font-semibold text-dark-charcoal">
              Recommended For
            </p>
            <p className="font-body text-[14px] text-on-surface-variant mt-0.5">
              {treatment.idealFor}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-full border border-outline-variant text-dark-charcoal hover:bg-surface-low font-label text-[14px] font-semibold cursor-pointer transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onBook(treatment.name)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-deep-teal text-white hover:bg-primary-hover font-label text-[14px] font-semibold cursor-pointer transition-colors"
            >
              <CalendarDays className="w-4 h-4" aria-hidden="true" />
              <span>Book This Treatment</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface DoctorModalProps {
  doctor: Doctor | null;
  onClose: () => void;
  onBook: (doctorOption: string) => void;
}

export function DoctorModal({ doctor, onClose, onBook }: DoctorModalProps) {
  useEffect(() => {
    if (!doctor) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [doctor, onClose]);

  if (!doctor) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="doctor-modal-title"
      className="clinic-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-dark-charcoal/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="clinic-modal-panel bg-surface-bright border border-outline-variant rounded-[24px] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:col-span-5 relative bg-surface-container min-h-64">
          <SafeImage
            src={doctor.image}
            alt={doctor.imageAlt}
            fallbackLabel={doctor.name}
            className="w-full h-full object-cover object-top"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close doctor profile"
            className="md:hidden absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-bright/95 text-dark-charcoal border border-outline-variant cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-label text-[12px] font-semibold text-deep-teal">
                  {doctor.credentials} · {doctor.experience}
                </span>
                <h2
                  id="doctor-modal-title"
                  className="font-headline text-[28px] leading-[36px] font-semibold text-dark-charcoal mt-1"
                >
                  {doctor.name}
                </h2>
                <p className="font-label text-[14px] font-semibold text-on-surface-variant">
                  {doctor.specialty}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close doctor profile"
                className="hidden md:inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-low text-dark-charcoal border border-outline-variant hover:bg-soft-mint transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
              {doctor.fullBio}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-2.5 text-on-surface-variant">
                <Clock className="w-4 h-4 text-deep-teal shrink-0" aria-hidden="true" />
                <span className="font-label text-[13px] font-medium">{doctor.availability}</span>
              </div>
              <div className="flex items-center gap-2.5 text-on-surface-variant">
                <Languages className="w-4 h-4 text-deep-teal shrink-0" aria-hidden="true" />
                <span className="font-label text-[13px] font-medium">
                  {doctor.languages.join(', ')}
                </span>
              </div>
            </div>

            <div className="border-t border-outline-variant pt-4">
              <h3 className="font-title text-[15px] font-semibold text-dark-charcoal mb-2.5">
                Clinical Focus Areas
              </h3>
              <ul className="flex flex-col gap-2">
                {doctor.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-2 font-body text-[14px] text-on-surface-variant"
                  >
                    <CheckCircle2 className="w-4 h-4 text-deep-teal shrink-0" aria-hidden="true" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-full border border-outline-variant text-dark-charcoal hover:bg-surface-low font-label text-[14px] font-semibold cursor-pointer transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onBook(`${doctor.name} — ${doctor.specialty}`)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-deep-teal text-white hover:bg-primary-hover font-label text-[14px] font-semibold cursor-pointer transition-colors"
            >
              <CalendarDays className="w-4 h-4" aria-hidden="true" />
              <span>Book Consultation</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface GalleryLightboxProps {
  index: number | null;
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
}

export function GalleryLightbox({ index, onClose, onChangeIndex }: GalleryLightboxProps) {
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((index + 1) % GALLERY_ITEMS.length);
      if (e.key === 'ArrowLeft')
        onChangeIndex((index - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [index, onClose, onChangeIndex]);

  if (index === null) return null;
  const item = GALLERY_ITEMS[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="clinic-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-dark-charcoal/85 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="clinic-modal-panel relative max-w-5xl w-full bg-surface-bright rounded-[24px] overflow-hidden border border-outline-variant shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-dark-charcoal aspect-[16/10] max-h-[70vh] w-full flex items-center justify-center">
          <SafeImage
            src={item.image}
            alt={item.imageAlt}
            fallbackLabel={item.title}
            className="w-full h-full object-cover"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery viewer"
            className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-bright/95 text-dark-charcoal border border-outline-variant hover:bg-soft-mint transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onChangeIndex((index - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)}
            aria-label="Previous clinic photo"
            className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-bright/95 text-dark-charcoal border border-outline-variant hover:bg-soft-mint transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onChangeIndex((index + 1) % GALLERY_ITEMS.length)}
            aria-label="Next clinic photo"
            className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-bright/95 text-dark-charcoal border border-outline-variant hover:bg-soft-mint transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-surface-bright border-t border-outline-variant">
          <div>
            <h3 className="font-title text-[18px] font-semibold text-dark-charcoal">{item.title}</h3>
            <p className="font-body text-[14px] text-on-surface-variant">{item.caption}</p>
          </div>
          <span className="font-label text-[13px] font-semibold text-on-surface-variant tabular-nums shrink-0">
            {index + 1} / {GALLERY_ITEMS.length}
          </span>
        </div>
      </div>
    </div>
  );
}

interface PolicyModalProps {
  policy: 'privacy' | 'consent' | null;
  onClose: () => void;
}

export function PolicyModal({ policy, onClose }: PolicyModalProps) {
  useEffect(() => {
    if (!policy) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [policy, onClose]);

  if (!policy) return null;

  const isPrivacy = policy === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      className="clinic-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-dark-charcoal/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="clinic-modal-panel bg-surface-bright border border-outline-variant rounded-[24px] max-w-xl w-full p-6 md:p-8 shadow-xl flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2
            id="policy-modal-title"
            className="font-headline text-[26px] font-semibold text-dark-charcoal"
          >
            {isPrivacy ? 'Privacy Policy' : 'Patient Consent Notice'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close policy dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-low text-dark-charcoal border border-outline-variant hover:bg-soft-mint transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="font-body text-[15px] leading-[24px] text-on-surface-variant flex flex-col gap-3">
          {isPrivacy ? (
            <>
              <p>
                Smile Art Dental Clinic respects your privacy and handles all personal and contact
                information solely for scheduling consultations and coordinating dental care.
              </p>
              <p>
                Appointment requests submitted through this website are stored locally in your
                browser for convenience. No medical records or payment details are transmitted to
                third-party advertisers.
              </p>
            </>
          ) : (
            <>
              <p>
                Prior to any clinical procedure, your dentist will explain the diagnosis, proposed
                options, expected timelines, and fee structure so you can give informed consent.
              </p>
              <p>
                You are welcome to pause treatment, ask questions, or request a written care plan
                copy at any time during your visit.
              </p>
            </>
          )}
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-deep-teal text-white hover:bg-primary-hover font-label text-[14px] font-semibold cursor-pointer transition-colors"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
}
