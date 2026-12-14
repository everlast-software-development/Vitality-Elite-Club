"use client";

import { useRef } from "react";
import { pillars } from "@/data/content";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { Photo } from "../Photo";
import { ArrowLink } from "../ui";

/** Where the line passes through each pillar, in a 100 × 1000 drawing space. */
const NODES = [
  { x: 43, y: 110 },
  { x: 57, y: 360 },
  { x: 43, y: 610 },
  { x: 57, y: 860 },
];

/** A smooth curve through every point (Catmull-Rom, written as cubic Béziers). */
function curveThrough(points: { x: number; y: number }[]) {
  let d = `M${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${p2.x} ${p2.y}`;
  }
  return d;
}

/** One tall portrait scene (9:16) that covers the section and scrolls with the page. */
const TRAIL_IMAGE = "/images/trail-tall.jpg";

/** Default drawing size before the real size is measured. */
const BASE = { w: 1280, h: 1900 };
const scaled = (w: number, h: number) =>
  curveThrough([{ x: 50, y: 0 }, ...NODES, { x: 50, y: 1000 }].map((p) => ({ x: (p.x * w) / 100, y: (p.y * h) / 1000 })));

/**
 * Statement, then a single line that draws itself down the page. Each pillar sits beside
 * a point on the line and comes into focus as the line reaches it. Behind it is one tall
 * photograph that scrolls with the page like any other image.
 */
export function PillarCurve() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const area = ref.current?.querySelector<HTMLElement>("[data-curve-area]");
      const svg = area?.querySelector("svg");
      const path = area?.querySelector<SVGPathElement>("[data-curve]");
      if (!area || !svg || !path) return;

      // Draw the curve in real pixels so the line keeps an even weight and its dash length is exact.
      const drawn = { p: 1 };
      let length = 0;
      const paint = () => {
        path.style.strokeDasharray = `${length}`;
        path.style.strokeDashoffset = `${length * (1 - drawn.p)}`;
      };
      const layout = () => {
        const w = area.offsetWidth;
        const h = area.offsetHeight;
        if (!w || !h) return;
        svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
        path.setAttribute("d", scaled(w, h));
        length = path.getTotalLength();
        paint();
      };
      layout();
      const observer = new ResizeObserver(layout);
      observer.observe(area);

      gsap.matchMedia().add(MOTION_OK, () => {
        // The line's tip follows a fixed point 70% down the screen.
        drawn.p = 0;
        paint();
        gsap.to(drawn, {
          p: 1,
          ease: "none",
          onUpdate: paint,
          scrollTrigger: { trigger: area, start: "top 70%", end: "bottom 70%", scrub: 0.5 },
        });
        gsap.fromTo(
          "[data-rail]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-rail-area]", start: "top 70%", end: "bottom 70%", scrub: 0.5 },
          },
        );

        gsap.utils.toArray<HTMLElement>("[data-node]").forEach((el) => {
          gsap.fromTo(el, { scale: 0, opacity: 0 }, {
            scale: 1,
            opacity: 1,
            ease: "back.out(3)",
            duration: 0.5,
            scrollTrigger: { trigger: el, start: "top 70%", toggleActions: "play none none reverse" },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-focus]").forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, filter: "blur(10px)", y: 24 },
            {
              opacity: 1,
              filter: "blur(0px)",
              y: 0,
              duration: 0.9,
              ease: "expo.out",
              clearProps: "filter",
              scrollTrigger: { trigger: el, start: "top 80%", once: true },
            },
          );
        });
      });

      return () => observer.disconnect();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby="pillars-title" className="relative bg-ink text-white">
      {/* Backdrop: one tall photograph covering the whole section. It is part of the page,
          so it scrolls exactly with you — no parallax, no pinning. */}
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        <Photo src={TRAIL_IMAGE} shot="Tall clinic interior, top to bottom" alt="" tone="dark" caption="top" sizes="100vw" className="h-full w-full" />
        <div className="absolute inset-0 bg-ink/60" />
      </div>
      {/* Melt the photograph into the sections above and below */}
      <div aria-hidden className="fade-top [--fade:min(60vh,520px)]" />
      <div aria-hidden className="fade-bottom [--fade:min(60vh,520px)]" />

      <div className="relative z-[2]">
        {/* Statement */}
        <div className="mx-auto max-w-3xl px-6 pb-16 pt-36 text-center md:pb-24 md:pt-48">
          <h2
            id="pillars-title"
            data-focus
            className="font-serif text-[clamp(1.8rem,3.2vw,2.8rem)] font-light leading-[1.2]"
          >
            We believe longevity isn&rsquo;t about simply living longer. <em>It&rsquo;s about living better.</em>
          </h2>
        </div>

        {/* Desktop: one long curve with the pillars either side */}
        <div data-curve-area className="relative mx-auto hidden h-[1900px] max-w-[1280px] md:block">
          <svg aria-hidden viewBox={`0 0 ${BASE.w} ${BASE.h}`} preserveAspectRatio="none" fill="none" className="absolute inset-0 h-full w-full">
            <path data-curve d={scaled(BASE.w, BASE.h)} stroke="rgba(245,242,236,0.75)" strokeWidth="1.2" />
          </svg>

          <ol>
            {pillars.map((p, i) => {
              const n = NODES[i];
              const left = n.x < 50;
              return (
                <li key={p.number} className="absolute" style={{ top: `${n.y / 10}%`, left: `${n.x}%` }}>
                  <span
                    data-node
                    aria-hidden
                    className="absolute left-0 top-0 block h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ivory shadow-[0_0_0_6px_rgba(245,242,236,0.12),0_0_24px_rgba(245,242,236,0.6)]"
                  />
                  <div
                    data-focus
                    className={`absolute top-0 w-[min(340px,30vw)] -translate-y-[2px] ${left ? "right-7" : "left-7"}`}
                  >
                    <span aria-hidden className="block h-px w-12 bg-ivory/70" />
                    <h3 className="mt-6 text-[clamp(1.75rem,2.3vw,2.25rem)] font-normal leading-[1.1] tracking-[-0.02em]">{p.title}</h3>
                    <p className="mt-3 text-[16px] leading-[1.45] tracking-[-0.005em] text-ivory/85">{p.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Phones: a straight rail down the left */}
        <div data-rail-area className="relative mx-6 pl-10 md:hidden">
          <span aria-hidden className="absolute inset-y-0 left-[5px] w-px bg-ivory/15" />
          <span data-rail aria-hidden className="absolute inset-y-0 left-[5px] w-px origin-top bg-ivory/75" />
          <ol className="space-y-24 pb-8">
            {pillars.map((p) => (
              <li key={p.number} className="relative">
                <span
                  data-node
                  aria-hidden
                  className="absolute -left-10 -top-[5px] block h-2.5 w-2.5 rounded-full bg-ivory shadow-[0_0_0_5px_rgba(245,242,236,0.12)]"
                />
                <div data-focus>
                  <span aria-hidden className="block h-px w-12 bg-ivory/70" />
                  <h3 className="mt-5 text-[1.75rem] font-normal leading-[1.1] tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-3 text-[16px] leading-[1.45] text-ivory/85">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="px-6 pb-36 pt-16 text-center md:pb-48 md:pt-8">
          <div data-focus>
            <ArrowLink href="/about" className="text-ivory">
              Our approach
            </ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}
