"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useDark } from "@/lib/useDark";
import { Bear, type Shape } from "./bear";
import { Sky } from "./sky";
import "./hero.css";

/** Same query as hero.css */
const PORTRAIT = "(max-aspect-ratio: 1/1)";
const STILL = "(prefers-reduced-motion: reduce)";
/** Asleep, thirty drawings a second are plenty and spare the battery. */
const CALM_FRAME = 1 / 31;

const poster = (shape: Shape) => `/hero/pescar-${shape}-poster.webp`;

function useMedia(query: string): boolean | null {
  return useSyncExternalStore<boolean | null>(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => null,
  );
}

type HeroProps = {
  alt: string;
  nightAlt: string;
  labels: { pause: string; play: string };
};

/**
 * The bear on the home page. By day it fishes; in the dark theme it sleeps under
 * the stars. The day is a video; the night, and the way between the two, is drawn
 * by bear.ts. The server sends a still of each scene, so there is always a bear.
 */
export default function Hero({ alt, nightAlt, labels }: HeroProps) {
  const dark = useDark();
  const portrait = useMedia(PORTRAIT);
  const still = useMedia(STILL);
  const shape: Shape | null = portrait === null ? null : portrait ? "mobile" : "desktop";

  /** What the visitor chose; until then, what the system asks for. */
  const [choice, setChoice] = useState<boolean | null>(null);
  const paused = choice ?? still ?? false;

  /** The first frame has arrived, so the video no longer competes with it. */
  const [imageReady, setImageReady] = useState(false);
  const [failed, setFailed] = useState<Shape | null>(null);
  /** The browser does not start videos by itself, as an iPhone in low power mode. */
  const [refused, setRefused] = useState(false);
  const [bear, setBear] = useState<{ scene: Bear; shape: Shape } | null>(null);
  /** The canvas is on screen, in place of both stills and the video. */
  const [drawn, setDrawn] = useState(false);
  /** The page has been light at least once, so the video is worth loading. */
  const [wasLight, setWasLight] = useState(false);
  if (dark === false && !wasLight) setWasLight(true);

  const heroRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const bearRef = useRef<HTMLCanvasElement>(null);
  const skyRef = useRef<HTMLCanvasElement>(null);
  const skyScene = useRef<Sky | null>(null);

  const canPlay = shape !== null && imageReady && wasLight;
  const showVideo = canPlay && !refused && failed !== shape;
  const showAnimation = canPlay && !showVideo && !paused && dark === false;
  const fishing = showVideo && dark === false && !drawn && !paused;

  // The night drawings come after the first frame by day, to be there for the first click; at once by night.
  useEffect(() => {
    if (dark === null || shape === null || !(imageReady || dark) || bear?.shape === shape) return;
    let cancelled = false;
    const start = () => {
      const canvas = bearRef.current;
      if (!canvas) return;
      Bear.create(canvas, shape, document.documentElement.classList.contains("dark")).then(
        (scene) => {
          if (!cancelled && scene) setBear({ scene, shape });
        },
        () => {
          // Without the drawings the two stills fade into each other.
        },
      );
    };
    const timer = window.setTimeout(start, dark ? 0 : 400);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [dark, shape, bear, imageReady]);

  // Night, and the way there and back.
  useEffect(() => {
    const hero = heroRef.current;
    const bearCanvas = bearRef.current;
    const skyCanvas = skyRef.current;
    if (dark === null || !hero || !bearCanvas || !skyCanvas) return;

    const scene = bear && bear.shape === shape ? bear.scene : null;
    const sky = (skyScene.current ??= new Sky(skyCanvas, dark));

    if (paused) {
      sky.settle(dark);
      scene?.settle(dark);
    } else if (scene && dark) {
      const video = videoRef.current;
      video?.pause();
      scene.leaveFrom(video);
    } else if (scene && !scene.fishingAgain && posterRef.current && scene.returnTo(posterRef.current)) {
      if (videoRef.current) videoRef.current.currentTime = 0;
    }

    const draw = () => {
      sky.draw();
      if (!scene) return;
      const show = !scene.fishingAgain || dark;
      if (show) scene.draw();
      setDrawn(show);
    };
    const measure = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      sky.resize(skyCanvas.clientWidth, skyCanvas.clientHeight, ratio);
      scene?.resize(bearCanvas.clientWidth, ratio);
      draw();
    };
    measure();

    let frame = 0;
    let last = 0;
    let visible = true;
    const moving = () => !paused && visible && !document.hidden && (dark || !sky.hidden || !(scene?.fishingAgain ?? true));
    const tick = (now: number) => {
      const seconds = last ? (now - last) / 1000 : 1 / 60;
      const calm = dark && (scene?.resting ?? true) && !sky.hidden;
      if (!calm || seconds >= CALM_FRAME) {
        last = now;
        // After a stall, go on from where it was instead of jumping ahead.
        const step = Math.min(seconds, 1 / 20);
        sky.step(step, dark);
        scene?.step(step, dark);
        draw();
      }
      frame = moving() ? requestAnimationFrame(tick) : 0;
    };
    const run = () => {
      if (frame || !moving()) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };
    run();

    const seen = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      run();
    });
    seen.observe(hero);
    const sized = new ResizeObserver(measure);
    sized.observe(hero);
    const lean = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      sky.lean = { x: (event.clientX / window.innerWidth) * 2 - 1, y: (event.clientY / window.innerHeight) * 2 - 1 };
    };
    const lost = () => {
      setBear(null);
      setDrawn(false);
    };
    window.addEventListener("pointermove", lean, { passive: true });
    document.addEventListener("visibilitychange", run);
    bearCanvas.addEventListener("webglcontextlost", lost);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      sized.disconnect();
      window.removeEventListener("pointermove", lean);
      document.removeEventListener("visibilitychange", run);
      bearCanvas.removeEventListener("webglcontextlost", lost);
    };
  }, [dark, paused, bear, shape]);

  // Day.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !fishing) return;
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
      video.pause();
    };
  }, [fishing, shape]);

  return (
    <div className="home-hero" ref={heroRef} data-drawn={drawn ? "" : undefined}>
      <link rel="preload" as="image" href={poster("mobile")} media={PORTRAIT} fetchPriority="high" />
      <link rel="preload" as="image" href={poster("desktop")} media={`(not ${PORTRAIT})`} fetchPriority="high" />
      <canvas ref={skyRef} className="home-hero__sky" aria-hidden="true" />
      <div className="home-hero__frame">
        <div className="home-hero__day">
          <picture>
            <source media={PORTRAIT} srcSet={poster("mobile")} />
            {/* Served as drawn: the image optimiser could shift the yellow. */}
            <img
              ref={(node) => {
                posterRef.current = node;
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
              poster={poster(shape)}
              muted
              loop
              playsInline
              disablePictureInPicture
              preload="auto"
              aria-hidden="true"
              tabIndex={-1}
            >
              <source src={`/hero/pescar-${shape}.av1.mp4`} type='video/mp4; codecs="av01.0.05M.08"' />
              <source src={`/hero/pescar-${shape}.mp4`} type="video/mp4" onError={() => setFailed(shape)} />
            </video>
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
          <canvas ref={bearRef} role="img" aria-label={dark ? nightAlt : alt} />
        </div>
      </div>
      <button
        type="button"
        className="home-hero__pause"
        aria-label={paused ? labels.play : labels.pause}
        onClick={() => setChoice(!paused)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={paused ? "M8 5.5v13l10.5-6.5z" : "M7 5.5h3.5v13H7zM13.5 5.5H17v13h-3.5z"} />
        </svg>
      </button>
    </div>
  );
}
