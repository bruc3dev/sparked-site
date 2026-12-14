import { Camera, MapPin } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { getMessages, type Locale } from "@/lib/i18n";
import type { ReadyPhoto } from "@/lib/photos";
import { cx } from "./ui";

/**
 * A photo with rounded corners and a thin offset border, or a labeled frame
 * while there is no photo yet. Set photos in data/photos.ts.
 */
export function PhotoSlot({
  photo,
  locale,
  sizes,
  border = "orange",
  preload = false,
  className,
  children,
}: {
  photo: ReadyPhoto;
  locale: Locale;
  sizes: string;
  border?: "orange" | "sky";
  preload?: boolean;
  className?: string;
  /** Optional extra content on top of the photo, like a badge. */
  children?: ReactNode;
}) {
  // The file name and size help while editing. Visitors never see them.
  const editing = process.env.NODE_ENV !== "production";

  return (
    <div className={cx("relative mr-3 sm:mr-4", className)}>
      <div
        className={cx(
          "absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border-2 sm:translate-x-4 sm:translate-y-4",
          border === "orange" ? "border-orange" : "border-sky",
        )}
        aria-hidden="true"
      />
      <div
        className={cx(
          "relative overflow-hidden rounded-3xl text-navy",
          // Only behind an empty frame, or a pale line shows around dark photos.
          !photo.src && "bg-sky-tint",
        )}
        style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
      >
        {photo.src ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={sizes}
            preload={preload}
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center p-6 text-center">
            <svg
              viewBox="0 0 600 600"
              className="absolute bottom-0 right-0 w-[72%] translate-x-1/2 translate-y-1/2 stroke-sky"
              fill="none"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="300" cy="300" r="120" />
              <circle cx="300" cy="300" r="200" strokeDasharray="5 12" />
              <circle cx="300" cy="300" r="285" />
            </svg>
            <div className="relative flex flex-col items-center gap-3">
              <span className="grid size-14 place-items-center rounded-full bg-white shadow-card">
                <Camera className="size-7" aria-hidden="true" />
              </span>
              <p className="font-semibold">{getMessages(locale).photos.comingSoon}</p>
              {editing && (
                <p lang="en" className="text-sm">
                  public/photos/{photo.name}.jpg
                  <br />
                  {photo.width} x {photo.height} pixels
                </p>
              )}
            </div>
          </div>
        )}
        {photo.caption && (
          <p className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white sm:left-4 sm:top-4">
            <MapPin className="size-4 shrink-0 text-sky" aria-hidden="true" />
            {photo.caption}
          </p>
        )}
      </div>
      {children}
    </div>
  );
}
