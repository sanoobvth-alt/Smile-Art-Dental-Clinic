import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import Amber from 'amber-scroll';
import transform from 'amber-scroll/transform';
import parallax from 'amber-scroll/parallax';
import {
  TREATMENTS,
  type Doctor,
  type Treatment,
} from './data/clinicData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MilestonesBand } from './components/MilestonesBand';
import { AboutSection } from './components/AboutSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { DoctorsSection } from './components/DoctorsSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AppointmentModal } from './components/AppointmentModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  DoctorModal,
  GalleryLightbox,
  PolicyModal,
  TreatmentModal,
} from './components/ClinicModals';

export default function App() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const scrollbarTrackRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLElement>(null);
  const amberRef = useRef<Amber | null>(null);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedTreatmentModal, setSelectedTreatmentModal] = useState<Treatment | null>(null);
  const [selectedDoctorModal, setSelectedDoctorModal] = useState<Doctor | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [policyModal, setPolicyModal] = useState<'privacy' | 'consent' | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingClosing, setBookingClosing] = useState(false);
  const bookingTriggerRef = useRef<HTMLElement | null>(null);
  const [scrollMetrics, setScrollMetrics] = useState({ position: 0, limit: 0 });
  const scrollbarDrag = useRef<{ pointerId: number; startY: number; startPosition: number } | null>(null);

  const [prefillTreatment, setPrefillTreatment] = useState(TREATMENTS[0].name);
  const [prefillDoctor, setPrefillDoctor] = useState('First Available Specialist');

  useEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport || !content) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileViewport = window.matchMedia('(max-width: 767px)');
    let instance: Amber | null = null;
    let unsubscribeScroll: (() => void) | undefined;
    let unsubscribeResize: (() => void) | undefined;
    const useNativeScrolling = () => reducedMotion.matches || mobileViewport.matches;
    const updateScroll = (state: { position: number; limit: number }) => setScrollMetrics({ position: state.position, limit: state.limit });
    const syncScrollMode = () => {
      unsubscribeScroll?.();
      unsubscribeResize?.();
      unsubscribeScroll = undefined;
      unsubscribeResize = undefined;
      if (instance) {
        instance.destroy();
        instance = null;
      }
      amberRef.current = null;
      if (useNativeScrolling()) {
        viewport.classList.add('is-native-scroll');
        setScrollMetrics({ position: viewport.scrollTop, limit: Math.max(0, viewport.scrollHeight - viewport.clientHeight) });
        return;
      }
      viewport.classList.remove('is-native-scroll');
      try {
        instance = new Amber({
          wrapper: viewport,
          content,
          renderer: transform,
          plugins: [parallax],
          anchors: false,
          orientation: 'vertical',
          damping: 0.16,
          wheelMultiplier: 0.75,
          snap: false,
          infinite: false,
          scrollChain: true,
        });
        amberRef.current = instance;
        unsubscribeScroll = instance.on('scroll', updateScroll);
        unsubscribeResize = instance.on('resize', updateScroll);
        updateScroll(instance.state);
        const hashTarget = window.location.hash.slice(1);
        if (hashTarget) {
          const target = document.getElementById(decodeURIComponent(hashTarget));
          if (target && content.contains(target)) {
            window.requestAnimationFrame(() => instance?.scrollTo(target, { immediate: true }));
          }
        }
      } catch (error) {
        console.error('Amber Scroll could not initialise; using native scrolling.', error);
        viewport.classList.add('is-native-scroll');
      }
    };
    syncScrollMode();
    reducedMotion.addEventListener('change', syncScrollMode);
    mobileViewport.addEventListener('change', syncScrollMode);

    return () => {
      reducedMotion.removeEventListener('change', syncScrollMode);
      mobileViewport.removeEventListener('change', syncScrollMode);
      unsubscribeScroll?.();
      unsubscribeResize?.();
      instance?.destroy();
      amberRef.current = null;
    };
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const updateNativeScroll = () => setScrollMetrics({
      position: viewport.scrollTop,
      limit: Math.max(0, viewport.scrollHeight - viewport.clientHeight),
    });
    viewport.addEventListener('scroll', updateNativeScroll, { passive: true });
    const resizeObserver = new ResizeObserver(updateNativeScroll);
    resizeObserver.observe(viewport);
    if (contentRef.current) resizeObserver.observe(contentRef.current);
    updateNativeScroll();
    return () => {
      viewport.removeEventListener('scroll', updateNativeScroll);
      resizeObserver.disconnect();
    };
  }, []);

  const scrollFromScrollbar = (position: number) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const nextPosition = Math.max(0, Math.min(scrollMetrics.limit, position));
    if (amberRef.current) amberRef.current.scrollTo(nextPosition, { immediate: true });
    else viewport.scrollTop = nextPosition;
  };

  const handleScrollbarPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const track = event.currentTarget;
    const thumb = track.querySelector<HTMLElement>('.scrollbar-thumb');
    if (!thumb || scrollMetrics.limit <= 0) return;
    const trackRect = track.getBoundingClientRect();
    const thumbHeight = thumb.getBoundingClientRect().height;
    const available = Math.max(1, trackRect.height - thumbHeight);
    if (event.target === thumb) {
      scrollbarDrag.current = { pointerId: event.pointerId, startY: event.clientY, startPosition: scrollMetrics.position };
      track.setPointerCapture(event.pointerId);
    } else {
      const targetTop = Math.max(0, Math.min(available, event.clientY - trackRect.top - thumbHeight / 2));
      scrollFromScrollbar((targetTop / available) * scrollMetrics.limit);
    }
  };

  const handleScrollbarPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = scrollbarDrag.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const track = event.currentTarget;
    const thumb = track.querySelector<HTMLElement>('.scrollbar-thumb');
    if (!thumb) return;
    const available = Math.max(1, track.clientHeight - thumb.getBoundingClientRect().height);
    const delta = event.clientY - drag.startY;
    scrollFromScrollbar(drag.startPosition + (delta / available) * scrollMetrics.limit);
  };

  const handleScrollbarPointerUp = () => { scrollbarDrag.current = null; };

  useEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport || !content) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealTargets = content.querySelectorAll<HTMLElement>(
      'main h1, main h2, main section > div > p, main section > div > div > p'
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      // The viewport is the actual scroller in both modes: Amber's wrapper on desktop,
      // native overflow scrolling on mobile. Expand its lower edge to begin reveals early.
      { root: viewport, threshold: 0, rootMargin: '0px 0px 14% 0px' }
    );

    revealTargets.forEach((element, index) => {
      element.classList.add('motion-reveal');
      element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 110}ms`);
      if (reducedMotion) element.classList.add('is-visible');
      else observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'treatments', 'doctors', 'gallery', 'testimonials', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { root: viewportRef.current, rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToBooking = (event?: MouseEvent<HTMLElement>) => {
    if (bookingClosing) return;
    bookingTriggerRef.current = (event?.currentTarget as HTMLElement) ?? document.activeElement as HTMLElement;
    setBookingClosing(false);
    setBookingOpen(true);
  };

  const closeBooking = useCallback(() => setBookingClosing(true), []);
  const finishBookingClose = useCallback(() => {
    setBookingOpen(false);
    setBookingClosing(false);
    bookingTriggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!bookingOpen) return;
    const viewport = viewportRef.current;
    amberRef.current?.stop();
    viewport?.classList.add('modal-open');
    return () => {
      viewport?.classList.remove('modal-open');
      amberRef.current?.start();
    };
  }, [bookingOpen]);

  const handleInternalNavigation = (event: MouseEvent<HTMLDivElement>) => {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    const selector = link.getAttribute('href');
    if (!selector || selector === '#') return;
    if (selector === '#book-appointment') {
      event.preventDefault();
      scrollToBooking();
      return;
    }
    const target = document.getElementById(decodeURIComponent(selector.slice(1)));
    if (!target) return;
    event.preventDefault();
    if (window.location.hash !== selector) window.history.pushState(null, '', selector);
    if (amberRef.current) amberRef.current.scrollTo(target, { offset: -12 });
    else target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBookTreatment = (treatmentName: string) => {
    setPrefillTreatment(treatmentName);
    setSelectedTreatmentModal(null);
    scrollToBooking();
  };

  const handleBookDoctor = (doctorOption: string) => {
    setPrefillDoctor(doctorOption);
    setSelectedDoctorModal(null);
    scrollToBooking();
  };

  const handleSelectTreatmentByName = (name: string) => {
    const match = TREATMENTS.find((t) => t.name === name);
    if (match) {
      setSelectedTreatmentModal(match);
    }
  };

  return (
    <div className="amber-app h-dvh flex flex-col overflow-hidden bg-warm-white text-dark-charcoal" onClick={handleInternalNavigation}>
      <Navbar activeSection={activeSection} onBookClick={scrollToBooking} />

      <div id="lab-viewport" ref={viewportRef} className="amber-viewport flex-1 min-h-0">
      <div
        ref={scrollbarTrackRef}
        className="site-scrollbar"
        role="scrollbar"
        aria-label="Page scroll position"
        aria-controls="lab-content"
        aria-orientation="vertical"
        aria-valuemin={0}
        aria-valuemax={Math.round(scrollMetrics.limit)}
        aria-valuenow={Math.round(scrollMetrics.position)}
        tabIndex={0}
        onPointerDown={handleScrollbarPointerDown}
        onPointerMove={handleScrollbarPointerMove}
        onPointerUp={handleScrollbarPointerUp}
        onPointerCancel={handleScrollbarPointerUp}
        onKeyDown={(event) => {
          const step = event.shiftKey ? 500 : 100;
          if (event.key === 'ArrowDown' || event.key === 'PageDown') { event.preventDefault(); scrollFromScrollbar(scrollMetrics.position + step); }
          else if (event.key === 'ArrowUp' || event.key === 'PageUp') { event.preventDefault(); scrollFromScrollbar(scrollMetrics.position - step); }
          else if (event.key === 'Home') { event.preventDefault(); scrollFromScrollbar(0); }
          else if (event.key === 'End') { event.preventDefault(); scrollFromScrollbar(scrollMetrics.limit); }
        }}
      >
        <span
          className="scrollbar-thumb"
          style={(() => {
            const trackHeight = scrollbarTrackRef.current?.clientHeight ?? 0;
            const viewportHeight = viewportRef.current?.clientHeight ?? 0;
            const thumbHeight = scrollMetrics.limit > 0
              ? Math.min(trackHeight, Math.max(44, viewportHeight ** 2 / (viewportHeight + scrollMetrics.limit)))
              : 0;
            const travel = Math.max(0, trackHeight - thumbHeight);
            return {
              height: `${thumbHeight}px`,
              top: `${scrollMetrics.limit > 0 ? (scrollMetrics.position / scrollMetrics.limit) * travel : 0}px`,
            };
          })()}
        />
      </div>
      <main id="lab-content" ref={contentRef} className="amber-content">
        <HeroSection onBookClick={scrollToBooking} />
        <MilestonesBand />
        <AboutSection />
        <TreatmentsSection
          onSelectTreatment={setSelectedTreatmentModal}
          onBookClick={scrollToBooking}
        />
        <WhyChooseSection />
        <DoctorsSection onSelectDoctor={setSelectedDoctorModal} />
        <GallerySection onOpenLightbox={setLightboxIndex} />
        <TestimonialsSection />
        <ContactSection />
      <Footer
        onOpenPolicy={setPolicyModal}
        onSelectTreatmentByName={handleSelectTreatmentByName}
      />
      </main>
      </div>

      {/* Mobile Floating Quick Action */}
      <a
        href="#book-appointment"
        aria-label="Request an appointment on WhatsApp"
        className="md:hidden fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-deep-teal text-white shadow-lg border border-soft-mint font-label text-[13px] font-semibold"
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      {/* Interactive Modals */}
      <TreatmentModal
        treatment={selectedTreatmentModal}
        onClose={() => setSelectedTreatmentModal(null)}
        onBook={handleBookTreatment}
      />
      <DoctorModal
        doctor={selectedDoctorModal}
        onClose={() => setSelectedDoctorModal(null)}
        onBook={handleBookDoctor}
      />
      <GalleryLightbox
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
      <PolicyModal policy={policyModal} onClose={() => setPolicyModal(null)} />
      <AppointmentModal
        open={bookingOpen}
        closing={bookingClosing}
        treatment={prefillTreatment}
        doctor={prefillDoctor}
        onClose={closeBooking}
        onExited={finishBookingClose}
      />
    </div>
  );
}
