# Instagram Teen Shield — DPDP Consent Flow (UI Prototype)

A front-end-only, mobile-shaped walkthrough of the Verifiable Parental Consent
(VPC) journey described in the "Instagram Teen Shield" product deck, built to
demonstrate the actual interaction design behind the DPDP Act, 2023 compliance
plan (slides 1, 3, 4).

**No backend. No real Aadhaar/DigiLocker/email integration.** All verification
is simulated with static demo data and timers so the flow feels real without
touching any live service.

## Stack

- React 18 + TypeScript
- Vite 5
- Tailwind CSS v4 (via `@tailwindcss/vite`, per the official install guide)
- Framer Motion (screen transitions, micro-interactions, confetti)
- lucide-react (icons)

## Running it

```bash
npm install
npm run dev       # http://localhost:5173
```

```bash
npm run build     # production build to /dist
npm run preview   # serve the production build
```

## Folder structure

```
src/
├── main.tsx                    # React entry point
├── App.tsx                     # Flow state machine — owns history/back-nav
├── styles/
│   └── tokens.css               # Tailwind v4 @theme tokens (the design system)
├── types/
│   └── flow.ts                  # FlowStep enum, FlowState shape, step metadata
├── data/
│   └── mock.ts                  # Demo fixtures: OTP, parent/teen names, feed items
├── components/
│   ├── PhoneChrome.tsx          # Notch, status bar, home indicator — the "device"
│   ├── ui.tsx                   # Buttons, ShieldBadge, ProgressDots, Pill, AppGlyph
│   └── StepperFooter.tsx        # External demo control (phase indicator + back/restart)
└── screens/
    ├── AgeGateScreen.tsx        # Step 1 — Age-Triage Branching
    ├── VPCChoiceScreen.tsx      # Step 2 — Dual-Path VPC Mechanism (choice)
    ├── AadhaarVerifyScreen.tsx  # Step 2a — Quick Approve path (OTP simulation)
    ├── EmailInviteScreen.tsx    # Step 2b — Email Invite path
    ├── ConsentSuccessScreen.tsx # Step 3 — Consent Established
    ├── TeenHomeScreen.tsx       # Post-consent — Teen Mode active, guardrails visible
    └── ParentDashboardScreen.tsx # Parent/guardian mobile dashboard (slide 5)
```

## The flow (matches slide 4 exactly)

1. **Age-Triage Branching** — teen enters age; under-18 triggers the VPC branch.
2. **Dual-Path VPC Mechanism** — choice between:
   - **Quick Approve**: simulated Aadhaar-linked OTP verification (demo OTP shown on-screen for reviewers — autofill button included).
   - **Email Invite**: simulated email-based approval, with a "simulate parent approval" shortcut since there's no real inbox.
3. **Consent Established** — success screen with the same copy/beats as the deck ("You're all set!", Teen Mode banner, consent timestamp).
4. **Teen Mode home** — a lightweight restricted feed that visibly lists the active guardrails (no behavioral ads, limited DMs, filtered Explore, location off) so the compliance story is legible even after onboarding ends.
5. **Parent Dashboard** (slide 5) — reachable via the "See how Mrs. Sharma manages this account" row on Teen Home. Mirrors the mobile dashboard mock: consent status card, time-spent ring chart, what-the-teen-can-do list, data-processed summary, and a Withdraw Consent action that opens a confirmation sheet. Confirming revocation restarts the whole demo — a concrete stand-in for the "one-tap revoke & data deletion" guardrail from slide 6/7.

Navigation is linear: every screen advances via its own in-app button (Continue,
Send OTP, Verify, Send invite, Go to Instagram), the same way a real user would
tap through it. The strip below the phone is dev-only tooling — it shows which
phase you're in and lets you step back or restart; it never substitutes for the
in-app CTAs.

## Swapping in real Instagram/DPDP assets

Two things are placeholders on purpose, since you said you'd bring your own assets:

- **`AppGlyph`** in `src/components/ui.tsx` is a generic camera-style glyph standing in for the Instagram logo (avoiding reproducing Meta's trademarked mark). Replace its contents with your downloaded SVG/logo asset — it's used in exactly two places (`AgeGateScreen`, `App.tsx` header, `TeenHomeScreen`).
- **Feed thumbnails** in `TeenHomeScreen.tsx` are gradient placeholders with a film icon. Swap the `<div>` block for `<img>` tags once you have real (or licensed placeholder) imagery.

## Design notes

- Palette: a deep indigo/blue "shield" system (`--color-shield-*`) distinct from Instagram's own gradient, used for anything about verification, trust, and guardianship — Instagram's gradient is reserved only for the app glyph, so it reads as a brand cue rather than a UI color.
- Motion: screen transitions use a soft settle curve (`cubic-bezier(0.16, 1, 0.3, 1)`); the consent-success screen gets a one-time confetti burst as the single "big" animation moment, everything else stays quiet and functional.
- Demo OTP fields, "autofill" and "simulate approval" shortcuts exist purely so a reviewer can complete the whole journey in under a minute without needing a real phone or inbox.
