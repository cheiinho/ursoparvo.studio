"use client";

import { motion, MotionConfig } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { FORMATS, type Slot } from "@/content/gallery/layout";
import { MEDIA, type MediaId } from "@/content/gallery/media";
import type { DemoContent, MediaText } from "@/content/gallery/types";
import { slotStyle } from "./layout-style";
import { useReducedMotion } from "./useReducedMotion";

export type GalleryItem = { id: MediaId; text: MediaText };

/** Muted loop that runs only while it is on screen and the gallery is playing. */
function LoopingVideo({ src, playing }: { src: string; playing: boolean }) {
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

/** How long tiles take to reach a new place, in seconds. */
export const TRAVEL_S = 0.7;

export type GalleryLayout = "grid" | "list";

type GalleryProps = {
  slots: readonly Slot[];
  items: readonly GalleryItem[];
  ui: DemoContent;
  /**
   * Forces a layout, so a change can be animated. Left out, the component
   * chooses by its own width, in CSS.
   */
  layout?: GalleryLayout;
  /** Whether tiles travel to their new place or reflow at once. */
  animated?: boolean;
};

/** The component itself: three closed columns or one list, and the open gallery behind it. */
export default function Gallery({ slots, items, ui, layout, animated = true }: GalleryProps) {
  const reduced = useReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  // Tiles fade in when they join a gallery that is already on the page, not on load.
  const [settled, setSettled] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  const playing = choice ?? !reduced;
  const hasVideo = items.some(({ id }) => MEDIA[id].kind === "video");
  const current = open === null ? undefined : items[open];

  useEffect(() => {
    const frame = requestAnimationFrame(() => setSettled(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const show = (index: number) => {
    setOpen(index);
    dialog.current?.showModal();
  };
  const step = (by: number) =>
    setOpen((index) => (index === null ? index : (index + by + items.length) % items.length));

  return (
    <section className="gg-gallery" aria-label={ui.gallery}>
      {hasVideo ? (
        <button type="button" className="gg-button" onClick={() => setChoice(!playing)}>
          {playing ? ui.pause : ui.play}
        </button>
      ) : null}

      <MotionConfig
        reducedMotion="user"
        transition={{ duration: animated ? TRAVEL_S : 0, ease: [0.16, 1, 0.3, 1] }}
      >
        <ul className="gg-grid" data-layout={layout}>
          {items.map(({ id, text }, index) => {
            const media = MEDIA[id];
            return (
              <motion.li
                key={id}
                className="gg-tile"
                style={slotStyle(slots[index])}
                layout
                layoutDependency={`${layout} ${items.length} ${index}`}
                initial={settled ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
              >
                <button type="button" className="gg-tile__button" onClick={() => show(index)}>
                  {/* The still stays underneath, so a video never opens on an empty tile */}
                  <Image
                    className="gg-tile__media"
                    src={media.image}
                    alt={media.video ? `${ui.video}: ${text.alt}` : text.alt}
                    fill
                    sizes="(min-width: 1100px) 860px, 100vw"
                  />
                  {media.video ? (
                    <LoopingVideo src={media.video} playing={playing && open === null} />
                  ) : null}
                  {text.overline || text.headline || text.description ? (
                    <span className="gg-tile__text">
                      <span className="gg-tile__overline">{text.overline}</span>
                      <span className="gg-tile__headline">{text.headline}</span>
                      <span className="gg-tile__description">{text.description}</span>
                    </span>
                  ) : null}
                  <span className="sr-only">{ui.open}</span>
                </button>
              </motion.li>
            );
          })}
        </ul>
      </MotionConfig>

      <dialog
        ref={dialog}
        className="gg-dialog"
        aria-label={current?.text.headline || ui.gallery}
        onClose={() => setOpen(null)}
        onKeyDown={(event) => {
          // The player uses the arrows to seek.
          if (event.target instanceof HTMLVideoElement) return;
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
      >
        {current && open !== null ? (
          <div className="gg-open">
            <div className="gg-open__bar">
              <p aria-live="polite">
                {open + 1} {ui.of} {items.length}
              </p>
              <button type="button" className="gg-button" onClick={() => dialog.current?.close()}>
                {ui.close}
              </button>
            </div>
            <OpenMedia key={current.id} item={current} autoPlay={playing} />
            <div className="gg-open__foot">
              <div className="gg-open__text">
                {current.text.overline ? (
                  <p className="gg-open__overline">{current.text.overline}</p>
                ) : null}
                {current.text.headline ? <h3>{current.text.headline}</h3> : null}
                {current.text.description ? <p>{current.text.description}</p> : null}
              </div>
              <div className="gg-open__nav">
                <button type="button" className="gg-button" onClick={() => step(-1)}>
                  {ui.previous}
                </button>
                <button type="button" className="gg-button" onClick={() => step(1)}>
                  {ui.next}
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}

function OpenMedia({ item, autoPlay }: { item: GalleryItem; autoPlay: boolean }) {
  const media = MEDIA[item.id];
  const [w, h] = FORMATS[media.format];
  return (
    <div className="gg-open__stage">
      <div className="gg-open__frame" style={{ "--ratio": w / h } as CSSProperties}>
        {media.video ? (
          <video
            src={media.video}
            poster={media.image}
            aria-label={item.text.alt}
            autoPlay={autoPlay}
            muted
            loop
            playsInline
            controls
          />
        ) : (
          <Image src={media.image} alt={item.text.alt} fill sizes="100vw" />
        )}
      </div>
    </div>
  );
}
