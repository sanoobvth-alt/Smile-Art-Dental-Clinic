import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { BookingSection } from './BookingSection';

interface Props {
  open: boolean;
  closing: boolean;
  treatment: string;
  doctor: string;
  onClose: () => void;
  onExited: () => void;
}

export function AppointmentModal({ open, closing, treatment, doctor, onClose, onExited }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'Tab' && panelRef.current) {
        const items = panelRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]');
        if (!items.length) return;
        const first = items[0]; const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', onKeyDown); };
  }, [open, onClose]);

  if (!open) return null;
  return createPortal(
    <div className={`booking-modal-overlay ${closing ? 'is-closing' : ''}`} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        className="booking-modal-panel"
        onAnimationEnd={(event) => { if (event.target === event.currentTarget && event.animationName === 'booking-modal-out') onExited(); }}
      >
        <h2 id="booking-modal-title" className="sr-only">Appointment booking</h2>
        <button type="button" onClick={onClose} aria-label="Close appointment booking" className="booking-modal-close"><X size={22} aria-hidden="true" /></button>
        <BookingSection selectedTreatment={treatment} selectedDoctor={doctor} />
      </div>
    </div>,
    document.body
  );
}
