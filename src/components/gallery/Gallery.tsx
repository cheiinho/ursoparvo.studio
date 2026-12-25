"use client";

import { LazyMotion, MotionConfig } from "framer-motion";
import * as m from "framer-motion/m";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { Focus, Slot } from "@/content/gallery/layout";
import { MEDIA, type MediaId } from "@/content/gallery/media";
import { LANGUAGES, type GalleryUi, type Language, type Line, type MediaText } from "@/content/gallery/types";
import { focusStyle, inLanguage, slotStyle } from "./layout-style";
import LoopingVideo from "./LoopingVideo";
import { morph } from "./morph";
import OpenGallery from "./OpenGallery";
import { pieceOffset } from "./pieces";
import { useAutoplay, useReducedMotion } from "./preferences";
import Icon from "@/components/case/Icon";

/** The code that moves the tiles arrives after the page. */
const travel = () => import("./motionFeatures").then((features) => features.default);

export type GalleryItem = {
  id: MediaId;
  text: MediaText;
  /** Left out, the file's own. */
  focus?: Focus;
};

/** How long tiles take to reach a new place, in seconds. */
export const TRAVEL_S = 0.7;

export type GalleryLayout = "grid" | "list";

type GalleryProps = {
  slots: readonly Slot[];
  items: readonly GalleryItem[];
  ui: GalleryUi;
  /** Language of the texts and controls. It sets the direction of the whole gallery. */
  language: Language;
  /** Tells this gallery from the others on the page, for screen readers. */
  name?: string;
  /** Line of the brand the gallery is dressed for. */
  line?: Line;
  /**
   * Forces a layout, so a change can be animated. Left out, the component
   * chooses by its own width, in CSS.
   */
  layout?: GalleryLayout;
  /** Whether tiles travel to their new place or reflow at once. */
  animated?: boolean;
  /** Place of the tile whose text is being written, which stays in view. */
  editing?: number;
};

/** The component itself: three closed columns or one list, and the open gallery behind it. */
export default function Gallery({
  slots,
  items,
  ui,
  language,
  name,
  line = "core",
  layout,
  animated = true,
  editing,
}: GalleryProps) {
  const uid = useId();
  const reduced = useReducedMotion();
  const autoplay = useAutoplay();
  const [choice, setChoice] = useState<boolean | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  // Tiles fade in when they join a gallery that is already on the page, not on load.
  const [settled, setSettled] = useState(false);
  const [failed, setFailed] = useState<readonly MediaId[]>([]);
  const [stills, setStills] = useState<string[]>([]);
  const grid = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);

  const playing = choice ?? autoplay;
  const hasVideo = items.some(({ id }) => MEDIA[id].kind === "video");

  useEffect(() => {
    const frame = requestAnimationFrame(() => setSettled(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const tileAt = (index: number) =>
    grid.current?.children[index]?.querySelector<HTMLElement>(".gg-tile__button");
  const pieceAt = (index: number) =>
    track.current?.children[index]?.querySelector<HTMLElement>(".gg-open__frame");

  const show = (index: number) => {
    const images = grid.current?.querySelectorAll<HTMLImageElement>("img") ?? [];
    setStills(Array.from(images, (image) => image.currentSrc));
    morph(tileAt(index), reduced, () => {
      flushSync(() => setOpen(index));
      dialog.current?.showModal();
      if (track.current) track.current.scrollLeft = pieceOffset(track.current, index);
      return pieceAt(index);
    });
  };

  /** Goes back to the tile of the piece on screen, which may not be the one that was opened. */
  const close = () => {
    if (open === null) return;
    morph(pieceAt(open), reduced, () => {
      dialog.current?.close();
      flushSync(() => setOpen(null));
      const tile = tileAt(open);
      tile?.scrollIntoView({ block: "nearest", behavior: "instant" });
      tile?.focus({ preventScroll: true });
      return tile;
    });
  };

  return (
    <section className="gg-gallery" data-line={line} aria-label={name ? `${ui.gallery}: ${name}` : ui.gallery} {...inLanguage(language)}>
      {hasVideo ? (
        <button type="button" className="gg-button" onClick={() => setChoice(!playing)}>
          <Icon name={playing ? "hold" : "play"} inline />
          {playing ? ui.pause : ui.play}
        </button>
      ) : null}

      <LazyMotion features={travel}>
      <MotionConfig
        reducedMotion="user"
        transition={{ duration: animated ? TRAVEL_S : 0, ease: [0.16, 1, 0.3, 1] }}
      >
        <ul ref={grid} className="gg-grid" data-layout={layout}>
          {items.map(({ id, text, focus }, index) => {
            const media = MEDIA[id];
            const title = [text.overline, text.headline, text.description].filter(Boolean).join(". ");
            return (
              <m.li
                key={id}
                className="gg-tile"
                data-editing={index === editing || undefined}
                data-failed={failed.includes(id) || undefined}
                style={{
                  ...slotStyle(slots[index]),
                  ...focusStyle(id, slots[index].format, focus),
                }}
                layout
                layoutDependency={`${layout} ${items.length} ${index} ${LANGUAGES[language].dir}`}
                initial={settled ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
              >
                <button
                  type="button"
                  className="gg-tile__button"
                  aria-label={title ? `${ui.open}: ${title}` : undefined}
                  aria-describedby={title && text.alt ? `${uid}-${id}-image` : undefined}
                  onClick={() => show(index)}
                >
                  {/* The still stays underneath, so a video never opens on an empty tile */}
                  <Image
                    id={`${uid}-${id}-image`}
                    className="gg-tile__media"
                    src={media.image}
                    alt={media.video && text.alt ? `${ui.video}: ${text.alt}` : text.alt}
                    fill
                    sizes="(min-width: 1100px) 860px, 100vw"
                    onError={() => setFailed((ids) => [...ids, id])}
                  />
                  {media.video ? (
                    <LoopingVideo video={media.video} playing={playing && open === null} />
                  ) : null}
                  {text.overline || text.headline || text.description ? (
                    <span className="gg-tile__text">
                      <span className="gg-tile__overline">{text.overline}</span>{" "}
                      <span className="gg-tile__headline">{text.headline}</span>{" "}
                      <span className="gg-tile__description">{text.description}</span>
                    </span>
                  ) : null}
                  {title ? null : <span className="sr-only">{ui.open}</span>}
                </button>
              </m.li>
            );
          })}
        </ul>
      </MotionConfig>
      </LazyMotion>

      <OpenGallery
        dialog={dialog}
        track={track}
        items={items}
        open={open}
        stills={stills}
        playing={playing}
        reduced={reduced}
        dir={LANGUAGES[language].dir}
        ui={ui}
        onMove={setOpen}
        onClose={close}
        onClosed={() => setOpen(null)}
      />
    </section>
  );
}
