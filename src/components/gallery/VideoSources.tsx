import type { Video } from "@/content/gallery/media";

/** The lighter file for phones, the full one for everything else. The browser downloads only one. */
export default function VideoSources({ video }: { video: Video }) {
  return (
    <>
      <source src={video.small} type="video/mp4" media="(max-width: 767px)" />
      <source src={video.full} type="video/mp4" />
    </>
  );
}
