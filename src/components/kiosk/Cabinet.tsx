import type { CSSProperties } from "react";
import { PRODUCT_IDS, PRODUCTS, type Machine, type ProductId } from "@/content/kiosk/machine";
import Photo, { Ledge } from "./Photo";

const COLUMNS = 3;
const columnOf = (id: ProductId) => Number(PRODUCTS[id].slot?.slice(1) ?? 2) - 1;

/**
 * The inside of the machine while it delivers. Each product leaves its own place and lands
 * in the hatch. Only a picture: the list below says the same in words.
 */
export default function Cabinet({ m }: { m: Machine }) {
  const shelved = PRODUCT_IDS.filter((id) => PRODUCTS[id].slot && m.config.products[id].on);
  const rows = [...new Set(shelved.map((id) => PRODUCTS[id].slot?.[0]))].sort();
  const next = m.units.find((unit) => unit.status === "waiting")?.id;
  const out = m.units.filter((unit) => unit.status === "out");

  return (
    <div className="by-cabinet" aria-hidden="true">
      {rows.map((row) => (
        <ul key={row} className="by-cabinet__shelf">
          {Array.from({ length: COLUMNS }, (_, column) => {
            const id = shelved.find((p) => PRODUCTS[p].slot === `${row}${column + 1}`);
            if (!id) {
              return (
                <li key={column}>
                  <span className="by-cabinet__place" />
                  <span className="by-ledge" />
                </li>
              );
            }
            const mine = m.units.some((unit) => unit.id === id);
            const stuck = m.units.some((unit) => unit.id === id && unit.status === "stuck");
            return (
              <li
                key={column}
                data-mine={mine || undefined}
                data-next={id === next || undefined}
                data-stuck={stuck || undefined}
              >
                <span className="by-cabinet__place">
                  {m.stock[id] > 0 ? <Photo config={m.config} id={id} /> : null}
                </span>
                <Ledge id={id} />
              </li>
            );
          })}
        </ul>
      ))}
      <div className="by-cabinet__hatch">
        {out.map(({ id }, index) => (
          <span
            key={index}
            data-poured={PRODUCTS[id].slot === null || undefined}
            style={{ "--column": columnOf(id), "--nth": out.slice(0, index).filter((u) => columnOf(u.id) === columnOf(id)).length } as CSSProperties}
          >
            <Photo config={m.config} id={id} />
          </span>
        ))}
      </div>
    </div>
  );
}
