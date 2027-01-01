import Image from "next/image";
import type { Profile } from "@/content/dict/studio";

/** Name, year and technique of each painting, beside a small copy that says which one it is. */
export default function Legend({ legend, items }: Profile["paintings"]) {
  const fact = (value?: string) => value ?? <span className="text-secondary">{legend.missing}</span>;

  return (
    <table className="about__legend type-nota">
      <thead>
        <tr className="text-secondary">
          <th scope="col">{legend.picture}</th>
          <th scope="col">{legend.name}</th>
          <th scope="col">{legend.year}</th>
          <th scope="col">{legend.technique}</th>
        </tr>
      </thead>
      <tbody>
        {items.map(({ src, width, height, alt, name, year, technique }) => (
          <tr key={src}>
            <td>
              <Image src={src} alt={alt} width={width} height={height} sizes="48px" />
            </td>
            <th scope="row" lang={name ? "pt-PT" : undefined}>
              {fact(name)}
            </th>
            <td>{fact(year)}</td>
            <td>{fact(technique)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
