"use client";

import { useState } from "react";
import { fill } from "@/components/case/fill";
import { Choice, PublishBar, Toggle } from "./Controls";
import KioskIcon from "./KioskIcon";
import { useStore } from "./store";

const TABS = ["layout", "machine"] as const;

/** Works on a draft. The machine only changes when it is published. */
export default function Remote() {
  const { dispatch, t, draft, edit } = useStore();
  const [tab, setTab] = useState<(typeof TABS)[number]>("layout");
  const move = (index: number, by: 1 | -1) => {
    const blocks = [...draft.blocks];
    [blocks[index], blocks[index + by]] = [blocks[index + by], blocks[index]];
    edit({ blocks });
  };

  return (
    <section className="by-panel by-remote" aria-labelledby="by-remote-title">
      <header>
        <h3 id="by-remote-title" className="type-h4">
          {t.remote}
        </h3>
        <p className="type-nota text-secondary">{t.remoteNote}</p>
      </header>
      <div className="by-choice by-remote__tabs" role="group" aria-label={t.remote}>
        {TABS.map((id) => (
          <button key={id} type="button" aria-pressed={id === tab} onClick={() => setTab(id)}>
            {t.tabs[id]}
          </button>
        ))}
      </div>

      {tab === "layout" ? (
        <div className="by-fields">
          <ol className="by-blocks">
            {draft.blocks.map(({ id, on }, index) => {
              // The campaign has a place of its own, so it only turns on and off
              const fixed = id === "banner";
              return (
                <li key={id}>
                  <label>
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={(event) =>
                        edit({
                          blocks: draft.blocks.map((b) => (b.id === id ? { ...b, on: event.target.checked } : b)),
                        })
                      }
                    />
                    {t.blocks[id]}
                  </label>
                  {fixed ? null : (
                    <>
                      <button
                        type="button"
                        className="by-small"
                        aria-label={fill(t.up, { block: t.blocks[id] })}
                        disabled={index === 0}
                        onClick={() => move(index, -1)}
                      >
                        <KioskIcon name="up" />
                      </button>
                      <button
                        type="button"
                        className="by-small"
                        aria-label={fill(t.down, { block: t.blocks[id] })}
                        disabled={draft.blocks[index + 1]?.id === "banner"}
                        onClick={() => move(index, 1)}
                      >
                        <KioskIcon name="down" />
                      </button>
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      ) : null}

      {tab === "machine" ? (
        <div className="by-fields">
          <Toggle label={t.combo} on={draft.combo} onChange={(combo) => edit({ combo })} />
          <Toggle label={t.service} on={draft.service} onChange={(service) => edit({ service })} />
          <Choice
            legend={t.theme}
            options={["light", "dark"] as const}
            names={t.themes}
            value={draft.theme}
            onChange={(theme) => edit({ theme })}
          />
          <button type="button" className="by-key" onClick={() => dispatch({ type: "restock" })}>
            <KioskIcon name="repeat" />
            {t.restock}
          </button>
        </div>
      ) : null}

      <PublishBar />
    </section>
  );
}
