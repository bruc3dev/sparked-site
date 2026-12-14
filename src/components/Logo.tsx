import Image from "next/image";
import { site } from "@config/site";

/**
 * The logo file from config/site.ts with the organization name next to it.
 * While there is no logo file, a simple orange spark takes its place.
 */
export function Logo({ name, size = 40 }: { name: string; size?: number }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-2.5">
      {site.logo.src ? (
        <Image
          src={site.logo.src}
          alt=""
          width={size}
          height={size}
          className="shrink-0 object-contain"
          preload
        />
      ) : (
        <span
          className="grid shrink-0 place-items-center rounded-[28%] bg-orange text-navy"
          style={{ width: size, height: size }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 64 64" fill="currentColor" className="size-full">
            <path d="M32 10Q35.4 28.6 54 32Q35.4 35.4 32 54Q28.6 35.4 10 32Q28.6 28.6 32 10Z" />
          </svg>
        </span>
      )}
      <span
        lang="en"
        className="truncate font-heading font-extrabold leading-tight tracking-[-0.03em]"
        style={{ fontSize: size * 0.62 }}
      >
        {name}
      </span>
    </span>
  );
}
