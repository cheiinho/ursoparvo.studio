"use client";

import { useState } from "react";
import MockGuide from "@/components/case/MockGuide";
import Icon from "@/components/case/Icon";
import { ACCENTS, QR, QR_SIZE, type AccentId } from "@/content/elo/brand";
import type { EloContent } from "@/content/elo/types";
import AccentPicker from "./AccentPicker";
import { Choice } from "./controls";
import { Mark } from "./Mark";

type Place = keyof EloContent["uses"]["lab"]["places"];
const PLACES: readonly Place[] = ["instagram", "whatsapp", "card"];

/** The address a name would get: no accents, no spaces. */
const handle = (name: string) =>
  name
    .normalize("NFD")
    .replace(/[^a-zA-Z0-9]/g, "")
    .toLowerCase()
    .slice(0, 18) || "elo";

export default function Uses({
  t,
  accents,
}: {
  t: EloContent["uses"]["lab"];
  accents: EloContent["prototype"]["accents"];
}) {
  const [place, setPlace] = useState<Place>("instagram");
  const [name, setName] = useState(t.nameValue);
  const [accent, setAccent] = useState<AccentId>("elo");
  const shown = name.trim() || t.nameEmpty;
  const address = `bookwithelo.com/p/${handle(name)}`;

  return (
    <div className="el-lab el-lab--split">
      <div className="el-lab__side">
        <MockGuide title={t.guide} steps={t.steps} />
        <Choice
          legend={t.where}
          options={PLACES.map((id) => [id, t.places[id]] as const)}
          value={place}
          onChange={setPlace}
        />
        <label className="el-field">
          <span className="case-label">{t.name}</span>
          <input type="text" value={name} maxLength={28} autoComplete="off" onChange={(e) => setName(e.target.value)} />
        </label>
        <AccentPicker legend={t.colour} names={accents} value={accent} onChange={setAccent} />
      </div>

      <div className="el-uses" style={{ "--accent": ACCENTS[accent] } as React.CSSProperties}>
        {place === "instagram" ? (
          <div className="el-profile">
            <div className="el-profile__top">
              <span className="el-avatar" aria-hidden="true">
                {shown[0]}
              </span>
              <span aria-hidden="true" className="el-profile__stats">
                <span>{t.instagram.posts}</span>
                <span>{t.instagram.followers}</span>
              </span>
            </div>
            <p className="el-strong">{shown}</p>
            <p>{t.bio}</p>
            <p className="el-link">
              <Icon name="external" inline />
              {address}
            </p>
            <div className="el-profile__grid" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5].map((n) => (
                <span key={n} />
              ))}
            </div>
          </div>
        ) : place === "whatsapp" ? (
          <ol className="el-chat">
            <li data-from="client">{t.whatsapp.ask}</li>
            <li data-from="pro">
              <span>{t.whatsapp.reply}</span>
              <span className="el-link">{address}</span>
              <span className="el-preview">
                <span className="el-preview__band">
                  <Mark />
                </span>
                <span className="el-strong">{shown}</span>
                <span>{t.whatsapp.preview}</span>
                <span className="type-nota">{t.whatsapp.domain}</span>
              </span>
            </li>
          </ol>
        ) : (
          <div className="el-card">
            <p className="el-strong">{shown}</p>
            <svg viewBox={`-2 -2 ${QR_SIZE + 4} ${QR_SIZE + 4}`} role="img" aria-label={t.card.alt} shapeRendering="crispEdges">
              <path d={QR} fill="currentColor" />
            </svg>
            <p className="type-h4">{t.card.title}</p>
            <p>{t.card.detail}</p>
            <Mark className="el-card__mark" />
          </div>
        )}
      </div>
    </div>
  );
}
