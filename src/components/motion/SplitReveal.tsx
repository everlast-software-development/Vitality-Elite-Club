"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  id?: string;
  /** Start when the element reaches this point of the viewport. */
  start?: string;
};

/** Masked line-by-line rise, played once when the text scrolls into view. */
export function SplitReveal({ children, as: Tag = "h2", className = "", id, start = "top 85%" }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const split = SplitText.create(ref.current, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) => {
            // Each line is clipped by its mask; give the mask room above and below so tall
            // capitals and descenders are never cut, without changing the layout.
            gsap.set(self.masks, { paddingBlock: "0.14em", marginBlock: "-0.14em" });
            return gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.3,
              ease: "expo.out",
              stagger: 0.1,
              scrollTrigger: { trigger: ref.current, start, once: true },
            });
          },
        });
        return () => split.revert();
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
