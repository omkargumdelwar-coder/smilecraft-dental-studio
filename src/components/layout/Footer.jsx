import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Copy, Instagram, Facebook, Mail, MessageCircle } from 'lucide-react';
import { BrandLogo } from '../ui/BrandLogo';
import { CLINIC_CONFIG, buildWhatsAppUrl } from '../../data/clinicData';
import { useStudio } from '../../context/StudioContext';

export function Footer() {
  const { showToast } = useStudio();

  const defaultWaUrl = buildWhatsAppUrl(
    'Hello Ainchwar Dental Clinic, I would like to enquire about a private dental consultation.'
  );

  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied to clipboard`);
    } catch {
      showToast(`${label}: ${text}`);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-gold/35 bg-forest-deep pt-16 pb-24 text-ink-dark sm:pt-20 sm:pb-10">
      <div className="studio-container">
        <div className="grid grid-cols-1 gap-10 border-b border-ivory/15 pb-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.75fr_1fr_1.25fr]">
          {/* Brand Column */}
          <div>
            <Link to="/" aria-label="Ainchwar Dental Clinic Home" className="inline-block">
              <BrandLogo tone="light" />
            </Link>
            <p className="mt-4 mb-6 max-w-[300px] text-[0.92rem] leading-[1.75] text-ivory/75">
              {CLINIC_CONFIG.tagline}
            </p>
            <div className="flex items-center gap-2.5" aria-label="Social and Direct Links">
              <a
                href={CLINIC_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ainchwar Dental Clinic Instagram"
                className="grid h-10 w-10 place-items-center rounded-full border border-ivory/25 text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-forest-deep"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={CLINIC_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ainchwar Dental Clinic Facebook"
                className="grid h-10 w-10 place-items-center rounded-full border border-ivory/25 text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-forest-deep"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={defaultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Ainchwar Dental Clinic on WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-full border border-ivory/25 text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-forest-deep"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${CLINIC_CONFIG.email}`}
                aria-label="Email Ainchwar Dental Clinic"
                className="grid h-10 w-10 place-items-center rounded-full border border-ivory/25 text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-forest-deep"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="mb-5 font-serif text-[1.12rem] font-medium text-gold-pale">
              Navigation
            </h4>
            <ul className="flex flex-col gap-2.5 text-[0.9rem] text-ivory/75">
              <li>
                <Link to="/" className="inline-block transition-all hover:pl-1 hover:text-gold-pale">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="inline-block transition-all hover:pl-1 hover:text-gold-pale">
                  About Studio
                </Link>
              </li>
              <li>
                <Link to="/treatments" className="inline-block transition-all hover:pl-1 hover:text-gold-pale">
                  Bespoke Treatments
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="inline-block transition-all hover:pl-1 hover:text-gold-pale">
                  Our Specialists
                </Link>
              </li>
              <li>
                <Link to="/experience" className="inline-block transition-all hover:pl-1 hover:text-gold-pale">
                  Patient Experience
                </Link>
              </li>
              <li>
                <Link to="/contact" className="inline-block transition-all hover:pl-1 hover:text-gold-pale">
                  Reservations &amp; Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hours Column */}
          <div>
            <h4 className="mb-5 font-serif text-[1.12rem] font-medium text-gold-pale">
              Contact &amp; Hours
            </h4>
            <ul className="flex flex-col gap-3.5 text-[0.9rem] text-ivory/80">
              <li className="flex flex-col gap-0.5">
                <span className="text-[0.68rem] uppercase tracking-[0.16em] text-gold-bright">
                  Concierge Phone
                </span>
                <div className="flex items-center gap-2">
                  <a href={CLINIC_CONFIG.phoneHref} className="text-ivory transition-colors hover:text-gold-pale">
                    {CLINIC_CONFIG.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(CLINIC_CONFIG.phoneDisplay, 'Phone number')}
                    aria-label="Copy studio phone number"
                    className="rounded p-1 text-ivory/60 transition-colors hover:text-gold-pale"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </li>

              <li className="flex flex-col gap-0.5">
                <span className="text-[0.68rem] uppercase tracking-[0.16em] text-gold-bright">
                  Studio Email
                </span>
                <a
                  href={`mailto:${CLINIC_CONFIG.email}`}
                  className="break-all text-ivory transition-colors hover:text-gold-pale"
                >
                  {CLINIC_CONFIG.email}
                </a>
              </li>

              <li className="flex flex-col gap-0.5">
                <span className="text-[0.68rem] uppercase tracking-[0.16em] text-gold-bright">
                  Address
                </span>
                <div className="flex items-start gap-2">
                  <span>{CLINIC_CONFIG.addressFull}</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(CLINIC_CONFIG.addressFull, 'Studio address')}
                    aria-label="Copy studio address"
                    className="mt-0.5 shrink-0 rounded p-1 text-ivory/60 transition-colors hover:text-gold-pale"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </li>

              <li className="flex flex-col gap-0.5">
                <span className="text-[0.68rem] uppercase tracking-[0.16em] text-gold-bright">
                  Opening Hours
                </span>
                <span>Mon – Sat: 10:00 AM – 8:00 PM</span>
                <span className="text-xs text-ivory/60">Sunday: Closed (Emergency on Request)</span>
              </li>
            </ul>
          </div>

          {/* Embedded Google Map */}
          <div>
            <h4 className="mb-5 font-serif text-[1.12rem] font-medium text-gold-pale">
              Find The Studio
            </h4>
            <div className="h-[190px] overflow-hidden rounded-lg border border-gold/40 bg-forest-rich">
              <iframe
                title="Ainchwar Dental Clinic Location Map — Civil Lines, Nagpur"
                src={CLINIC_CONFIG.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale-[20%] contrast-[1.03] transition-[filter] duration-300 hover:grayscale-0"
              />
            </div>
            <a
              href={CLINIC_CONFIG.mapExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3.5 inline-flex items-center gap-1.5 text-[0.76rem] font-semibold uppercase tracking-[0.12em] text-gold-pale transition-colors hover:text-ivory"
            >
              <span>Open in Google Maps</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center text-[0.83rem] text-ivory/65 sm:flex-row sm:text-left">
          <p>&copy; {new Date().getFullYear()} Ainchwar Dental Clinic. All rights reserved.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-gold-pale transition-colors hover:text-ivory"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
