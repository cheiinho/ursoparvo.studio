"use client";

import { useEffect, useRef } from "react";
import type { Video } from "@/content/gallery/media";
import VideoSources from "./VideoSources";

/** Silent loop that runs only while it is on screen and its gallery is playing. */
export default function LoopingVideo({ video, playing }: { video: Video; playing: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const player = ref.current;
    if (!player || !playing) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // A refused autoplay leaves the still in place, which is a valid state.
        if (entry.isIntersecting) player.play().catch(() => {});
        else player.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(player);
    return () => {
      observer.disconnect();
      player.pause();
    };
  }, [playing]);

  return (
    <video
      ref={ref}
      className="gg-tile__media"
      muted
      loop
      playsInline
      preload="none"
      tabIndex={-1}
      aria-hidden="true"
    >
      <VideoSources video={video} />
    </video>
  );
}
