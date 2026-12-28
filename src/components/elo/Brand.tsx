"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { fill } from "@/components/case/fill";
import { COLOURS, LOGO, LOGO_BOX } from "@/content/elo/brand";
import type { EloContent } from "@/content/elo/types";
import type { Lang } from "@/lib/i18n";
import { Choice } from "./controls";
import { Drawn, LetterCrop, Mark } from "./Mark";

/** The movement of the pen through each letter, in the order they are written. */
const PEN = [
  "M4 40L30 61L55 80L95 101L122 99L136 88L134 74L130 60L119 52L102 49L82 52L58 68L46 88L47 116L58 136L80 151L102 154L142 143",
  "M182 -8L171 62L169 94L170 122L177 166L190 184L212 195L237 195L255 188L272 172",
  "M296 22L278 37L234 62L220 83L220 106L234 128L258 139L284 139L304 130L318 111L316 90L299 80L262 79",
];

/** The logo, written once when the page opens. */
export function WrittenMark() {
  const id = useId();
  return (
    <svg viewBox={LOGO_BOX} className="el-written" aria-hidden="true">
      <mask id={id} maskUnits="userSpaceOnUse" x="-20" y="-20" width="380" height="260">
        {PEN.map((d) => (
          <path key={d} d={d} pathLength={1} />
        ))}
      </mask>
      <path d={LOGO} fill="currentColor" mask={`url(#${id})`} />
    </svg>
  );
}

export function Plate({ src, alt, ratio, sizes }: { src: string; alt: string; ratio: number; sizes?: string }) {
  return (
    <Image
      src={`/images/elo/${src}.webp`}
      alt={alt}
      width={2400}
      height={Math.round(2400 / ratio)}
      sizes={sizes ?? "(min-width: 1024px) 70vw, 100vw"}
      className="el-plate"
    />
  );
}

export function Tagline({ note }: { note: string }) {
  return (
    <div className="el-tagline">
      <Drawn name="tagline1" />
      <Drawn name="tagline2" />
      <p>{note}</p>
    </div>
  );
}

/** The logo in its three colours, then the line of the logo enlarged. */
export function LogoPlates({ logo, crop }: { logo: string; crop: string }) {
  return (
    <>
      <div className="el-marks" aria-hidden="true">
        <span>
          <Mark />
        </span>
        <span>
          <Mark />
        </span>
        <span>
          <Mark />
        </span>
      </div>
      <p className="el-words">{logo}</p>
      <div className="el-crops" aria-hidden="true">
        {(["e", "l", "o"] as const).map((letter) => (
          <LetterCrop key={letter} letter={letter} />
        ))}
      </div>
      <p className="el-words">{crop}</p>
    </>
  );
}

const FIELDS = ["coral", "canvas", "ink", "sage"] as const;

/** Each colour takes the room it takes in the brand. */
export function ColourField({ names }: { names: EloContent["look"]["names"] }) {
  return (
    <ul className="el-colours">
      {FIELDS.map((id) => (
        <li key={id} data-colour={id} style={{ background: COLOURS[id] }}>
          <span className="type-h4">{names[id]}</span>
          <span>{COLOURS[id]}</span>
        </li>
      ))}
    </ul>
  );
}

type Trade = keyof EloContent["voice"]["posters"];

/** One poster for each trade, beside the sentences the voice changed. */
export function Posters({ t, lang }: { t: EloContent["voice"]; lang: Lang }) {
  const trades = Object.keys(t.posters) as Trade[];
  const [trade, setTrade] = useState<Trade>(trades[0]);
  return (
    <div className="el-posters">
      <Choice
        legend={t.choose}
        options={trades.map((id) => [id, t.posters[id].trade] as const)}
        value={trade}
        onChange={setTrade}
      />
      <ul className="el-rewrites" aria-label={t.pairsLabel}>
        {t.pairs.map(({ before, after }) => (
          <li key={before}>
            <s>{before}</s>
            <p className="type-h3">{after}</p>
          </li>
        ))}
      </ul>
      <div className="el-posters__sheet" role="status">
        <Image
          src={`/images/elo/poster-${trade}-${lang}.webp`}
          alt={fill(t.poster, { line: t.posters[trade].lines.join(" ") })}
          width={1200}
          height={1600}
          sizes="(min-width: 768px) 36rem, 100vw"
          className="el-plate"
        />
      </div>
    </div>
  );
}
