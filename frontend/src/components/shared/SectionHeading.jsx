import Reveal from "./Reveal";

export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = "center",
  dark = false,
  testid,
}) {
  const alignCls =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";
  return (
    <Reveal className={`flex flex-col gap-4 max-w-2xl ${alignCls}`}>
      {badge && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] ${
            dark ? "bg-mint/15 text-mint border border-mint/25" : "bg-forest text-mint"
          }`}
        >
          {badge}
        </span>
      )}
      <h2
        data-testid={testid}
        className={`text-balance text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-sm sm:text-base leading-relaxed ${dark ? "text-foam" : "text-sage"}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
