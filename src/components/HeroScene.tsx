"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { isDarkApplied, useDark } from "@/lib/useDark";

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

/*
 * The night drawings, in one sheet of five columns: the bear going from sitting
 * to asleep, then one breath that loops. Made from the first frame of the video.
 */
const SHEET = "/hero/dormir-frames.webp";
const CELL = { width: 960, height: 428, columns: 5 };
const LIE_DOWN = 14;
const BREATH = 10;
const FRAME_MS = 1000 / 12;
const BREATH_MS = 340;

/** x and y in % of the hero, size in px, seconds into the twinkle. */
const STARS = [
  [4, 30, 14, 0], [9, 62, 9, 1.4], [14, 18, 8, 2.2], [19, 45, 18, 0.7],
  [26, 27, 10, 2.9], [31, 58, 8, 1.1], [37, 36, 13, 2.4], [43, 20, 9, 0.3],
  [49, 47, 8, 1.8], [54, 26, 16, 3.1], [61, 17, 8, 0.9], [68, 24, 11, 2],
  [76, 17, 9, 1.3], [84, 27, 14, 2.7], [90, 41, 8, 0.5], [95, 22, 11, 1.6],
] as const;

const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The bear on the home page. By day it fishes; in the dark theme it sleeps
 * under the stars. Changing the theme makes it lie down or get up.
 *
 * Fishing: always playing, with no controls. The
 * server sends the first frame as an image; the browser asks for one video,
 * by orientation, once that image has arrived. Where the browser refuses to
 * start a video by itself (an iPhone in low power mode), an animated image
 * with the same drawings takes its place.
 */
export default function HeroScene({ alt, nightAlt }: { alt: string; nightAlt: string }) {
  const dark = useDark();
  const shape = useSyncExternalStore<Shape | null>(subscribe, readShape, () => null);
  /** The first frame has arrived, so the video no longer competes with it. */
  const [imageReady, setImageReady] = useState(false);
  const [failed, setFailed] = useState<Shape | null>(null);
  const [refused, setRefused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [sheet, setSheet] = useState<HTMLImageElement | null>(null);
  /** Where the bear is in the sheet: 0 sitting, LIE_DOWN - 1 and beyond asleep. */
  const frameRef = useRef<number | null>(null);
  /** The bear is still getting up, so the fishing waits. */
  const [rising, setRising] = useState(false);
  const [seenDark, setSeenDark] = useState(dark);
  if (seenDark !== dark) {
    setSeenDark(dark);
    setRising(seenDark === true && dark === false && sheet !== null && !prefersStill());
  }
  const day = dark === false && !rising;
  const showVideo = day && shape !== null && imageReady && !refused && failed !== shape;
  const showAnimation = day && shape !== null && imageReady && !showVideo;

  // The sheet comes last, once the page has settled, so it is there for the first change of theme.
  useEffect(() => {
    let cancelled = false;
    const load = () => {
      const image = new Image();
      image.src = SHEET;
      image.decode().then(
        () => {
          if (!cancelled) setSheet(image);
        },
        () => {
          // Without the sheet the two scenes simply swap.
        },
      );
    };
    const timer = window.setTimeout(load, isDarkApplied() ? 0 : 2500);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  // Before paint, so neither scene shows for a frame between the theme and the canvas.
  useLayoutEffect(() => {
    if (dark === null) return;
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const still = prefersStill();
    const rest = dark ? LIE_DOWN - 1 : 0;
    if (frameRef.current === null || still || !sheet) frameRef.current = rest;
    if (!hero || !canvas || !context || !sheet || still || (!dark && !rising)) {
      hero?.removeAttribute("data-moving");
      return;
    }

    const draw = (frame: number) => {
      context.clearRect(0, 0, CELL.width, CELL.height);
      context.drawImage(
        sheet,
        (frame % CELL.columns) * CELL.width,
        Math.floor(frame / CELL.columns) * CELL.height,
        CELL.width,
        CELL.height,
        0,
        0,
        CELL.width,
        CELL.height,
      );
    };
    // From any point of the breath, getting up starts at the last pose.
    if (!dark) frameRef.current = Math.min(frameRef.current, LIE_DOWN - 1);
    draw(frameRef.current);
    hero.setAttribute("data-moving", "");

    let visible = true;
    let timer = 0;
    const step = () => {
      const now = frameRef.current ?? rest;
      if (!dark && now === 0) {
        hero.removeAttribute("data-moving");
        setRising(false);
        return;
      }
      const last = LIE_DOWN + BREATH - 1;
      const next = dark ? (now === last ? LIE_DOWN : now + 1) : now - 1;
      frameRef.current = next;
      draw(next);
      schedule();
    };
    const schedule = () => {
      window.clearTimeout(timer);
      const asleep = dark && (frameRef.current ?? 0) >= LIE_DOWN - 1;
      // Asleep and out of sight: nothing to draw.
      if (asleep && !visible) return;
      timer = window.setTimeout(step, asleep ? BREATH_MS : FRAME_MS);
    };
    const observer = new IntersectionObserver((entries) => {
      const seen = entries[entries.length - 1].isIntersecting;
      if (seen === visible) return;
      visible = seen;
      if (seen) schedule();
    });
    observer.observe(hero);
    schedule();
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [dark, sheet, rising]);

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
    <div className="home-hero" ref={heroRef}>
      <link rel="preload" as="image" href={poster("mobile")} media={PORTRAIT} fetchPriority="high" />
      <link rel="preload" as="image" href={poster("desktop")} media={LANDSCAPE} fetchPriority="high" />
      <div className="home-hero__stars" aria-hidden="true">
        {STARS.map(([x, y, size, delay]) => (
          <svg
            key={`${x}-${y}`}
            className="home-hero__star"
            viewBox="-10 -10 20 20"
            width={size}
            height={size}
            style={{ left: `${x}%`, top: `${y}%`, "--star-delay": `-${delay}s` } as CSSProperties}
          >
            {/* Three quick strokes, a little off, like the rest of the drawing */}
            <path d="M-1 -10 L0.6 9.6 M-9.6 0.8 L10 -0.6 M-4.6 -4.2 L4.4 4.8 M4.8 -4.6 L-4.2 4.2" />
          </svg>
        ))}
      </div>
      <div className="home-hero__frame">
        <div className="home-hero__day">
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
        <div className="home-hero__night">
          <div className="home-hero__water" />
          {/* Lazy, so the light theme, which hides it, never asks for it */}
          {/* eslint-disable-next-line @next/next/no-img-element -- transparent, and served as drawn */}
          <img src="/hero/dormir-poster.webp" alt={nightAlt} loading="lazy" />
          <canvas ref={canvasRef} width={CELL.width} height={CELL.height} role="img" aria-label={nightAlt} />
        </div>
      </div>
    </div>
  );
}
