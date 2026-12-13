import Image from "next/image";
import { site } from "@config/site";

/**
 * The organization name, with the logo file from config/site.ts next to it.
 * While there is no logo file, the name stands alone in the headline font.
 */
export function Logo({ name, size = 40 }: { name: string; size?: number }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-3">
      {site.logo.src && (
        <Image
          src={site.logo.src}
          alt=""
          width={size}
          height={size}
          className="shrink-0 object-contain"
          priority
        />
      )}
      <span
        lang="en"
        className="truncate pb-0.5 font-serif font-semibold leading-none tracking-[-0.01em]"
        style={{ fontSize: size * 0.8 }}
      >
        {name}
      </span>
    </span>
  );
}
