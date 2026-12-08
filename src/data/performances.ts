export interface SelectedPerformance {
  venue: string;
  detail?: string;
}

// Verified, undated performance credits — shared between the Biography and
// Performances pages so the two never drift out of sync. Do not add a venue
// or date here until Alex has explicitly confirmed it.
export const SELECTED_PERFORMANCES: SelectedPerformance[] = [
  { venue: 'Berklee College of Music — 2026 Commencement Concert', detail: 'Agganis Arena · Opening solo pianist' },
  { venue: 'Harvard Club of Boston' },
  { venue: 'Regattabar' },
  { venue: 'Massachusetts State House' },
];
