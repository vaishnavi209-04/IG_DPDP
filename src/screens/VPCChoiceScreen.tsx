import { motion } from 'framer-motion';
import { ShieldCheck, Mail, ChevronRight } from 'lucide-react';
import { ScreenHeader, Pill } from '../components/ui';
import type { VpcPath } from '../types/flow';

interface VPCChoiceScreenProps {
  onBack: () => void;
  onChoose: (path: VpcPath) => void;
}

export function VPCChoiceScreen({ onBack, onChoose }: VPCChoiceScreenProps) {
  return (
    <div className="flex h-full flex-col px-6">
      <ScreenHeader onBack={onBack} />

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="mt-6"
      >
        <h1 className="text-[24px] font-bold leading-tight text-ig-ink">
          To continue, you'll need parental approval
        </h1>
        <p className="mt-1.5 text-[14px] text-gray-600">
          Choose how your parent or guardian can verify and give consent.
        </p>
      </motion.div>

      <div className="mt-7 flex flex-col gap-3">
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onChoose('aadhaar')}
          className="flex items-center gap-3.5 rounded-2xl border border-shield-500 bg-shield-050 p-4 text-left"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white">
            <ShieldCheck size={22} className="text-shield-500" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[15px] font-semibold text-ig-ink">Quick Approve</span>
              <Pill tone="shield">Recommended</Pill>
            </div>
            <p className="mt-0.5 text-[13px] text-gray-600">
              Approve in minutes using Aadhaar OTP or DigiLocker.
            </p>
          </div>
          <ChevronRight size={18} className="shrink-0 text-gray-400" />
        </motion.button>

        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onChoose('email')}
          className="flex items-center gap-3.5 rounded-2xl border border-gray-200 bg-white p-4 text-left"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-100">
            <Mail size={20} className="text-gray-600" />
          </div>
          <div className="flex-1">
            <span className="text-[15px] font-semibold text-ig-ink">Email Invite</span>
            <p className="mt-0.5 text-[13px] text-gray-600">
              We'll send an email to your parent or guardian to approve.
            </p>
          </div>
          <ChevronRight size={18} className="shrink-0 text-gray-400" />
        </motion.button>
      </div>

      <div className="mt-auto pb-10">
        <p className="text-center text-[12px] leading-relaxed text-gray-400">
          Instagram does not store your parent's Aadhaar number or ID documents —
          only a verification result and timestamp.
        </p>
      </div>
    </div>
  );
}
