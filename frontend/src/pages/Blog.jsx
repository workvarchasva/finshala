import { Link } from "react-router-dom";
import PageHeader from "@/components/shared/PageHeader";
import ArticleCard from "@/components/shared/ArticleCard";
// import CtaBanner from "@/components/sections/CtaBanner";
import Reveal from "@/components/shared/Reveal";
import { ArrowLink } from "@/components/shared/Buttons";
import ArticleSkeleton from "@/components/shared/ArticleSkeleton";
import useArticles from "@/hooks/useArticles";

export default function Blog() {
  const { articles, loading } = useArticles();
  const [featured, ...rest] = articles;
  return (
    <>
      <PageHeader
        title={
          <>
            The Finshaala <span className="text-mint">Blog</span>
          </>
        }
        subtitle="Finance education, risk management and career strategy — from the Finshaala desk."
      />
      <section
        className="mx-auto max-w-none px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        data-testid="articles-section"
      >
        {loading ? (
          <ArticleSkeleton />
        ) : (
          <>
            <Reveal>
              <Link
                to={`/blog/${featured.id}`}
                className="group grid overflow-hidden rounded-[28px] border border-forest/10 bg-white shadow-[0_2px_18px_rgba(10,43,42,0.05)] transition-all duration-300 hover:shadow-[0_20px_50px_rgba(10,43,42,0.12)] lg:grid-cols-2"
              >
                <div className="relative h-64 overflow-hidden lg:h-auto">
                  <img
                    src={featured.image}
                    alt={featured.imageAlt ?? featured.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-forest/90 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-mint backdrop-blur">
                    Featured
                  </span>
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-12">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-sage">
                    {featured.category} · {featured.date} · {featured.readTime}
                  </p>
                  <h2 className="mt-3 text-2xl font-extrabold leading-snug tracking-tight text-ink sm:text-3xl">
                    {featured.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-sage sm:text-base">
                    {featured.excerpt}
                  </p>
                  <div className="mt-6">
                    <ArrowLink to={`/blog/${featured.id}`} dark>
                      Read Article
                    </ArrowLink>
                  </div>
                </div>
              </Link>
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((a, i) => (
                <ArticleCard key={a.id} article={a} index={i} />
              ))}
            </div>
          </>
        )}
      </section>
      {/* <CtaBanner /> */}
    </>
  );
}
