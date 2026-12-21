import Image from "next/image";

type CasePhotoProps = {
  src: string;
  alt: string;
  credit: string;
  className?: string;
};

/** Editorial photograph between sections of a case study (Unsplash licence). */
export default function CasePhoto({ src, alt, credit, className = "" }: CasePhotoProps) {
  return (
    <figure className={`case-photo ${className}`}>
      <div className="case-photo__frame">
        <Image src={src} alt={alt} fill sizes="(min-width: 1100px) 1080px, 100vw" className="case-photo__img" />
      </div>
      <figcaption className="case-photo__credit type-meta">{credit}</figcaption>
    </figure>
  );
}
