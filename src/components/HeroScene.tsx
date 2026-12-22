"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const PORTRAIT = "(max-aspect-ratio: 1/1)";
const LANDSCAPE = `(not ${PORTRAIT})`;

type Shape = "mobile" | "desktop";

const poster = (shape: Shape) => `/hero/pescar-${shape}-poster.webp`;

function subscribe(onChange: () => void) {
  const media = window.matchMedia(PORTRAIT);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const readShape = (): Shape => (window.matchMedia(PORTRAIT).matches ? "mobile" : "desktop");

/**
 * The bear fishing, on the home page: always playing, with no controls. The
 * server sends the first frame as an image; the browser asks for one video,
 * by orientation, once that image has arrived. Where the browser refuses to
 * start a video by itself (an iPhone in low power mode), an animated image
 * with the same drawings takes its place.
 */
export default function HeroScene({ alt }: { alt: string }) {
  const shape = useSyncExternalStore<Shape | null>(subscribe, readShape, () => null);
  /** The first frame has arrived, so the video no longer competes with it. */
  const [imageReady, setImageReady] = useState(false);
  const [failed, setFailed] = useState<Shape | null>(null);
  const [refused, setRefused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const showVideo = shape !== null && imageReady && !refused && failed !== shape;
  const showAnimation = shape !== null && imageReady && !showVideo;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showVideo) return;
    // React sets the property only; iOS looks for the attribute.
    video.muted = true;
    video.defaultMuted = true;

    let visible = false;
    let watchdog = 0;
    const wanted = () => visible && !document.hidden;
    const play = () => {
      if (!wanted()) return;
      video.play().catch(() => {
        // Still stopped while on screen: the browser refused.
        if (wanted() && video.paused) setRefused(true);
      });
      // Accepted, with data to show, but never moving counts as refused too.
      window.clearTimeout(watchdog);
      watchdog = window.setTimeout(() => {
        if (wanted() && video.currentTime === 0 && video.readyState >= 2) setRefused(true);
      }, 4000);
    };
    const observer = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      if (visible) play();
      else video.pause();
    });
    observer.observe(video);
    document.addEventListener("visibilitychange", play);
    return () => {
      visible = false;
      window.clearTimeout(watchdog);
      observer.disconnect();
      document.removeEventListener("visibilitychange", play);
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
        {showAnimation ? (
          // eslint-disable-next-line @next/next/no-img-element -- animated, and served as drawn
          <img src={`/hero/pescar-${shape}.webp`} alt="" className={`home-hero__animation--${shape}`} />
        ) : null}
      </div>
    </div>
  );
}
