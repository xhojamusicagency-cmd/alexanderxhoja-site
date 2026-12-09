import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';
import YouTubeThumbnail from '../components/YouTubeThumbnail';
import PlayGlyph from '../components/PlayGlyph';

// Curated reel of the strongest performances surfaced on the homepage
const REEL = [
  {
    title: 'Beautiful Love',
    context: 'Solo piano',
    youtubeId: 'noISudgBnYA',
  },
  {
    title: 'Million Years Ago',
    context: 'Adele cover · Live duo',
    youtubeId: 'X3erxpEimGI',
  },
  {
    title: 'Mambo Influenciado',
    context: 'Solo arrangement',
    youtubeId: 'K5Tq02Us8iM',
  },
];

export default function Home() {
  usePageTitle(
    undefined,
    'Alexander Xhoja — Los Angeles pianist, composer, and bandleader, and founder of Xhoja Music Agency. A Steinway Educator and full-scholarship graduate of Berklee College of Music, performing and teaching private piano in Beverly Hills and across Los Angeles.'
  );

  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduceMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (!reduceMotion) videoRef.current?.play();
  }, [reduceMotion]);

  return (
    <div className="bg-ivory text-charcoal">
      {/* ============================================================ */}
      {/* HERO — cinematic piano video, ivory wash overlay, big display */}
      {/* ============================================================ */}
      <section className="relative h-[88vh] min-h-[640px] max-h-[920px] overflow-hidden">
        <video
          ref={videoRef}
          autoPlay={!reduceMotion}
          muted
          loop={!reduceMotion}
          playsInline
          poster="/hero-piano-poster.jpg"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero-piano.mp4" type="video/mp4" />
        </video>

        {/* Faint whole-frame tint so the video reads as atmospheric, not washed
            out — legibility is carried by the dedicated scrim below instead,
            so this can stay light regardless of how dark the video gets. */}
        <div className="absolute inset-0 bg-ivory/10" />

        {/* Text-zone scrim — sized to the text block, not the whole frame, so
            the headline stays readable over any part of the video while the
            rest of the frame (especially on desktop) stays clear. Opacity is
            front-loaded (strong through most of the scrim, only fading right
            at its own top edge) so the headline itself — not just the very
            bottom — gets full legibility. */}
        <div
          className="absolute inset-x-0 bottom-0 h-[90%] sm:h-[68%] lg:h-[60%]"
          style={{ background: 'linear-gradient(to top, #F7F2EA 0%, rgba(247,242,234,0.9) 55%, rgba(247,242,234,0) 100%)' }}
        />

        {/* Hero content — left-aligned, asymmetric, magazine-feel */}
        <div className="relative z-10 h-full flex items-end pb-16 sm:pb-20 lg:pb-24">
          <div className="px-6 sm:px-10 lg:px-16 max-w-[1400px] mx-auto w-full">
            <p className="font-sans text-[11px] tracking-label uppercase text-bronze mb-6">
              Pianist · Composer · Educator · Bandleader
            </p>
            <h1 className="font-display text-[76px] sm:text-[112px] lg:text-[164px] leading-[0.9] tracking-[-0.025em] font-light text-charcoal max-w-[16ch]">
              Alexander<br />Xhoja
            </h1>
            <div className="mt-8 flex flex-col lg:flex-row gap-7 lg:items-end lg:justify-between">
              <p className="font-serif italic text-[22px] sm:text-[25px] text-graphite leading-[1.5] max-w-lg">
                A Los Angeles–based pianist, Steinway Educator, and full-scholarship graduate of Berklee College of Music.
              </p>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 shrink-0">
                <Link
                  to="/videos"
                  className="font-sans text-[12px] tracking-label uppercase text-charcoal border-b border-bronze pb-1.5 hover:text-bronze transition-colors whitespace-nowrap"
                >
                  Watch Performances ↓
                </Link>
                <Link
                  to="/lessons"
                  className="font-sans text-[12px] tracking-label uppercase text-graphite/80 border-b border-rule pb-1.5 hover:text-bronze hover:border-bronze transition-colors whitespace-nowrap"
                >
                  Explore Private Lessons
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* CREDENTIALS RIBBON — single elegant line of accolades         */}
      {/* ============================================================ */}
      <section className="border-y border-rule bg-ivory">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 py-8 sm:py-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-6 sm:gap-y-7 lg:gap-y-0 gap-x-8 lg:gap-x-10 justify-items-center sm:justify-items-start">
          <Credential label="Steinway Educator" value="Steinway Piano Gallery Beverly Hills" />
          <Credential label="Full-Scholarship Recipient" value="Berklee College of Music" />
          <Credential label="Bachelor of Music" value="Piano Performance" />
          <Credential label="Founder & CEO" value="Xhoja Music Agency" />
        </div>
      </section>

      {/* ============================================================ */}
      {/* PERFORMANCE REEL — 3 videos, gallery treatment                */}
      {/* ============================================================ */}
      <section className="bg-ivory py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-14">
            <div>
              <p className="font-sans text-[11px] tracking-label uppercase text-bronze mb-4">
                Performance Reel
              </p>
              <h2 className="font-display text-[44px] sm:text-[64px] leading-[1.0] tracking-[-0.02em] font-light text-charcoal">
                Listen.
              </h2>
            </div>
            <Link
              to="/videos"
              className="font-sans text-[12px] tracking-label uppercase text-charcoal border-b border-bronze pb-1.5 hover:text-bronze transition-colors mt-6 sm:mt-0"
            >
              Explore All Performances
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
            {REEL.map((v, i) => (
              <Link key={v.youtubeId} to="/videos" state={{ youtubeId: v.youtubeId }} className="group block">
                <div className="relative aspect-video overflow-hidden bg-ivory-deep mb-5">
                  <YouTubeThumbnail
                    youtubeId={v.youtubeId}
                    alt={v.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/15 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <PlayGlyph className="w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
                <p className="font-sans text-[11px] tracking-[0.18em] uppercase text-bronze mb-2">
                  {String(i + 1).padStart(2, '0')} / Watch
                </p>
                <h3 className="font-display text-[26px] leading-tight text-charcoal mb-1.5">
                  {v.title}
                </h3>
                <p className="font-serif italic text-graphite text-[14px]">
                  {v.context}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* INTERLUDE — quiet dark band                                   */}
      {/* ============================================================ */}
      <section className="bg-charcoal text-ivory py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <blockquote>
            <p className="font-display italic text-3xl sm:text-5xl lg:text-[68px] leading-[1.12] text-ivory">
              “This world needs<br />more pianists like us.”
            </p>
            <footer className="mt-12">
              <span className="block h-px w-12 bg-bronze-light mx-auto mb-6" />
              <span className="font-sans text-[12px] tracking-[0.22em] uppercase text-ivory/80">
                Chick Corea, to Alexander
              </span>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BIO TEASER — single confident paragraph, portrait alongside   */}
      {/* ============================================================ */}
      <section className="bg-ivory py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[4/5] overflow-hidden bg-ivory-deep">
                <picture>
                  <source srcSet="/alexander-xhoja-steinway-warm.webp" type="image/webp" />
                  <img
                    src="/alexander-xhoja-steinway-warm.jpg"
                    alt="Alexander Xhoja at the Steinway"
                    className="w-full h-full object-cover"
                  />
                </picture>
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="font-sans text-[11px] tracking-label uppercase text-bronze mb-6">
                About
              </p>
              <h2 className="font-display text-[44px] sm:text-[64px] leading-[1.0] tracking-[-0.02em] font-light text-charcoal mb-10">
                A pianist since<br />the age of five.
              </h2>
              <div className="h-px w-16 bg-bronze mb-10" />
              <p className="font-serif text-[19px] sm:text-[21px] text-charcoal/85 leading-[1.75] mb-6">
                Alexander Xhoja began playing piano at five, receiving his earliest lessons from his father, a music educator. He went on to study at Berklee College of Music on a full scholarship, earning a Bachelor of Music in Piano Performance. Today he performs as a soloist and with his own jazz trio, composes original music, and teaches privately across Los Angeles as a Steinway Educator.
              </p>
              <p className="font-serif italic text-[18px] text-graphite leading-[1.7] mb-10 max-w-md">
                His playing moves across classical, jazz, Latin jazz, pop, and contemporary music.
              </p>
              <Link
                to="/bio"
                className="font-sans text-[12px] tracking-label uppercase text-charcoal border-b border-bronze pb-1.5 hover:text-bronze transition-colors"
              >
                Read the full story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* LIVE — one quiet line                                         */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden bg-charcoal py-24 md:py-32">
        <picture>
          <source srcSet="/alexander-xhoja-concert-blue.webp" type="image/webp" />
          <img
          src="/alexander-xhoja-concert-blue.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-[center_25%] opacity-[0.4]"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/40 to-charcoal/75" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 text-center">
          <p className="font-sans text-[11px] tracking-label uppercase text-bronze-light mb-8">
            Live
          </p>
          <p className="font-display italic text-[28px] sm:text-[40px] text-ivory leading-snug max-w-2xl mx-auto mb-8">
            Concert halls, clubs, and private rooms.
          </p>
          <Link
            to="/shows"
            className="font-sans text-[12px] tracking-label uppercase text-ivory/85 border-b border-bronze-light pb-1.5 hover:text-bronze-light transition-colors"
          >
            Explore Performances
          </Link>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BOOKING CTA — quiet but confident                             */}
      {/* ============================================================ */}
      <section className="bg-ivory py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-16 sm:gap-10 lg:gap-20 max-w-4xl mx-auto">
            <div className="text-center sm:text-left">
              <p className="font-sans text-[11px] tracking-label uppercase text-bronze mb-5">
                Performance &amp; Collaboration
              </p>
              <p className="font-serif text-[19px] text-charcoal/85 leading-[1.7] mb-7">
                For recitals, recordings, live engagements, and artistic collaborations.
              </p>
              <Link
                to="/contact"
                className="inline-block font-sans text-[12px] tracking-label uppercase text-charcoal border-b border-bronze pb-1.5 hover:text-bronze transition-colors"
              >
                Get in Touch
              </Link>
            </div>
            <div className="text-center sm:text-left">
              <p className="font-sans text-[11px] tracking-label uppercase text-bronze mb-5">
                Private Piano Instruction
              </p>
              <p className="font-serif text-[19px] text-charcoal/85 leading-[1.7] mb-7">
                Personalized in-home piano instruction in Beverly Hills and surrounding Los Angeles communities.
              </p>
              <Link
                to="/lessons"
                className="inline-block font-sans text-[12px] tracking-label uppercase text-charcoal border-b border-bronze pb-1.5 hover:text-bronze transition-colors"
              >
                Explore Private Lessons
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Credential({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-y-2 max-w-[220px]">
      <span className="font-sans text-[11px] tracking-label uppercase text-bronze">
        {label}
      </span>
      <span className="font-display italic text-[18px] sm:text-[19px] text-charcoal leading-snug">
        {value}
      </span>
    </div>
  );
}
