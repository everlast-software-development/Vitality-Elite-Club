"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type Props = { children: ReactNode; as?: ElementType; className?: string; id?: string };

/**
 * Focus pull: as content comes into view it sharpens from a soft blur in one short,
 * timed transition. It always finishes sharp — scrolling never leaves it half-blurred.
 */
export function BlurReveal({ children, as: Tag = "div", className = "", id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          ref.current,
          { filter: "blur(10px)", opacity: 0, y: 28 },
          {
            filter: "blur(0px)",
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "expo.out",
            clearProps: "filter",
            scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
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
