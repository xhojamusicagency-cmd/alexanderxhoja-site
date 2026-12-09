import { useState, type FormEvent } from 'react';
import usePageTitle from '../hooks/usePageTitle';
import { submitToWeb3Forms } from '../utils/web3forms';
import { trackConversion } from '../utils/conversions';

const SMS = 'sms:+18574988487';
const TEL = 'tel:+18574988487';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const transformations = [
  {
    who: 'For your child',
    d: 'Lessons built around music they actually enjoy, with technique and theory woven in from the start — so they stay curious and keep progressing.',
  },
  {
    who: 'For you',
    d: 'Sit down and finally play the piece you have always wanted to. Adult beginners and returners welcome — no judgment, at your own pace.',
  },
  {
    who: 'For the serious student',
    d: 'Recital, competition, audition, and conservatory preparation — with a teacher who has done the auditions you are preparing for.',
  },
];

const credentials = [
  { t: 'Steinway Educator', d: 'Steinway Piano Gallery Beverly Hills' },
  { t: 'Bachelor of Music, Piano Performance', d: 'Berklee College of Music — full-scholarship recipient' },
];

const HEAR = [
  { title: 'Black Orpheus', context: 'Solo piano, live', youtubeId: 'eypWkhHFrqU' },
  { title: 'Million Years Ago', context: 'Adele cover · live duo', youtubeId: 'X3erxpEimGI' },
  { title: 'Caravan', context: 'Live at Keys Fest', youtubeId: '7flbo2_Gd64' },
  { title: 'Mambo Influenciado', context: 'Solo arrangement', youtubeId: 'K5Tq02Us8iM' },
];

const areas = ['Beverly Hills', 'Bel-Air', 'Holmby Hills', 'West Hollywood', 'Brentwood', 'Westwood', 'Century City', 'Pacific Palisades', 'Hancock Park', 'Encino', 'Tarzana', 'Sherman Oaks', 'Studio City', 'Woodland Hills', 'Toluca Lake', 'Calabasas', 'Agoura Hills', 'Hollywood Hills', 'Los Feliz'];

const packages = [
  { label: 'Single lesson', price: '$110', unit: 'per lesson', highlight: false },
  { label: '2-lesson bundle', price: '$100', unit: 'per lesson', total: '$200 for 2 lessons', highlight: false },
  { label: '4-lesson bundle', price: '$90', unit: 'per lesson', total: '$360 for 4 lessons', highlight: true },
];

const FAQS = [
  {
    q: 'What ages and levels do you teach?',
    a: 'All ages, from first-time beginners through advanced students preparing for auditions. Lessons are built around where a student is, not a fixed curriculum.',
  },
  {
    q: 'Do you teach classical and jazz?',
    a: 'Both, along with pop and contemporary styles — many students explore more than one once they are comfortable at the instrument.',
  },
  {
    q: 'Where do lessons take place?',
    a: 'In-home lessons in Beverly Hills and the surrounding Westside, with continued availability in the San Fernando Valley for existing students.',
  },
  {
    q: 'What are the student recital opportunities?',
    a: 'As a Steinway Educator, Alexander organizes student recitals at Steinway Piano Gallery in Beverly Hills, giving students a meaningful performance opportunity beyond the weekly lesson.',
  },
  {
    q: 'How do I get started?',
    a: 'Request a consultation below with a bit about your (or your child’s) experience and goals, and Alexander will follow up to arrange next steps.',
  },
];

