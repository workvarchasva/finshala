import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

export function BarsGraphic({ className = "" }) {
  const bars = [38, 62, 48, 80, 100];
  return (
    <div className={`flex h-24 items-end gap-2 ${className}`}>
      {bars.map((h, i) => (
        <motion.div
          key={i}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
          style={{ height: `${h}%`, transformOrigin: "bottom" }}
          className={`w-6 rounded-md ${i === bars.length - 1 ? "bg-mint" : i % 2 ? "bg-mint/55" : "bg-mint/25"}`}
        />
      ))}
    </div>
  );
}

export function Sparkline({ w = 120, h = 40, className = "" }) {
  return (
    <svg
      viewBox="0 0 120 40"
      className={className}
      fill="none"
      preserveAspectRatio="none"
      style={{ width: w, height: h }}
    >
      <defs>
        <linearGradient id="spark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#35A9D6" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#35A9D6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 32 L15 26 L28 29 L42 18 L55 22 L70 10 L85 14 L100 5 L120 8 L120 40 L0 40 Z"
        fill="url(#spark)"
      />
      <path
        d="M0 32 L15 26 L28 29 L42 18 L55 22 L70 10 L85 14 L100 5 L120 8"
        stroke="#35A9D6"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="100" cy="5" r="3.5" fill="#35A9D6" />
    </svg>
  );
}

export function SheetMini({ className = "", height = 72 }) {
  return (
    <svg viewBox="0 0 120 80" className={className} style={{ height }} fill="none">
      <rect
        x="4"
        y="8"
        width="112"
        height="64"
        rx="6"
        fill="#FFFFFF"
        fillOpacity="0.08"
        stroke="#35A9D6"
        strokeOpacity="0.35"
      />
      <line x1="4" y1="24" x2="116" y2="24" stroke="#35A9D6" strokeOpacity="0.3" />
      <rect x="10" y="13" width="20" height="5" rx="2.5" fill="#35A9D6" fillOpacity="0.7" />
      <rect x="36" y="13" width="30" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.35" />
      {[36, 48, 60].map((y) => (
        <g key={y}>
          <rect x="10" y={y} width="24" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.25" />
          <rect x="40" y={y} width="18" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.18" />
          <rect
            x="64"
            y={y}
            width="24"
            height="5"
            rx="2.5"
            fill={y === 48 ? "#35A9D6" : "#35A9D6"}
            fillOpacity={y === 48 ? 0.9 : 0.4}
          />
          <rect x="94" y={y} width="16" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.15" />
        </g>
      ))}
      <rect x="40" y="58" width="18" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.18" />
      <rect x="64" y="58" width="24" height="5" rx="2.5" fill="#35A9D6" fillOpacity="0.4" />
      <rect x="94" y="58" width="16" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.15" />
    </svg>
  );
}

export function AreaGraphic({ className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 600 220" className="w-full" fill="none" preserveAspectRatio="none">
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#35A9D6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#35A9D6" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[40, 90, 140, 190].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="600"
            y2={y}
            stroke="#35A9D6"
            strokeOpacity="0.12"
            strokeDasharray="3 6"
          />
        ))}
        <path
          d="M0 170 C40 160 60 120 90 125 C120 130 140 165 175 150 C210 135 220 90 255 95 C290 100 300 140 335 130 C370 120 380 60 420 55 C450 52 465 90 500 85 C535 80 560 40 600 30 L600 220 L0 220 Z"
          fill="url(#areaFill)"
        />
        <motion.path
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          d="M0 170 C40 160 60 120 90 125 C120 130 140 165 175 150 C210 135 220 90 255 95 C290 100 300 140 335 130 C370 120 380 60 420 55 C450 52 465 90 500 85 C535 80 560 40 600 30"
          stroke="#35A9D6"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <motion.circle
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.6 }}
          cx="420"
          cy="55"
          r="6"
          fill="#35A9D6"
        />
      </svg>
      <span className="absolute right-[8%] top-[6%] rounded-full bg-mint px-3 py-1 text-xs font-extrabold text-forest">
        +42.5% CAGR
      </span>
    </div>
  );
}

export function GlobeGraphic({ className = "" }) {
  const nodes = [
    [30, 26],
    [62, 14],
    [96, 30],
    [48, 44],
    [84, 56],
    [22, 62],
    [108, 70],
    [60, 74],
  ];
  return (
    <svg viewBox="0 0 130 92" className={className} fill="none">
      <circle cx="65" cy="46" r="34" stroke="#35A9D6" strokeOpacity="0.5" strokeWidth="1" />
      <circle
        cx="65"
        cy="46"
        r="24"
        stroke="#35A9D6"
        strokeOpacity="0.35"
        strokeWidth="0.8"
        strokeDasharray="2 3"
      />
      <ellipse
        cx="65"
        cy="46"
        rx="34"
        ry="13"
        stroke="#35A9D6"
        strokeOpacity="0.3"
        strokeWidth="0.8"
      />
      <ellipse
        cx="65"
        cy="46"
        rx="13"
        ry="34"
        stroke="#35A9D6"
        strokeOpacity="0.3"
        strokeWidth="0.8"
      />
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <line
            x1={nodes[0][0]}
            y1={nodes[0][1]}
            x2={x}
            y2={y}
            stroke="#35A9D6"
            strokeOpacity="0.35"
            strokeWidth="0.7"
          />
          <motion.circle
            animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 }}
            cx={x}
            cy={y}
            r="2.6"
            fill="#35A9D6"
          />
        </g>
      ))}
    </svg>
  );
}

