import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Lock,
  Clock,
  SlidersHorizontal,
  ShieldAlert,
  AlertTriangle,
} from 'lucide-react';
import { ScreenHeader, Pill, PrimaryButton, SecondaryButton } from '../components/ui';
import { DEMO_TEEN, PARENT_DASHBOARD } from '../data/mock';

interface ParentDashboardScreenProps {
  onBack: () => void;
  onConsentRevoked: () => void;
}

const ICONS: Record<string, typeof ShieldCheck> = {
  permissions: SlidersHorizontal,
  time: Clock,
  'content-prefs': SlidersHorizontal,
  privacy: ShieldCheck,
};

function TimeRing() {
  const { timeBreakdown } = PARENT_DASHBOARD;
  const total = timeBreakdown.reduce((sum, t) => sum + t.minutes, 0);

  let cursor = 0;
  const stops = timeBreakdown.map((t) => {
    const start = (cursor / total) * 360;
    cursor += t.minutes;
    const end = (cursor / total) * 360;
    return `${t.color} ${start}deg ${end}deg`;
  });

  return (
    <div className="relative flex h-[104px] w-[104px] items-center justify-center rounded-full">
      <div
        className="absolute inset-0 rounded-full"
        style={{ background: `conic-gradient(${stops.join(', ')})` }}
      />
      <div className="absolute inset-[10px] flex flex-col items-center justify-center rounded-full bg-white text-center">
        <span className="text-[15px] font-bold text-ig-ink">{PARENT_DASHBOARD.timeSpentToday}</span>
        <span className="text-[9px] text-gray-400">Daily avg</span>
      </div>
    </div>
  );
}

export function ParentDashboardScreen({ onBack, onConsentRevoked }: ParentDashboardScreenProps) {
  const [confirmingRevoke, setConfirmingRevoke] = useState(false);
  const { quickActions, timeBreakdown, whatTeenCanDo, dataProcessed } = PARENT_DASHBOARD;

  return (
    <div className="relative flex h-full flex-col bg-white">
      <ScreenHeader onBack={onBack} title="Parent Dashboard" />

      <div className="flex-1 overflow-y-auto px-5 pb-6" style={{ maxHeight: 'calc(100% - 60px)' }}>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-3"
        >
          <h1 className="text-[19px] font-bold text-ig-ink">Hi, Mrs. Sharma 👋</h1>
          <p className="mt-0.5 text-[13px] text-gray-600">
            You're managing {DEMO_TEEN.name}'s Instagram experience.
          </p>
        </motion.div>

        {/* Profile + consent card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06, duration: 0.35 }}
          className="mt-4 rounded-2xl border border-gray-200 bg-white p-4"
        >
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-gradient-to-br from-shield-400 to-shield-700" />
            <div className="flex-1">
              <p className="text-[14px] font-semibold text-ig-ink">{DEMO_TEEN.name} Sharma</p>
              <p className="text-[12px] text-gray-500">{DEMO_TEEN.handle} · 15 years old</p>
            </div>
          </div>

          <div className="mt-3.5 flex items-center justify-between rounded-xl bg-consent-100 px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-consent-600" />
              <div>
                <p className="text-[12px] font-semibold text-consent-600">Consent Status: Active</p>
                <p className="text-[11px] text-consent-600/70">Since {PARENT_DASHBOARD.consentSince}</p>
              </div>
            </div>
          </div>

          <p className="mt-2 text-[11px] text-gray-400">
            Next review in {PARENT_DASHBOARD.daysToReview} days · {PARENT_DASHBOARD.nextReview}
          </p>
        </motion.div>

        {/* Time spent ring */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.35 }}
          className="mt-4 flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4"
        >
          <TimeRing />
          <div className="flex-1">
            <p className="text-[13px] font-semibold text-ig-ink">Time spent</p>
            <div className="mt-1.5 flex flex-col gap-1">
              {timeBreakdown.map((t) => (
                <div key={t.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: t.color }} />
                    <span className="text-[11px] text-gray-600">{t.label}</span>
                  </div>
                  <span className="text-[11px] font-medium text-gray-500">{t.minutes}m</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* What teen can do */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.35 }}
          className="mt-4 rounded-2xl border border-gray-200 bg-white p-4"
        >
          <p className="text-[13px] font-semibold text-ig-ink">What {DEMO_TEEN.name} can do</p>
          <div className="mt-2 flex flex-col gap-1.5">
            {whatTeenCanDo.map((item) => (
              <div key={item.id} className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-consent-600" />
                <span className="text-[12px] text-gray-700">{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Data we process */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24, duration: 0.35 }}
          className="mt-4 rounded-2xl bg-shield-050 p-4"
        >
          <p className="text-[13px] font-semibold text-shield-700">Data we process</p>
          <div className="mt-2 flex flex-col gap-2">
            {dataProcessed.map((d) => (
              <div key={d.id}>
                <p className="text-[12px] font-semibold text-shield-700">{d.label}</p>
                <p className="text-[11px] text-shield-700/70">{d.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick actions */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.35 }}
          className="mt-4"
        >
          <p className="mb-2 text-[13px] font-semibold text-ig-ink">Quick actions</p>
          <div className="flex flex-col gap-2">
            {quickActions.map((action) => {
              const Icon = ICONS[action.id] ?? SlidersHorizontal;
              return (
                <button
                  key={action.id}
                  className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-left"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100">
                    <Icon size={15} className="text-gray-600" />
                  </div>
                  <span className="flex-1 text-[13px] font-medium text-ig-ink">{action.label}</span>
                  {'value' in action && (
                    <span className="text-[12px] text-gray-400">{(action as { value?: string }).value}</span>
                  )}
                  <ChevronRight size={16} className="text-gray-300" />
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Withdraw consent */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.36, duration: 0.35 }}
          className="mt-4"
        >
          <button
            onClick={() => setConfirmingRevoke(true)}
            className="flex w-full items-center gap-3 rounded-xl border border-risk-100 bg-risk-100/60 px-3.5 py-3 text-left"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white">
              <Lock size={15} className="text-risk-600" />
            </div>
            <div className="flex-1">
              <span className="text-[13px] font-semibold text-risk-600">Withdraw consent</span>
              <p className="text-[11px] text-risk-600/70">Revoke consent and restrict data processing</p>
            </div>
            <ChevronRight size={16} className="text-risk-600/50" />
          </button>
        </motion.div>
      </div>

      {/* Revoke confirmation sheet */}
      <AnimatePresence>
        {confirmingRevoke && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 bg-ig-ink/40"
              onClick={() => setConfirmingRevoke(false)}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-0 left-0 right-0 z-50 rounded-t-[28px] bg-white px-6 pb-9 pt-6"
            >
              <div className="mx-auto mb-5 h-1 w-9 rounded-full bg-gray-200" />
              <div className="flex flex-col items-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-risk-100">
                  <AlertTriangle size={26} className="text-risk-600" />
                </div>
                <h3 className="mt-3.5 text-[17px] font-bold text-ig-ink">Withdraw parental consent?</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-gray-600">
                  {DEMO_TEEN.name}'s account will be restricted immediately and all
                  collected data will be scheduled for deletion, per DPDP data
                  minimization rules. This can't be undone from this screen.
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  onClick={() => {
                    setConfirmingRevoke(false);
                    onConsentRevoked();
                  }}
                  className="w-full rounded-2xl bg-risk-500 px-5 py-3.5 text-[15px] font-semibold text-white"
                >
                  Revoke consent
                </button>
                <SecondaryButton onClick={() => setConfirmingRevoke(false)}>Keep as is</SecondaryButton>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
