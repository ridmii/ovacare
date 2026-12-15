import React from 'react';
import { motion } from 'framer-motion';

interface FloatingElementsProps {
  variant?: 'purple' | 'pink' | 'mixed';
}

export function FloatingElements({ variant = 'mixed' }: FloatingElementsProps) {
  const palettes = {
    purple: ['rgba(144, 139, 250, 0.14)', 'rgba(177, 140, 245, 0.10)', 'rgba(144, 139, 250, 0.08)'],
    pink: ['rgba(241, 139, 175, 0.13)', 'rgba(177, 140, 245, 0.10)', 'rgba(241, 139, 175, 0.08)'],
    mixed: ['rgba(144, 139, 250, 0.14)', 'rgba(241, 139, 175, 0.11)', 'rgba(177, 140, 245, 0.09)'],
  };

  const colors = palettes[variant];

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full blur-[110px]"
        style={{ background: colors[0] }}
        animate={{ y: [0, 24, 0], x: [0, 16, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-[15%] -right-28 h-[480px] w-[480px] rounded-full blur-[120px]"
        style={{ background: colors[1] }}
        animate={{ y: [0, -24, 0], x: [0, -18, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        className="absolute -bottom-32 left-[25%] h-[360px] w-[360px] rounded-full blur-[110px]"
        style={{ background: colors[2] }}
        animate={{ y: [0, 18, 0], x: [0, -16, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
      />
    </div>
  );
}