export function DotsGrid({ className = "" }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {Array.from({ length: 36 }).map((_, i) => (
        <circle
          key={i}
          cx={10 + (i % 6) * 20}
          cy={10 + Math.floor(i / 6) * 20}
          r="1.8"
          fill="#35A9D6"
          fillOpacity="0.4"
        />
      ))}
    </svg>
  );
}

export function CommunityMock() {
  return (
    <div className="relative mx-auto mt-8 w-[86%] overflow-hidden rounded-t-xl border border-white/10 bg-[#072535] shadow-2xl">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#0D3A57] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#7FB8D4]" />
        <span className="h-2 w-2 rounded-full bg-[#35A9D6]" />
        <span className="h-2 w-2 rounded-full bg-mintlight" />
        <span className="ml-3 text-[9px] font-bold tracking-widest text-white/50">
          FINSHAALA • COMMUNITY
        </span>
      </div>
      <div className="grid grid-cols-5 gap-3 p-3">
        <div className="col-span-3 space-y-2">
          <div className="rounded-lg bg-[#0A2E44] p-2">
            <SheetMini className="w-full" height={56} />
          </div>
          <div className="h-1.5 w-3/4 rounded bg-white/10" />
          <div className="h-1.5 w-1/2 rounded bg-mint/40" />
        </div>
        <div className="col-span-2 space-y-2">
          <div className="ml-auto flex items-center gap-1.5">
            <div className="h-6 w-4/5 rounded-md bg-mint/20 border border-mint/30" />
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-6 w-4/5 rounded-md bg-white/10" />
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <div className="h-6 w-3/5 rounded-md bg-mint/20 border border-mint/30" />
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-6 w-3/4 rounded-md bg-white/10" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function VideoMock() {
  return (
    <div className="relative mx-auto mt-8 w-[86%] overflow-hidden rounded-t-xl border border-white/10 bg-[#072535] shadow-2xl">
      <div className="relative">
        <img
          src="https://images.unsplash.com/photo-1573166364839-1bfe9196c23e?q=80&w=700&auto=format&fit=crop"
          alt="Corporate finance video lesson"
          loading="lazy"
          className="h-36 w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-forest/40" />
        <div className="absolute left-3 top-3 rounded bg-mint px-2 py-0.5 text-[9px] font-extrabold tracking-widest text-forest">
          LESSON 04
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-mint text-forest shadow-[0_0_30px_rgba(53,169,214,0.5)]"
          >
            <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </motion.div>
        </div>
        <div className="absolute bottom-2 left-3 right-3">
          <div className="h-1 w-full rounded bg-white/20">
            <div className="h-1 w-2/3 rounded bg-mint" />
          </div>
        </div>
      </div>
      <div className="p-3">
        <p className="text-xs font-bold text-white">Case Study: The $50M Expansion Decision</p>
        <p className="mt-0.5 text-[10px] text-white/50">Module 2 — Capital budgeting in practice</p>
      </div>
    </div>
  );
}

export function ChatMock() {
  return (
    <div className="relative mx-auto mt-8 w-[86%] space-y-2.5 rounded-t-xl border border-white/10 bg-[#072535] p-4 shadow-2xl">
      {[
        { me: false, text: "Can someone check my DCF assumptions?" },
        { me: true, text: "Growth looks high — support it with market size." },
        { me: false, text: "Got it, revising the terminal value too." },
        { me: true, text: "Perfect. Add a sensitivity table next." },
      ].map((m, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 * i }}
          className={`flex ${m.me ? "justify-end" : "justify-start"}`}
        >
          <span
            className={`max-w-[80%] rounded-lg px-3 py-1.5 text-[10px] font-semibold leading-relaxed ${
              m.me ? "bg-mint text-forest" : "bg-white/10 text-white/85"
            }`}
          >
            {m.text}
          </span>
        </motion.div>
      ))}
      <div className="flex items-center gap-2 pt-1">
        <div className="h-7 flex-1 rounded-full bg-white/10" />
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-mint text-white">
          <TrendingUp size={13} />
        </div>
      </div>
    </div>
  );
}

export function TickerChip() {
  return (
    <div className="rounded-2xl border border-mint/25 bg-forest/85 px-4 py-3 shadow-2xl backdrop-blur-md">
      <div className="flex items-center gap-3">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-widest text-white/50">
            Finshaala Finance Index
          </p>
          <p className="text-lg font-extrabold leading-tight text-white">
            452.65 <span className="text-xs font-bold text-mint">+2.16 (+0.48%)</span>
          </p>
        </div>
        <Sparkline w={90} h={34} />
      </div>
    </div>
  );
}
