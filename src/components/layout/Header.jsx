import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from '../ui/BrandLogo';
import { CLINIC_CONFIG } from '../../data/clinicData';
import { useStudio } from '../../context/StudioContext';

const NAV_ITEMS = [
  { num: '01', label: 'Home', mobileLabel: 'Home', to: '/' },
  { num: '02', label: 'About', mobileLabel: 'About Studio', to: '/about' },
  { num: '03', label: 'Treatments', mobileLabel: 'Bespoke Treatments', to: '/treatments' },
  { num: '04', label: 'Doctors', mobileLabel: 'Our Specialists', to: '/doctors' },
  { num: '05', label: 'Experience', mobileLabel: 'Patient Experience', to: '/experience' },
  { num: '06', label: 'Contact', mobileLabel: 'Location & Contact', to: '/contact' }
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeBtnRef = useRef(null);
  const toggleBtnRef = useRef(null);
  const location = useLocation();
  const { requestConsultation } = useStudio();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname, location.hash]);

  // Body scroll lock & Escape handler for mobile drawer
  useEffect(() => {
    if (drawerOpen) {
      document.body.classList.add('modal-open');
      window.setTimeout(() => closeBtnRef.current?.focus(), 50);
    } else {
      document.body.classList.remove('modal-open');
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('modal-open');
    };
  }, [drawerOpen]);

  const handleBookClick = () => {
    setDrawerOpen(false);
    requestConsultation({});
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-[200] w-full border-b transition-all duration-500 ease-luxury ${
          isScrolled
            ? 'surface-glass-light border-forest/15 py-2.5 shadow-[0_10px_30px_-20px_rgba(13,30,23,0.18)]'
            : 'border-ivory/10 bg-transparent py-4'
        }`}
      >
        <div className="mx-auto flex w-[min(1280px,92%)] items-center justify-between gap-4">
          <Link to="/" aria-label="SmileCraft Dental Studio Home" className="shrink-0">
            <BrandLogo tone={isScrolled ? 'dark' : 'light'} />
          </Link>

          <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1.5 text-[0.8rem] font-medium uppercase tracking-[0.09em] transition-colors duration-300 ${
                    isScrolled
                      ? isActive
                        ? 'text-forest-rich'
                        : 'text-ink hover:text-forest-rich'
                      : isActive
                        ? 'text-gold-pale'
                        : 'text-ivory/90 hover:text-gold-pale'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="primaryNavUnderline"
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className={`absolute right-0 -bottom-0.5 left-0 h-[1.5px] ${
                          isScrolled ? 'bg-gold-deep' : 'bg-gold-bright'
                        }`}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleBookClick}
              className={`hidden min-h-[42px] items-center justify-center rounded border px-5 py-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.08em] transition-all duration-300 lg:inline-flex ${
                isScrolled
                  ? 'border-forest-rich bg-forest-rich text-ivory hover:-translate-y-0.5 hover:border-gold-deep hover:bg-gold-deep'
                  : 'border-gold-bright/60 bg-ivory/10 text-ivory backdrop-blur-md hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-forest-deep'
              }`}
            >
              Book Appointment
            </button>

            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className={`grid h-11 w-11 shrink-0 place-items-center rounded border transition-colors lg:hidden ${
                isScrolled
                  ? 'border-forest/20 text-forest-rich hover:border-gold-deep'
                  : 'border-ivory/30 text-ivory hover:border-gold-bright'
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            id="mobile-navigation-drawer"
            className="fixed inset-0 z-[300]"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={() => setDrawerOpen(false)}
              className="absolute inset-0 bg-[#0A1611]/70 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-0 right-0 flex h-full w-[min(390px,88vw)] flex-col justify-between overflow-y-auto border-l border-gold/40 bg-forest-deep p-6 text-ivory shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-ivory/15 pb-5">
                  <BrandLogo tone="light" compact />
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      toggleBtnRef.current?.focus();
                    }}
                    aria-label="Close navigation menu"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold-pale"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav className="my-6 flex flex-col gap-1" aria-label="Mobile Menu Links">
                  {NAV_ITEMS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setDrawerOpen(false)}
                      className={({ isActive }) =>
                        `flex items-baseline gap-3.5 border-b border-ivory/10 py-3 font-serif text-[1.4rem] transition-all ${
                          isActive ? 'pl-2 text-gold-pale' : 'text-ivory hover:pl-2 hover:text-gold-pale'
                        }`
                      }
                    >
                      <span className="font-sans text-[0.72rem] tracking-[0.16em] text-gold-bright">
                        {item.num}
                      </span>
                      <span>{item.mobileLabel}</span>
                    </NavLink>
                  ))}
                </nav>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleBookClick}
                  className="btn-luxury btn-gold w-full"
                >
                  Book Private Consultation
                </button>
                <div className="mt-4 flex flex-col gap-1 text-sm text-ivory/75">
                  <a
                    href={CLINIC_CONFIG.phoneHref}
                    className="inline-flex items-center gap-2 font-medium text-ivory transition-colors hover:text-gold-pale"
                  >
                    <Phone className="h-3.5 w-3.5 text-gold-bright" aria-hidden="true" />
                    <span>{CLINIC_CONFIG.phoneDisplay}</span>
                  </a>
                  <span className="text-xs text-ivory/65">{CLINIC_CONFIG.hoursSummary}</span>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
