import React from 'react';
import { Reveal } from './Reveal';

export function SectionHeader({
  number,
  eyebrow,
  title,
  emphasis,
  lead,
  align = 'left',
  theme = 'light',
  split = false,
  className = ''
}) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  const eyebrowColor = isDark ? 'text-gold-bright' : 'text-gold-deep';
  const titleColor = isDark ? 'text-ink-dark' : 'text-forest-rich';
  const emColor = isDark ? 'text-gold-pale' : 'text-forest-soft';
  const leadColor = isDark ? 'text-ivory/80' : 'text-ink-muted';

  return (
    <Reveal
      as="header"
      className={`mb-10 sm:mb-14 ${isCentered ? 'mx-auto max-w-[680px] text-center' : ''} ${className}`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em] ${eyebrowColor} ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        {number && (
          <span className="font-serif text-[0.9rem] italic tracking-[0.05em]">{number}</span>
        )}
        <span className="h-px w-8 bg-current opacity-65" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>

      {split ? (
        <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end lg:gap-10">
          <h2
            className={`font-serif text-[clamp(2rem,4vw,3.3rem)] font-medium leading-[1.14] tracking-[-0.015em] ${titleColor}`}
          >
            {title} {emphasis && <em className={`font-medium italic ${emColor}`}>{emphasis}</em>}
          </h2>
          {lead && (
            <p className={`max-w-[460px] text-[1.02rem] leading-[1.75] ${leadColor}`}>{lead}</p>
          )}
        </div>
      ) : (
        <>
          <h2
            className={`font-serif text-[clamp(2rem,4vw,3.3rem)] font-medium leading-[1.14] tracking-[-0.015em] ${titleColor}`}
          >
            {title} {emphasis && <em className={`font-medium italic ${emColor}`}>{emphasis}</em>}
          </h2>
          {lead && (
            <p className={`mt-4 text-[1.02rem] leading-[1.75] ${leadColor}`}>{lead}</p>
          )}
        </>
      )}
    </Reveal>
  );
}
