import Image from "next/image";
import { cx } from "./ui";

/**
 * A photo, or a plain labeled frame while there is no photo yet.
 * Set photos in data/photos.ts and data/team.ts.
 */
export function PhotoSlot({
  src,
  alt,
  emptyLabel,
  caption,
  sizes,
  priority = false,
  className = "aspect-[4/5]",
}: {
  src: string | null;
  alt: string;
  /** Shown in the empty frame, like "Photo coming soon". */
  emptyLabel: string;
  caption?: string;
  sizes: string;
  priority?: boolean;
  /** Sets the shape of the photo. */
  className?: string;
}) {
  return (
    <figure>
      <div className={cx("relative overflow-hidden bg-shade", className)}>
        {src ? (
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
        ) : (
          <div className="absolute inset-3 grid place-items-center border border-navy/25 p-5 text-center sm:inset-4">
            <p className="type-label max-w-[18rem] text-navy/75">{emptyLabel}</p>
          </div>
        )}
      </div>
      {caption && <figcaption className="type-caption mt-4">{caption}</figcaption>}
    </figure>
  );
}
