"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { Photo } from "../Photo";

/**
 * Opening sequence. The screen holds while you scroll: the wordmark loses focus and fades,
 * the tagline rises and stays, and the photograph sinks into the dark ground the
 * rest of the homepage sits on.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom bottom", scrub: 0.6 },
        });
        tl.to("[data-hero-cue]", { opacity: 0, duration: 0.1 }, 0)
          .to("[data-hero-logo]", { opacity: 0, y: -50, scale: 0.96, filter: "blur(14px)", duration: 0.35 }, 0)
          .to("[data-hero-media]", { scale: 1.1, duration: 1 }, 0)
          .to("[data-hero-tagline]", { y: () => -window.innerHeight * 0.28, duration: 0.7 }, 0.12)
          .to("[data-hero-shade]", { opacity: 1, duration: 0.55 }, 0.4);
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative h-[100svh] bg-ink motion-safe:h-[185vh]">
      <div className="sticky top-0 flex h-[100svh] min-h-[600px] flex-col items-center justify-center overflow-hidden text-white">
        <div data-hero-media className="absolute inset-0 bg-charcoal will-change-transform">
          <div className="hero-zoom h-full w-full">
            <Photo
              src="/images/hero.jpg"
              shot="Cinematic campaign image — woman at rest in a sunlit, linen-draped treatment suite"
              alt="A client resting in a calm, sunlit treatment suite"
              tone="dark"
              priority
              caption="top"
              className="h-full w-full"
            />
          </div>
        </div>
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,38,34,0.25)_0%,rgba(37,38,34,0.55)_100%)]" />
        <div aria-hidden className="fade-bottom [--fade:35%]" />
        <div aria-hidden data-hero-shade className="absolute inset-0 bg-ink opacity-0" />

        <div className="relative flex flex-col items-center px-6 text-center">
          <div data-hero-logo aria-hidden className="will-change-transform">
            <div className="hero-in flex flex-col items-center leading-none">
              <span className="font-serif text-[clamp(4.5rem,15vw,13rem)] font-light tracking-[0.01em]">Vitality</span>
              <span className="mt-2 text-[clamp(0.6rem,1.1vw,0.95rem)] font-medium uppercase tracking-[0.7em]">Elite Club</span>
            </div>
          </div>

          <div data-hero-tagline className="mt-14 will-change-transform md:mt-16">
            <h1
              id="hero-title"
              className="hero-in font-serif text-[clamp(1.9rem,3.6vw,3.4rem)] font-light uppercase tracking-[0.06em]"
              style={{ animationDelay: "300ms" }}
            >
              Longevity, <em className="normal-case tracking-normal">refined.</em>
            </h1>
          </div>
        </div>

        {/* Scroll cue */}
        <div data-hero-cue aria-hidden className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3">
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/70">Scroll</span>
          <span className="relative block h-14 w-px overflow-hidden bg-white/25">
            <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-white" />
          </span>
        </div>
      </div>
    </section>
  );
}
