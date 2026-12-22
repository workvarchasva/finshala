import { Star } from "lucide-react";

export default function TestimonialCard({ t }) {
  return (
    <div
      data-testid="testimonial-card"
      className="flex h-full flex-col rounded-2xl border border-forest/10 bg-white p-7 text-ink transition-all duration-300 hover:-translate-y-1 hover:border-mint/50 hover:shadow-[0_18px_45px_rgba(0,0,0,0.2)]"
    >
      <div className="flex gap-1">
        {Array.from({ length: t.rating }).map((_, i) => (
          <Star key={i} size={15} className="fill-mint-dark text-mint-dark" />
        ))}
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-sage">"{t.text}"</p>
      <div className="mt-6 flex items-center gap-3 border-t border-forest/10 pt-5">
        {t.avatar ? (
          <img
            src={t.avatar}
            alt={t.name}
            loading="lazy"
            className="h-11 w-11 rounded-full object-cover ring-2 ring-mint/50"
          />
        ) : (
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-sm font-black text-mint ring-2 ring-mint/50">
            {t.name.trim().charAt(0).toUpperCase()}
          </span>
        )}
        <div>
          <p className="text-sm font-extrabold text-ink">{t.name}</p>
          <p className="text-xs font-semibold text-mint-dark">{t.role}</p>
        </div>
      </div>
    </div>
  );
}
