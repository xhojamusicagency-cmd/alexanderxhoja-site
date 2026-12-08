// Google Ads conversion tracking. Conversion IDs from the "Piano with Alexander" account.
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const CONVERSIONS = {
  // Primary: fires only after a lesson inquiry is genuinely delivered (not on button click).
  lessonInquiry: 'AW-18594354286/aEVNCL74vMcdEO6ovaJF',
  // Secondary (observation only, excluded from bidding/"Conversions"): contact-intent signals.
  phoneClick: 'AW-18594354286/W-Q9CMH4vMcdEO6ovaJF',
  emailClick: 'AW-18594354286/vlMLCJyAvccdEO6ovaJF',
} as const;

export function trackConversion(key: keyof typeof CONVERSIONS) {
  if (typeof window === 'undefined' || !window.gtag) return;
  window.gtag('event', 'conversion', { send_to: CONVERSIONS[key] });
}
