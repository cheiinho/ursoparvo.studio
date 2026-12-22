"use client";

import Image from "next/image";
import type { CSSProperties, KeyboardEvent, MouseEvent, PointerEvent } from "react";
import { cropFrame, FORMATS, type Focus, type TileFormat } from "@/content/gallery/layout";
import { MEDIA, type MediaId } from "@/content/gallery/media";
import type { DemoContent } from "@/content/gallery/types";
import Icon from "@/components/case/Icon";

const STEP = 2;
const limit = (value: number) => Math.round(Math.min(100, Math.max(0, value)));

const KEYS: Record<string, [number, number]> = {
  ArrowLeft: [-STEP, 0],
  ArrowRight: [STEP, 0],
  ArrowUp: [0, -STEP],
  ArrowDown: [0, STEP],
};

type FocusPickerProps = {
  id: MediaId;
  tile: TileFormat;
  focus: Focus;
  onChange: (focus: Focus) => void;
  ui: DemoContent["focus"];
};

/** The whole file, the part the tile shows, and the point the crop has to keep. */
export default function FocusPicker({ id, tile, focus, onChange, ui }: FocusPickerProps) {
  const { format, image } = MEDIA[id];
  const [w, h] = FORMATS[format];
  const frame = cropFrame(format, tile, focus);

  const moveTo = ({ currentTarget, clientX, clientY }: PointerEvent | MouseEvent) => {
    const box = currentTarget.getBoundingClientRect();
    onChange({
      x: limit(((clientX - box.left) / box.width) * 100),
      y: limit(((clientY - box.top) / box.height) * 100),
    });
  };

  // Either slider answers to the four arrows, so one tab stop moves the point anywhere.
  const onKeyDown = (event: KeyboardEvent) => {
    const by = KEYS[event.key];
    if (!by) return;
    event.preventDefault();
    onChange({ x: limit(focus.x + by[0]), y: limit(focus.y + by[1]) });
  };

  return (
    <div className="gg-focus" role="group" aria-label={ui.label}>
      <p className="case-label" aria-hidden="true">
        {ui.label}
      </p>
      {/* A tap or a click places the point. A finger only drags from the point, so the page still scrolls. */}
      <div
        className="gg-focus__pad"
        style={{ "--ratio": w / h } as CSSProperties}
        onClick={moveTo}
        onPointerDown={(event) => {
          const onPoint = (event.target as Element).closest(".gg-focus__point");
          if (event.pointerType !== "mouse" && !onPoint) return;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) moveTo(event);
        }}
      >
        <div className="gg-focus__image">
          <Image src={image} alt="" fill sizes="360px" draggable={false} />
          <span
            className="gg-focus__frame"
            style={{
              left: `${frame.x}%`,
              top: `${frame.y}%`,
              width: `${frame.w}%`,
              height: `${frame.h}%`,
            }}
          />
        </div>
        <span className="gg-focus__point" style={{ left: `${focus.x}%`, top: `${focus.y}%` }} />
        {(["x", "y"] as const).map((axis) => (
          <input
            key={axis}
            type="range"
            className="sr-only"
            min={0}
            max={100}
            value={focus[axis]}
            aria-label={ui[axis]}
            aria-valuetext={`${focus[axis]}%`}
            onKeyDown={onKeyDown}
            onChange={(event) => onChange({ ...focus, [axis]: Number(event.target.value) })}
            onClick={(event) => event.stopPropagation()}
          />
        ))}
      </div>
      <p className="type-nota text-secondary">
        {frame.w === 100 && frame.h === 100 ? ui.whole : ui.hint}
      </p>
      <button type="button" className="gg-button" onClick={() => onChange({ x: 50, y: 50 })}>
        <Icon name="focus" inline />
        {ui.centre}
      </button>
    </div>
  );
}
