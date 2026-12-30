import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_INFO, NAV_LINKS } from '../data/clinicData';
import clinicLogo from '../assets/images/smile-art-logo.jpeg';

interface NavbarProps {
  activeSection: string;
  onBookClick: () => void;
}

export function Navbar({ activeSection, onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const desktopNavRef = useRef<HTMLElement>(null);
  const navItemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const measureIndicatorRef = useRef<() => void>(() => undefined);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [indicator, setIndicator] = useState({ x: 0, width: 0, visible: false });
  const resolvedActiveId = activeSection === 'testimonials' ? 'gallery' : activeSection;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useLayoutEffect(() => {
    measureIndicatorRef.current = () => {
      const nav = desktopNavRef.current;
      const item = navItemRefs.current[hoveredId ?? resolvedActiveId];
      if (!nav || !item || nav.getBoundingClientRect().width === 0) {
        setIndicator((current) => ({ ...current, visible: false }));
        return;
      }

      const navRect = nav.getBoundingClientRect();
      const itemRect = item.getBoundingClientRect();
      setIndicator({ x: itemRect.left - navRect.left, width: itemRect.width, visible: true });
    };
    measureIndicatorRef.current();
  }, [hoveredId, resolvedActiveId]);

  useEffect(() => {
    const nav = desktopNavRef.current;
    if (!nav || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => measureIndicatorRef.current());
    observer.observe(nav);
    Object.values(navItemRefs.current).forEach((item) => {
      if (item) observer.observe(item);
    });

    const fonts = document.fonts;
    const onFontsLoaded = () => measureIndicatorRef.current();
    fonts?.addEventListener?.('loadingdone', onFontsLoaded);
    fonts?.ready.then(onFontsLoaded);

    return () => {
      observer.disconnect();
      fonts?.removeEventListener?.('loadingdone', onFontsLoaded);
    };
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-surface-bright border-b border-outline-variant transition-shadow duration-200 ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between gap-6">
        {/* Brand Logo */}
        <a
          href="#home"
          aria-label={`${CLINIC_INFO.name} home`}
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-teal rounded-lg"
        >
          <img
            src={clinicLogo}
            alt="Smile Art Dental Clinic"
            className="w-14 h-14 rounded-lg object-cover"
          />
        </a>

        {/* Desktop Navigation Links */}
        <nav
          ref={desktopNavRef}
          aria-label="Primary Navigation"
          className="relative hidden lg:flex items-center gap-7 py-2"
          onMouseLeave={() => setHoveredId(null)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setHoveredId(null);
            }
          }}
        >
          {NAV_LINKS.map((link) => {
            const isActive = resolvedActiveId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                ref={(element) => { navItemRefs.current[link.id] = element; }}
                aria-current={isActive ? 'location' : undefined}
                onMouseEnter={() => setHoveredId(link.id)}
                onFocus={() => setHoveredId(link.id)}
                className={`font-label text-[13px] font-semibold tracking-[0.2px] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive || hoveredId === link.id
                    ? 'text-deep-teal'
                    : 'text-dark-charcoal hover:text-deep-teal'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <span
            aria-hidden="true"
            className="nav-sliding-indicator"
            style={{
              width: `${indicator.width}px`,
              transform: `translate3d(${indicator.x}px, 0, 0)`,
              opacity: indicator.visible ? 1 : 0,
            }}
          />
        </nav>

        {/* Desktop CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-deep-teal text-white hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-teal focus-visible:ring-offset-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer font-label text-[15px] font-semibold"
          >
            Book an Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-low text-dark-charcoal border border-outline-variant hover:bg-soft-mint hover:text-deep-teal transition-colors duration-150 cursor-pointer shrink-0"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="mobile-nav-enter lg:hidden bg-surface-bright border-t border-outline-variant px-6 py-6 shadow-md"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleNavClick}
                  aria-current={isActive ? 'location' : undefined}
                  className={`font-label text-[15px] font-semibold py-1.5 pl-3 border-l-2 transition-colors ${
                    isActive
                      ? 'text-deep-teal border-deep-teal bg-soft-mint/40'
                      : 'text-dark-charcoal border-transparent hover:text-deep-teal'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-deep-teal text-white hover:bg-primary-hover font-label text-[15px] font-semibold cursor-pointer transition-colors"
            >
              Book an Appointment
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
