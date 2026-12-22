"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { COLUMNS, COMPOSITIONS, heightOf, SIXTHS } from "@/content/gallery/layout";
import { MEDIA, STARTING_MEDIA } from "@/content/gallery/media";
import type { GalleryContent, MediaText } from "@/content/gallery/types";
import { focusStyle } from "./layout-style";
import LoopingVideo from "./LoopingVideo";
import { useAutoplay, useReducedMotion } from "./preferences";
import Icon from "@/components/case/Icon";

type Box = { x: number; y: number; w: number; h: number; hidden?: boolean };

/** The stage is as wide and as tall as the seven-tile composition. */
const STAGE = COLUMNS * SIXTHS;
const SLOTS = COMPOSITIONS[7];
const FILES = STARTING_MEDIA[7];
const STEP_MS = 2600;

const final: Box[] = SLOTS.map(({ format, column, top, span }) => ({
  x: column * SIXTHS,
  y: top,
  w: span * SIXTHS,
  h: heightOf(format, span),
}));

/** One tile per format: 2:3, 1:1 and 3:2, each one column wide. */
const SAMPLES = [0, 2, 3];
const LEAD = 2;

const LIST_WIDTH = 5;
const list: Box[] = SLOTS.map(({ format }, index) => {
  const scale = LIST_WIDTH / SIXTHS;
  const above = SLOTS.slice(0, index).reduce((sum, slot) => sum + heightOf(slot.format), 0);
  return {
    x: (STAGE - LIST_WIDTH) / 2,
    y: above * scale,
    w: LIST_WIDTH,
    h: heightOf(format) * scale,
  };
});

const STEPS: Box[][] = [
  SLOTS.map((_, index) => ({ x: 3, y: 3, w: 12, h: 12, hidden: index !== LEAD })),
  SLOTS.map(({ format }, index) => {
    const place = SAMPLES.indexOf(index);
    const h = heightOf(format);
    return {
      x: Math.max(place, 0) * SIXTHS,
      y: (STAGE - h) / 2,
      w: SIXTHS,
      h,
      hidden: place < 0,
    };
  }),
  final.map((box, index) => ({ ...box, y: box.y + 3, hidden: index > 1 })),
  final,
  list,
];

const percent = (value: number) => `${(value / STAGE) * 100}%`;

/** How the component is made, played through once and then at the reader's pace. */
export default function BuildScene({
  content: c,
  sample,
}: {
  content: GalleryContent["build"];
  /** Text of the tile that stands alone in the first step. */
  sample: MediaText;
}) {
  const reduced = useReducedMotion();
  const autoplay = useAutoplay();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const last = STEPS.length - 1;

  // Starts by itself the first time the stage is well in view.
  useEffect(() => {
    if (reduced || !stage.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPlaying(true);
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, [reduced]);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      setStep(Math.min(step + 1, last));
      if (step + 1 >= last) setPlaying(false);
    }, STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, step, last]);

  const toggle = () => {
    if (!playing && step === last) setStep(0);
    setPlaying(!playing);
  };

  return (
    <div className="gg-build">
      <div ref={stage} className={`gg-stage gg-stage--${step + 1}`} aria-hidden="true">
        <div className="gg-stage__columns">
          {Array.from({ length: COLUMNS }, (_, index) => (
            <span key={index} />
          ))}
        </div>
        <div className="gg-stage__phone" />
        {STEPS[step].map((box, index) => {
          const { image, video } = MEDIA[FILES[index]];
          return (
            <div
              key={FILES[index]}
              className="gg-stage__tile"
              style={
                {
                  left: percent(box.x),
                  top: percent(box.y),
                  width: percent(box.w),
                  height: percent(box.h),
                  opacity: box.hidden ? 0 : 1,
                  "--order": index,
                } as CSSProperties
              }
            >
              <div className="gg-stage__face" style={focusStyle(FILES[index], SLOTS[index].format)}>
                <Image src={image} alt="" fill sizes="(min-width: 768px) 420px, 66vw" />
                {video ? (
                  <LoopingVideo video={video} playing={autoplay && playing && !box.hidden} />
                ) : null}
                {step === 0 ? (
                  <span className="gg-tile__text gg-stage__text">
                    <span className="gg-tile__overline">{sample.overline}</span>
                    <span className="gg-tile__headline">{sample.headline}</span>
                    <span className="gg-stage__description">{sample.description}</span>
                  </span>
                ) : (
                  <span className="gg-stage__label">
                    {step === 1 ? SLOTS[index].format : index + 1}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="gg-build__steps">
        <ol>
          {c.steps.map((item, index) => (
            <li key={item.title}>
              <button
                type="button"
                aria-current={index === step ? "step" : undefined}
                onClick={() => {
                  setPlaying(false);
                  setStep(index);
                }}
              >
                <span className="gg-build__number">{index + 1}</span>
                <span>
                  <span className="gg-build__title">{item.title}</span>
                  <span className="gg-build__detail">{item.detail}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <button type="button" className="gg-button" onClick={toggle}>
          <Icon name={playing ? "hold" : "play"} inline />
          {playing ? c.pause : c.play}
        </button>
      </div>
    </div>
  );
}
