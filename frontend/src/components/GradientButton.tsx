import React from 'react';
import { motion } from 'framer-motion';

interface GradientButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  ariaLabel?: string;
}

export function GradientButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  ariaLabel,
}: GradientButtonProps) {
  const baseStyles =
    'relative inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#908BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12111E] disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary:
      'ovacare-gradient-bg text-[#12111E] font-bold shadow-[0_8px_24px_-6px_rgba(144,139,250,0.45)] hover:shadow-[0_12px_28px_-6px_rgba(241,139,175,0.5)] hover:brightness-105',
    secondary:
      'bg-[#242037] text-[#F4F0FA] border border-[#302B43] hover:bg-[#2C2742] hover:border-[#908BFA]/50',
    outline:
      'bg-[#1C192B]/60 border border-[#302B43] text-[#F4F0FA] hover:border-[#908BFA]/70 hover:bg-[#242037] hover:text-white',
    ghost: 'bg-transparent text-[#B8B1CC] hover:text-[#F4F0FA] hover:bg-[#242037]/60',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-2.5 text-sm sm:text-base',
    lg: 'px-7 py-3.5 text-base',
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      whileHover={!disabled ? { scale: 1.015 } : undefined}
      whileTap={!disabled ? { scale: 0.985 } : undefined}
    >
      {children}
    </motion.button>
  );
}
