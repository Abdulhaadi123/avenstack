import Image from "next/image";
import { hostOf } from "@/lib/work";

/** A project screenshot in a plain browser frame. The address is shown only for projects that have a public link. */
export function BrowserShot({ src, w, h, alt = "", url, sizes, priority = false }: { src: string; w: number; h: number; alt?: string; url?: string; sizes: string; priority?: boolean }) {
  return (
    <div className="shot">
      <div className="shot-bar" aria-hidden="true">
        <span className="shot-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="shot-url">{url ? hostOf(url) : ""}</span>
      </div>
      <Image src={src} alt={alt} width={w} height={h} sizes={sizes} priority={priority} />
    </div>
  );
}
