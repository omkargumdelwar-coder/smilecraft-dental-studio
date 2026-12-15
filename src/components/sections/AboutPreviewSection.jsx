import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ABOUT_PILLARS, IMAGES } from '../../data/clinicData';
import { Reveal } from '../ui/Reveal';

export function AboutPreviewSection() {
  return (
    <section id="about" className="studio-section relative bg-ivory">
      <div className="studio-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-20">
          {/* Asymmetric Editorial Visuals */}
          <Reveal className="relative pr-3 pb-8 sm:pr-10 sm:pb-12">
            <figure className="relative overflow-hidden rounded-tl-[96px] rounded-tr-xl rounded-br-xl rounded-bl-xl border border-gold/40 shadow-editorial sm:rounded-tl-[140px]">
              <img
                src={IMAGES.aboutLounge}
                alt="SmileCraft Dental Studio private reception lounge with warm ivory plaster and green marble desk"
                width={864}
                height={1152}
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] w-full object-cover"
              />
            </figure>

            <Reveal
              delay={120}
              as="figure"
              className="absolute right-0 bottom-0 w-[clamp(135px,42%,250px)] rounded-lg border border-forest/15 bg-ivory-elevated p-2 pb-3 shadow-editorial sm:p-2.5 sm:pb-3.5"
            >
              <img
                src={IMAGES.experienceSmile}
                alt="Confident natural healthy smile in warm sunlit boutique studio setting"
                width={840}
                height={1120}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full rounded object-cover object-top"
              />
              <figcaption className="mt-2 text-center font-serif text-xs italic text-forest-rich sm:text-[0.82rem]">
                Thoughtful Aesthetics
              </figcaption>
            </Reveal>

            <div
              aria-hidden="true"
              className="absolute top-3 left-3 grid h-14 w-14 place-items-center rounded-full border border-gold bg-forest-rich font-serif text-sm tracking-[0.14em] text-gold-pale shadow-card sm:top-6 sm:-left-4 sm:h-[68px] sm:w-[68px] sm:text-base"
            >
              <span>SC</span>
            </div>
          </Reveal>

          {/* Editorial Content */}
          <Reveal delay={100}>
            <div className="mb-4 inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold-deep">
              <span className="font-serif text-[0.9rem] italic">01</span>
              <span className="h-px w-8 bg-gold-deep opacity-65" aria-hidden="true" />
              <span>About The Studio</span>
            </div>

            <h2 className="font-serif text-[clamp(2rem,4vw,3.3rem)] font-medium leading-[1.14] tracking-[-0.015em] text-forest-rich">
              Where Advanced Dentistry Meets{' '}
              <em className="font-medium italic text-forest-soft">Gentle Care.</em>
            </h2>

            <p className="mt-5 font-serif text-[1.2rem] leading-[1.55] text-forest-rich">
              At SmileCraft Dental Studio, every smile receives unhurried attention and measured
              clinical artistry.
            </p>

            <p className="mt-3 mb-7 text-[0.98rem] leading-[1.8] text-ink-muted">
              Inspired by the calm serenity of private luxury clinics, we reimagine routine and
              cosmetic dentistry as a composed, transparent experience. From your initial
              conversation to every tailored treatment plan, comfort and clarity guide every step.
            </p>

            <ul className="mb-8 grid grid-cols-1 gap-x-7 gap-y-5 border-y border-forest/15 py-6 sm:grid-cols-2">
              {ABOUT_PILLARS.map((pillar) => (
                <li key={pillar.title} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-[7px] w-[7px] shrink-0 rounded-full bg-gold"
                  />
                  <div>
                    <strong className="block text-[0.92rem] font-semibold text-forest-rich">
                      {pillar.title}
                    </strong>
                    <span className="mt-0.5 block text-[0.84rem] leading-[1.55] text-ink-muted">
                      {pillar.description}
                    </span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-5 sm:gap-7">
              <Link to="/about" className="btn-luxury btn-forest w-full sm:w-auto">
                <span>Our Studio Story</span>
              </Link>
              <Link
                to="/doctors"
                className="inline-flex items-center gap-2 border-b border-gold/60 pb-0.5 text-[0.84rem] font-semibold uppercase tracking-[0.08em] text-forest-rich transition-colors hover:border-gold-deep hover:text-gold-deep"
              >
                <span>Meet Our Specialists</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
