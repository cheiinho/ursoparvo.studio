"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { SceneDict } from "@/content/dict/types";

const PORTRAIT = "(max-aspect-ratio: 1/1)";
const LANDSCAPE = `(not ${PORTRAIT})`;
const REDUCED = "(prefers-reduced-motion: reduce)";
const MOTION_OK = "(prefers-reduced-motion: no-preference)";
const CHOICE_KEY = "urso-hero-motion";

type Choice = "play" | "pause";
type Connection = EventTarget & { saveData?: boolean };

const file = (shape: "mobile" | "desktop", suffix: string) => `/hero/pescar-${shape}${suffix}`;

function subscribeMedia(onChange: () => void) {
  const queries = [PORTRAIT, REDUCED].map((query) => window.matchMedia(query));
  const connection = (navigator as Navigator & { connection?: Connection }).connection;
  queries.forEach((query) => query.addEventListener("change", onChange));
  connection?.addEventListener?.("change", onChange);
  return () => {
    queries.forEach((query) => query.removeEventListener("change", onChange));
    connection?.removeEventListener?.("change", onChange);
  };
}

const readShape = () => (window.matchMedia(PORTRAIT).matches ? "mobile" : "desktop");

/** The visitor asked for less motion or less data. */
const readQuiet = () =>
  window.matchMedia(REDUCED).matches ||
  Boolean((navigator as Navigator & { connection?: Connection }).connection?.saveData);

/* The visitor's choice, for the session. Kept in memory too, in case storage is blocked. */
let memory: Choice | null = null;
const choiceListeners = new Set<() => void>();

function subscribeChoice(onChange: () => void) {
  choiceListeners.add(onChange);
  return () => {
    choiceListeners.delete(onChange);
  };
}

function readChoice(): Choice | null {
  if (memory) return memory;
  try {
    const stored = window.sessionStorage.getItem(CHOICE_KEY);
    if (stored === "play" || stored === "pause") return stored;
  } catch {}
  return null;
}

function storeChoice(choice: Choice) {
  memory = choice;
  try {
    window.sessionStorage.setItem(CHOICE_KEY, choice);
  } catch {}
  choiceListeners.forEach((listener) => listener());
}

/**
 * The bear fishing, on the home page. The server sends the image alone; the
 * video is only requested in the browser, once the orientation and the
 * visitor's preferences are known.
 */
export default function HeroScene({ labels }: { labels: SceneDict }) {
  const shape = useSyncExternalStore(subscribeMedia, readShape, () => null);
  const quiet = useSyncExternalStore(subscribeMedia, readQuiet, () => false);
  const choice = useSyncExternalStore(subscribeChoice, readChoice, () => null);
  /** The browser refused to start the video without a press. */
  const [blocked, setBlocked] = useState(false);
  /** The first image has arrived, so the video no longer competes with it. */
  const [imageReady, setImageReady] = useState(false);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  /** The video was asked for: a pause then holds its frame instead of removing it. */
  const [opened, setOpened] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const src = shape && file(shape, ".mp4");
  const failed = src !== null && src === failedSrc;
  const playing = src !== null && !blocked && (choice ? choice === "play" : !quiet);
  if (playing && imageReady && !opened) setOpened(true);
  const showVideo = opened && !failed;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showVideo) return;
    // React sets the property only; iOS looks for the attribute.
    video.defaultMuted = true;
    if (!playing) {
      video.pause();
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (!entries[entries.length - 1].isIntersecting) {
        video.pause();
        return;
      }
      video.play().catch((error: DOMException) => {
        if (error.name !== "NotAllowedError") return;
        setBlocked(true);
        setOpened(false);
      });
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [playing, showVideo, src]);

  const toggle = () => {
    setBlocked(false);
    storeChoice(playing ? "pause" : "play");
  };

  const image = src === null || showVideo || (playing && !failed) ? "-poster.jpg" : "-still.jpg";

  return (
    <>
      <link rel="preload" as="image" href={file("mobile", "-poster.jpg")} media={`${PORTRAIT} and ${MOTION_OK}`} fetchPriority="high" />
      <link rel="preload" as="image" href={file("desktop", "-poster.jpg")} media={`${LANDSCAPE} and ${MOTION_OK}`} fetchPriority="high" />
      <div className="home-hero__frame">
        <picture>
          <source media={`${REDUCED} and ${PORTRAIT}`} srcSet={file("mobile", "-still.jpg")} />
          <source media={REDUCED} srcSet={file("desktop", "-still.jpg")} />
          <source media={PORTRAIT} srcSet={file("mobile", image)} />
          {/* The files are served as drawn: the optimiser could shift the yellow. */}
          <img
            ref={(node) => {
              // It may have loaded before hydration.
              if (node?.complete) setImageReady(true);
            }}
            src={file("desktop", image)}
            alt={labels.alt}
            fetchPriority="high"
            onLoad={() => setImageReady(true)}
            onError={() => setImageReady(true)}
          />
        </picture>
        {showVideo && shape && src ? (
          <video
            key={src}
            ref={videoRef}
            src={src}
            poster={file(shape, "-poster.jpg")}
            autoPlay={playing}
            muted
            loop
            playsInline
            disablePictureInPicture
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
            onError={() => setFailedSrc(src)}
          />
        ) : null}
      </div>
      <div className="home-hero__controls">
        {src && !failed ? (
          <button type="button" className="home-hero__toggle type-body-sm" onClick={toggle}>
            {playing ? labels.pause : labels.play}
          </button>
        ) : null}
      </div>
    </>
  );
}
