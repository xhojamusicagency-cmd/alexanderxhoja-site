// Understated play indicator — a thin ring + triangle, no filled "YouTube button" styling.
export default function PlayGlyph({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex items-center justify-center rounded-full border border-ivory/70 bg-charcoal/20 backdrop-blur-[2px] transition-transform duration-300 group-hover:scale-110 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="w-[38%] h-[38%] translate-x-[6%] fill-ivory">
        <path d="M6 4.5v15l14-7.5-14-7.5z" />
      </svg>
    </span>
  );
}
