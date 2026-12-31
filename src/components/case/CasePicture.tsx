import type { Lang } from "@/lib/i18n";
import Rich from "./Rich";
import "./case-picture.css";

type CasePictureProps = {
  /** Start of the file names in `public/images/cases`, made by `scripts/case-covers.mjs`. */
  name: string;
  /** Height of the wide picture, which is 2400 across. */
  height: number;
  lang: Lang;
  alt: string;
  caption: string;
};

/** The large picture that opens a case: wide on a desktop, 4:5 on a phone. */
export default function CasePicture({ name, height, lang, alt, caption }: CasePictureProps) {
  const file = (shape: "wide" | "tall") => `/images/cases/${name}-${shape}-${lang}.webp`;
  return (
    <figure className="case-picture">
      <picture>
        <source media="(max-width: 719px)" srcSet={file("tall")} width={1080} height={1350} />
        <img src={file("wide")} width={2400} height={height} alt={alt} fetchPriority="high" decoding="async" />
      </picture>
      <figcaption className="type-nota text-secondary">
        <Rich text={caption} />
      </figcaption>
    </figure>
  );
}
