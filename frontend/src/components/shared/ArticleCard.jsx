import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ArticleCard({ article }) {
  return (
    <Link
      to={`/blog/${article.id}`}
      data-testid={`article-card-${article.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-[0_2px_16px_rgba(10,43,42,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(10,43,42,0.12)]"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-forest/90 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-mint backdrop-blur">
          {article.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-bold uppercase tracking-widest text-sage">
          {article.date} · {article.readTime}
        </p>
        <h3 className="mt-2 text-lg font-extrabold leading-snug tracking-tight text-ink transition-colors group-hover:text-mint-dark">
          {article.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-sage">{article.excerpt}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-forest">
          Read More
          <ArrowRight
            size={15}
            className="text-mint-dark transition-transform duration-200 group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}
