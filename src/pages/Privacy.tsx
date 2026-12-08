import usePageTitle from '../hooks/usePageTitle';

const MAIL = 'mailto:pianowithalexander@gmail.com';
const TEL = 'tel:+18574988487';

export default function Privacy() {
  usePageTitle(
    'Privacy Policy',
    'How Alexander Xhoja Piano collects, uses, and protects the information you share through this site and through Instagram and Facebook lead forms.'
  );

  return (
    <div className="bg-ivory text-charcoal">
      <section className="px-6 sm:px-10 lg:px-16 max-w-3xl mx-auto pt-10 sm:pt-16 pb-20">
        <p className="font-sans text-[11px] tracking-label uppercase text-bronze mb-6">Legal</p>
        <h1 className="font-display text-[46px] sm:text-[64px] leading-[0.95] tracking-[-0.02em] font-light text-charcoal mb-6">
          Privacy Policy
        </h1>
        <div className="h-px w-20 bg-bronze mb-8" />
        <p className="font-serif italic text-graphite text-[15px] mb-10">Last updated December 7, 2026</p>

        <p className="font-serif text-[18px] sm:text-[19px] leading-[1.75] text-graphite mb-12">
          This policy explains what information Alexander Xhoja ("I," "me") collects when you visit
          pianowithalexander.com or reach out about private piano lessons — including through an inquiry form on
          this site or a lead form on Instagram or Facebook — and how that information is used and protected.
          Lessons are offered to students of all ages, so the people who contact me are usually adult learners or
          a parent inquiring on behalf of a child.
        </p>

        <div className="space-y-10">
          <Section title="Information I collect">
            When you send an inquiry, I collect only what you choose to share — typically your name, phone number,
            email address, and any details you include about who the lessons are for, your experience level, and
            your neighborhood. If you contact me through an Instagram or Facebook lead form, I receive the contact
            details you submit there. I also collect basic, aggregate website analytics (such as which pages are
            viewed), which are not tied to your identity.
          </Section>

          <Section title="How I use your information">
            I use your information only to respond to your inquiry, arrange and schedule lessons, and communicate
            with you about lessons and scheduling. I do not sell, rent, or trade your information, and I do not use
            it for unrelated marketing.
          </Section>

          <Section title="Service providers I rely on">
            A few trusted services help run this site and handle inquiries on my behalf. They only receive the
            information needed to perform their function:
            <ul className="mt-4 space-y-2 list-disc pl-5 marker:text-bronze">
              <li><span className="text-charcoal">Web3Forms</span> — delivers website inquiry submissions to my email inbox.</li>
              <li><span className="text-charcoal">Meta Platforms (Instagram &amp; Facebook)</span> — hosts lead forms when I run ads; details you submit there are also governed by Meta's own Data Policy.</li>
              <li><span className="text-charcoal">Vercel</span> — hosts this website and provides privacy-friendly, aggregate analytics.</li>
              <li><span className="text-charcoal">YouTube / Google</span> — powers the embedded video players on some pages; Google may set cookies once you play a video.</li>
              <li><span className="text-charcoal">Google Ads</span> — measures whether an ad led to an inquiry, a phone call, or an email, so I can tell which advertising is actually working.</li>
            </ul>
          </Section>

          <Section title="Advertising and lead forms">
            I sometimes run ads on Google, Instagram, and Facebook. If you reach this site through a Google ad, a small
            tag measures whether that visit led to an inquiry, a phone-number click, or an email click — it does not
            tell me who you are, only that an ad led to that action. If you tap an Instagram or Facebook ad and fill out
            the lead form there, the contact information you provide is sent to me so I can follow up about lessons.
            That submission is handled under Meta's terms while it is on their platform, and under this policy once it
            reaches me.
          </Section>

          <Section title="Cookies and analytics">
            This site uses a Google Ads measurement tag to see which ads lead to an inquiry or a phone or email click.
            It does not use that information to identify you personally, and I do not use it for any purpose beyond
            measuring my own advertising. You can review or opt out of Google's ad personalization at{' '}
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-bronze underline decoration-rule underline-offset-4 hover:text-bronze-light">adssettings.google.com</a>.
            Beyond that, the analytics I use are aggregate and do not identify you. The only other cookies that may be
            set come from embedded YouTube videos, and only if you choose to play one.
          </Section>

          <Section title="Students of all ages">
            Lessons are open to all ages. When a student is under 18, a parent or guardian is the one who makes the
            inquiry and provides the student's information — I do not knowingly collect information directly from
            children. If you believe a child has sent me information without a parent's involvement, contact me and
            I will delete it.
          </Section>

          <Section title="How long I keep it">
            I keep your information only as long as needed to respond to you and provide lessons. You can ask me to
            delete it at any time.
          </Section>

          <Section title="Your choices">
            You can ask me to see, correct, or delete the information I hold about you, or ask me to stop contacting
            you, at any time — just email{' '}
            <a href={MAIL} className="text-bronze underline decoration-rule underline-offset-4 hover:text-bronze-light">pianowithalexander@gmail.com</a>.
          </Section>

          <Section title="Changes to this policy">
            I may update this policy from time to time. The date at the top shows when it last changed.
          </Section>

          <Section title="Contact">
            Questions about this policy or your information? Reach me at{' '}
            <a href={MAIL} className="text-bronze underline decoration-rule underline-offset-4 hover:text-bronze-light">pianowithalexander@gmail.com</a>
            {' '}or{' '}
            <a href={TEL} className="text-bronze underline decoration-rule underline-offset-4 hover:text-bronze-light">(857) 498-8487</a>.
          </Section>
        </div>
      </section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-[24px] sm:text-[26px] font-light text-charcoal mb-3 leading-tight">{title}</h2>
      <div className="font-serif text-[17px] sm:text-[18px] leading-[1.7] text-graphite">{children}</div>
    </div>
  );
}
