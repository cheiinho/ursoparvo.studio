"use client";

import { useEffect, useRef } from "react";

/** Silent loop that runs only while it is on screen and its gallery is playing. */
export default function LoopingVideo({ src, playing }: { src: string; playing: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || !playing) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // A refused autoplay leaves the still in place, which is a valid state.
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [playing]);

  return (
    <video
      ref={ref}
      className="gg-tile__media"
      src={src}
      muted
      loop
      playsInline
      preload="none"
      tabIndex={-1}
      aria-hidden="true"
    />
  );
}
