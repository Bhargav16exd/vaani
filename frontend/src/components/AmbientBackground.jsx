export default function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-cream-100">
      <svg
        className="absolute -bottom-24 -left-24 h-[420px] w-[420px] opacity-[0.35]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <path
          d="M20 300 Q 80 220, 140 300 T 260 300 T 380 300"
          stroke="#141311"
          strokeWidth="1.5"
        />
        <path
          d="M0 340 Q 60 260, 120 340 T 240 340 T 360 340"
          stroke="#141311"
          strokeWidth="1.5"
        />
      </svg>
      <svg
        className="absolute -right-32 top-1/4 h-[360px] w-[360px] opacity-[0.25]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle cx="200" cy="200" r="180" stroke="#141311" strokeWidth="1.2" />
        <circle cx="200" cy="200" r="130" stroke="#141311" strokeWidth="1.2" />
      </svg>
    </div>
  );
}
