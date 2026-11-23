import Image from "next/image";
import { media } from "@/content/media";
import type { Artist } from "@/content/types";
import { ArtistPoster } from "./ArtistPoster";

interface PosterArtProps {
  artist: Artist;
  variant?: "static" | "live";
  className?: string;
  /** set false when the poster duplicates info already exposed (e.g. CursorPoster, row thumbnails) */
  labelled?: boolean;
  sizes?: string;
}

/**
 * Artist poster slot (§4). Uses the photo from `media.posters[artist.id]` when one is configured in
 * `src/content/media.ts`, otherwise the generative `ArtistPoster` (4:5, deterministic from `artist.seed`).
 */
export function PosterArt({ artist, variant = "static", className = "", labelled = true, sizes = "320px" }: PosterArtProps) {
  const photo = media.posters[artist.id];
  if (photo?.src) {
    return (
      <span className={`relative block aspect-[4/5] overflow-hidden ${className}`} aria-hidden={labelled ? undefined : true}>
        <Image src={photo.src} alt={labelled ? photo.alt : ""} fill sizes={sizes} className="object-cover" />
      </span>
    );
  }
  return (
    <ArtistPoster
      seed={artist.seed}
      name={artist.name}
      day={artist.day}
      stage={artist.stage}
      time={artist.time}
      variant={variant}
      labelled={labelled}
      className={className}
    />
  );
}
