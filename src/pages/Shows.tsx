import usePageTitle from '../hooks/usePageTitle';
import { SELECTED_PERFORMANCES } from '../data/performances';

interface Show {
  date: string;
  venue: string;
  city?: string;
  detail?: string;
}

// Newest -> oldest. Venues on the Berklee campus are implicitly Boston, MA;
// "NYC" standardized to "New York, NY" for consistency with the other entries.
const PAST_SHOWS: Show[] = [
  { date: 'June 15, 2025', venue: 'Grace by Nia', detail: '12 pm' },
  { date: 'October 3, 2024', venue: 'The Lee and Alma Berk Recital Hall', city: 'Boston, MA', detail: '7 pm' },
  { date: 'September 22, 2024', venue: 'The Allen Center for the Arts', detail: '3 pm' },
  { date: 'August 5, 2024', venue: 'The Lee and Alma Berk Recital Hall', city: 'Boston, MA', detail: '7 pm' },
  { date: 'April 26, 2024', venue: 'Berklee College of Music, Colvin Hall', city: 'Boston, MA' },
  { date: 'February 28, 2024', venue: 'Keys Fest — David Friend Recital Hall', city: 'Boston, MA' },
  { date: 'December 12, 2023', venue: 'Wellesley Village Church', city: 'Wellesley, MA' },
  { date: 'December 10, 2023', venue: 'Wellesley Public Library', city: 'Wellesley, MA' },
  { date: 'June 2, 2023', venue: 'Hunneman Hall', city: 'Boston, MA' },
  { date: 'February 19, 2023', venue: 'The New School', city: 'New York, NY' },
];

const UPCOMING_SHOWS: Show[] = [];

export default function Shows() {
  usePageTitle('Performances', 'Performances by Alexander Xhoja — upcoming engagements, selected performance credits, and the performance archive.');

  return (
    <div className="bg-ivory text-charcoal">
      {/* Hero */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-[1400px] mx-auto pt-12 sm:pt-20 pb-10">
        <p className="font-sans text-[11px] tracking-label uppercase text-bronze mb-6">
          Performances
        </p>
        <h1 className="font-display text-[56px] sm:text-[80px] leading-[0.95] tracking-[-0.02em] font-light text-charcoal mb-6">
          Performances.
        </h1>
        <div className="h-px w-20 bg-bronze" />
      </section>

      {/* Upcoming */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-4xl mx-auto py-10">
        <h2 className="font-sans text-[11px] tracking-label uppercase text-bronze mb-8">
          Upcoming Engagements
        </h2>
        {UPCOMING_SHOWS.length === 0 ? (
          <p className="font-serif italic text-graphite text-[18px] leading-relaxed py-6 border-t border-b border-rule">
            New performance dates will be announced here. For performance inquiries, please{' '}
            <a href="/contact" className="text-bronze hover:text-bronze-light underline decoration-rule underline-offset-4">get in touch</a>.
          </p>
        ) : (
          <ul className="divide-y divide-rule">
            {UPCOMING_SHOWS.map((s, i) => <ShowRow key={i} show={s} />)}
          </ul>
        )}
      </section>

      {/* Selected Performances — shared with the Biography page */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-4xl mx-auto py-10">
        <h2 className="font-sans text-[11px] tracking-label uppercase text-bronze mb-8">
          Selected Performances
        </h2>
        <ul className="divide-y divide-rule border-t border-rule">
          {SELECTED_PERFORMANCES.map((p) => (
            <li key={p.venue} className="py-6">
              <p className="font-display text-[21px] sm:text-[22px] text-charcoal leading-snug">
                {p.venue}
              </p>
              {p.detail && (
                <p className="font-serif italic text-graphite text-[15px] mt-1.5">{p.detail}</p>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Archive */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-4xl mx-auto py-10 pb-32">
        <h2 className="font-sans text-[11px] tracking-label uppercase text-bronze mb-8">
          Performance Archive
        </h2>
        <ul className="divide-y divide-rule border-t border-rule">
          {PAST_SHOWS.map((s, i) => <ShowRow key={i} show={s} />)}
        </ul>
      </section>
    </div>
  );
}

function ShowRow({ show }: { show: Show }) {
  return (
    <li className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-2 sm:gap-8 py-6">
      <div className="font-sans text-[12px] tracking-[0.18em] uppercase text-bronze pt-1">
        {show.date}
      </div>
      <div>
        <p className="font-serif text-charcoal text-[20px] leading-snug">
          {show.venue}
          {show.detail && <span className="text-graphite text-[15px] italic ml-2">· {show.detail}</span>}
        </p>
        {show.city && (
          <p className="font-serif italic text-graphite text-[14px] mt-1.5">{show.city}</p>
        )}
      </div>
    </li>
  );
}
