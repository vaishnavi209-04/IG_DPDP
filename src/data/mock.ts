/** Demo fixtures. Nothing here touches a network — this is UI-only. */

export const DEMO_TEEN = {
  name: 'Aisha',
  handle: '@aisha_creates',
};

export const DEMO_PARENT = {
  defaultName: 'Mrs. Sharma',
  defaultContact: 'sharma.priya@gmail.com',
};

/** A believable 6-digit OTP for the Aadhaar demo path. Static so reviewers can just read it off-screen. */
export const DEMO_OTP = '4 8 2 9 1 6'.split(' ').join('');

export const AADHAAR_STEPS = [
  { id: 'link', label: 'Linking to Aadhaar (masked)', duration: 900 },
  { id: 'otp', label: 'Sending OTP to registered mobile', duration: 1100 },
  { id: 'verify', label: 'Verifying signature', duration: 1000 },
] as const;

export const TEEN_MODE_RESTRICTIONS = [
  { id: 'ads', label: 'No behavioral ad targeting', active: true },
  { id: 'dm', label: 'DMs limited to connections', active: true },
  { id: 'discover', label: 'Sensitive content filtered from Explore', active: true },
  { id: 'location', label: 'Location sharing off by default', active: true },
] as const;

export const TEEN_FEED_ITEMS = [
  { id: '1', author: 'travel.diaries', caption: 'Sunrise over the Ghats 🌅', likes: '12.4k' },
  { id: '2', author: 'sketch.everyday', caption: 'Day 84 of drawing practice', likes: '3,201' },
  { id: '3', author: 'campus.buzz', caption: 'Fest lineup just dropped 🎤', likes: '8,730' },
];

/* -------------------------- Parent & Guardian dashboard -------------------------- */

export const PARENT_DASHBOARD = {
  consentSince: '12 May 2025',
  nextReview: '12 May 2026',
  daysToReview: 365,
  timeSpentToday: '1h 20m',
  timeBreakdown: [
    { id: 'reels', label: 'Reels', minutes: 45, color: 'var(--color-shield-500)' },
    { id: 'messages', label: 'Messages', minutes: 20, color: 'var(--color-shield-400)' },
    { id: 'feed', label: 'Feed', minutes: 10, color: '#F0A425' },
    { id: 'other', label: 'Other', minutes: 5, color: 'var(--color-gray-200)' },
  ],
  whatTeenCanDo: [
    { id: 'post', label: 'Post & Share (Limited)' },
    { id: 'chat', label: 'Chat with Connections' },
    { id: 'view', label: 'View Reels & Explore' },
    { id: 'create', label: 'Use Creative Tools' },
  ],
  dataProcessed: [
    { id: 'account', label: 'Account Info', detail: 'Basic profile information' },
    { id: 'content', label: 'Content Interactions', detail: 'Likes, comments, shares' },
    { id: 'safety', label: 'Device & Safety', detail: 'Security and abuse prevention' },
  ],
  quickActions: [
    { id: 'permissions', label: 'Review Permissions' },
    { id: 'time', label: 'Time Spent', value: '1h 20m / day' },
    { id: 'content-prefs', label: 'Content Preferences' },
    { id: 'privacy', label: 'Privacy & Safety Settings' },
  ],
} as const;

