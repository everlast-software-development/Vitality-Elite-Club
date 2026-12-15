"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/** The site's Lenis instance, for sections that steer the scroll themselves (null under reduced motion). */
let instance: Lenis | null = null;
export const getLenis = () => instance;

/** Where each page was left, so back / forward can return to it. */
const positions = new Map<string, number>();

/** Site-wide inertial scrolling (Lenis), kept in sync with GSAP ScrollTrigger. */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const fromHistory = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      // Glide to in-page #anchors, clearing the fixed header.
      anchors: { offset: -110 },
    });
    lenisRef.current = lenis;
    instance = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Remember where a page was when a link leaves it; back / forward returns there.
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.("a[href]")) positions.set(window.location.pathname, window.scrollY);
    };
    const onPop = () => (fromHistory.current = true);
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);

    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      instance = null;
    };
  }, []);

  /*
   * A new page. Lenis is still gliding toward the old page's scroll target and would pull the new
   * page back down to it, so drop that glide at once, before the new page paints: a link opens at
   * the top (or at its #anchor); back / forward returns to where that page was left.
   */
  useLayoutEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    const history = fromHistory.current;
    fromHistory.current = false;
    if (!history && window.location.hash) {
      lenis.resize();
      return;
    }
    const target = history ? (positions.get(pathname) ?? 0) : 0;
    window.scrollTo(0, 0);
    lenis.scrollTo(0, { immediate: true, force: true });
    if (target > 0) {
      // Once the page has laid out to its full height.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          lenis.resize();
          lenis.scrollTo(target, { immediate: true, force: true });
        }),
      );
    }
    lenis.resize();
  }, [pathname]);

  return null;
}
