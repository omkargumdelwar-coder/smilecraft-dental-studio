import React from 'react';
import { motion } from 'framer-motion';

export function Reveal({
  children,
  delay = 0,
  y = 22,
  className = '',
  as = 'div'
}) {
  const Component = motion[as] || motion.div;

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.04 }}
      transition={{
        duration: 0.72,
        delay: delay / 1000,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
