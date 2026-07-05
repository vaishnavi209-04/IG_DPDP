import { motion } from 'framer-motion';
import { ShieldCheck, Lock } from 'lucide-react';
import { PrimaryButton } from '../components/ui';

interface ConsentSuccessScreenProps {
  onContinue: () => void;
  timestamp: string;
}

const CONFETTI_COLORS = ['#3B54D6', '#2ABB6E', '#F0A425', '#962FBF', '#D62976'];

export function ConsentSuccessScreen({ onContinue, timestamp }: ConsentSuccessScreenProps) {
  return (
    <div className="relative flex h-full flex-col items-center px-6 pt-[130px] text-center">
      {/* confetti burst */}
      <div className="pointer-events-none absolute left-1/2 top-[110px] h-0 w-0">
        {Array.from({ length: 14 }).map((_, i) => {
          const angle = (i / 14) * Math.PI * 2;
          const distance = 70 + (i % 3) * 20;
          return (
            <motion.span
              key={i}
              className="absolute h-2 w-2 rounded-sm"
              style={{ background: CONFETTI_COLORS[i % CONFETTI_COLORS.length] }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{
                x: Math.cos(angle) * distance,
                y: Math.sin(angle) * distance - 20,
                opacity: 0,
                scale: 0.4,
                rotate: 180,
              }}
              transition={{ duration: 1.1, ease: 'easeOut', delay: 0.1 }}
            />
          );
        })}
      </div>

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 14 }}
        className="flex h-20 w-20 items-center justify-center rounded-full bg-consent-100"
      >
        <ShieldCheck size={38} className="text-consent-600" strokeWidth={2.4} />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.4 }}
        className="mt-6 text-[24px] font-bold text-ig-ink"
      >
        You're all set!
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.32, duration: 0.4 }}
        className="mt-1.5 text-[14px] text-gray-600"
      >
        Parental consent verified. Welcome to Instagram!
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.42, duration: 0.4 }}
        className="mt-7 flex w-full items-center gap-3 rounded-2xl bg-shield-050 px-4 py-3.5 text-left"
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white">
          <Lock size={16} className="text-shield-500" />
        </div>
        <div>
          <p className="text-[13px] font-semibold text-shield-700">You're now in Teen Mode</p>
          <p className="text-[12px] text-shield-700/70">A safer experience, built just for you.</p>
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        className="mt-4 text-[11px] text-gray-400"
      >
        Consent recorded {timestamp} · privacy-by-design guardrails active
      </motion.p>

      <div className="mt-auto w-full pb-10">
        <PrimaryButton onClick={onContinue}>Go to Instagram</PrimaryButton>
      </div>
    </div>
  );
}
