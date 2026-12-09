import usePageTitle from '../hooks/usePageTitle';

interface Photo {
  src: string;
  alt: string;
  caption?: string;
  wide?: boolean;
  aspect?: string;
}

// Five distinct photographs — no two are the same shot. `steinway-warm.jpg`
// is used on the homepage instead (see Home.tsx), and the hero's own video
// poster frame is deliberately excluded here rather than double-counted as
// a gallery photograph.
const PHOTOS: Photo[] = [
  { src: '/alexander-xhoja-recital.jpg', alt: 'Alexander Xhoja in recital', caption: 'Live Performance', wide: true, aspect: 'aspect-[3/2]' },
  { src: '/alexander-xhoja-concert-blue.jpg', alt: 'Alexander Xhoja at the piano under concert lighting', caption: 'On Stage', aspect: 'aspect-[4/5]' },
  { src: '/alexander-xhoja-steinway-profile.jpg', alt: 'Alexander Xhoja performing in profile under stage light', caption: 'At the Steinway', aspect: 'aspect-[4/5]' },
  { src: '/alexander-xhoja.jpg', alt: 'Alexander Xhoja portrait', caption: 'Portrait', aspect: 'aspect-[4/5]' },
  { src: '/alexander-xhoja-concert.jpg', alt: 'Alexander Xhoja performing under concert lighting', caption: 'In Concert', aspect: 'aspect-[4/5]' },
];

export default function Gallery() {
  usePageTitle('Gallery', 'Photography of Alexander Xhoja — portraits and live performances.');

  return (
    <div className="bg-ivory text-charcoal">
      {/* Hero */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-[1400px] mx-auto pt-12 sm:pt-20 pb-12">
        <p className="font-sans text-[11px] tracking-label uppercase text-bronze mb-6">
          Photography
        </p>
        <h1 className="font-display text-[56px] sm:text-[80px] leading-[0.95] tracking-[-0.02em] font-light text-charcoal mb-6">
          Gallery.
        </h1>
        <div className="h-px w-20 bg-bronze" />
      </section>

      {/* Editorial photo grid — full-bleed, no shadows. 1 wide + 4 normal
          divides evenly into two clean rows at the 3-column breakpoint. */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-[1400px] mx-auto py-12 pb-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {PHOTOS.map((p, i) => (
            <figure key={i} className={p.wide ? 'sm:col-span-2' : ''}>
              <div className={`overflow-hidden bg-ivory-deep ${p.aspect || 'aspect-[4/5]'}`}>
                <picture>
                  <source srcSet={p.src.replace('.jpg', '.webp')} type="image/webp" />
                  <img
                    src={p.src}
                    alt={p.alt}
                    loading={i === 0 ? undefined : 'lazy'}
                    className="w-full h-full object-cover"
                  />
                </picture>
              </div>
              {p.caption && (
                <figcaption className="mt-4 font-sans text-[11px] tracking-[0.18em] uppercase text-bronze">
                  {p.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
