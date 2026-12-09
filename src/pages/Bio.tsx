import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';
import { SELECTED_PERFORMANCES } from '../data/performances';

const CREDENTIALS = [
  { title: 'Steinway Educator', org: 'Steinway Piano Gallery Beverly Hills' },
  { title: 'Bachelor of Music in Piano Performance', org: 'Berklee College of Music' },
  { title: 'Full-Scholarship Recipient', org: 'Berklee College of Music' },
  { title: 'Founder & CEO', org: 'Xhoja Music Agency', href: 'https://xhojamusicagency.com' },
  { title: 'Most Valuable Player', org: 'Massachusetts Association of Jazz Education' },
];

export default function Bio() {
  usePageTitle(
    'Biography',
    'Alexander Xhoja — Los Angeles pianist, composer, and bandleader, and founder of Xhoja Music Agency. A Steinway Educator and full-scholarship graduate of Berklee College of Music (B.M., Piano Performance). Classical, jazz, and beyond.'
  );

  return (
    <div className="bg-ivory text-charcoal">
      {/* Hero — single big portrait, page-wide */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-[1400px] mx-auto pt-8 sm:pt-12 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-6">
            <p className="font-sans text-[11px] tracking-label uppercase text-bronze mb-8">
              Biography
            </p>
            <h1 className="font-display text-[56px] sm:text-[80px] leading-[0.95] tracking-[-0.02em] font-light text-charcoal mb-10">
              A pianist<br />telling stories.
            </h1>
            <div className="h-px w-20 bg-bronze mb-10" />
            <p className="font-serif italic text-[20px] sm:text-[22px] leading-[1.6] text-graphite max-w-lg">
              Pianist, composer, improviser, and Steinway Educator — based in Los Angeles, and a full-scholarship graduate of Berklee College of Music.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[4/5] overflow-hidden bg-ivory-deep">
              <picture>
                <source srcSet="/alexander-xhoja-recital.webp" type="image/webp" />
                <img
                  src="/alexander-xhoja-recital.jpg"
                  alt="Alexander Xhoja performing"
                  className="w-full h-full object-cover"
                />
              </picture>
            </div>
          </div>
        </div>
      </section>

      {/* Main biography — magazine column, drop cap, generous spacing */}
      <section className="py-20 md:py-28 bg-ivory-deep">
        <div className="max-w-2xl mx-auto px-6 lg:px-8">
          <article className="font-serif text-charcoal text-[20px] sm:text-[21px] leading-[1.8]">
            <p className="first-letter:font-display first-letter:text-[88px] first-letter:leading-[0.85] first-letter:float-left first-letter:mr-3 first-letter:mt-2 first-letter:text-bronze">
              Alexander Xhoja fell in love with the piano at five years old. His father, a music teacher, gave him his first lessons — and almost from the first note, it felt less like learning an instrument than finding a part of himself.
            </p>

            <p className="mt-10">
              He grew up chasing the sound of his heroes — <span className="italic">Chick Corea</span>, <span className="italic">Keith Jarrett</span> — learning by ear, by feel, until the music was his own: found in the moment rather than on the page. He began gigging young, already dreaming of the beautiful rooms he hoped one day to play.
            </p>

            <p className="mt-8">
              By middle school he was studying with Berklee piano professors — <span className="italic">Damon Carter</span>, <span className="italic">Max Haymer</span>, <span className="italic">Plamen Karadonev</span>, and <span className="italic">Yoko Miwa</span>. By eleven he was performing around Boston alongside seasoned musicians. As a high-school senior he was named Most Valuable Player by the <span className="italic">Massachusetts Association of Jazz Education</span>, and went on to Berklee College of Music as a full-scholarship recipient, earning his Bachelor of Music in Piano Performance.
            </p>

            <p className="mt-8">
              He opened Berklee College of Music&rsquo;s 2026 Commencement Concert with a solo piano performance at Agganis Arena.
            </p>

            <p className="mt-8">
              Today he is a Los Angeles&ndash;based pianist, composer, and Steinway Educator &mdash; and, beyond his own performing, the founder and CEO of{' '}
              <a
                href="https://xhojamusicagency.com"
                className="text-bronze hover:text-bronze-light underline decoration-rule underline-offset-4"
              >
                Xhoja Music Agency
              </a>
              , a live music agency connecting professional musicians with weddings, corporate events, and private celebrations across Boston and Los Angeles.
            </p>

            <p className="mt-8">
              He has never lived inside a single style, or a single role. He performs as a soloist, leads his own jazz trio, accompanies vocalists, and collaborates with other instrumentalists and ensembles &mdash; moving through classical, jazz, Latin jazz, pop, and contemporary music the way a storyteller changes voice, listening less for a genre than for the truth in a song. He writes his own music, too, when the story calls for one that doesn&rsquo;t exist yet.
            </p>

            <p className="mt-8">
              Of all of them, Chick Corea looms largest. The two met once, backstage, where Corea left him with a line he has carried ever since.
            </p>
          </article>
        </div>
      </section>

      {/* The quote — Corea, a moment */}
      <section className="bg-charcoal text-ivory py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <blockquote>
            <p className="font-display italic text-3xl sm:text-5xl lg:text-[56px] leading-[1.15] text-ivory">
              &ldquo;This world needs<br />more pianists like us.&rdquo;
            </p>
            <footer className="mt-10">
              <span className="block h-px w-12 bg-bronze-light mx-auto mb-5" />
              <span className="font-sans text-[12px] tracking-[0.22em] uppercase text-ivory/60">
                Chick Corea, to Alexander
              </span>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Continued biography */}
      <section className="py-20 md:py-28 bg-ivory-deep">
        <div className="max-w-2xl mx-auto px-6 lg:px-8">
          <article className="font-serif text-charcoal text-[20px] sm:text-[21px] leading-[1.8] space-y-8">
            <p>
              His mission has held steady since he was five: to create, to inspire, and to tell his story through music. He performs — as a soloist and alongside other musicians — and teaches privately in Beverly Hills and across Los Angeles, handing down what his father handed to him: not only how to play the notes, but how to mean them. As a Steinway Educator affiliated with Steinway Piano Gallery in Beverly Hills, he also organizes recital opportunities for his students there.
            </p>

            <p>
              On stage, he asks one thing of himself: to be honest — to play what is true in the moment, and let the room feel it. Music is the language he was raised in, and it means everything to him.
            </p>

            <p className="text-graphite italic">
              The rest is just practice.
            </p>
          </article>
        </div>
      </section>

      {/* Selected Performances */}
      <section id="selected-performances" className="py-24 md:py-32 bg-ivory-deep">
        <div className="max-w-2xl mx-auto px-6 lg:px-8">
          <p className="font-sans text-[11px] tracking-label uppercase text-bronze mb-10 text-center">
            Selected Performances
          </p>
          <ul className="divide-y divide-rule border-t border-rule">
            {SELECTED_PERFORMANCES.map((p) => (
              <li key={p.venue} className="py-6">
                <p className="font-display text-[22px] sm:text-[24px] text-charcoal leading-snug">
                  {p.venue}
                </p>
                {p.detail && (
                  <p className="font-serif italic text-graphite text-[15px] mt-1.5">
                    {p.detail}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Credentials */}
      <section id="credentials" className="py-24 md:py-32 bg-ivory">
        <div className="max-w-2xl mx-auto px-6 lg:px-8">
          <p className="font-sans text-[11px] tracking-label uppercase text-bronze mb-12 text-center">
            Credentials
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-9 mb-16">
            {CREDENTIALS.map((c) => (
              <li key={c.title} className="border-l-2 border-bronze/30 pl-5">
                <p className="font-display text-[20px] text-charcoal leading-snug">{c.title}</p>
                {c.href ? (
                  <a
                    href={c.href}
                    className="font-serif text-bronze hover:text-bronze-light text-[16px] mt-1.5 inline-block underline decoration-rule underline-offset-4"
                  >
                    {c.org}
                  </a>
                ) : (
                  <p className="font-serif text-graphite text-[16px] mt-1.5">{c.org}</p>
                )}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 pt-10 border-t border-rule">
            <Link
              to="/videos"
              className="font-sans text-[11px] tracking-label uppercase text-charcoal border-b border-bronze pb-1 hover:text-bronze transition-colors"
            >
              Watch Performances
            </Link>
            <Link
              to="/lessons"
              className="font-sans text-[11px] tracking-label uppercase text-charcoal border-b border-bronze pb-1 hover:text-bronze transition-colors"
            >
              Explore Private Lessons
            </Link>
            <Link
              to="/contact"
              className="font-sans text-[11px] tracking-label uppercase text-charcoal border-b border-bronze pb-1 hover:text-bronze transition-colors"
            >
              Professional Inquiries
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
