"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/**
 * Page-to-page transition, remounted by Next on every navigation. Light and quick:
 *   1. the new page softly fades in, so it never cuts in,
 *   2. the first-screen photos uncover from the bottom in one eased wipe, settling from a slight zoom,
 *   3. the title and the rest of the first screen drift up into place in a short sequence.
 * The header stays put. Skipped on the first load (the home intro owns that) and under reduced motion.
 */
/** The page last shown. Only a change of page plays the transition, so the first load and any
 *  remount of the same page (React dev double effects, hydration) never do. */
let shownPath: string | null = null;
/** When the page last changed. A re-run moments later (React runs effects twice in development,
 *  undoing the first) plays the entrance again; a later remount of the same page does not. */
let changedAt = 0;

export default function Template({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const path = window.location.pathname;
      if (shownPath !== null && shownPath !== path) changedAt = performance.now();
      shownPath = path;
      const isNavigation = changedAt > 0 && performance.now() - changedAt < 600;
      if (!isNavigation) return;
      const root = ref.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const fold = window.innerHeight;
        const onFirstScreen = (el: Element) => {
          if (el.closest("header")) return false; // the header stays put
          const r = el.getBoundingClientRect();
          return r.bottom > 0 && r.top < fold && r.width > 0;
        };

        const title = [...root.querySelectorAll("h1")].find((h) => !h.closest("header")) ?? null;

        // Photos on the first screen: the Photo wrapper (.img-reveal), or a bare image's parent.
        const photos = [...root.querySelectorAll("img")]
          .map((img) => img.closest(".img-reveal") ?? img.parentElement)
          .filter((el, i, all): el is HTMLElement => !!el && all.indexOf(el) === i && onFirstScreen(el))
          .filter((el) => el.getBoundingClientRect().height > 80);

        // Everything else on the first screen, as top-level blocks only.
        const candidates = [
          ...root.querySelectorAll<HTMLElement>("h2, h3, h4, p, a, button, form, ul, ol, dl, nav, figure, label, [data-label], .hero-in"),
        ].filter(
          (el) =>
            onFirstScreen(el) &&
            !title?.contains(el) &&
            !el.contains(title) &&
            !photos.some((p) => p.contains(el) || el.contains(p)),
        );
        const rest = candidates.filter((el) => !candidates.some((o) => o !== el && o.contains(el)));

        // The pages' own CSS entrance (.hero-in) would override these tweens, so it stands down
        // on the first screen while the transition runs the entrance instead.
        root.querySelectorAll<HTMLElement>(".hero-in").forEach((el) => {
          if (onFirstScreen(el)) el.style.animation = "none";
        });

        const text = title ? [title, ...rest] : rest;
        const imgs = photos.map((p) => p.querySelector("img")).filter((i): i is HTMLImageElement => !!i);

        // The page body softly fades in under everything, so the change of page never reads as a cut.
        const main = root.querySelector("main");

        // Start from a quiet first screen.
        if (main) gsap.set(main, { autoAlpha: 0 });
        gsap.set(photos, { clipPath: "inset(100% 0% 0% 0%)" });
        gsap.set(imgs, { scale: 1.04 });
        gsap.set(text, { autoAlpha: 0, y: 12 });

        // Gentle curves and generous overlaps: nothing snaps, everything settles.
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        if (main) tl.to(main, { autoAlpha: 1, duration: 0.6, ease: "power1.out", clearProps: "opacity,visibility" }, 0);
        tl.to(photos, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power4.inOut", stagger: 0.1, clearProps: "clipPath" }, 0.05)
          .to(imgs, { scale: 1, duration: 1.8, ease: "power2.out", stagger: 0.1, clearProps: "transform" }, 0.05)
          .to(text, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.06, clearProps: "opacity,visibility,transform" }, 0.2);

        return () => {
          tl.kill();
          gsap.set([...photos, ...imgs, ...text, ...(main ? [main] : [])], { clearProps: "clipPath,transform,opacity,visibility" });
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return <div ref={ref}>{children}</div>;
}
