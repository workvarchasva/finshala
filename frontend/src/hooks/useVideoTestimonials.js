import { useEffect, useState } from "react";
import { publicApi } from "@/api/client";
import { parseVideo } from "@/lib/video";

export default function useVideoTestimonials() {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    publicApi
      .listVideoTestimonials({ signal: controller.signal })
      .then(({ items }) =>
        setVideos(
          items.flatMap((item) => {
            const video = parseVideo(item.videoUrl);
            return video
              ? [
                  {
                    id: item.id,
                    name: item.name,
                    role: item.role,
                    embedUrl: video.embedUrl,
                    thumbnail: item.thumbnailUrl || video.thumbnail,
                  },
                ]
              : [];
          }),
        ),
      )
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return videos;
}
