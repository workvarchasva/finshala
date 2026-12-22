const siteUrl = () =>
  (process.env.PUBLIC_SITE_URL || "http://localhost:8090").replace(/\/+$/, "");

function absolute(url) {
  if (!url) return undefined;
  return url.startsWith("/") ? `${siteUrl()}${url}` : url;
}

export function buildBlogSeo(blog) {
  const title = blog.seoTitle || blog.title;
  const description = blog.seoDescription || blog.excerpt;
  const canonical = blog.canonicalUrl || `${siteUrl()}/blog/${blog.slug}`;
  const image = absolute(blog.ogImageUrl || blog.coverImageUrl);

  return {
    title,
    description,
    keywords: blog.seoKeywords || blog.tags.join(", ") || undefined,
    canonical,
    robots: blog.noIndex ? "noindex,nofollow" : "index,follow",
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      image,
      siteName: "Finshala",
      publishedTime: blog.publishedAt,
      modifiedTime: blog.updatedAt,
      section: blog.category ?? undefined,
      tags: blog.tags,
    },
    twitter: { card: image ? "summary_large_image" : "summary", title, description, image },
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: blog.title,
      description,
      image: image ? [image] : undefined,
      datePublished: blog.publishedAt,
      dateModified: blog.updatedAt,
      mainEntityOfPage: canonical,
      keywords: blog.tags.join(", ") || undefined,
      author: { "@type": "Organization", name: "Finshala" },
      publisher: { "@type": "Organization", name: "Finshala" },
    },
  };
}
