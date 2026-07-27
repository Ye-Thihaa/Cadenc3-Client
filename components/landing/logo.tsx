export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 32 32"
        className="h-[1em] w-[1em] shrink-0 transition-transform duration-300 ease-out hover:-rotate-6 hover:scale-110"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      >
        <path
          d="M6 24 Q6 12 18 12 L24 12 L19 7 M24 12 L19 17"
          pathLength="1"
          strokeDasharray="1"
          className="animate-[logo-draw_1.8s_ease-in-out_infinite_alternate]"
        />
      </svg>
      <span className="font-mono font-bold tracking-[0.15em]">
        C<span className="text-accent">A</span>D<span className="text-accent">E</span>NCE
      </span>
    </span>
  )
}
