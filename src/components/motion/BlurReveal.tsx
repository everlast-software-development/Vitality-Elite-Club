"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type Props = { children: ReactNode; as?: ElementType; className?: string; id?: string };

/** Scroll-scrubbed focus pull: content sharpens from blurred and faint as it moves into view. */
export function BlurReveal({ children, as: Tag = "div", className = "", id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          ref.current,
          { filter: "blur(10px)", opacity: 0.15, y: 28 },
          {
            filter: "blur(0px)",
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top 92%", end: "top 55%", scrub: 0.6 },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
