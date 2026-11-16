import Image from "next/image";
import { site } from "@config/site";
import { Atom } from "./Doodles";

/**
 * The logo slot. If config/site.ts has a logo file, show it.
 * Otherwise show a placeholder mark (an atom in a circle).
 * The organization name is always shown as text next to it.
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
          className="rounded-xl object-contain"
          priority
        />
      ) : (
        <span
          className="grid shrink-0 place-items-center rounded-2xl border-2 border-navy bg-sky/50"
          style={{ width: size, height: size }}
          aria-hidden="true"
        >
          <Atom className="h-[78%] w-[78%]" />
        </span>
      )}
      <span className="truncate font-heading text-xl font-semibold tracking-tight">{name}</span>
    </span>
  );
}
