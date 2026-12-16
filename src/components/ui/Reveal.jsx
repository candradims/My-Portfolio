'use client';

import { memo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MOTION_EASE } from '@/constants/layout';

function RevealBase({ children, className = '', delay = 0, y = 20, immediate = false }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay, ease: MOTION_EASE }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: MOTION_EASE }}
    >
      {children}
    </motion.div>
  );
}

export const Reveal = memo(RevealBase);
