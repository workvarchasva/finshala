export default function BookCover({ top, accent, className = "" }) {
  return (
    <div
      className={`relative aspect-[3/4.2] w-36 select-none rounded-r-lg rounded-l-sm bg-gradient-to-br from-[#155E8C] via-forest to-[#072435] shadow-[0_20px_45px_rgba(4,20,30,0.55)] ring-1 ring-black/30 ${className}`}
      style={{ transform: "rotate(-4deg)" }}
    >
      <div className="absolute inset-y-0 left-0 w-[7px] rounded-l-sm bg-gradient-to-r from-mint/60 to-transparent" />
      <div className="flex h-full flex-col justify-between p-4 pl-5">
        <span className="text-[7px] font-extrabold uppercase tracking-[0.25em] text-mint">
          Finshaala Institute
        </span>
        <div>
          <p className="text-lg font-black leading-[1.05] tracking-tight text-white">
            {top}
            <br />
            <span className="text-mint">{accent}</span>
          </p>
        </div>
        <div className="flex items-end justify-between">
          <svg viewBox="0 0 60 24" className="h-5 w-14" fill="none">
            <path
              d="M0 20 L10 14 L18 17 L28 8 L38 12 L48 3 L60 6"
              stroke="#35A9D6"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-[7px] font-bold text-white/40">EDITION 2026</span>
        </div>
      </div>
      <div
        className="absolute inset-y-0 left-1 w-full origin-left -z-10 rounded-md bg-[#0A2B2A]/70"
        style={{ transform: "skewY(-4deg)" }}
      />
    </div>
  );
}
