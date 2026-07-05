import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ShieldCheck, Check } from 'lucide-react';
import { ScreenHeader, PrimaryButton, GhostButton } from '../components/ui';
import { DEMO_OTP, DEMO_PARENT } from '../data/mock';

interface AadhaarVerifyScreenProps {
  onBack: () => void;
  onVerified: () => void;
}

type Stage = 'request' | 'otp' | 'verifying' | 'verified';

export function AadhaarVerifyScreen({ onBack, onVerified }: AadhaarVerifyScreenProps) {
  const [stage, setStage] = useState<Stage>('request');
  const [otp, setOtp] = useState('');

  function sendOtp() {
    setStage('otp');
  }

  function submitOtp() {
    if (otp.length !== 6) return;
    setStage('verifying');
    window.setTimeout(() => setStage('verified'), 1400);
  }

  function finish() {
    onVerified();
  }

  return (
    <div className="flex h-full flex-col px-6">
      <ScreenHeader onBack={stage === 'request' ? onBack : undefined} title="Aadhaar Verification" />

      <div className="mt-6 flex-1">
        <AnimatePresence mode="wait">
          {stage === 'request' && (
            <motion.div
              key="request"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex justify-center py-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-shield-050">
                  <ShieldCheck size={30} className="text-shield-500" />
                </div>
              </div>
              <h2 className="text-center text-[18px] font-bold text-ig-ink">
                Verify {DEMO_PARENT.defaultName}'s identity
              </h2>
              <p className="mt-2 text-center text-[13px] leading-relaxed text-gray-600">
                We'll send a one-time password to the mobile number linked with the
                registered Aadhaar. This confirms the approving adult's identity —
                Instagram never sees or stores the Aadhaar number itself.
              </p>

              <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-4">
                <p className="text-[12px] font-medium text-gray-400">Aadhaar-linked mobile</p>
                <p className="mt-1 text-[16px] font-semibold text-ig-ink">+91 98••• •••42</p>
              </div>
            </motion.div>
          )}

          {stage === 'otp' && (
            <motion.div
              key="otp"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-[18px] font-bold text-ig-ink">Enter the OTP</h2>
              <p className="mt-1.5 text-[13px] text-gray-600">
                Sent to +91 98••• •••42. This is a demo — the code is shown below.
              </p>

              <div className="mt-2 inline-flex rounded-lg bg-amber-100 px-2.5 py-1">
                <span className="text-[12px] font-semibold text-amber-600">
                  Demo OTP: {DEMO_OTP}
                </span>
              </div>

              <input
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                inputMode="numeric"
                placeholder="000000"
                className="mt-4 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3.5 text-center text-[22px] font-bold tracking-[0.4em] text-ig-ink outline-none focus:border-shield-500"
              />

              <div className="mt-4 flex justify-center">
                <GhostButton onClick={() => setOtp(DEMO_OTP)}>Autofill demo code</GhostButton>
              </div>
            </motion.div>
          )}

          {stage === 'verifying' && (
            <motion.div
              key="verifying"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center gap-4 py-20"
            >
              <motion.div
                className="h-9 w-9 rounded-full border-[3px] border-shield-100 border-t-shield-500"
                animate={{ rotate: 360 }}
                transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
              />
              <span className="text-[13px] font-medium text-gray-600">Verifying signature…</span>
            </motion.div>
          )}

          {stage === 'verified' && (
            <motion.div
              key="verified"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center pt-10 text-center"
            >
              <motion.div
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-consent-100"
              >
                <Check size={30} className="text-consent-600" strokeWidth={3} />
              </motion.div>
              <h2 className="mt-4 text-[18px] font-bold text-ig-ink">Identity verified</h2>
              <p className="mt-1.5 text-[13px] text-gray-600">
                {DEMO_PARENT.defaultName} has been confirmed as the approving guardian.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="pb-10">
        {stage === 'request' && <PrimaryButton onClick={sendOtp}>Send OTP</PrimaryButton>}
        {stage === 'otp' && (
          <PrimaryButton onClick={submitOtp} disabled={otp.length !== 6}>
            Verify
          </PrimaryButton>
        )}
        {stage === 'verified' && <PrimaryButton onClick={finish}>Continue</PrimaryButton>}
      </div>
    </div>
  );
}
