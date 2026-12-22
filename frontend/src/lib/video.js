const YOUTUBE_ID = /^[\w-]{11}$/;

export function parseVideo(url) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  const host = parsed.hostname.replace(/^www\./, "");

  if (host === "youtu.be" || host.endsWith("youtube.com")) {
    const parts = parsed.pathname.split("/").filter(Boolean);
    const id =
      host === "youtu.be"
        ? parts[0]
        : (parsed.searchParams.get("v") ??
          (["embed", "shorts", "live"].includes(parts[0]) ? parts[1] : null));
    if (!id || !YOUTUBE_ID.test(id)) return null;
    return {
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
      thumbnail: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
    };
  }

  if (host === "vimeo.com" || host.endsWith(".vimeo.com")) {
    const id = parsed.pathname
      .split("/")
      .filter(Boolean)
      .find((part) => /^\d+$/.test(part));
    return id
      ? { embedUrl: `https://player.vimeo.com/video/${id}?autoplay=1`, thumbnail: null }
      : null;
  }

  return null;
}
