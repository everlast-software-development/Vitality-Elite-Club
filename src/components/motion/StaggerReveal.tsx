"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Seconds between each item. */
  stagger?: number;
};

/**
 * Children marked with `data-stagger` rise out of a soft blur one after another as
 * they come into view. Items that enter together are grouped, so a row of cards
 * arrives left to right.
 */
export function StaggerReveal({ children, className, as: Tag = "div", stagger = 0.12 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-stagger]");
        gsap.set(items, { opacity: 0, y: 48, filter: "blur(8px)" });
        ScrollTrigger.batch(items, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 1.2,
              ease: "expo.out",
              stagger,
              clearProps: "filter",
            }),
        });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
