import { motion } from 'framer-motion';
import { useState } from 'react';
import { PrimaryButton } from '../components/ui';
import { AppGlyph } from '../components/ui';

interface AgeGateScreenProps {
  age: number;
  onAgeChange: (age: number) => void;
  onContinue: () => void;
}

const AGE_OPTIONS = Array.from({ length: 14 }, (_, i) => i + 10); // 10–23

export function AgeGateScreen({ age, onAgeChange, onContinue }: AgeGateScreenProps) {
  const [checking, setChecking] = useState(false);
  const isMinor = age < 18;

  function handleContinue() {
    setChecking(true);
    window.setTimeout(() => {
      onContinue();
    }, 1000);
  }

  return (
    <div className="flex h-full flex-col px-6 pt-[92px]">
      <div className="flex justify-center">
        <AppGlyph size={36} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="mt-8"
      >
        <h1 className="text-[26px] font-bold leading-tight text-ig-ink">What's your age?</h1>
        <p className="mt-1.5 text-[14px] text-gray-600">
          This helps us personalize your experience and keep it age-appropriate.
        </p>

        <div className="mt-7 rounded-2xl border border-gray-200 bg-white px-4 py-3.5">
          <select
            value={age}
            onChange={(e) => onAgeChange(Number(e.target.value))}
            disabled={checking}
            className="w-full bg-transparent text-[17px] font-semibold text-ig-ink outline-none"
          >
            {AGE_OPTIONS.map((a) => (
              <option key={a} value={a}>
                {a} years old
              </option>
            ))}
          </select>
        </div>

        {isMinor && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.3 }}
            className="mt-4 rounded-xl bg-shield-050 px-4 py-3"
          >
            <p className="text-[13px] leading-snug text-shield-700">
              Since you're under 18, we'll need a parent or guardian to verify and approve your account under India's DPDP Act.
            </p>
          </motion.div>
        )}
      </motion.div>

      <div className="mt-auto pb-10">
        {checking ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center gap-3 py-2"
          >
            <motion.div
              className="h-7 w-7 rounded-full border-[2.5px] border-shield-100 border-t-shield-500"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
            />
            <span className="text-[13px] font-medium text-gray-600">We're setting things up for you…</span>
          </motion.div>
        ) : (
          <PrimaryButton onClick={handleContinue}>Continue</PrimaryButton>
        )}
      </div>
    </div>
  );
}
