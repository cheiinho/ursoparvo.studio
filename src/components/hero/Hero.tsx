"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { useDark } from "@/lib/useDark";
import "./hero.css";

/** Same query as hero.css */
const PORTRAIT = "(max-aspect-ratio: 1/1)";
const STILL = "(prefers-reduced-motion: reduce)";

type Shape = "desktop" | "mobile";
type Theme = "light" | "dark";

/** How long a film may cover for the one of the other theme while it loads. */
const HANDOVER = 900;

const film = (shape: Shape, theme: Theme) => `/hero/pescar-${shape}-${theme}`;
const poster = (shape: Shape, theme: Theme) => `${film(shape, theme)}-poster.webp`;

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
};

/**
 * The bear on the home page, always fishing: it reels the river onto a stick,
 * catches a fish, eats it and casts the river back. One film for each theme,
 * drawing for drawing the same, so a change of theme goes on from where it was.
 * The server sends the first drawing, which is also where the film starts.
 */
export default function Hero({ alt, labels }: HeroProps) {
  const dark = useDark();
  const portrait = useMedia(PORTRAIT);
  const still = useMedia(STILL);
  const shape: Shape | null = portrait === null ? null : portrait ? "mobile" : "desktop";
  const theme: Theme | null = dark === null ? null : dark ? "dark" : "light";
  const source = shape && theme ? film(shape, theme) : null;

  /** What the visitor chose; until then, what the system asks for. */
  const [choice, setChoice] = useState<boolean | null>(null);
  /** The browser does not start films by itself, as an iPhone in low power mode. */
  const [refused, setRefused] = useState(false);
  /** The film on screen, in place of the first drawing. After a change of theme it
      is still the old one, held where it was, until the new one has a picture. */
  const [shown, setShown] = useState<string | null>(null);
  const [failed, setFailed] = useState<string | null>(null);

  /** The first drawing has arrived, so the film no longer competes with it. */
  const [ready, setReady] = useState(false);
  const [animationShown, setAnimationShown] = useState<string | null>(null);

  const broken = source !== null && failed === source;
  // Phones have an animated image for when films are refused; wide screens keep the drawing.
  const animated = shape === "mobile" && (refused || broken);
  const paused = choice ?? (still || (refused && !animated) || false);
  const showFilm = source !== null && ready && !broken && !animated && !(still && choice === null);
  const leaving = showFilm && shown !== null && shown !== source && shape !== null && shown.includes(shape) ? shown : null;
  const films = showFilm ? [...(leaving ? [leaving] : []), source] : [];
  const showAnimation = animated && source !== null && !paused;
  const covered = films.some((name) => name === shown) || (showAnimation && animationShown === source);

  const videoRef = useRef<HTMLVideoElement>(null);
  /** Where the bear was, kept through a change of theme or of shape. */
  const time = useRef(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showFilm) return;
    // React sets the property only; iOS looks for the attribute.
    video.muted = true;
    video.defaultMuted = true;

    const resume = () => {
      if (time.current > 0 && Math.abs(video.currentTime - time.current) > 0.2) video.currentTime = time.current;
    };
    const keep = () => {
      if (!video.seeking && video.readyState >= 2) time.current = video.currentTime;
    };
    if (video.readyState >= 1) resume();
    else video.addEventListener("loadedmetadata", resume, { once: true });
    video.addEventListener("timeupdate", keep);
    return () => {
      keep();
      video.removeEventListener("loadedmetadata", resume);
      video.removeEventListener("timeupdate", keep);
    };
  }, [showFilm, source]);

  // A film that leaves the page takes its picture with it.
  useEffect(() => {
    if (!showFilm) return;
    return () => setShown(null);
  }, [showFilm, shape]);

  // A slow connection: the first drawing of the new theme, rather than nothing.
  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(() => setShown((now) => (now === leaving ? null : now)), HANDOVER);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showFilm || paused) return;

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
    observer.observe(video);
    document.addEventListener("visibilitychange", play);
    return () => {
      visible = false;
      window.clearTimeout(watchdog);
      observer.disconnect();
      document.removeEventListener("visibilitychange", play);
      video.pause();
    };
  }, [showFilm, source, shape, paused]);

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
      <div className="home-hero__frame" role="img" aria-label={alt}>
        {(["light", "dark"] as const).map((each) => (
          <picture key={each} className={`home-hero__still home-hero__still--${each}`} hidden={covered}>
            <source media={PORTRAIT} srcSet={poster("mobile", each)} />
            {/* Served as drawn: the image optimiser could shift the yellow. Lazy, so the
                theme that hides it never asks for it. */}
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
        {films.map((name) => (
          <video
            key={name}
            ref={name === source ? videoRef : undefined}
            className={`home-hero__film home-hero__film--${name.endsWith("dark") ? "dark" : "light"}`}
            data-shown={name === shown ? "" : undefined}
            muted
            loop
            playsInline
            disablePictureInPicture
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setShown(name)}
            onSeeked={() => setShown(name)}
          >
            <source src={`${name}.av1.mp4`} type='video/mp4; codecs="av01.0.08M.08"' />
            <source src={`${name}.mp4`} type="video/mp4" onError={() => setFailed(name)} />
          </video>
        ))}
        {showAnimation ? (
          // eslint-disable-next-line @next/next/no-img-element -- animated, and served as drawn
          <img
            key={source}
            src={`${source}.webp`}
            alt=""
            className={`home-hero__film home-hero__film--${theme}`}
            data-shown={animationShown === source ? "" : undefined}
            onLoad={() => setAnimationShown(source)}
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
  );
}
