"use client";

import { useEffect, useRef, useState } from "react";
import { useProducts } from "../StorePrices";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { BlurReveal } from "../motion/BlurReveal";
import { StaggerReveal } from "../motion/StaggerReveal";
import { ProductCard } from "../ProductCard";
import { ArrowLink, Container, Label } from "../ui";

/** Homepage catalogue: a sideways rail of products that you can swipe, scroll or step through. */
export function ShopRail() {
  const rail = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const featuredProducts = useProducts().filter((p) => p.featured);

  // The dividers between the cards grow from the top, one after another, as the rail comes into view.
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from("[data-rail-line]", {
          scaleY: 0,
          duration: 1.4,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: rail.current, start: "top 85%", once: true },
        });
      });
    },
    { scope: rail },
  );

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const update = () =>
      setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = rail.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.clientWidth + 48) * 2, behavior: "smooth" });
  };

  const arrow = "flex h-12 w-12 items-center justify-center rounded-full border border-ivory/30 text-lg transition-colors hover:border-ivory hover:bg-ivory hover:text-charcoal disabled:pointer-events-none disabled:opacity-30";

  return (
    <section id="shop" aria-labelledby="shop-title" className="glow relative overflow-hidden py-28 text-ivory md:py-36">
      <Container>
        <BlurReveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Label className="text-taupe">Our Treatments</Label>
            <h2 id="shop-title" className="mt-6 font-serif text-[clamp(2.4rem,5vw,4.4rem)] font-light leading-[1.18]">
              Our most-loved <em>IV drips.</em>
            </h2>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-ivory/65">
              A wide range of treatments designed to meet diverse health and wellness needs.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden gap-3 md:flex">
              <button type="button" aria-label="Previous products" onClick={() => step(-1)} disabled={edges.start} className={arrow}>
                ←
              </button>
              <button type="button" aria-label="More products" onClick={() => step(1)} disabled={edges.end} className={arrow}>
                →
              </button>
            </div>
            <ArrowLink href="/shop" className="text-ivory">
              View all
            </ArrowLink>
          </div>
        </BlurReveal>
      </Container>

      <div className="relative mt-14">
        <StaggerReveal stagger={0.08}>
          <ul
            ref={rail}
            className="flex snap-x snap-mandatory scroll-px-6 gap-12 overflow-x-auto scroll-smooth px-6 pb-4 md:scroll-px-10 lg:scroll-px-16 [scrollbar-width:none] md:px-10 lg:px-16 [&::-webkit-scrollbar]:hidden"
          >
            {featuredProducts.map((p, i) => (
              <li key={p.slug} data-stagger className="relative w-[78vw] shrink-0 snap-start sm:w-[44vw] lg:w-[calc((min(100vw,1440px)-8rem-144px)/4)]">
                {/* Divider in the gap before every card but the first */}
                {i > 0 && <span aria-hidden data-rail-line className="absolute -left-6 top-0 h-full w-px origin-top bg-white" />}
                <ProductCard product={p} tone="dark" />
              </li>
            ))}
          </ul>
        </StaggerReveal>
        {/* Soft edges so the rail melts into the page */}
        <div aria-hidden className={`pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ink to-transparent transition-opacity duration-500 md:w-28 ${edges.start ? "opacity-0" : "opacity-100"}`} />
        <div aria-hidden className={`pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ink to-transparent transition-opacity duration-500 md:w-28 ${edges.end ? "opacity-0" : "opacity-100"}`} />
      </div>
    </section>
  );
}
