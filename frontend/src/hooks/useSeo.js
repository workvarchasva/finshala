import { useEffect } from "react";

function upsert(selector, create, attrs) {
  let node = document.head.querySelector(selector);
  let created = false;
  if (!node) {
    node = create();
    document.head.appendChild(node);
    created = true;
  }
  const previous = Object.fromEntries(
    Object.keys(attrs).map((key) => [key, node.getAttribute(key)]),
  );
  Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
  return () => {
    if (created) node.remove();
    else
      Object.entries(previous).forEach(([key, value]) =>
        value === null ? node.removeAttribute(key) : node.setAttribute(key, value),
      );
  };
}

const meta = (attr, name, content) =>
  content
    ? upsert(`meta[${attr}="${name}"]`, () => document.createElement("meta"), {
        [attr]: name,
        content,
      })
    : null;

export default function useSeo(seo, fallbackTitle) {
  useEffect(() => {
    const previousTitle = document.title;
    const title = seo?.title || fallbackTitle;
    if (title) document.title = `${title} | Finshala`;

    const cleanups = [];
    if (seo) {
      const { openGraph: og = {}, twitter = {} } = seo;
      cleanups.push(
        meta("name", "description", seo.description),
        meta("name", "keywords", seo.keywords),
        meta("name", "robots", seo.robots),
        meta("property", "og:type", og.type),
        meta("property", "og:title", og.title),
        meta("property", "og:description", og.description),
        meta("property", "og:url", og.url),
        meta("property", "og:image", og.image),
        meta("property", "og:site_name", og.siteName),
        meta("name", "twitter:card", twitter.card),
        meta("name", "twitter:title", twitter.title),
        meta("name", "twitter:description", twitter.description),
        meta("name", "twitter:image", twitter.image),
      );
      if (seo.canonical) {
        cleanups.push(
          upsert('link[rel="canonical"]', () => document.createElement("link"), {
            rel: "canonical",
            href: seo.canonical,
          }),
        );
      }
      if (seo.jsonLd) {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.textContent = JSON.stringify(seo.jsonLd);
        document.head.appendChild(script);
        cleanups.push(() => script.remove());
      }
    }

    return () => {
      document.title = previousTitle;
      cleanups.filter(Boolean).forEach((cleanup) => cleanup());
    };
  }, [seo, fallbackTitle]);
}