export default function Lessons() {
  usePageTitle(
    'Private Piano Lessons in Beverly Hills, Bel Air & Brentwood',
    'Private piano lessons in Beverly Hills, Bel Air, Brentwood, West Hollywood, and across Los Angeles with Alexander Xhoja — a Steinway Educator and full-scholarship graduate of Berklee College of Music. In-home instruction for all ages and levels, with student recital opportunities at Steinway Piano Gallery Beverly Hills.'
  );

  const [status, setStatus] = useState<Status>('idle');
  const [sentVia, setSentVia] = useState<'form' | 'mailto'>('form');
  const [honeypot, setHoneypot] = useState('');
  const [mountedAt] = useState(() => Date.now());
  const [activeVideo, setActiveVideo] = useState(HEAR[0]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (honeypot) return;
    if (Date.now() - mountedAt < 2000) return;
    setStatus('sending');
    const fd = new FormData(e.currentTarget);
    const name = (fd.get('name') as string) || '';
    const phone = (fd.get('phone') as string) || '';
    const email = (fd.get('email') as string) || '';
    const ageGroup = (fd.get('age_group') as string) || '';
    const experience = (fd.get('experience') as string) || '';
    const neighborhood = (fd.get('neighborhood') as string) || '';
    const goals = (fd.get('goals') as string) || '';
    const scheduling = (fd.get('scheduling') as string) || '';

    const subject = `Piano lesson inquiry — ${name}`;
    const body =
      `Hi Alexander,\n\n` +
      `I'd like to request a consultation about private piano lessons.\n\n` +
      `Name:  ${name}\n` +
      `Phone: ${phone}\n` +
      `Email: ${email || 'not provided'}\n` +
      `Student age group: ${ageGroup || 'not provided'}\n` +
      `Piano experience: ${experience || 'not provided'}\n` +
      `Neighborhood / preferred location: ${neighborhood || 'not provided'}\n` +
      `Scheduling preferences: ${scheduling || 'not provided'}\n\n` +
      `Musical goals:\n${goals || 'not provided'}\n\n` +
      `— sent from pianowithalexander.com`;

    // Primary: deliver straight to the inbox (no "hit send" step for the visitor).
    const fields: Record<string, string> = { subject, from_name: name, phone, message: body };
    if (email) fields.email = email;
    const delivered = await submitToWeb3Forms(fields);
    if (delivered) {
      trackConversion('lessonInquiry');
      setSentVia('form');
      setStatus('sent');
      return;
    }

    // Fallback: open a pre-filled draft so a lead is never silently lost.
    try {
      window.location.href =
        `mailto:pianowithalexander@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setSentVia('mailto');
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="bg-ivory text-charcoal">
      {/* ===================== HERO ===================== */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-[1400px] mx-auto pt-8 sm:pt-14 pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <p className="font-sans text-[11px] tracking-label uppercase text-bronze mb-7">
              Private Piano Studio · Beverly Hills &amp; Los Angeles
            </p>
            <h1 className="font-display text-[48px] sm:text-[68px] leading-[0.98] tracking-[-0.02em] font-light text-charcoal mb-8">
              Private piano<br />instruction in Beverly Hills.
            </h1>
            <div className="h-px w-20 bg-bronze mb-8" />
            <p className="font-serif text-[19px] sm:text-[21px] leading-[1.6] text-graphite max-w-xl mb-10">
              A professional pianist and <span className="text-charcoal">Steinway Educator</span> — full-scholarship graduate of Berklee College of Music — offering personalized private piano instruction in Beverly Hills and across Los Angeles.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
              <a href="#book" className="inline-block text-center bg-bronze text-ivory font-sans text-[12px] tracking-label uppercase px-9 py-4 hover:bg-bronze-light transition-colors">
                Request a Consultation
              </a>
              <a href="#listen" className="inline-block text-center font-sans text-[12px] tracking-label uppercase px-9 py-4 border border-charcoal/25 text-charcoal hover:border-bronze hover:text-bronze transition-colors">
                Hear him play
              </a>
            </div>
            <p className="font-sans text-[13px] tracking-[0.06em] text-graphite/80 mt-6">
              All ages &amp; levels · in your home
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden bg-ivory-deep">
              <picture>
                <source srcSet="/alexander-xhoja-concert.webp" type="image/webp" />
                <img src="/alexander-xhoja-concert.jpg" alt="Alexander Xhoja performing at a Steinway grand under concert lighting" className="w-full h-full object-cover object-[32%_center]" />
              </picture>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== AREAS — high, so visitors see it fast ===================== */}
      <section className="bg-ivory-deep py-14 md:py-16 border-y border-rule">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 text-center">
          <p className="font-sans text-[11px] tracking-label uppercase text-bronze mb-8">In-home lessons in Beverly Hills &amp; across Los Angeles</p>
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 max-w-4xl mx-auto">
            {areas.map((a) => (
              <li key={a} className="font-display italic text-[20px] sm:text-[24px] text-charcoal">{a}</li>
            ))}
          </ul>
          <p className="font-serif text-graphite text-[17px] mt-6 max-w-2xl mx-auto">
            In-home lessons across these neighborhoods, with continued availability in the San Fernando Valley for existing students.
          </p>
        </div>
      </section>

      {/* ===================== PROOF — video ===================== */}
      <section id="listen" className="bg-charcoal py-16 md:py-24 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p className="font-sans text-[11px] tracking-label uppercase text-bronze-light mb-7 text-center">Hear him play</p>
          <div className="relative aspect-video overflow-hidden bg-black/40 ring-1 ring-bronze/30">
            <iframe
              key={activeVideo.youtubeId}
              src={`https://www.youtube.com/embed/${activeVideo.youtubeId}`}
              title={`Alexander Xhoja — ${activeVideo.title}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>
          <p className="font-serif italic text-ivory/60 text-[15px] mt-5 text-center">
            {activeVideo.title} — {activeVideo.context}
          </p>
          <div className="grid grid-cols-4 gap-3 sm:gap-4 mt-8 max-w-2xl mx-auto">
            {HEAR.map((v) => (
              <button
                key={v.youtubeId}
                onClick={() => setActiveVideo(v)}
                aria-label={`Play ${v.title}`}
                className={`group relative aspect-video overflow-hidden bg-black/40 transition ${
                  activeVideo.youtubeId === v.youtubeId ? 'ring-2 ring-bronze-light' : 'ring-1 ring-ivory/15 hover:ring-bronze-light/60'
                }`}
              >
                <img
                  src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`}
                  alt={v.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity ${activeVideo.youtubeId === v.youtubeId ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'}`}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== TEACHING PHILOSOPHY ===================== */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="max-w-2xl mx-auto px-6 lg:px-8">
          <p className="font-sans text-[11px] tracking-label uppercase text-bronze mb-8">Teaching Philosophy</p>
          <p className="font-serif text-charcoal text-[20px] sm:text-[21px] leading-[1.8]">
            Every student is different, so every course of study is too. Some arrive wanting the discipline of classical technique; others want to improvise, compose, or finally learn a favorite piece. As a Steinway Educator and full-scholarship graduate of Berklee College of Music, Alexander builds each lesson plan around the student in front of him — from a first lesson through conservatory and audition preparation.
          </p>
          <p className="font-serif text-charcoal text-[20px] sm:text-[21px] leading-[1.8] mt-7">
            The goal is never simply to get through a piece, but to understand it — technically and musically — so that playing the piano becomes something a student carries with them.
          </p>
        </div>
      </section>

      {/* ===================== STUDENT RECITALS AT STEINWAY ===================== */}
      <section className="bg-ivory-deep py-20 md:py-28 border-y border-rule">
        <div className="max-w-2xl mx-auto px-6 lg:px-8 text-center">
          <p className="font-sans text-[11px] tracking-label uppercase text-bronze mb-6">Steinway Educator</p>
          <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.08] font-light text-charcoal mb-8">
            Student Recitals at<br />Steinway Piano Gallery Beverly Hills
          </h2>
          <div className="h-px w-16 bg-bronze mx-auto mb-8" />
          <p className="font-serif text-charcoal/90 text-[19px] sm:text-[20px] leading-[1.75]">
            Students have the opportunity to showcase their musical development through recitals at Steinway Piano Gallery in Beverly Hills. These performances cultivate confidence, stage presence, artistic expression and musicianship, providing a meaningful extension of their private piano education.
          </p>
          {/* TODO(Alex): add authentic photography from the Steinway Beverly Hills showroom here once available */}
        </div>
      </section>

      {/* ===================== CREDENTIALS ===================== */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <p className="font-sans text-[11px] tracking-label uppercase text-bronze mb-12 text-center">Credentials</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-9">
            {credentials.map((c) => (
              <li key={c.t} className="border-l-2 border-bronze/30 pl-5">
                <p className="font-display text-[21px] text-charcoal leading-snug">{c.t}</p>
                <p className="font-serif italic text-graphite text-[15px] mt-1.5">{c.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===================== TRANSFORMATION ===================== */}
      <section className="bg-ivory-deep py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <p className="font-sans text-[11px] tracking-label uppercase text-bronze mb-12 text-center">Who This Is For</p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-10">
            {transformations.map((t) => (
              <div key={t.who}>
                <h3 className="font-display text-[26px] sm:text-[28px] font-light text-charcoal mb-4 leading-tight">{t.who}</h3>
                <div className="h-px w-12 bg-bronze mb-5" />
                <p className="font-serif text-graphite text-[17px] leading-[1.65]">{t.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== PACKAGES / RATES ===================== */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <p className="font-sans text-[11px] tracking-label uppercase text-bronze mb-4 text-center">Lessons &amp; rates</p>
          <h2 className="font-display text-[40px] sm:text-[52px] leading-[1.05] font-light text-charcoal mb-12 text-center">
            Private Lessons &amp; Tuition.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 max-w-4xl mx-auto">
            {packages.map((p) => (
              <div
                key={p.label}
                className={`p-8 text-center ${p.highlight ? 'border-2 border-bronze bg-ivory-deep' : 'border border-rule'}`}
              >
                <p className="font-sans text-[11px] tracking-label uppercase text-bronze mb-5 min-h-[2.4em] flex items-center justify-center">{p.label}</p>
                <p className="font-display text-[56px] leading-none text-charcoal">{p.price}</p>
                <p className="font-serif italic text-graphite text-[15px] mt-3">{p.unit}</p>
                {p.total && (
                  <p className="font-serif text-graphite/80 text-[13px] mt-2">{p.total}</p>
                )}
              </div>
            ))}
          </div>
          <p className="font-serif text-graphite text-[18px] leading-[1.7] mt-10 text-center max-w-xl mx-auto">
            Every lesson is 60 minutes, one-on-one, in your home.
          </p>
          <div className="text-center mt-10">
            <a href="#book" className="inline-block bg-bronze text-ivory font-sans text-[12px] tracking-label uppercase px-9 py-4 hover:bg-bronze-light transition-colors">
              Request a Consultation →
            </a>
          </div>
        </div>
      </section>

      {/* ===================== FAQ ===================== */}
      <section className="bg-ivory-deep py-20 md:py-28">
        <div className="max-w-2xl mx-auto px-6 lg:px-8">
          <p className="font-sans text-[11px] tracking-label uppercase text-bronze mb-12 text-center">Frequently Asked Questions</p>
          <div className="space-y-10">
            {FAQS.map((f) => (
              <div key={f.q}>
                <p className="font-display text-[22px] text-charcoal leading-snug mb-2.5">{f.q}</p>
                <p className="font-serif text-graphite text-[17px] leading-[1.7]">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== BOOK ===================== */}
      <section id="book" className="bg-charcoal text-ivory py-24 md:py-32 scroll-mt-20">
        <div className="max-w-xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="font-sans text-[11px] tracking-label uppercase text-bronze-light mb-7">Request a Consultation</p>
            <h2 className="font-display text-[40px] sm:text-[52px] leading-[1.05] font-light text-ivory mb-6">Let's begin.</h2>
            <p className="font-serif text-ivory/65 text-[18px] leading-[1.7]">
              Send this and I'll follow up personally to arrange next steps.
            </p>
          </div>

          {status === 'sent' ? (
            <div className="text-center py-16 border-t border-b border-ivory/15">
              {sentVia === 'form' ? (
                <>
                  <p className="font-sans text-[11px] tracking-label uppercase text-bronze-light mb-4">Got it — talk soon</p>
                  <p className="font-serif italic text-ivory text-[20px] leading-relaxed">
                    Thank you — I have your request and I'll follow up personally to arrange next steps. In a hurry? Text me at <a href={SMS} onClick={() => trackConversion('phoneClick')} className="underline decoration-bronze-light underline-offset-4">(857) 498-8487</a>.
                  </p>
                </>
              ) : (
                <>
                  <p className="font-sans text-[11px] tracking-label uppercase text-bronze-light mb-4">One last tap — hit send</p>
                  <p className="font-serif italic text-ivory text-[20px] leading-relaxed">
                    Your note just opened in your email — give it a quick send and I'll be in touch to arrange next steps. Rather skip it? Text me directly at <a href={SMS} onClick={() => trackConversion('phoneClick')} className="underline decoration-bronze-light underline-offset-4">(857) 498-8487</a>.
                  </p>
                </>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-7">
              <input
                type="text"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}
              />
              <DarkField label="Student or parent name" name="name" required />
              <DarkField label="Phone" name="phone" type="tel" required />
              <DarkField label="Email (optional)" name="email" type="email" />

              <div>
                <p className="font-sans text-[11px] tracking-label uppercase text-bronze-light mb-5">
                  A little more detail (all optional)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <DarkField label="Student age group" name="age_group" placeholder="e.g. child, teen, adult" />
                  <DarkField label="Piano experience" name="experience" placeholder="e.g. beginner, advanced" />
                  <DarkField label="Neighborhood" name="neighborhood" />
                  <DarkField label="Scheduling preferences" name="scheduling" placeholder="e.g. weekday evenings" />
                </div>
              </div>

              <div>
                <label htmlFor="lessons-goals" className="block font-sans text-[11px] tracking-label uppercase text-bronze-light mb-3">
                  Musical goals (optional)
                </label>
                <textarea
                  id="lessons-goals"
                  name="goals"
                  rows={3}
                  placeholder="What you'd like to work toward, or anything else I should know."
                  className="w-full bg-transparent border-0 border-b border-ivory/25 pb-3 text-ivory font-serif text-[18px] focus:outline-none focus:border-bronze-light transition-colors resize-none placeholder:text-ivory/35 placeholder:italic"
                />
              </div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full bg-bronze text-ivory font-sans text-[12px] tracking-label uppercase px-9 py-4 hover:bg-bronze-light transition-colors disabled:opacity-50"
              >
                {status === 'sending' ? 'Sending…' : 'Request a Consultation'}
              </button>
              {status === 'error' && (
                <p className="font-serif italic text-[15px] text-bronze-light text-center">
                  Something glitched — just text me directly at <a href={TEL} onClick={() => trackConversion('phoneClick')} className="underline">(857) 498-8487</a>.
                </p>
              )}
            </form>
          )}

          <div className="mt-12 pt-8 border-t border-ivory/15 text-center">
            <p className="font-sans text-[11px] tracking-label uppercase text-bronze-light mb-5">Or reach me directly</p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <a href={SMS} onClick={() => trackConversion('phoneClick')} className="font-sans text-[12px] tracking-label uppercase px-8 py-3.5 border border-ivory/25 text-ivory hover:border-bronze-light hover:text-bronze-light transition-colors">Text (857) 498-8487</a>
              <a href={TEL} onClick={() => trackConversion('phoneClick')} className="font-sans text-[12px] tracking-label uppercase px-8 py-3.5 border border-ivory/25 text-ivory hover:border-bronze-light hover:text-bronze-light transition-colors">Call</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function DarkField({ label, name, type = 'text', required = false, placeholder }: { label: string; name: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={`lessons-${name}`} className="block font-sans text-[11px] tracking-label uppercase text-bronze-light mb-3">
        {label}{required && <span className="text-bronze-light/70 ml-1">*</span>}
      </label>
      <input
        id={`lessons-${name}`}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full bg-transparent border-0 border-b border-ivory/25 pb-3 text-ivory font-serif text-[18px] focus:outline-none focus:border-bronze-light transition-colors placeholder:text-ivory/35 placeholder:italic"
      />
    </div>
  );
}
