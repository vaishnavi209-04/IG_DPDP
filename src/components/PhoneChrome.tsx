import type { ReactNode } from 'react';

interface PhoneChromeProps {
  children: ReactNode;
  /** Status bar tint — dark icons on light screens, light icons on dark/gradient screens */
  statusBarTone?: 'dark' | 'light';
}

/**
 * A static, believable phone shell. Not a real device simulator —
 * just enough chrome (notch, status bar, home indicator) to sell
 * the "this is a phone screen" illusion around whatever screen is inside.
 */
export function PhoneChrome({ children, statusBarTone = 'dark' }: PhoneChromeProps) {
  const iconColor = statusBarTone === 'dark' ? 'text-ig-ink' : 'text-white';

  return (
    <div className="relative mx-auto" style={{ width: 390, height: 844 }}>
      {/* Outer bezel */}
      <div
        className="absolute inset-0 rounded-[52px] bg-gray-950 p-[10px]"
        style={{ boxShadow: 'var(--shadow-phone)' }}
      >
        {/* Screen */}
        <div className="relative h-full w-full overflow-hidden rounded-[42px] bg-white">
          {/* Status bar */}
          <div
            className={`absolute top-0 left-0 right-0 z-40 flex items-center justify-between px-8 pt-3.5 text-[15px] font-semibold ${iconColor}`}
          >
            <span>9:41</span>
            <div className="flex items-center gap-1.5">
              {/* signal */}
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
                <rect x="0" y="7" width="3" height="5" rx="0.8" fill="currentColor" />
                <rect x="5" y="5" width="3" height="7" rx="0.8" fill="currentColor" />
                <rect x="10" y="3" width="3" height="9" rx="0.8" fill="currentColor" />
                <rect x="15" y="0" width="3" height="12" rx="0.8" fill="currentColor" />
              </svg>
              {/* wifi */}
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                <path
                  d="M8 9.5a1 1 0 100 2 1 1 0 000-2zM4.5 6.8a5 5 0 017 0M2 4.2a8.5 8.5 0 0112 0"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
              {/* battery */}
              <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
                <rect x="0.5" y="0.5" width="20" height="11" rx="2.5" stroke="currentColor" strokeOpacity="0.4" />
                <rect x="2" y="2" width="17" height="8" rx="1.5" fill="currentColor" />
                <rect x="21.5" y="4" width="2" height="4" rx="1" fill="currentColor" fillOpacity="0.4" />
              </svg>
            </div>
          </div>

          {/* Notch */}
          <div className="absolute top-0 left-1/2 z-50 h-[28px] w-[120px] -translate-x-1/2 rounded-b-[18px] bg-gray-950" />

          {/* Screen content */}
          <div className="h-full w-full">{children}</div>

          {/* Home indicator */}
          <div className="absolute bottom-2 left-1/2 z-40 h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-ig-ink/80" />
        </div>
      </div>
    </div>
  );
}
