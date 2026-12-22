import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { STATS } from "@/data/content";

function CountUp({ to, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1500;
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  );
}

export default function StatsRow({ dark = false }) {
  return (
    <div
      data-testid="benefits-stats-section"
      className="flex flex-wrap items-start justify-center gap-x-12 gap-y-8 sm:gap-x-16"
    >
      {STATS.map(({ value, suffix, label, Icon }) => (
        <div key={label} className="flex items-center gap-3.5">
          <span
            className={`flex h-12 w-12 items-center justify-center rounded-full ${dark ? "bg-mint/15 text-mint" : "bg-forest text-mint"}`}
          >
            <Icon size={20} />
          </span>
          <span>
            <span
              className={`block text-2xl font-extrabold leading-none sm:text-3xl ${dark ? "text-white" : "text-ink"}`}
            >
              <CountUp to={value} suffix={suffix} />
            </span>
            <span
              className={`mt-1 block text-xs font-semibold ${dark ? "text-foam" : "text-sage"}`}
            >
              {label}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}
