import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send
} from 'lucide-react';
import { CLINIC_CONFIG, buildWhatsAppUrl } from '../data/clinicData';
import { PageHero } from '../components/ui/PageHero';
import { BookingSection } from '../components/sections/BookingSection';
import { Reveal } from '../components/ui/Reveal';
import { useStudio } from '../context/StudioContext';

export function ContactPage() {
  const { showToast } = useStudio();

  const [inquiry, setInquiry] = useState({
    name: '',
    email: '',
    topic: 'Treatment Estimate & Timeline',
    message: ''
  });
  const [inquiryErrors, setInquiryErrors] = useState({});
  const [inquiryLoading, setInquiryLoading] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);

  const handleCopy = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(`${label} copied`);
    } catch {
      showToast(`${label}: ${value}`);
    }
  };

  const validateInquiry = (data) => {
    const errs = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      errs.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailPattern.test(data.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      errs.message = 'Please include at least 10 characters describing your inquiry.';
    }
    return errs;
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (inquiryLoading) return;

    const errs = validateInquiry(inquiry);
    setInquiryErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setInquiryLoading(true);
    window.setTimeout(() => {
      setInquiryLoading(false);
      setInquirySent(true);
      showToast('Inquiry received by studio concierge');
    }, 650);
  };

  const whatsappDirect = buildWhatsAppUrl(
    'Hello Ainchwar Dental Clinic, I have an enquiry and would like to speak with the concierge desk.'
  );

  return (
    <>
      <PageHero
        eyebrow="Location & Concierge"
        title="Visit Our Civil Lines"
        emphasis="Sanctuary."
        subtitle="Book a private consultation online, message our WhatsApp studio concierge directly, or send a detailed clinical question to our team."
        breadcrumbs={[{ label: 'Contact & Reservations' }]}
      />

      {/* Quick Direct Channels */}
      <section className="border-b border-forest/15 bg-beige py-12">
        <div className="studio-container grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal className="flex flex-col justify-between rounded-xl border border-forest/15 bg-ivory-elevated p-6">
            <div>
              <Phone className="h-5 w-5 text-gold-deep" aria-hidden="true" />
              <h2 className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold-deep">
                Phone Concierge
              </h2>
              <a
                href={CLINIC_CONFIG.phoneHref}
                className="mt-1 block font-serif text-xl font-medium text-forest-rich hover:text-gold-deep"
              >
                {CLINIC_CONFIG.phoneDisplay}
              </a>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(CLINIC_CONFIG.phoneDisplay, 'Phone number')}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted hover:text-forest-rich"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy Number</span>
            </button>
          </Reveal>

          <Reveal delay={60} className="flex flex-col justify-between rounded-xl border border-forest/15 bg-ivory-elevated p-6">
            <div>
              <MessageCircle className="h-5 w-5 text-gold-deep" aria-hidden="true" />
              <h2 className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold-deep">
                WhatsApp Desk
              </h2>
              <p className="mt-1 font-serif text-xl font-medium text-forest-rich">
                Instant Concierge
              </p>
            </div>
            <a
              href={whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-forest-rich hover:text-gold-deep"
            >
              <span>Message Now</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </Reveal>

          <Reveal delay={120} className="flex flex-col justify-between rounded-xl border border-forest/15 bg-ivory-elevated p-6">
            <div>
              <MapPin className="h-5 w-5 text-gold-deep" aria-hidden="true" />
              <h2 className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold-deep">
                Studio Address
              </h2>
              <p className="mt-1 text-sm font-medium leading-relaxed text-forest-rich">
                {CLINIC_CONFIG.addressFull}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(CLINIC_CONFIG.addressFull, 'Studio address')}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted hover:text-forest-rich"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy Address</span>
            </button>
          </Reveal>

          <Reveal delay={180} className="flex flex-col justify-between rounded-xl border border-forest/15 bg-ivory-elevated p-6">
            <div>
              <Clock className="h-5 w-5 text-gold-deep" aria-hidden="true" />
              <h2 className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold-deep">
                Studio Hours
              </h2>
              <p className="mt-1 font-serif text-lg font-medium text-forest-rich">
                Mon – Sat: 10 AM – 8 PM
              </p>
              <p className="mt-1 text-xs text-ink-muted">Sunday: Emergency on Request</p>
            </div>
            <a
              href={`mailto:${CLINIC_CONFIG.email}`}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-forest-rich hover:text-gold-deep"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email Studio</span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* Primary Appointment Booking Portal */}
      <BookingSection sectionNumber="01" />

      {/* General Inquiry Form + Full Interactive Map */}
      <section className="studio-section border-t border-forest/15 bg-beige">
        <div className="studio-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* General Email/Question Inquiry Form */}
            <Reveal className="rounded-2xl border border-forest/15 bg-ivory-elevated p-7 shadow-card sm:p-10">
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                General Concierge Desk
              </span>
              <h2 className="mt-2 font-serif text-2xl font-medium text-forest-rich sm:text-3xl">
                Send a Written <em className="italic text-forest-soft">Inquiry</em>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Ideal for second-opinion radiograph reviews, out-of-town scheduling, or detailed
                questions prior to booking.
              </p>

              <AnimatePresence mode="wait">
                {!inquirySent ? (
                  <motion.form
                    key="inquiry-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleInquirySubmit}
                    noValidate
                    className="mt-6 space-y-4"
                  >
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="mb-1 block text-xs font-semibold uppercase tracking-[0.09em] text-forest-rich"
                      >
                        Your Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={inquiry.name}
                        onChange={(e) => {
                          setInquiry((p) => ({ ...p, name: e.target.value }));
                          if (inquiryErrors.name) {
                            setInquiryErrors((p) => ({ ...p, name: '' }));
                          }
                        }}
                        placeholder="Full name"
                        aria-invalid={inquiryErrors.name ? 'true' : undefined}
                        className={`min-h-[46px] w-full rounded border px-3.5 py-2 text-base focus:outline-none focus:ring-2 focus:ring-gold/30 ${
                          inquiryErrors.name
                            ? 'border-[#9e2a2b] bg-[#fff9f9]'
                            : 'border-forest/15 bg-ivory focus:border-gold-deep focus:bg-white'
                        }`}
                      />
                      {inquiryErrors.name && (
                        <span role="alert" className="mt-1 block text-xs text-[#9e2a2b]">
                          {inquiryErrors.name}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inquiry-email"
                          className="mb-1 block text-xs font-semibold uppercase tracking-[0.09em] text-forest-rich"
                        >
                          Email Address *
                        </label>
                        <input
                          id="inquiry-email"
                          type="email"
                          value={inquiry.email}
                          onChange={(e) => {
                            setInquiry((p) => ({ ...p, email: e.target.value }));
                            if (inquiryErrors.email) {
                              setInquiryErrors((p) => ({ ...p, email: '' }));
                            }
                          }}
                          placeholder="you@example.com"
                          aria-invalid={inquiryErrors.email ? 'true' : undefined}
                          className={`min-h-[46px] w-full rounded border px-3.5 py-2 text-base focus:outline-none focus:ring-2 focus:ring-gold/30 ${
                            inquiryErrors.email
                              ? 'border-[#9e2a2b] bg-[#fff9f9]'
                              : 'border-forest/15 bg-ivory focus:border-gold-deep focus:bg-white'
                          }`}
                        />
                        {inquiryErrors.email && (
                          <span role="alert" className="mt-1 block text-xs text-[#9e2a2b]">
                            {inquiryErrors.email}
                          </span>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-topic"
                          className="mb-1 block text-xs font-semibold uppercase tracking-[0.09em] text-forest-rich"
                        >
                          Topic
                        </label>
                        <select
                          id="inquiry-topic"
                          value={inquiry.topic}
                          onChange={(e) => setInquiry((p) => ({ ...p, topic: e.target.value }))}
                          className="min-h-[46px] w-full rounded border border-forest/15 bg-ivory px-3.5 py-2 text-base focus:border-gold-deep focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30"
                        >
                          <option value="Treatment Estimate & Timeline">
                            Treatment Estimate &amp; Timeline
                          </option>
                          <option value="Second Opinion Review">Second Opinion Review</option>
                          <option value="Out-of-Town Visit Planning">
                            Out-of-Town Visit Planning
                          </option>
                          <option value="General Studio Question">General Studio Question</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-message"
                        className="mb-1 block text-xs font-semibold uppercase tracking-[0.09em] text-forest-rich"
                      >
                        Your Message *
                      </label>
                      <textarea
                        id="inquiry-message"
                        rows={4}
                        value={inquiry.message}
                        onChange={(e) => {
                          setInquiry((p) => ({ ...p, message: e.target.value }));
                          if (inquiryErrors.message) {
                            setInquiryErrors((p) => ({ ...p, message: '' }));
                          }
                        }}
                        placeholder="Share how our clinical team can help..."
                        aria-invalid={inquiryErrors.message ? 'true' : undefined}
                        className={`w-full resize-y rounded border px-3.5 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-gold/30 ${
                          inquiryErrors.message
                            ? 'border-[#9e2a2b] bg-[#fff9f9]'
                            : 'border-forest/15 bg-ivory focus:border-gold-deep focus:bg-white'
                        }`}
                      />
                      {inquiryErrors.message && (
                        <span role="alert" className="mt-1 block text-xs text-[#9e2a2b]">
                          {inquiryErrors.message}
                        </span>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={inquiryLoading}
                      className="btn-luxury btn-forest w-full"
                    >
                      {inquiryLoading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Sending Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>Send Inquiry to Concierge</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="inquiry-success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 rounded-xl border border-gold/40 bg-ivory p-6"
                  >
                    <CheckCircle2 className="h-8 w-8 text-forest-rich" aria-hidden="true" />
                    <h3 className="mt-3 font-serif text-2xl font-medium text-forest-rich">
                      Inquiry Logged, {inquiry.name}.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      Thank you for writing regarding <strong>{inquiry.topic}</strong>. Our studio
                      team will respond to <strong>{inquiry.email}</strong> within one business day,
                      or you can accelerate via WhatsApp below.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Ainchwar Dental Clinic Concierge,\nTopic: ${inquiry.topic}\nName: ${inquiry.name}\nEmail: ${inquiry.email}\n\n${inquiry.message}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-luxury btn-forest"
                      >
                        <span>Send via WhatsApp Too</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setInquirySent(false);
                          setInquiry({
                            name: '',
                            email: '',
                            topic: 'Treatment Estimate & Timeline',
                            message: ''
                          });
                        }}
                        className="btn-luxury btn-outline-dark"
                      >
                        Send Another Note
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>

            {/* Studio Location Map */}
            <Reveal delay={100} className="flex flex-col justify-between rounded-2xl border border-gold/35 bg-forest-deep p-7 text-ivory sm:p-10">
              <div>
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-bright">
                  Directions &amp; Arrival
                </span>
                <h2 className="mt-2 font-serif text-2xl font-medium text-ivory sm:text-3xl">
                  Civil Lines, <em className="italic text-gold-pale">Nagpur</em>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ivory/80">
                  Complimentary patient valet parking is available right at Heritage Palm Avenue.
                </p>
              </div>

              <div className="my-6 h-[290px] overflow-hidden rounded-xl border border-gold/40 bg-forest-rich sm:h-[340px]">
                <iframe
                  title="Ainchwar Dental Clinic Interactive Directions Map"
                  src={CLINIC_CONFIG.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>

              <a
                href={CLINIC_CONFIG.mapExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury btn-gold-outline w-full sm:w-auto"
              >
                <span>Open Directions in Google Maps</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
