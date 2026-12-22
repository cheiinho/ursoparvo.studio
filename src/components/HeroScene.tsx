"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const PORTRAIT = "(max-aspect-ratio: 1/1)";
const LANDSCAPE = `(not ${PORTRAIT})`;

type Shape = "mobile" | "desktop";

const poster = (shape: Shape) => `/hero/pescar-${shape}-poster.jpg`;

function subscribe(onChange: () => void) {
  const media = window.matchMedia(PORTRAIT);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const readShape = (): Shape => (window.matchMedia(PORTRAIT).matches ? "mobile" : "desktop");

/**
 * The bear fishing, on the home page: always playing, with no controls. The
 * server sends the first frame as an image; the browser asks for one video,
 * by orientation, once that image has arrived.
 */
export default function HeroScene({ alt }: { alt: string }) {
  const shape = useSyncExternalStore<Shape | null>(subscribe, readShape, () => null);
  /** The first frame has arrived, so the video no longer competes with it. */
  const [imageReady, setImageReady] = useState(false);
  const [failed, setFailed] = useState<Shape | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const showVideo = shape !== null && imageReady && failed !== shape;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showVideo) return;
    // React sets the property only; iOS looks for the attribute.
    video.defaultMuted = true;

    let visible = false;
    // A refusal (low power mode) or an interruption is retried on the events below.
    const play = () => {
      if (visible && video.paused) video.play().catch(() => {});
    };
    const observer = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      if (visible) play();
      else video.pause();
    });
    observer.observe(video);

    const retries = ["touchend", "click", "keydown", "visibilitychange"];
    retries.forEach((name) => document.addEventListener(name, play, { passive: true }));
    return () => {
      observer.disconnect();
      retries.forEach((name) => document.removeEventListener(name, play));
    };
  }, [showVideo, shape]);

  return (
    <div className="home-hero">
      <link rel="preload" as="image" href={poster("mobile")} media={PORTRAIT} fetchPriority="high" />
      <link rel="preload" as="image" href={poster("desktop")} media={LANDSCAPE} fetchPriority="high" />
      <div className="home-hero__frame">
        <picture>
          <source media={PORTRAIT} srcSet={poster("mobile")} />
          {/* Served as drawn: the image optimiser could shift the yellow. */}
          <img
            ref={(node) => {
              // It may have loaded before hydration.
              if (node?.complete) setImageReady(true);
            }}
            src={poster("desktop")}
            alt={alt}
            fetchPriority="high"
            onLoad={() => setImageReady(true)}
            onError={() => setImageReady(true)}
          />
        </picture>
        {showVideo ? (
          <video
            key={shape}
            ref={videoRef}
            src={`/hero/pescar-${shape}.mp4`}
            poster={poster(shape)}
            autoPlay
            muted
            loop
            playsInline
            disablePictureInPicture
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
            onError={() => setFailed(shape)}
          />
        ) : null}
      </div>
    </div>
  );
}
