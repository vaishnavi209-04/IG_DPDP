import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PhoneChrome } from './components/PhoneChrome';
import { StepperFooter } from './components/StepperFooter';
import { AppGlyph, Pill } from './components/ui';
import { AgeGateScreen } from './screens/AgeGateScreen';
import { VPCChoiceScreen } from './screens/VPCChoiceScreen';
import { AadhaarVerifyScreen } from './screens/AadhaarVerifyScreen';
import { EmailInviteScreen } from './screens/EmailInviteScreen';
import { ConsentSuccessScreen } from './screens/ConsentSuccessScreen';
import { TeenHomeScreen } from './screens/TeenHomeScreen';
import { ParentDashboardScreen } from './screens/ParentDashboardScreen';
import { INITIAL_FLOW_STATE, type FlowState, type FlowStep, type VpcPath } from './types/flow';

/** History stack drives back-navigation; each entry is a step the user has actually visited. */
function useFlowHistory() {
  const [history, setHistory] = useState<FlowStep[]>(['age-gate']);

  const current = history[history.length - 1];

  function push(step: FlowStep) {
    setHistory((h) => [...h, step]);
  }

  function back() {
    setHistory((h) => (h.length > 1 ? h.slice(0, -1) : h));
  }

  function reset() {
    setHistory(['age-gate']);
  }

  return { current, push, back, reset, canGoBack: history.length > 1 };
}

function formatTimestamp() {
  return new Date().toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function App() {
  const { current, push, back, reset, canGoBack } = useFlowHistory();
  const [flow, setFlow] = useState<FlowState>(INITIAL_FLOW_STATE);

  function updateFlow(patch: Partial<FlowState>) {
    setFlow((f) => ({ ...f, ...patch }));
  }

  function handleRestart() {
    reset();
    setFlow(INITIAL_FLOW_STATE);
  }

  function handleChoosePath(path: VpcPath) {
    updateFlow({ vpcPath: path });
    push(path === 'aadhaar' ? 'aadhaar-verify' : 'email-invite');
  }

  function handleConsentGranted() {
    updateFlow({ consentTimestamp: formatTimestamp() });
    push('consent-success');
  }

  let screen: React.ReactNode = null;
  let statusBarTone: 'dark' | 'light' = 'dark';

  switch (current) {
    case 'age-gate':
      screen = (
        <AgeGateScreen
          age={flow.age}
          onAgeChange={(age) => updateFlow({ age })}
          onContinue={() => push('vpc-choice')}
        />
      );
      break;
    case 'vpc-choice':
      screen = <VPCChoiceScreen onBack={back} onChoose={handleChoosePath} />;
      break;
    case 'aadhaar-verify':
      screen = <AadhaarVerifyScreen onBack={back} onVerified={handleConsentGranted} />;
      break;
    case 'email-invite':
      screen = <EmailInviteScreen onBack={back} onApproved={handleConsentGranted} />;
      break;
    case 'consent-success':
      screen = (
        <ConsentSuccessScreen
          timestamp={flow.consentTimestamp ?? formatTimestamp()}
          onContinue={() => push('teen-home')}
        />
      );
      break;
    case 'teen-home':
      screen = <TeenHomeScreen onViewParentDashboard={() => push('parent-dashboard')} />;
      break;
    case 'parent-dashboard':
      screen = (
        <ParentDashboardScreen onBack={back} onConsentRevoked={handleRestart} />
      );
      break;
  }

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-gray-050 py-10">
      {/* Page header — outside the phone, sets context for a reviewer */}
      <div className="mb-8 flex w-full max-w-[520px] flex-col items-center px-6 text-center">
        <div className="flex items-center gap-2">
          <AppGlyph size={30} />
          <span className="font-[var(--font-display)] text-[20px] font-bold text-ig-ink">
            Instagram Teen Shield
          </span>
        </div>
        <p className="mt-1.5 text-[13px] text-gray-600">
          Verifiable Parental Consent walkthrough — DPDP Act, 2023 compliance
        </p>
        <div className="mt-2">
          <Pill tone="shield">UI prototype · no backend · demo data only</Pill>
        </div>
      </div>

      <PhoneChrome statusBarTone={statusBarTone}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full"
          >
            {screen}
          </motion.div>
        </AnimatePresence>
      </PhoneChrome>

      <StepperFooter
        currentStep={current}
        canGoBack={canGoBack}
        onBack={back}
        onRestart={handleRestart}
      />
    </div>
  );
}
