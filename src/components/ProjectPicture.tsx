import type { FeaturedProject } from "@/data/projects";
import type { Lang } from "@/lib/i18n";
import "./project-picture.css";

type ProjectPictureProps = {
  project: FeaturedProject;
  lang: Lang;
  /** It opens the page, so it loads before the rest. */
  first?: boolean;
  /** Said under the picture. By default, where it comes from. */
  caption?: string;
};

/** The large picture of a case, on the home page and at the top of its own. */
export default function ProjectPicture({ project, lang, first = false, caption }: ProjectPictureProps) {
  const { cover, wideHeight, alt, source } = project.featured;
  const file = (shape: "wide" | "tall") => `/images/home/${cover}-${shape}-${lang}.webp`;
  return (
    <figure className="project-picture">
      <picture>
        <source media="(max-width: 719px)" srcSet={file("tall")} width={1080} height={1350} />
        <img
          src={file("wide")}
          width={2400}
          height={wideHeight}
          alt={alt[lang]}
          loading={first ? "eager" : "lazy"}
          fetchPriority={first ? "high" : "low"}
          decoding="async"
        />
      </picture>
      <figcaption className="type-nota text-secondary">{caption ?? source[lang]}</figcaption>
    </figure>
  );
}
