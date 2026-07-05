export type FlowStep =
  | 'age-gate'
  | 'vpc-choice'
  | 'aadhaar-verify'
  | 'email-invite'
  | 'consent-success'
  | 'teen-home'
  | 'parent-dashboard';

export const FLOW_ORDER: FlowStep[] = [
  'age-gate',
  'vpc-choice',
  'aadhaar-verify', // dynamically swapped for 'email-invite' depending on choice
  'consent-success',
  'teen-home',
];

export type VpcPath = 'aadhaar' | 'email' | null;

export interface FlowState {
  age: number;
  vpcPath: VpcPath;
  parentName: string;
  parentContact: string;
  consentTimestamp: string | null;
}

export const INITIAL_FLOW_STATE: FlowState = {
  age: 15,
  vpcPath: null,
  parentName: '',
  parentContact: '',
  consentTimestamp: null,
};

/** Step metadata used to render the stepper / progress affordance. */
export interface StepMeta {
  key: FlowStep;
  label: string;
  phase: 1 | 2 | 3;
}

export const STEP_META: Record<FlowStep, StepMeta> = {
  'age-gate': { key: 'age-gate', label: 'Age Triage', phase: 1 },
  'vpc-choice': { key: 'vpc-choice', label: 'Choose VPC Path', phase: 2 },
  'aadhaar-verify': { key: 'aadhaar-verify', label: 'Aadhaar Verification', phase: 2 },
  'email-invite': { key: 'email-invite', label: 'Email Invite', phase: 2 },
  'consent-success': { key: 'consent-success', label: 'Consent Established', phase: 3 },
  'teen-home': { key: 'teen-home', label: 'Teen Mode Active', phase: 3 },
  'parent-dashboard': { key: 'parent-dashboard', label: "Parent Dashboard", phase: 3 },
};
