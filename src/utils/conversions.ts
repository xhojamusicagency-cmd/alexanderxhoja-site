// Google Ads conversion tracking. Conversion IDs from the "Piano with Alexander" account.
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const CONVERSIONS = {
  // Primary: fires only after a lesson inquiry is genuinely delivered (not on button click).
  // This is the only conversion the private-lesson campaign should bid toward.
  lessonInquiry: 'AW-18594354286/aEVNCL74vMcdEO6ovaJF',
  // Secondary, deliberately kept separate from lessonInquiry: a genuine professional/
  // performance inquiry delivered via the Contact page. Fires only after confirmed
  // delivery, same gating as lessonInquiry — never on button click.
  //
  // ⚠️ PLACEHOLDER — not a real label yet. In Google Ads: create a new conversion
  // action named "Professional Inquiry", set its category away from the lesson
  // campaign's primary goal (mark it "secondary"/observation-only, or exclude it
  // from that campaign's "Conversions" goal set entirely) so lesson-campaign
  // bidding keeps optimizing only toward lessonInquiry. Then replace the string
  // below with the real AW-.../label value — no other code changes needed.
  professionalInquiry: 'AW-18594354286/REPLACE_WITH_REAL_LABEL',
  // Secondary (observation only, excluded from bidding/"Conversions"): contact-intent signals.
  phoneClick: 'AW-18594354286/W-Q9CMH4vMcdEO6ovaJF',
  emailClick: 'AW-18594354286/vlMLCJyAvccdEO6ovaJF',
} as const;

export function trackConversion(key: keyof typeof CONVERSIONS) {
  if (typeof window === 'undefined' || !window.gtag) return;
  window.gtag('event', 'conversion', { send_to: CONVERSIONS[key] });
}
