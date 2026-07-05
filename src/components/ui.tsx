import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { ShieldCheck, ChevronLeft, Info } from 'lucide-react';

/* ---------------------------------- Buttons ---------------------------------- */

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  full?: boolean;
}

export function PrimaryButton({ children, onClick, disabled, full = true }: ButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      disabled={disabled}
      className={`${full ? 'w-full' : ''} rounded-2xl bg-shield-500 px-5 py-3.5 text-[15px] font-semibold text-white shadow-sm transition-colors disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400`}
    >
      {children}
    </motion.button>
  );
}

export function SecondaryButton({ children, onClick, disabled, full = true }: ButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      disabled={disabled}
      className={`${full ? 'w-full' : ''} rounded-2xl border border-gray-200 bg-white px-5 py-3.5 text-[15px] font-semibold text-ig-ink transition-colors disabled:text-gray-400`}
    >
      {children}
    </motion.button>
  );
}

export function GhostButton({ children, onClick, disabled, full = false }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${full ? 'w-full' : ''} text-[15px] font-semibold text-shield-500`}
    >
      {children}
    </button>
  );
}

/* ---------------------------------- Header ---------------------------------- */

interface ScreenHeaderProps {
  onBack?: () => void;
  title?: string;
  onInfo?: () => void;
}

export function ScreenHeader({ onBack, title, onInfo }: ScreenHeaderProps) {
  return (
    <div className="flex items-center justify-between px-5 pt-[52px]">
      <button
        onClick={onBack}
        className={`flex h-9 w-9 items-center justify-center rounded-full ${onBack ? 'text-ig-ink' : 'text-transparent'}`}
        disabled={!onBack}
      >
        <ChevronLeft size={22} />
      </button>
      {title && <span className="text-[13px] font-semibold text-gray-600">{title}</span>}
      <button
        onClick={onInfo}
        className={`flex h-9 w-9 items-center justify-center rounded-full ${onInfo ? 'text-ig-ink' : 'text-transparent'}`}
        disabled={!onInfo}
      >
        <Info size={20} />
      </button>
    </div>
  );
}

/* ------------------------------- Shield badge -------------------------------- */

export function ShieldBadge({ size = 56 }: { size?: number }) {
  return (
    <div
      className="flex items-center justify-center rounded-full bg-shield-100"
      style={{ width: size, height: size }}
    >
      <ShieldCheck size={size * 0.52} className="text-shield-500" strokeWidth={2.2} />
    </div>
  );
}

/* ------------------------------- Progress dots -------------------------------- */

export function ProgressDots({ total, activeIndex }: { total: number; activeIndex: number }) {
  return (
    <div className="flex items-center justify-center gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <motion.div
          key={i}
          className="h-1.5 rounded-full"
          animate={{
            width: i === activeIndex ? 22 : 6,
            backgroundColor: i === activeIndex ? 'var(--color-shield-500)' : 'var(--color-gray-200)',
          }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
    </div>
  );
}

/* --------------------------------- Pill tag ----------------------------------- */

export function Pill({
  children,
  tone = 'shield',
}: {
  children: ReactNode;
  tone?: 'shield' | 'consent' | 'amber' | 'risk' | 'gray';
}) {
  const tones: Record<string, string> = {
    shield: 'bg-shield-100 text-shield-700',
    consent: 'bg-consent-100 text-consent-600',
    amber: 'bg-amber-100 text-amber-600',
    risk: 'bg-risk-100 text-risk-600',
    gray: 'bg-gray-100 text-gray-600',
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}

/* -------------------------------- IG glyph mark -------------------------------- */
/**
 * Generic camera-style app glyph — a stand-in for the Instagram mark.
 * Swap this for the licensed Instagram asset you're downloading separately;
 * this component exists so the swap is a one-line change.
 */
export function AppGlyph({ size = 28 }: { size?: number }) {
  return (
    <div
      className="flex items-center justify-center rounded-[9px]"
      style={{ width: size, height: size, background: 'var(--ig-gradient)' }}
    >
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="6" stroke="white" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4.2" stroke="white" strokeWidth="1.8" />
        <circle cx="17.3" cy="6.7" r="1.1" fill="white" />
      </svg>
    </div>
  );
}
