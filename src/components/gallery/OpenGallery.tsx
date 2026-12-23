"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties, type RefObject } from "react";
import { FORMATS } from "@/content/gallery/layout";
import { MEDIA } from "@/content/gallery/media";
import type { GalleryUi } from "@/content/gallery/types";
import { fill } from "@/components/case/fill";
import type { GalleryItem } from "./Gallery";
import { pieceOffset } from "./pieces";
import VideoSources from "./VideoSources";
import Icon from "@/components/case/Icon";

type OpenGalleryProps = {
  dialog: RefObject<HTMLDialogElement | null>;
  track: RefObject<HTMLDivElement | null>;
  items: readonly GalleryItem[];
  /** Piece on screen, or null while the gallery is closed. */
  open: number | null;
  /** What each tile had loaded, shown until the larger file arrives. */
  stills: readonly string[];
  playing: boolean;
  reduced: boolean;
  dir: "ltr" | "rtl";
  ui: GalleryUi;
  onMove: (index: number) => void;
  /** Asks to close, so the piece can travel back to its tile. */
  onClose: () => void;
  onClosed: () => void;
};

/** The gallery at full size: one piece per screen, moved by finger, buttons or arrow keys. */
export default function OpenGallery({
  dialog,
  track,
  items,
  open,
  stills,
  playing,
  reduced,
  dir,
  ui,
  onMove,
  onClose,
  onClosed,
}: OpenGalleryProps) {
  /** Piece a button or key is scrolling to. Until it arrives, scrolling does not choose the piece. */
  const target = useRef<number | null>(null);
  const width = useRef(0);
  const isOpen = open !== null;

  // Turning the phone changes the width of every piece: stay on the same one.
  const latest = useRef(open);
  useEffect(() => {
    latest.current = open;
  }, [open]);
  useEffect(() => {
    const element = track.current;
    if (!isOpen || !element) return;
    const observer = new ResizeObserver(() => {
      if (width.current !== element.clientWidth) {
        element.scrollLeft = pieceOffset(element, latest.current ?? 0);
      }
      width.current = element.clientWidth;
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      target.current = null;
      width.current = 0;
    };
  }, [isOpen, track]);

  const step = (by: number) => {
    if (open === null || !track.current) return;
    const next = (open + by + items.length) % items.length;
    target.current = next;
    onMove(next);
    track.current.scrollTo({
      left: pieceOffset(track.current, next),
      // From the last piece to the first there is nothing to travel through.
      behavior: reduced || Math.abs(next - open) > 1 ? "instant" : "smooth",
    });
  };

  const release = () => {
    target.current = null;
  };

  return (
    <dialog
      ref={dialog}
      className="gg-dialog"
      aria-label={(open !== null && items[open]?.text.headline) || ui.gallery}
      onClose={onClosed}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        // The player uses the arrows to seek.
        if (event.target instanceof HTMLVideoElement) return;
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        // Forward is where the reading goes.
        step(event.key === (dir === "rtl" ? "ArrowLeft" : "ArrowRight") ? 1 : -1);
      }}
    >
      {open !== null ? (
        <div className="gg-open">
          <div className="gg-open__bar">
            <p aria-live="polite">{fill(ui.position, { n: open + 1, total: items.length })}</p>
            <button type="button" className="gg-button" onClick={onClose}>
              <Icon name="cross" inline />
              {ui.close}
            </button>
          </div>
          <div
            ref={track}
            className="gg-open__track"
            role="group"
            aria-label={ui.gallery}
            tabIndex={0}
            onPointerDown={release}
            onWheel={release}
            onScroll={({ currentTarget: { scrollLeft, clientWidth } }) => {
              // A resize scrolls too; the observer above puts that right.
              if (!clientWidth || clientWidth !== width.current) return;
              const position = Math.abs(scrollLeft) / clientWidth;
              if (target.current !== null) {
                if (Math.abs(position - target.current) < 0.02) release();
                return;
              }
              const nearest = Math.round(position);
              if (nearest !== open) onMove(nearest);
            }}
          >
            {items.map((item, index) => (
              <OpenPiece
                key={item.id}
                item={item}
                still={stills[index]}
                distance={Math.abs(index - open)}
                autoPlay={playing}
              />
            ))}
          </div>
          <div className="gg-open__nav">
            <button type="button" className="gg-button" onClick={() => step(-1)}>
              <Icon name="back" inline />
              {ui.previous}
            </button>
            <button type="button" className="gg-button" onClick={() => step(1)}>
              {ui.next}
              <Icon name="arrow" inline />
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

function OpenPiece({
  item: { id, text },
  still,
  distance,
  autoPlay,
}: {
  item: GalleryItem;
  still?: string;
  /** How many pieces away from the one on screen. */
  distance: number;
  autoPlay: boolean;
}) {
  const media = MEDIA[id];
  const [w, h] = FORMATS[media.format];
  return (
    <div className="gg-open__piece" aria-hidden={distance > 0}>
      <div className="gg-open__stage">
        <div
          className="gg-open__frame"
          style={
            {
              "--ratio": w / h,
              backgroundImage: still ? `url("${still}")` : undefined,
            } as CSSProperties
          }
        >
          {media.video && distance === 0 ? (
            <video
              aria-label={text.alt}
              // Some browsers paint a stopped video grey, over the still behind it.
              poster={still}
              // Stopped means nothing is downloaded until the reader presses play.
              preload={autoPlay ? "auto" : "none"}
              autoPlay={autoPlay}
              muted
              loop
              playsInline
              controls
            >
              <VideoSources video={media.video} />
            </video>
          ) : null}
          {!media.video && distance <= 1 ? (
            <Image src={media.image} alt={text.alt} fill sizes="100vw" loading="eager" />
          ) : null}
        </div>
      </div>
      <div className="gg-open__text">
        {text.overline ? <p className="gg-open__overline">{text.overline}</p> : null}
        {text.headline ? <h2>{text.headline}</h2> : null}
        {text.description ? <p>{text.description}</p> : null}
      </div>
    </div>
  );
}
