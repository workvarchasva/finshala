import { useEffect, useState } from "react";
import { Play, X } from "lucide-react";
import useVideoTestimonials from "@/hooks/useVideoTestimonials";

function VideoDialog({ video, onClose }) {
  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${video.name} video testimonial`}
    >
      <button
        type="button"
        aria-label="Close video"
        onClick={onClose}
        className="absolute inset-0 bg-forest/80 backdrop-blur-sm"
      />
      <div className="relative w-full max-w-3xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-12 right-0 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
        >
          <X size={18} />
        </button>
        <div className="aspect-video overflow-hidden rounded-2xl bg-black shadow-2xl">
          <iframe
            src={video.embedUrl}
            title={`${video.name} video testimonial`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
      </div>
    </div>
  );
}

export default function VideoTestimonials() {
  const videos = useVideoTestimonials();
  const [active, setActive] = useState(null);

  if (videos.length === 0) return null;

  return (
    <div className="relative mt-14" data-testid="video-testimonials">
      <h3 className="text-center text-xl font-extrabold tracking-tight sm:text-2xl">
        Hear it <span className="text-mint">from our learners</span>
      </h3>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <button
            key={video.id}
            type="button"
            onClick={() => setActive(video)}
            aria-label={`Play video testimonial from ${video.name}`}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-left transition hover:-translate-y-1 hover:border-mint/50"
          >
            <span className="relative block aspect-video overflow-hidden bg-[#0A1B2B]">
              {video.thumbnail && (
                <img
                  src={video.thumbnail}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              )}
              <span className="absolute inset-0 flex items-center justify-center bg-forest/30">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-mint text-forest shadow-[0_0_30px_rgba(53,169,214,0.5)] transition group-hover:scale-110">
                  <Play size={22} className="ml-0.5 fill-current" />
                </span>
              </span>
            </span>
            <span className="block p-4">
              <span className="block text-sm font-extrabold text-white">{video.name}</span>
              <span className="block text-xs font-semibold text-mint">{video.role}</span>
            </span>
          </button>
        ))}
      </div>
      {active && <VideoDialog video={active} onClose={() => setActive(null)} />}
    </div>
  );
}
