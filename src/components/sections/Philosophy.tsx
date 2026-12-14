"use client";

import { useRef } from "react";
import { clubs, products } from "@/data/products";
import { site } from "@/data/site";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";
import { ButtonLink, Container } from "../ui";

/**
 * "Welcome", then the club in a few lines. Each line of copy starts dim and brightens as you
 * scroll down to it.
 */
export function Philosophy() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        // Lines start dim and brighten one by one with the scroll, top to bottom.
        const splits = gsap.utils.toArray<HTMLElement>("[data-welcome-copy]").map((p) =>
          SplitText.create(p, {
            type: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.fromTo(
                self.lines,
                { opacity: 0.22 },
                {
                  opacity: 1,
                  ease: "none",
                  stagger: 0.5,
                  scrollTrigger: { trigger: p, start: "top 82%", end: "bottom 52%", scrub: true },
                },
              ),
          }),
        );
        return () => splits.forEach((s) => s.revert());
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby="welcome-title" className="bg-ink pb-32 pt-16 text-ivory md:pb-44 md:pt-24">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <h2 id="welcome-title" className="font-serif text-[clamp(3.4rem,8vw,7rem)] uppercase leading-[1.12] tracking-[0.02em]">
            Welcome
          </h2>

          <div className="mt-14 space-y-8 text-[clamp(1.05rem,1.6vw,1.45rem)] leading-[1.65] text-ivory md:mt-16">
            <p data-welcome-copy>
              Vitality Elite Club is a private IV therapy club in Al Bateen, Abu Dhabi, led by the clinical team at{" "}
              {site.operator}. Every visit begins with a consultation, so the drip you receive is chosen for you,
              whether you are after more energy, faster recovery, a calmer mind, clearer skin or long-term health.
            </p>
            <p data-welcome-copy>
              {clubs.length} clubs and {products.length} drips, each one given with care, in a quiet space made for
              unhurried sessions.
            </p>
          </div>

          <div className="mt-14 md:mt-16">
            <ButtonLink href="/treatments" variant="outline-light">
              Go to treatments
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
