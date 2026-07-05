import { STEP_META, type FlowStep } from '../types/flow';

interface StepperFooterProps {
  currentStep: FlowStep;
  canGoBack: boolean;
  onBack: () => void;
  onRestart: () => void;
}

const PHASE_LABELS: Record<1 | 2 | 3, string> = {
  1: 'Age-Triage Branching',
  2: 'Dual-Path VPC Mechanism',
  3: 'Consent Established',
};

/**
 * Sits below the phone frame. Deliberately looks like tooling, not app UI —
 * a reviewer needs "where am I in the DPDP journey" and "let me back up",
 * everything else happens by tapping the actual screen, same as a real user would.
 */
export function StepperFooter({ currentStep, canGoBack, onBack, onRestart }: StepperFooterProps) {
  const meta = STEP_META[currentStep];

  return (
    <div className="mx-auto mt-8 w-full max-w-[390px]">
      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wide text-gray-400">
        <span>Phase {meta.phase} · {PHASE_LABELS[meta.phase]}</span>
        <button onClick={onRestart} className="text-shield-500 normal-case tracking-normal">Restart demo</button>
      </div>

      <div className="mt-2 flex gap-1.5">
        {([1, 2, 3] as const).map((phase) => (
          <div
            key={phase}
            className={`h-1 flex-1 rounded-full transition-colors ${phase <= meta.phase ? 'bg-shield-500' : 'bg-gray-200'}`}
          />
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          onClick={onBack}
          disabled={!canGoBack}
          className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-[13px] font-semibold text-ig-ink disabled:opacity-40"
        >
          ← Back
        </button>
        <span className="text-center text-[12px] font-medium text-gray-400">
          Tap the screen to continue, like a real user would
        </span>
        <div className="w-[74px]" />
      </div>
    </div>
  );
}
