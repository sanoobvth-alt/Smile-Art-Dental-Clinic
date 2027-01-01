import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import {
  CLINIC_INFO,
  DOCTORS,
  TIME_SLOTS,
  TREATMENTS,
} from '../data/clinicData';

interface BookingSectionProps {
  selectedTreatment: string;
  selectedDoctor: string;
}

export function BookingSection({
  selectedTreatment,
  selectedDoctor,
}: BookingSectionProps) {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState(selectedTreatment || TREATMENTS[0].name);
  const [doctor, setDoctor] = useState(selectedDoctor || 'First Available Specialist');
  const [date, setDate] = useState('');
  const [time, setTime] = useState(TIME_SLOTS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ patientName?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedTreatment) setTreatment(selectedTreatment);
  }, [selectedTreatment]);

  useEffect(() => {
    if (selectedDoctor) setDoctor(selectedDoctor);
  }, [selectedDoctor]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = patientName.trim();
    const trimmedPhone = phone.trim();
    const nextErrors: typeof errors = {};
    if (!trimmedName) nextErrors.patientName = 'Please enter your full name.';
    else if (!/[\p{L}]/u.test(trimmedName)) nextErrors.patientName = 'Please enter a valid full name.';
    if (!trimmedPhone) nextErrors.phone = 'Please enter your phone number.';
    else if (trimmedPhone.length < 6) nextErrors.phone = 'Please enter a valid phone number.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    const appointmentMessage = [
      'Hello Smile Art Dental Clinic,',
      '',
      'I would like to request an appointment.',
      '',
      'PATIENT DETAILS:',
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      '',
      'APPOINTMENT DETAILS:',
      `Treatment: ${treatment}`,
      `Doctor: ${doctor}`,
      `Date: ${date || 'Flexible date'}`,
      `Time: ${time}`,
      '',
      'ADDITIONAL INFORMATION:',
      message.trim() || 'None provided',
      '',
      'Please confirm the appointment availability.',
      '',
      'Thank you.',
    ].join('\n');
    const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(appointmentMessage)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <section className="w-full bg-deep-teal text-white">
      <div className="booking-layout max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <span className="font-label text-[13px] font-semibold text-soft-mint tracking-[0.2px]">
            Online Scheduling
          </span>
          <h2 className="font-headline text-[30px] leading-[38px] md:text-[40px] md:leading-[48px] font-semibold tracking-[-0.25px] text-white text-balance">
            Let&apos;s Take Care of Your Smile.
          </h2>
          <p className="font-body text-[17px] leading-[28px] text-white/90 text-pretty">
            Schedule your dental consultation and take the first step towards better oral health.
          </p>

          <div className="flex flex-col gap-3 pt-2">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-soft-mint shrink-0" aria-hidden="true" />
              <span className="font-body text-[15px] text-white/95">
                Your selected details are prepared in WhatsApp
              </span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-soft-mint shrink-0" aria-hidden="true" />
              <span className="font-body text-[15px] text-white/95">
                Press Send in WhatsApp to deliver your request
              </span>
            </div>
          </div>

        </div>

        <div className="booking-form-panel lg:col-span-7 bg-surface-bright text-dark-charcoal rounded-[24px] p-6 pt-16 md:p-8 md:pt-16 border border-outline-variant shadow-sm">
          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-semibold text-dark-charcoal">
                Patient Name *
              </span>
              <input
                name="patientName"
                id="appointment-patient-name"
                type="text"
                required
                value={patientName}
                aria-invalid={Boolean(errors.patientName)}
                aria-describedby={errors.patientName ? 'appointment-patient-name-error' : undefined}
                onFocus={() => setErrors((current) => ({ ...current, patientName: undefined }))}
                onChange={(e) => { setPatientName(e.target.value); setErrors((current) => ({ ...current, patientName: undefined })); setSubmitted(false); }}
                placeholder="Enter your full name"
                className="w-full rounded-[12px] border border-outline-variant bg-surface-bright px-4 py-3 text-[15px] text-dark-charcoal placeholder:text-on-surface-variant focus:border-deep-teal focus:ring-2 focus:ring-soft-mint focus:outline-none"
              />
              <span id="appointment-patient-name-error" aria-live="polite" className={`min-h-0 overflow-hidden text-[12px] text-clinic-error transition-all duration-150 ${errors.patientName ? 'max-h-6 opacity-100' : 'max-h-0 opacity-0'}`}>{errors.patientName}</span>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-semibold text-dark-charcoal">
                Phone Number *
              </span>
              <input
                name="phone"
                id="appointment-phone"
                type="tel"
                required
                value={phone}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'appointment-phone-error' : undefined}
                onFocus={() => setErrors((current) => ({ ...current, phone: undefined }))}
                onChange={(e) => { setPhone(e.target.value); setErrors((current) => ({ ...current, phone: undefined })); setSubmitted(false); }}
                placeholder="+65 9XXX XXXX"
                className="w-full rounded-[12px] border border-outline-variant bg-surface-bright px-4 py-3 text-[15px] text-dark-charcoal placeholder:text-on-surface-variant focus:border-deep-teal focus:ring-2 focus:ring-soft-mint focus:outline-none"
              />
              <span id="appointment-phone-error" aria-live="polite" className={`min-h-0 overflow-hidden text-[12px] text-clinic-error transition-all duration-150 ${errors.phone ? 'max-h-6 opacity-100' : 'max-h-0 opacity-0'}`}>{errors.phone}</span>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-semibold text-dark-charcoal">
                Select Treatment
              </span>
              <select
                name="treatment"
                value={treatment}
                onChange={(e) => setTreatment(e.target.value)}
                className="w-full appearance-none rounded-[12px] border border-outline-variant bg-surface-bright px-4 py-3 pr-10 text-[15px] text-dark-charcoal transition-colors duration-150 hover:border-deep-teal focus:border-deep-teal focus:ring-2 focus:ring-soft-mint focus:outline-none bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%234a5b59%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22m6 9 6 6 6-6%22/%3E%3C/svg%3E')] bg-no-repeat bg-[right_1rem_center]"
              >
                {TREATMENTS.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-semibold text-dark-charcoal">
                Preferred Doctor
              </span>
              <select
                name="doctor"
                value={doctor}
                onChange={(e) => setDoctor(e.target.value)}
                className="w-full appearance-none rounded-[12px] border border-outline-variant bg-surface-bright px-4 py-3 pr-10 text-[15px] text-dark-charcoal transition-colors duration-150 hover:border-deep-teal focus:border-deep-teal focus:ring-2 focus:ring-soft-mint focus:outline-none bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%234a5b59%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22m6 9 6 6 6-6%22/%3E%3C/svg%3E')] bg-no-repeat bg-[right_1rem_center]"
              >
                <option value="First Available Specialist">First Available Specialist</option>
                {DOCTORS.map((doc) => (
                  <option key={doc.id} value={`${doc.name} — ${doc.specialty}`}>
                    {doc.name} — {doc.specialty}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-dark-charcoal">
                  Preferred Date
                </span>
                <input
                  name="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-[12px] border border-outline-variant bg-surface-bright px-3 py-3 text-[14px] text-dark-charcoal focus:border-deep-teal focus:ring-2 focus:ring-soft-mint focus:outline-none tabular-nums"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-dark-charcoal">
                  Preferred Time
                </span>
                <select
                  name="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full rounded-[12px] border border-outline-variant bg-surface-bright px-3 py-3 text-[14px] text-dark-charcoal focus:border-deep-teal focus:ring-2 focus:ring-soft-mint focus:outline-none"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="sm:col-span-2 flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-semibold text-dark-charcoal">
                Additional Message
              </span>
              <textarea
                name="message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share any symptoms, questions, or comfort preferences..."
                className="w-full rounded-[12px] border border-outline-variant bg-surface-bright px-4 py-3 text-[15px] text-dark-charcoal placeholder:text-on-surface-variant focus:border-deep-teal focus:ring-2 focus:ring-soft-mint focus:outline-none resize-y"
              />
            </label>

            {submitted && (
              <div
                role="status"
                className="clinic-success-message sm:col-span-2 bg-soft-mint text-on-primary-container p-4 rounded-[12px] flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-deep-teal shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-label text-[15px] font-semibold">
                    Ready to send your appointment request
                  </p>
                  <p className="font-body text-[14px]">
                    WhatsApp opened with your details. Press Send in WhatsApp to send the request.
                    Your appointment is not confirmed until the clinic replies.
                  </p>
                </div>
              </div>
            )}

            <div className="sm:col-span-2 pt-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-deep-teal text-white hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-teal focus-visible:ring-offset-2 transition-colors duration-150 cursor-pointer font-label text-[15px] font-semibold"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Continue to WhatsApp</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
