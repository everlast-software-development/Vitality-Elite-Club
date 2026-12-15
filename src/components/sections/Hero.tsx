"use client";

import { useRef, useState } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { FULL_SCREEN, Photo } from "../Photo";
import { Logo } from "../ui";

/** The intro plays once per page load, not again on client-side navigations back home. */
let introPlayed = false;

const HERO_IMAGE = "/images/hero-iv.jpg";
/** On narrow (portrait) screens the frame keeps only a slice of this wide photo: centre that
 *  slice on the IV stand and the client, who sit in the right third. Wide screens see it whole. */
const HERO_POSITION = "var(--hero-pos)";
const HERO_POS_VARS = "[--hero-pos:74%_50%] md:[--hero-pos:62%_50%] lg:[--hero-pos:50%_50%]";
const HERO_SHOT = "Cinematic campaign image — woman at rest during an IV drip in a sunlit, linen-draped treatment suite";
const HERO_GRADIENT = "bg-[radial-gradient(ellipse_at_center,rgba(37,38,34,0.25)_0%,rgba(37,38,34,0.55)_100%)]";
const SCROLL_KEYS = [" ", "PageDown", "PageUp", "ArrowDown", "ArrowUp", "Home", "End"];

/**
 * Opening sequence. The screen holds while you scroll: the wordmark loses focus and fades,
 * the tagline rises and stays, and the photograph sinks into the dark ground the
 * rest of the homepage sits on.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  // `intro` keeps the overlay mounted; `pending` holds the hero's own entrance until the overlay opens.
  const [intro, setIntro] = useState(() => !introPlayed);
  const [pending, setPending] = useState(() => !introPlayed);

  /*
   * Load-in: a dark screen, the logo fades in at the centre, a small window of the hero
   * photograph opens behind it and grows to fill the screen while the logo shrinks into
   * its place in the header. Then the overlay lifts and the hero's own entrance plays.
   */
  useGSAP(
    () => {
      if (!intro) return;
      introPlayed = true;

      const block = (e: Event) => {
        e.preventDefault();
        e.stopImmediatePropagation();
      };
      const blockKeys = (e: KeyboardEvent) => {
        if (SCROLL_KEYS.includes(e.key)) block(e);
      };
      const unlock = () => {
        window.removeEventListener("wheel", block, { capture: true });
        window.removeEventListener("touchmove", block, { capture: true });
        window.removeEventListener("keydown", blockKeys, { capture: true });
      };
      const done = () => {
        unlock();
        setPending(false);
        setIntro(false);
      };

      // Skip it for reduced motion, or when the browser restored a scroll position mid-page.
      if (!window.matchMedia(MOTION_OK).matches || window.scrollY > 10) {
        done();
        return;
      }

      window.addEventListener("wheel", block, { capture: true, passive: false });
      window.addEventListener("touchmove", block, { capture: true, passive: false });
      window.addEventListener("keydown", blockKeys, { capture: true });

      const W = window.innerWidth;
      const H = window.innerHeight;
      const s = Math.min(W, H) * 0.06;
      const logo = ref.current?.querySelector<HTMLElement>("[data-intro-logo]");
      const target = document.querySelector("[data-site-logo]")?.getBoundingClientRect();

      // The logo is placed exactly on the header logo, then offset to the centre and scaled up,
      // so animating back to rest lands it precisely in the header.
      if (logo && target) {
        gsap.set(logo, { left: target.left, top: target.top });
        const own = logo.getBoundingClientRect();
        gsap.set(logo, {
          x: W / 2 - (target.left + own.width / 2),
          y: H / 2 - (target.top + own.height / 2),
          scale: 2.6,
          filter: "blur(10px)",
        });
      }
      // The window's clip is driven from plain numbers: browsers shorten an inset() with equal
      // sides, which GSAP then can't tween edge by edge.
      const win = ref.current?.querySelector<HTMLElement>("[data-intro-window]");
      const box = { y: H / 2 - s, x: W / 2 - s };
      const clip = () => {
        if (win) win.style.clipPath = `inset(${box.y}px ${box.x}px ${box.y}px ${box.x}px)`;
      };
      clip();
      gsap.set("[data-intro-img]", { scale: 1.45 });

      gsap
        .timeline({ onComplete: done })
        .to(logo ?? [], { autoAlpha: 1, filter: "blur(0px)", duration: 1.2, ease: "power2.out" }, 0.3)
        .to("[data-intro-window]", { autoAlpha: 1, duration: 0.8, ease: "power1.out" }, 0.8)
        .to(box, { x: 0, y: 0, duration: 1.5, ease: "expo.inOut", onUpdate: clip }, 1.8)
        .to("[data-intro-img]", { scale: 1.08, duration: 1.5, ease: "expo.inOut" }, 1.8)
        .to(logo ?? [], { x: 0, y: 0, scale: 1, duration: 1.4, ease: "expo.inOut" }, 1.9)
        .add(() => {
          unlock();
          setPending(false);
        }, 3.15)
        .to("[data-intro]", { autoAlpha: 0, duration: 0.6, ease: "power1.out" }, 3.2);

      return unlock;
    },
    { scope: ref },
  );

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        // As the hero scrolls away the photo trails behind at half speed, and the title and
        // tagline drift at their own pace above it...
        const tl = gsap.timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
        });
        tl.to("[data-hero-media]", { y: () => window.innerHeight * 0.5 }, 0)
          .to("[data-hero-logo]", { y: () => window.innerHeight * 0.3 }, 0)
          .to("[data-hero-tagline]", { y: () => window.innerHeight * 0.18 }, 0)
          .to("[data-hero-cue]", { y: () => window.innerHeight * 0.18 }, 0)
          // ...and fades out as it goes: the copy first, then the photo into the dark page below.
          .to("[data-hero-cue]", { autoAlpha: 0, duration: 0.15 }, 0)
          .to(["[data-hero-logo]", "[data-hero-tagline]"], { autoAlpha: 0, duration: 0.55 }, 0.05)
          .to("[data-hero-media]", { autoAlpha: 0, duration: 0.85 }, 0.1);
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className={`relative h-[100svh] min-h-[600px] overflow-hidden bg-ink${pending ? " intro-pending" : ""}`}
    >
      {intro && (
        <div data-intro aria-hidden className="intro-overlay pointer-events-none fixed inset-0 z-[70] bg-ink text-white">
          {/* The same stack as the hero below, so the hand-over is invisible. */}
          <div data-intro-window className="absolute inset-0 overflow-hidden opacity-0">
            <div data-intro-img className="h-full w-full will-change-transform">
              <Photo src={HERO_IMAGE} shot={HERO_SHOT} alt="" tone="dark" priority sizes={FULL_SCREEN} caption="top" position={HERO_POSITION} className={`h-full w-full ${HERO_POS_VARS}`} />
            </div>
            <div className={`absolute inset-0 ${HERO_GRADIENT}`} />
            <div className="fade-bottom [--fade:35%]" />
            <div className="fade-top [--fade:28%]" />
          </div>
          <div data-intro-logo className="fixed left-0 top-0 opacity-0 will-change-transform">
            <Logo />
          </div>
        </div>
      )}
      <div className="relative flex h-full flex-col items-center justify-center overflow-hidden text-white">
        <div data-hero-media className="absolute inset-0 bg-charcoal will-change-transform">
          <div className="hero-zoom h-full w-full">
            <Photo
              src={HERO_IMAGE}
              shot={HERO_SHOT}
              alt="A client relaxing during an IV drip in a calm, sunlit treatment suite"
              tone="dark"
              priority
              sizes={FULL_SCREEN}
              caption="top"
              position={HERO_POSITION}
              className={`h-full w-full ${HERO_POS_VARS}`}
            />
          </div>
        </div>
        <div aria-hidden className={`absolute inset-0 ${HERO_GRADIENT}`} />
        <div aria-hidden className="fade-bottom [--fade:35%]" />
        {/* Soft dark band at the top, so the header always reads over the photo */}
        <div aria-hidden className="fade-top [--fade:28%]" />

        <div className="relative z-[2] flex flex-col items-center px-6 text-center">
          <div data-hero-logo aria-hidden className="will-change-transform">
            <div className="hero-in flex flex-col items-center leading-none">
              <span className="pb-[0.14em] font-serif text-[clamp(4.5rem,15vw,13rem)] font-light tracking-[0.01em]">Vitality</span>
              <span className="mt-2 text-[clamp(0.6rem,1.1vw,0.95rem)] font-medium uppercase tracking-[0.7em]">Elite Club</span>
            </div>
          </div>

        </div>

        {/* Tagline sits low on the screen, above the scroll cue; on scroll it rises to the centre. */}
        <div data-hero-tagline className="absolute inset-x-0 bottom-32 z-[2] px-6 text-center will-change-transform md:bottom-36">
          <h1
            id="hero-title"
            className="hero-in font-serif text-[clamp(1.9rem,3.6vw,3.4rem)] font-light uppercase tracking-[0.06em]"
            style={{ animationDelay: "300ms" }}
          >
            Longevity, <em className="normal-case tracking-normal">refined.</em>
          </h1>
        </div>

        {/* Scroll cue */}
        <div data-hero-cue aria-hidden className="absolute bottom-8 z-[2] left-1/2 flex -translate-x-1/2 flex-col items-center gap-3">
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/70">Scroll</span>
          <span className="relative block h-14 w-px overflow-hidden bg-white/25">
            <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-white" />
          </span>
        </div>
      </div>
    </section>
  );
}
