import Image from "next/image";

/**
 * `sizes` for a photo that covers the whole screen. On a tall (portrait) screen a landscape photo is
 * drawn far wider than the screen to fill its height, so it needs a wider copy than 100vw to stay sharp.
 */
export const FULL_SCREEN = "(orientation: portrait) 150vh, 100vw";

type Props = {
  /** Path under /public. When missing, an art-directed placeholder is shown. */
  src?: string;
  alt: string;
  /** Description of the intended photograph, shown in the placeholder. */
  shot: string;
  tone?: "light" | "mid" | "dark";
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Adds the slow zoom on parent hover (parent needs the `group` class). */
  zoom?: boolean;
  /** Where the placeholder caption sits; use "top" behind overlaid text. */
  caption?: "bottom" | "top";
  /** "cover" fills the frame (cropping); "contain" shows the whole image. */
  fit?: "cover" | "contain";
  /** CSS object-position, to keep the subject in view when the frame crops. */
  position?: string;
  /** Flip the photo left-to-right, to move the subject to the other side of the frame. */
  mirror?: boolean;
};

const tones = {
  light: "bg-[linear-gradient(160deg,#e2d9cb_0%,#cfc2ae_100%)] text-charcoal/50",
  mid: "bg-[linear-gradient(160deg,#c9bead_0%,#a89a86_100%)] text-white/70",
  dark: "bg-[linear-gradient(160deg,#4a4b42_0%,#2c2d28_100%)] text-white/50",
};

export function Photo({
  src,
  alt,
  shot,
  tone = "light",
  sizes = "100vw",
  priority,
  className = "",
  zoom,
  caption = "bottom",
  fit = "cover",
  position,
  mirror,
}: Props) {
  return (
    <div className={`img-reveal relative overflow-hidden ${className}`}>
      <div
        className={`absolute inset-0 transition-transform duration-[1600ms] ease-[cubic-bezier(.2,.6,.2,1)] ${
          zoom ? "group-hover:scale-[1.04]" : ""
        }`}
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            preload={priority}
            // Resized to the screen (a phone never decodes a 4K original), at a quality high enough
            // that the copy looks the same as the file.
            quality={90}
            className={fit === "contain" ? "object-contain" : "object-cover"}
            style={{
              ...(position ? { objectPosition: position } : {}),
              ...(mirror ? { transform: "scaleX(-1)" } : {}),
            }}
          />
        ) : (
          <div
            role="img"
            aria-label={alt}
            className={`grain flex h-full w-full p-5 ${
              caption === "top" ? "items-start justify-end pt-36 md:p-10 md:pt-40" : "items-end"
            } ${tones[tone]}`}
          >
            <span className="max-w-[26ch] text-[10px] uppercase leading-relaxed tracking-[0.2em]">
              Photography · {shot}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
