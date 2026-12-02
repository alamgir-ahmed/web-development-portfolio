/* eslint-disable @next/next/no-img-element -- images are pre-optimised WebP files with their own srcset */
import { variants } from "@/lib/image";
import type { Shot } from "@/lib/types";

type Props = {
  shot: Shot;
  /** The CSS "sizes" value, i.e. how wide the image is shown at each screen width. */
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Set when the image sits inside a component that already describes it (e.g. a labelled slider). */
  decorative?: boolean;
  /** Set to false inside drag-based controls, so the browser's native image drag does not cancel the pointer drag. */
  draggable?: boolean;
};

export function Img({ shot, sizes, className = "shot", priority = false, decorative = false, draggable }: Props) {
  const v = variants(shot.asset);
  const largest = v[v.length - 1];
  return (
    <img
      src={largest.src}
      srcSet={v.map((x) => `${x.src} ${x.width}w`).join(", ")}
      sizes={sizes}
      width={largest.width}
      height={largest.height}
      alt={decorative ? "" : shot.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
      draggable={draggable}
    />
  );
}
