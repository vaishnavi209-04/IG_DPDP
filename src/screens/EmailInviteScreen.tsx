import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Mail, Check } from 'lucide-react';
import { ScreenHeader, PrimaryButton, SecondaryButton } from '../components/ui';
import { DEMO_PARENT } from '../data/mock';

interface EmailInviteScreenProps {
  onBack: () => void;
  onApproved: () => void;
}

type Stage = 'compose' | 'waiting' | 'approved';

export function EmailInviteScreen({ onBack, onApproved }: EmailInviteScreenProps) {
  const [stage, setStage] = useState<Stage>('compose');
  const [email, setEmail] = useState(DEMO_PARENT.defaultContact);

  function sendInvite() {
    setStage('waiting');
  }

  // Demo affordance: simulate the parent approving from their end.
  function simulateApproval() {
    setStage('approved');
  }

  return (
    <div className="flex h-full flex-col px-6">
      <ScreenHeader onBack={stage === 'compose' ? onBack : undefined} title="Email Invite" />

      <div className="mt-6 flex-1">
        <AnimatePresence mode="wait">
          {stage === 'compose' && (
            <motion.div
              key="compose"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex justify-center py-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100">
                  <Mail size={28} className="text-gray-600" />
                </div>
              </div>
              <h2 className="text-center text-[18px] font-bold text-ig-ink">
                Who's your parent or guardian?
              </h2>
              <p className="mt-2 text-center text-[13px] leading-relaxed text-gray-600">
                We'll send them a secure link to review and approve your account.
              </p>

              <div className="mt-6">
                <label className="text-[12px] font-medium text-gray-400">Parent / guardian email</label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  className="mt-1.5 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3.5 text-[15px] font-medium text-ig-ink outline-none focus:border-shield-500"
                />
              </div>
            </motion.div>
          )}

          {stage === 'waiting' && (
            <motion.div
              key="waiting"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center pt-10 text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-100"
              >
                <Mail size={28} className="text-amber-600" />
              </motion.div>
              <h2 className="mt-4 text-[18px] font-bold text-ig-ink">Invite sent</h2>
              <p className="mt-1.5 max-w-[260px] text-[13px] text-gray-600">
                We emailed <span className="font-semibold text-ig-ink">{email}</span>. Waiting
                for {DEMO_PARENT.defaultName} to approve.
              </p>

              <div className="mt-6 w-full rounded-2xl border border-dashed border-gray-200 bg-gray-050 p-4 text-left">
                <p className="text-[12px] font-semibold text-gray-600">Demo shortcut</p>
                <p className="mt-1 text-[12px] text-gray-500">
                  In a real flow, the parent clicks the emailed link. For this walkthrough,
                  simulate that approval below.
                </p>
              </div>
            </motion.div>
          )}

          {stage === 'approved' && (
            <motion.div
              key="approved"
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
              <h2 className="mt-4 text-[18px] font-bold text-ig-ink">Approved</h2>
              <p className="mt-1.5 text-[13px] text-gray-600">
                {DEMO_PARENT.defaultName} approved the request by email.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex flex-col gap-3 pb-10">
        {stage === 'compose' && (
          <PrimaryButton onClick={sendInvite} disabled={!email.includes('@')}>
            Send invite
          </PrimaryButton>
        )}
        {stage === 'waiting' && (
          <SecondaryButton onClick={simulateApproval}>
            Simulate parent approval
          </SecondaryButton>
        )}
        {stage === 'approved' && <PrimaryButton onClick={onApproved}>Continue</PrimaryButton>}
      </div>
    </div>
  );
}
