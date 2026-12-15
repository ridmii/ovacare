import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  elevated?: boolean;
  onClick?: () => void;
}

export function GlassCard({
  children,
  className = '',
  hover = false,
  glow = false,
  elevated = false,
  onClick,
}: GlassCardProps) {
  return (
    <motion.div
      className={`
        relative overflow-hidden rounded-2xl border border-[#302B43] shadow-ovacare-card transition-colors duration-200
        ${elevated ? 'bg-[#242037]' : 'bg-[#1C192B]'}
        ${glow ? 'ring-1 ring-[#908BFA]/25' : ''}
        ${hover ? 'hover:border-[#908BFA]/45' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      whileHover={
        hover
          ? {
              y: -3,
              boxShadow:
                '0 20px 36px -12px rgba(0, 0, 0, 0.55), 0 0 24px -8px rgba(144, 139, 250, 0.22)',
            }
          : undefined
      }
      transition={{ duration: 0.2, ease: 'easeOut' }}
      onClick={onClick}
    >
      {glow && (
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at top right, rgba(144, 139, 250, 0.08), transparent 55%), radial-gradient(circle at bottom left, rgba(241, 139, 175, 0.06), transparent 55%)',
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
