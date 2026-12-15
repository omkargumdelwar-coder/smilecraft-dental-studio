import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export function PageHero({
  eyebrow,
  title,
  emphasis,
  subtitle,
  breadcrumbs = [],
  actions = null
}) {
  return (
    <section className="relative overflow-hidden border-b border-gold/25 bg-forest-deep pt-28 pb-16 text-ivory sm:pt-36 sm:pb-20">
      {/* Subtle architectural radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 82% 18%, rgba(194, 158, 94, 0.16) 0%, rgba(19, 42, 33, 0.35) 45%, rgba(13, 30, 23, 0.95) 85%)'
        }}
      />

      <div className="studio-container relative z-10">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.16em] text-ivory/65">
            <Link to="/" className="transition-colors hover:text-gold-pale">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.label}>
                <ChevronRight className="h-3.5 w-3.5 text-gold/70" aria-hidden="true" />
                {crumb.to && idx < breadcrumbs.length - 1 ? (
                  <Link to={crumb.to} className="transition-colors hover:text-gold-pale">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-gold-pale">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="mb-4 inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold-bright">
            <span className="h-px w-8 bg-gold-bright" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>

          <h1 className="font-serif text-[clamp(2.3rem,5vw,4rem)] font-medium leading-[1.1] tracking-[-0.015em] text-ivory">
            {title}{' '}
            {emphasis && <em className="font-normal italic text-gold-pale">{emphasis}</em>}
          </h1>

          {subtitle && (
            <p className="mt-5 max-w-2xl text-[1.03rem] leading-[1.75] text-ivory/80">
              {subtitle}
            </p>
          )}

          {actions && <div className="mt-8 flex flex-wrap items-center gap-4">{actions}</div>}
        </motion.div>
      </div>
    </section>
  );
}
