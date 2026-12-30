"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { useDark } from "@/lib/useDark";
import { createInk } from "./ink";
import "./hero.css";

/** Same query as hero.css */
const PORTRAIT = "(max-aspect-ratio: 1/1)";
const STILL = "(prefers-reduced-motion: reduce)";
/** The longest a change of theme takes in hero.css, and a little more. */
const NIGHTFALL = 1700;

type Shape = "desktop" | "mobile";
type Theme = "light" | "dark";

/** A new film needs a new name: browsers keep the files for days. */
const film = (shape: Shape) => `/hero/pesca-${shape}`;
const poster = (shape: Shape, theme: Theme) => `${film(shape)}-${theme}-still.webp`;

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
  labels: { pause: string; play: string };
  /** Who this is, above the bear on phones and beside it on wide screens. */
  children: React.ReactNode;
};

/**
 * The bear on the home page, always fishing: it reels the river onto a stick,
 * catches a fish, eats it and casts the river back. There is one film, with
 * neither colour nor background, painted on a canvas with the colours of the
 * page, so the bear and the page change theme together. The server sends the
 * first drawing, which is also where the film starts.
 */
export default function Hero({ alt, labels, children }: HeroProps) {
  const dark = useDark();
  const portrait = useMedia(PORTRAIT);
  const still = useMedia(STILL);
  const shape: Shape | null = portrait === null ? null : portrait ? "mobile" : "desktop";
  const theme: Theme | null = dark === null ? null : dark ? "dark" : "light";

  /** What the visitor chose; until then, what the system asks for. */
  const [choice, setChoice] = useState<boolean | null>(null);
  /** The browser does not start films by itself, as an iPhone in low power mode. */
  const [refused, setRefused] = useState(false);
  /** The first drawing has arrived, so the film no longer competes with it. */
  const [ready, setReady] = useState(false);
  /** The film on the canvas, in place of the first drawing. */
  const [shown, setShown] = useState<Shape | null>(null);
  /** It does not load, or there is no canvas to paint it on. */
  const [failed, setFailed] = useState<Shape | "canvas" | null>(null);
  /** Times the browser took the canvas away and gave it back. */
  const [losses, setLosses] = useState(0);
  const [animationShown, setAnimationShown] = useState<Theme | null>(null);

  const broken = failed === "canvas" || (shape !== null && failed === shape);
  // Phones have an animated image for when films are refused; wide screens keep the drawing.
  const animated = shape === "mobile" && (refused || broken);
  const paused = choice ?? (still || (refused && !animated) || false);
  const showFilm = shape !== null && ready && !broken && !animated && !(still && choice === null);
  const showAnimation = animated && theme !== null && !paused;
  const covered = (showFilm && shown === shape) || (showAnimation && animationShown === theme);

  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  /** Where the bear was, kept through a change of shape. */
  const time = useRef(0);

  // From the film to the canvas.
  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const frame = frameRef.current;
    if (!video || !canvas || !frame || !showFilm) return;
    // React sets the property only; iOS looks for the attribute.
    video.muted = true;
    video.defaultMuted = true;

    const ink = createInk(canvas);
    if (!ink) {
      const timer = window.setTimeout(() => setFailed("canvas"));
      return () => window.clearTimeout(timer);
    }

    // The colours come from the style sheet, on the same clock as the page.
    const style = getComputedStyle(frame);
    const line = () => Number.parseFloat(style.getPropertyValue("--night-line")) || 0;
    const fill = () => Number.parseFloat(style.getPropertyValue("--night-fill")) || 0;

    let first = true;
    const paint = () => {
      if (!ink.draw(video, line(), fill())) return;
      time.current = video.currentTime;
      if (first) setShown(shape);
      first = false;
    };

    let stopped = false;
    let call = 0;
    const each = typeof video.requestVideoFrameCallback === "function";
    const next = () => {
      if (stopped) return;
      call = each ? video.requestVideoFrameCallback(step) : requestAnimationFrame(step);
    };
    const step = () => {
      if (each || !video.paused) paint();
      next();
    };
    next();

    let turning = 0;
    const turn = () => {
      cancelAnimationFrame(turning);
      const start = performance.now();
      const tick = (now: number) => {
        ink.tint(line(), fill());
        turning = now - start < NIGHTFALL ? requestAnimationFrame(tick) : 0;
      };
      turning = requestAnimationFrame(tick);
    };
    const themes = new MutationObserver(turn);
    themes.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const resume = () => {
      if (time.current > 0 && video.currentTime !== time.current) video.currentTime = time.current;
      // The canvas is new and the film is not: a paused one has no new picture to announce.
      else if (video.paused) paint();
    };
    if (video.readyState >= 1) resume();
    else video.addEventListener("loadedmetadata", resume, { once: true });
    // A film that does not play still has a picture to show.
    for (const event of ["loadeddata", "seeked"]) video.addEventListener(event, paint);
    // A computer that wakes up, or a phone short of memory: the drawing stands in until the canvas is back.
    const lost = (event: Event) => {
      event.preventDefault();
      setShown(null);
      if (losses >= 3) setFailed("canvas");
    };
    const restored = () => setLosses((count) => count + 1);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    return () => {
      stopped = true;
      if (each) video.cancelVideoFrameCallback(call);
      else cancelAnimationFrame(call);
      cancelAnimationFrame(turning);
      themes.disconnect();
      video.removeEventListener("loadedmetadata", resume);
      for (const event of ["loadeddata", "seeked"]) video.removeEventListener(event, paint);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      setShown(null);
    };
  }, [showFilm, shape, losses]);

  // Playing, while it is on screen.
  useEffect(() => {
    const video = videoRef.current;
    const frame = frameRef.current;
    if (!video || !frame || !showFilm || paused) return;

    let visible = false;
    let watchdog = 0;
    const wanted = () => visible && !document.hidden;
    const refuse = () => {
      setRefused(true);
      // Nothing else to move on a wide screen: back to the play button.
      if (shape === "desktop") setChoice(null);
    };
    const play = () => {
      if (!wanted()) return;
      video.play().catch((error: unknown) => {
        // Only a refusal counts: a pause or a new source also ends the promise.
        if (wanted() && video.paused && error instanceof DOMException && error.name === "NotAllowedError") refuse();
      });
      // Accepted, with data to show, but never moving counts as refused too.
      const from = video.currentTime;
      window.clearTimeout(watchdog);
      watchdog = window.setTimeout(() => {
        if (wanted() && video.currentTime === from && video.readyState >= 3) refuse();
      }, 4000);
    };
    const observer = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      if (visible) play();
      else video.pause();
    });
    observer.observe(frame);
    document.addEventListener("visibilitychange", play);
    return () => {
      visible = false;
      window.clearTimeout(watchdog);
      observer.disconnect();
      document.removeEventListener("visibilitychange", play);
      video.pause();
    };
  }, [showFilm, shape, paused]);

  const toggle = () => {
    // Safari only starts a film it refused before from inside the press itself.
    flushSync(() => setChoice(!paused));
    if (paused) videoRef.current?.play().catch(() => {});
  };

  return (
    <div className="home-hero">
      {/* What the system asks for is what most visitors have; the drawings below are lazy
          and follow the theme that was chosen here. */}
      {(["light", "dark"] as const).flatMap((each) =>
        ([["mobile", PORTRAIT], ["desktop", `(not ${PORTRAIT})`]] as const).map(([size, media]) => (
          <link
            key={`${each}-${size}`}
            rel="preload"
            as="image"
            href={poster(size, each)}
            media={`${media} and (prefers-color-scheme: ${each})`}
            fetchPriority="high"
          />
        )),
      )}
      <div className="site-container site-container--full home-hero__inner">
      <div className="home-hero__text">{children}</div>
      <div ref={frameRef} className="home-hero__frame" role="img" aria-label={alt}>
        {(["light", "dark"] as const).map((each) => (
          <picture key={each} className={`home-hero__still home-hero__still--${each}`} hidden={covered}>
            <source media={PORTRAIT} srcSet={poster("mobile", each)} />
            {/* Lazy, so the theme that hides it never asks for it. */}
            <img
              ref={(node) => {
                // It may have loaded before hydration.
                if (node?.complete && node.naturalWidth > 0) setReady(true);
              }}
              src={poster("desktop", each)}
              alt=""
              loading="lazy"
              fetchPriority="high"
              onLoad={() => setReady(true)}
              onError={() => setReady(true)}
            />
          </picture>
        ))}
        {showFilm ? (
          <div key={shape} data-shown={shown === shape ? "" : undefined} className="home-hero__film" aria-hidden="true">
            <video
              ref={videoRef}
              muted
              loop
              playsInline
              disablePictureInPicture
              preload="auto"
              tabIndex={-1}
            >
              <source src={`${film(shape)}.av1.mp4`} type='video/mp4; codecs="av01.0.08M.08"' />
              <source src={`${film(shape)}.mp4`} type="video/mp4" onError={() => setFailed(shape)} />
            </video>
            <canvas ref={canvasRef} />
          </div>
        ) : null}
        {showAnimation ? (
          // eslint-disable-next-line @next/next/no-img-element -- animated, and served as drawn
          <img
            key={theme}
            src={`${film("mobile")}-${theme}.webp`}
            alt=""
            className="home-hero__film"
            data-shown={animationShown === theme ? "" : undefined}
            onLoad={() => setAnimationShown(theme)}
          />
        ) : null}
      </div>
      <button
        type="button"
        className="home-hero__pause"
        aria-label={paused ? labels.play : labels.pause}
        hidden={broken && !animated}
        onClick={toggle}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={paused ? "M8 5.5v13l10.5-6.5z" : "M7 5.5h3.5v13H7zM13.5 5.5H17v13h-3.5z"} />
        </svg>
      </button>
      </div>
    </div>
  );
}
