import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const video = ref.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pauseIfNeeded = () => {
      if (motion.matches) video.pause();
    };
    motion.addEventListener("change", pauseIfNeeded);
    return () => {
      motion.removeEventListener("change", pauseIfNeeded);
      video.pause();
    };
  }, []);

  return (
    <>
      <video
        ref={ref}
        data-playing={playing}
        aria-hidden="true"
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
        className="absolute inset-0 h-full w-full object-cover"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="absolute z-20 right-5 bottom-3 md:right-10 md:bottom-6 inline-flex items-center gap-2 rounded-full border border-white/40 bg-[#121b24] min-h-11 px-4 text-white text-xs"
        onClick={() => {
          const video = ref.current!;
          if (!video.hasAttribute("src")) video.src = src;
          if (video.paused) void video.play().catch(() => setPlaying(false));
          else video.pause();
        }}
      >
        {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
        <span className="grid text-left leading-tight">
          {playing ? "Pausar video" : "Reproducir video"}
          <span className="text-[11px] text-[#d4dee5]">Video ilustrativo</span>
        </span>
      </button>
    </>
  );
}
