"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useDark } from "@/lib/useDark";
import { Scene } from "./scene";
import "./hero.css";

const STILL = "(prefers-reduced-motion: reduce)";
/** At rest, thirty drawings a second are plenty and spare the battery. */
const CALM_FRAME = 1 / 31;

function subscribeStill(onChange: () => void) {
  const media = window.matchMedia(STILL);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

type HeroProps = {
  alt: string;
  nightAlt: string;
  labels: { pause: string; play: string };
};

/**
 * The bear on the home page. By day it fishes; in the dark theme it sleeps under
 * the stars. All of it is drawn by scene.ts. The server sends a still of each
 * scene, so there is always a bear.
 */
export default function Hero({ alt, nightAlt, labels }: HeroProps) {
  const dark = useDark();
  const still = useSyncExternalStore(subscribeStill, () => window.matchMedia(STILL).matches, () => false);
  /** What the visitor chose; until then, what the system asks for. */
  const [choice, setChoice] = useState<boolean | null>(null);
  const paused = choice ?? still;
  /** The canvas is on screen, in place of the stills. */
  const [drawn, setDrawn] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<Scene | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    // Without a canvas the two stills fade into each other.
    if (dark === null || !hero || !stage || !canvas || !context) return;

    const scene = (sceneRef.current ??= new Scene(canvas, context, dark));
    if (paused) scene.settle(dark);

    const measure = () => {
      const from = hero.getBoundingClientRect();
      const box = stage.getBoundingClientRect();
      // What sits over the sky, so no star is drawn under it
      const busy = Array.from(document.querySelectorAll(".site-header :is(a, button)"), (item) => {
        const { left, top, right, bottom } = item.getBoundingClientRect();
        return { left: left - from.left, top: top - from.top, right: right - from.left, bottom: bottom - from.top };
      });
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      scene.resize(from.width, from.height, ratio, { left: box.left - from.left, top: box.top - from.top, width: box.width }, busy);
      scene.draw();
      setDrawn(true);
    };

    let frame = 0;
    let last = 0;
    let visible = true;
    const moving = () => !paused && visible && !document.hidden;
    const tick = (now: number) => {
      if (!last) last = now;
      const seconds = (now - last) / 1000;
      if (seconds >= (scene.calm ? CALM_FRAME : 0)) {
        last = now;
        // After a stall, go on from where it was instead of jumping ahead.
        scene.step(Math.min(seconds, 1 / 20), dark);
        scene.draw();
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
    // Fires once on its own, for the first drawing
    const sized = new ResizeObserver(measure);
    sized.observe(hero);
    document.addEventListener("visibilitychange", run);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      sized.disconnect();
      document.removeEventListener("visibilitychange", run);
    };
  }, [dark, paused]);

  return (
    <div className="home-hero" ref={heroRef} data-drawn={drawn ? "" : undefined}>
      <canvas ref={canvasRef} className="home-hero__drawing" role="img" aria-label={dark ? nightAlt : alt} />
      <div className="home-hero__frame">
        <div className="home-hero__stage" ref={stageRef}>
          {/* Served as drawn: the image optimiser could shift the yellow. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="home-hero__day" src="/hero/day.webp" alt={alt} fetchPriority="high" />
          {/* Lazy, so the light theme, which hides it, never asks for it */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="home-hero__night" src="/hero/night.webp" alt={nightAlt} loading="lazy" />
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
