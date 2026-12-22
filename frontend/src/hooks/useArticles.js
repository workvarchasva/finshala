import { useEffect, useState } from "react";
import { publicApi } from "@/api/client";
import { ARTICLES, IMAGES } from "@/data/content";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export function toArticle(blog) {
  return {
    id: blog.slug,
    title: blog.title,
    excerpt: blog.excerpt,
    category: blog.category || "Blog",
    date: dateFormat.format(new Date(blog.publishedAt ?? blog.createdAt)),
    readTime: `${blog.readingMinutes} min read`,
    image: blog.coverImageUrl || IMAGES.docs,
    imageAlt: blog.coverImageAlt || blog.title,
    content: blog.content,
    tags: blog.tags ?? [],
  };
}

export default function useArticles(limit = 50) {
  const [state, setState] = useState({ loading: true, articles: [] });

  useEffect(() => {
    const controller = new AbortController();
    publicApi
      .listBlogs({ pageSize: limit }, { signal: controller.signal })
      .then(({ items }) =>
        setState({ loading: false, articles: items.length ? items.map(toArticle) : ARTICLES }),
      )
      .catch((error) => {
        if (error.name !== "AbortError") setState({ loading: false, articles: ARTICLES });
      });
    return () => controller.abort();
  }, [limit]);

  return state;
}

export function useArticle(id) {
  const [state, setState] = useState({ id: null, article: null, seo: null });

  useEffect(() => {
    const controller = new AbortController();
    publicApi
      .getBlog(id, { signal: controller.signal })
      .then(({ item, seo }) => setState({ id, article: toArticle(item), seo }))
      .catch((error) => {
        if (error.name === "AbortError") return;
        const fallback = ARTICLES.find((article) => article.id === id) ?? null;
        setState({ id, article: fallback, seo: null });
      });
    return () => controller.abort();
  }, [id]);

  return {
    loading: state.id !== id,
    article: state.id === id ? state.article : null,
    seo: state.seo,
  };
}
