import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Copy,
  Loader2,
  MapPin,
  Phone,
  RotateCcw
} from 'lucide-react';
import { CLINIC_CONFIG, DOCTORS, SERVICES, buildWhatsAppUrl } from '../../data/clinicData';
import { useStudio } from '../../context/StudioContext';
import { Reveal } from '../ui/Reveal';

const TIME_WINDOWS = [
  'Morning (10:00 AM – 1:00 PM)',
  'Afternoon (1:00 PM – 4:30 PM)',
  'Evening (4:30 PM – 8:00 PM)'
];

function getLocalTodayIso() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatReadableDate(isoDate) {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !n)) return isoDate;
  const [y, m, d] = parts;
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

export function BookingSection({ id = 'appointment', sectionNumber = '07' }) {
  const { bookingPreset, showToast } = useStudio();
  const todayIso = getLocalTodayIso();
  const confirmationRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    doctor: 'Any Available Specialist',
    date: '',
    timeWindow: TIME_WINDOWS[0],
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState(null);

  // Sync service/doctor/note pre-selections from any CTA across the website
  useEffect(() => {
    if (!bookingPreset.triggerId) return;
    setSubmittedRecord(null);
    setFormData((prev) => ({
      ...prev,
      service: bookingPreset.service || prev.service,
      doctor: bookingPreset.doctor || prev.doctor,
      message:
        bookingPreset.note && !prev.message.trim() ? bookingPreset.note : prev.message
    }));
    if (bookingPreset.service) {
      setErrors((prev) => ({ ...prev, service: '' }));
    }
  }, [bookingPreset]);

  const conciergeWaUrl = buildWhatsAppUrl(
    'Hello SmileCraft Dental Studio, I would like to enquire about a private dental consultation.'
  );

  const validateField = (key, value) => {
    if (key === 'name') {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Please enter at least 2 characters.';
      return '';
    }
    if (key === 'phone') {
      const trimmed = value.trim();
      const digits = trimmed.replace(/\D/g, '');
      if (!trimmed) return 'Please provide a contact phone number.';
      if (digits.length < 7 || digits.length > 15) {
        return 'Enter a valid phone number (7–15 digits).';
      }
      return '';
    }
    if (key === 'service') {
      if (!value) return 'Please select a dental service.';
      return '';
    }
    if (key === 'date') {
      if (!value) return 'Please choose a preferred date.';
      if (value < todayIso) return 'Please select today or a future date.';
      return '';
    }
    return '';
  };

  const handleFieldChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: validateField(key, value) }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors = {
      name: validateField('name', formData.name),
      phone: validateField('phone', formData.phone),
      service: validateField('service', formData.service),
      date: validateField('date', formData.date)
    };

    setErrors(nextErrors);

    const firstInvalidKey = Object.keys(nextErrors).find((k) => Boolean(nextErrors[k]));
    if (firstInvalidKey) {
      const el = document.getElementById(`booking-${firstInvalidKey}`);
      if (el) el.focus();
      return;
    }

    setIsSubmitting(true);

    // Simulated async concierge formatting with loading feedback
    window.setTimeout(() => {
      const cleanName = formData.name.trim();
      const cleanPhone = formData.phone.trim();
      const cleanMessage = formData.message.trim();
      const readableDate = formatReadableDate(formData.date);
      const refCode = `SC-${String(Date.now()).slice(-4)}`;

      const whatsappBody = [
        'Hello SmileCraft Dental Studio!',
        '',
        `Appointment Request (${refCode})`,
        `Name: ${cleanName}`,
        `Phone: ${cleanPhone}`,
        `Service: ${formData.service}`,
        `Preferred Specialist: ${formData.doctor}`,
        `Preferred Date: ${readableDate} (${formData.date})`,
        `Preferred Window: ${formData.timeWindow}`,
        `Message: ${cleanMessage || 'None provided'}`
      ].join('\n');

      const whatsappUrl = buildWhatsAppUrl(whatsappBody);

      setSubmittedRecord({
        refCode,
        name: cleanName,
        phone: cleanPhone,
        service: formData.service,
        doctor: formData.doctor,
        dateIso: formData.date,
        readableDate,
        timeWindow: formData.timeWindow,
        message: cleanMessage,
        whatsappUrl,
        summaryText: whatsappBody
      });

      setIsSubmitting(false);
      showToast('Consultation request prepared for WhatsApp Concierge');

      window.setTimeout(() => {
        confirmationRef.current?.focus();
      }, 60);

      try {
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      } catch {
        // Fallback link remains prominently accessible inside confirmation receipt
      }
    }, 650);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      service: '',
      doctor: 'Any Available Specialist',
      date: '',
      timeWindow: TIME_WINDOWS[0],
      message: ''
    });
    setErrors({});
    setSubmittedRecord(null);
    window.setTimeout(() => {
      document.getElementById('booking-name')?.focus();
    }, 60);
  };

  const handleCopySummary = async () => {
    if (!submittedRecord) return;
    try {
      await navigator.clipboard.writeText(submittedRecord.summaryText);
      showToast('Appointment summary copied');
    } catch {
      showToast(`Reference ${submittedRecord.refCode} ready`);
    }
  };

  return (
    <section className="studio-section bg-ivory" id={id}>
      <div className="studio-container">
        <Reveal className="grid grid-cols-1 overflow-hidden rounded-2xl border border-forest/15 bg-ivory-elevated shadow-editorial lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left Deep Forest Concierge Panel */}
          <aside className="flex flex-col justify-between gap-7 border-b border-gold/35 bg-forest-rich p-6 text-ink-dark sm:p-10 lg:border-r lg:border-b-0 lg:p-12">
            <div>
              <div className="mb-4 inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold-bright">
                <span className="font-serif text-[0.9rem] italic">{sectionNumber}</span>
                <span className="h-px w-8 bg-gold-bright opacity-70" aria-hidden="true" />
                <span>Private Reservations</span>
              </div>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.15] text-ivory">
                Let&rsquo;s Take Care of{' '}
                <em className="font-normal italic text-gold-pale">Your Smile.</em>
              </h2>
              <p className="mt-4 text-[0.96rem] leading-[1.75] text-ivory/80">
                Have a clinical question or wish to arrange a private consultation? Share your
                preferred date and treatment interest — our studio concierge responds directly via
                WhatsApp or phone.
              </p>
            </div>

            <div className="flex flex-col gap-5 border-y border-ivory/15 py-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-bright" aria-hidden="true" />
                <div>
                  <strong className="block text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold-pale">
                    Studio Location
                  </strong>
                  <span className="text-[0.92rem] text-ivory">
                    {CLINIC_CONFIG.addressFull}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-bright" aria-hidden="true" />
                <div>
                  <strong className="block text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold-pale">
                    Concierge Phone
                  </strong>
                  <a
                    href={CLINIC_CONFIG.phoneHref}
                    className="text-[0.92rem] text-ivory transition-colors hover:text-gold-pale"
                  >
                    {CLINIC_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-bright" aria-hidden="true" />
                <div>
                  <strong className="block text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold-pale">
                    Clinic Hours
                  </strong>
                  <span className="text-[0.92rem] text-ivory">
                    Monday – Saturday · 10:00 AM – 8:00 PM
                  </span>
                </div>
              </div>
            </div>

            <a
              href={conciergeWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury btn-gold-outline w-full sm:w-auto"
            >
              <span>Chat on WhatsApp Concierge</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </aside>

          {/* Right Form or Inline Confirmation */}
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
            <AnimatePresence mode="wait">
              {!submittedRecord ? (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <div className="mb-7">
                    <h3 className="font-serif text-[1.65rem] font-medium text-forest-rich sm:text-[1.85rem]">
                      Request a Private Appointment
                    </h3>
                    <p className="mt-1 text-[0.92rem] text-ink-muted">
                      Complete your details below to prepare your WhatsApp consultation request.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="booking-name"
                        className="text-[0.75rem] font-semibold uppercase tracking-[0.09em] text-forest-rich"
                      >
                        Full Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="booking-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={errors.name ? 'true' : undefined}
                        aria-describedby="booking-name-error"
                        className={`min-h-[48px] w-full rounded border px-3.5 py-2.5 text-base text-ink transition-all focus:outline-none focus:ring-2 focus:ring-gold/30 ${
                          errors.name
                            ? 'border-[#9e2a2b] bg-[#fff9f9]'
                            : 'border-forest/15 bg-ivory focus:border-gold-deep focus:bg-white'
                        }`}
                      />
                      <span
                        id="booking-name-error"
                        role="alert"
                        className="min-h-[1.15em] text-xs font-medium text-[#9e2a2b]"
                      >
                        {errors.name || ''}
                      </span>
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="booking-phone"
                        className="text-[0.75rem] font-semibold uppercase tracking-[0.09em] text-forest-rich"
                      >
                        Phone Number <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        aria-invalid={errors.phone ? 'true' : undefined}
                        aria-describedby="booking-phone-error"
                        className={`min-h-[48px] w-full rounded border px-3.5 py-2.5 text-base text-ink transition-all focus:outline-none focus:ring-2 focus:ring-gold/30 ${
                          errors.phone
                            ? 'border-[#9e2a2b] bg-[#fff9f9]'
                            : 'border-forest/15 bg-ivory focus:border-gold-deep focus:bg-white'
                        }`}
                      />
                      <span
                        id="booking-phone-error"
                        role="alert"
                        className="min-h-[1.15em] text-xs font-medium text-[#9e2a2b]"
                      >
                        {errors.phone || ''}
                      </span>
                    </div>

                    {/* Dental Service */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="booking-service"
                        className="text-[0.75rem] font-semibold uppercase tracking-[0.09em] text-forest-rich"
                      >
                        Dental Service <span aria-hidden="true">*</span>
                      </label>
                      <select
                        id="booking-service"
                        name="service"
                        value={formData.service}
                        onChange={(e) => handleFieldChange('service', e.target.value)}
                        aria-invalid={errors.service ? 'true' : undefined}
                        aria-describedby="booking-service-error"
                        className={`min-h-[48px] w-full rounded border px-3.5 py-2.5 text-base text-ink transition-all focus:outline-none focus:ring-2 focus:ring-gold/30 ${
                          errors.service
                            ? 'border-[#9e2a2b] bg-[#fff9f9]'
                            : 'border-forest/15 bg-ivory focus:border-gold-deep focus:bg-white'
                        }`}
                      >
                        <option value="">Choose a treatment</option>
                        {SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.title}>
                            {svc.title}
                          </option>
                        ))}
                        <option value="General Dentistry">General Dentistry</option>
                        <option value="Other">Other</option>
                      </select>
                      <span
                        id="booking-service-error"
                        role="alert"
                        className="min-h-[1.15em] text-xs font-medium text-[#9e2a2b]"
                      >
                        {errors.service || ''}
                      </span>
                    </div>

                    {/* Preferred Date */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="booking-date"
                        className="text-[0.75rem] font-semibold uppercase tracking-[0.09em] text-forest-rich"
                      >
                        Preferred Date <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="booking-date"
                        name="date"
                        type="date"
                        min={todayIso}
                        value={formData.date}
                        onChange={(e) => handleFieldChange('date', e.target.value)}
                        aria-invalid={errors.date ? 'true' : undefined}
                        aria-describedby="booking-date-error"
                        className={`min-h-[48px] w-full rounded border px-3.5 py-2.5 text-base text-ink transition-all focus:outline-none focus:ring-2 focus:ring-gold/30 ${
                          errors.date
                            ? 'border-[#9e2a2b] bg-[#fff9f9]'
                            : 'border-forest/15 bg-ivory focus:border-gold-deep focus:bg-white'
                        }`}
                      />
                      <span
                        id="booking-date-error"
                        role="alert"
                        className="min-h-[1.15em] text-xs font-medium text-[#9e2a2b]"
                      >
                        {errors.date || ''}
                      </span>
                    </div>

                    {/* Preferred Specialist */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="booking-doctor"
                        className="text-[0.75rem] font-semibold uppercase tracking-[0.09em] text-forest-rich"
                      >
                        Specialist{' '}
                        <span className="font-normal normal-case tracking-normal text-ink-muted">
                          (Optional)
                        </span>
                      </label>
                      <select
                        id="booking-doctor"
                        name="doctor"
                        value={formData.doctor}
                        onChange={(e) => handleFieldChange('doctor', e.target.value)}
                        className="min-h-[48px] w-full rounded border border-forest/15 bg-ivory px-3.5 py-2.5 text-base text-ink transition-all focus:border-gold-deep focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30"
                      >
                        <option value="Any Available Specialist">Any Available Specialist</option>
                        {DOCTORS.map((doc) => (
                          <option key={doc.id} value={doc.name}>
                            {doc.name} — {doc.role}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Preferred Time Window */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="booking-window"
                        className="text-[0.75rem] font-semibold uppercase tracking-[0.09em] text-forest-rich"
                      >
                        Preferred Time
                      </label>
                      <select
                        id="booking-window"
                        name="timeWindow"
                        value={formData.timeWindow}
                        onChange={(e) => handleFieldChange('timeWindow', e.target.value)}
                        className="min-h-[48px] w-full rounded border border-forest/15 bg-ivory px-3.5 py-2.5 text-base text-ink transition-all focus:border-gold-deep focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30"
                      >
                        {TIME_WINDOWS.map((win) => (
                          <option key={win} value={win}>
                            {win}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5 sm:col-span-2">
                      <label
                        htmlFor="booking-message"
                        className="text-[0.75rem] font-semibold uppercase tracking-[0.09em] text-forest-rich"
                      >
                        Message{' '}
                        <span className="font-normal normal-case tracking-normal text-ink-muted">
                          (Optional)
                        </span>
                      </label>
                      <textarea
                        id="booking-message"
                        name="message"
                        rows={3}
                        placeholder="Share your goals, any tooth sensitivity, or scheduling notes..."
                        value={formData.message}
                        onChange={(e) => handleFieldChange('message', e.target.value)}
                        className="min-h-[96px] w-full resize-y rounded border border-forest/15 bg-ivory px-3.5 py-2.5 text-base text-ink transition-all focus:border-gold-deep focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30"
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-luxury btn-forest w-full"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Preparing Concierge Request...</span>
                        </>
                      ) : (
                        <>
                          <span>Request Appointment via WhatsApp</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="booking-confirmation"
                  ref={confirmationRef}
                  tabIndex={-1}
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-start gap-4 focus:outline-none"
                >
                  <div className="grid h-14 w-14 place-items-center rounded-full border border-gold bg-forest-rich text-gold-pale">
                    <Check className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
                  </div>

                  <div>
                    <span className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                      Request Prepared · Ref {submittedRecord.refCode}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-medium text-forest-rich sm:text-3xl">
                      Thank you, {submittedRecord.name}.
                    </h3>
                  </div>

                  <p className="text-[0.94rem] leading-relaxed text-ink-muted">
                    Your consultation inquiry has been formatted for our WhatsApp studio concierge.
                    If WhatsApp did not launch in a new tab automatically, continue directly below.
                  </p>

                  <dl className="grid w-full grid-cols-1 gap-4 rounded-xl border border-forest/15 bg-ivory p-5 sm:grid-cols-2">
                    <div>
                      <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        Phone
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-forest-rich">
                        {submittedRecord.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        Treatment
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-forest-rich">
                        {submittedRecord.service}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        Specialist
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-forest-rich">
                        {submittedRecord.doctor}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        Preferred Date &amp; Window
                      </dt>
                      <dd className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-forest-rich">
                        <Calendar className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                        <span>{submittedRecord.readableDate}</span>
                      </dd>
                      <span className="mt-0.5 block text-xs text-ink-muted">
                        {submittedRecord.timeWindow}
                      </span>
                    </div>
                    {submittedRecord.message && (
                      <div className="sm:col-span-2">
                        <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                          Notes
                        </dt>
                        <dd className="mt-0.5 text-sm font-medium text-forest-rich">
                          {submittedRecord.message}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-2 flex w-full flex-wrap gap-3">
                    <a
                      href={submittedRecord.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-luxury btn-forest flex-1 sm:flex-none"
                    >
                      <span>Open Request in WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="btn-luxury btn-outline-dark"
                    >
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Summary</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="btn-luxury btn-outline-dark"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Edit or Submit Another</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
