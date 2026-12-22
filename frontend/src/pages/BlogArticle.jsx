import { Link, useParams } from "react-router-dom";
import { ChevronRight, Clock } from "lucide-react";
import Reveal from "@/components/shared/Reveal";
import { ArrowLink } from "@/components/shared/Buttons";
import { DotsGrid } from "@/components/shared/Graphics";
// import CtaBanner from "@/components/sections/CtaBanner";
import Markdown from "@/components/shared/Markdown";
import { useArticle } from "@/hooks/useArticles";
import useSeo from "@/hooks/useSeo";

export default function BlogArticle() {
  const { id } = useParams();
  const { article, seo, loading } = useArticle(id);
  useSeo(seo, article?.title);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center" role="status">
        <span className="sr-only">Loading article</span>
        <span className="h-8 w-8 animate-spin rounded-full border-4 border-forest/20 border-t-mint" />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-forest px-6 pt-20 text-center">
        <p className="text-2xl font-extrabold text-white">Article not found</p>
        <Link to="/blog" className="rounded-full bg-mint px-6 py-3 font-extrabold text-forest">
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <>
      <section className="noise relative overflow-hidden rounded-b-[36px] bg-gradient-to-b from-forest to-[#07201F] px-4 pb-16 pt-32 text-center sm:rounded-b-[44px] sm:pt-40">
        <DotsGrid className="pointer-events-none absolute right-[8%] top-28 h-24 w-24 opacity-50" />
        <div className="relative mx-auto max-w-3xl">
          <span className="rounded-full bg-mint/15 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-mint">
            {article.category}
          </span>
          <h1 className="mt-5 text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-bold text-foam">
            {article.date} <ChevronRight size={12} className="text-mint" />{" "}
            <Clock size={12} className="text-mint" /> {article.readTime}
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <Reveal>
          <img
            src={article.image}
            alt={article.imageAlt ?? article.title}
            className="h-64 w-full rounded-[24px] object-cover sm:h-96"
          />
        </Reveal>
        <div className="mt-10">
          {article.content ? (
            <Markdown>{article.content}</Markdown>
          ) : (
            <div className="space-y-6">
              {article.body.map((p, i) => (
                <Reveal key={i} delay={i * 0.04}>
                  <p className="text-base leading-relaxed text-ink/80">{p}</p>
                </Reveal>
              ))}
            </div>
          )}
        </div>
        <div className="mt-12 border-t border-forest/10 pt-8">
          <ArrowLink to="/blog" dark>
            Back to all articles
          </ArrowLink>
        </div>
      </section>
      {/* <CtaBanner /> */}
    </>
  );
}
