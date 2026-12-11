import Image from "next/image";
import type { Video } from "@/types";

/* Video cover. Uses the video's own thumbnail when it has one; otherwise draws a
   poster tile in the site style (subject colour, a character, the subject name),
   so sample videos look intentional until the real covers arrive. */

const SUBJECT_TILES: Record<string, { bg: string; ink: string; art: string }> = {
  "Health & Hygiene": { bg: "#C66161", ink: "#FFFBF3", art: "/characters/devi.png" },
  Mathematics: { bg: "#E2A93B", ink: "#3A2420", art: "/characters/devi-school.png" },
  Science: { bg: "#3F6E68", ink: "#FFFBF3", art: "/characters/devi-curious.png" },
  "Language Arts": { bg: "#C4452E", ink: "#FFFBF3", art: "/characters/devi-glad.png" },
  "Social Studies": { bg: "#2F4A73", ink: "#FFFBF3", art: "/characters/maa.png" },
  "Environmental Studies": { bg: "#7E9A6E", ink: "#FFFBF3", art: "/characters/gauri-branch.png" },
};
const DEFAULT_TILE = { bg: "#F2E6CF", ink: "#3A2420", art: "/characters/devi-side.png" };

export default function VideoThumb({
  video,
  title,
  sizes,
  priority,
  compact,
  className = "",
}: {
  video: Video;
  title: string;
  sizes: string;
  priority?: boolean;
  /** Small admin thumbnails: hide the subject label. */
  compact?: boolean;
  className?: string;
}) {
  if (video.thumbnailUrl) {
    return <Image src={video.thumbnailUrl} alt={title} fill priority={priority} sizes={sizes} className={`object-cover ${className}`} />;
  }

  const tile = SUBJECT_TILES[video.subject] ?? DEFAULT_TILE;
  return (
    <div role="img" aria-label={title} className={`absolute inset-0 overflow-hidden ${className}`} style={{ backgroundColor: tile.bg, containerType: "inline-size" }}>
      <div
        aria-hidden
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: `linear-gradient(${tile.ink}33 1px, transparent 1px), linear-gradient(90deg, ${tile.ink}33 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />
      <Image src={tile.art} alt="" fill sizes={sizes} className="object-contain object-right-bottom translate-x-[6%] translate-y-[8%] scale-90" />
      {!compact && (
      <span
        aria-hidden
        className="absolute left-[6%] top-[40%] max-w-[58%] font-poster uppercase leading-[0.95]"
        style={{ color: tile.ink, fontSize: "5.6cqw" }}
      >
        {video.subject}
      </span>
      )}
    </div>
  );
}
