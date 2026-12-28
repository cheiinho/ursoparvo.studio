"use client";

import { type RefObject, useEffect, useRef, useState } from "react";
import Icon from "@/components/case/Icon";
import type { EloContent } from "@/content/elo/types";
import { Choice } from "./controls";

type Label = EloContent["hero"];

/** Second in which each scene of the film starts. */
const STARTS = [0, 6, 11, 17, 22, 27];

/** The whole film, silent and in a loop. It rests off screen and when the reader stops it. */
export function Film({
  t,
  player = null,
  onTime,
}: {
  t: Label;
  player?: RefObject<HTMLVideoElement | null> | null;
  onTime?: (seconds: number) => void;
}) {
  const own = useRef<HTMLVideoElement>(null);
  const ref = player ?? own;
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    stopped.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        // A refused autoplay leaves the first frame and the button in place.
        else if (!stopped.current) video.play().catch(() => {});
      },
      { threshold: 0.2 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [ref]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    stopped.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className="el-film">
      <video
        ref={ref}
        src="/elo/elo-filme.mp4"
        poster="/images/elo/film.webp"
        width={1280}
        height={720}
        aria-label={t.film}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => onTime?.(event.currentTarget.currentTime)}
      />
      <button type="button" onClick={toggle} aria-label={playing ? t.pause : t.play}>
        <Icon name={playing ? "pause" : "play"} />
      </button>
    </div>
  );
}

/** The film with its six scenes, which follow it and can be chosen. */
export function FilmScenes({ t, label }: { t: EloContent["film"]; label: Label }) {
  const player = useRef<HTMLVideoElement>(null);
  const [scene, setScene] = useState(0);
  return (
    <div className="el-scenes">
      <Film t={label} player={player} onTime={(now) => setScene(STARTS.findLastIndex((start) => now >= start))} />
      <Choice
        legend={t.choose}
        options={t.scenes.map(({ trade }, n) => [String(n), trade] as const)}
        value={String(scene)}
        onChange={(id) => {
          setScene(Number(id));
          // A little past the cut, so the frame already belongs to the scene.
          if (player.current) player.current.currentTime = STARTS[Number(id)] + 0.1;
        }}
      />
      <p className="type-h3">{t.scenes[scene].gesture}</p>
    </div>
  );
}
