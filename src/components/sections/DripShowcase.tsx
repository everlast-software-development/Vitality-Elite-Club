"use client";

import Link from "next/link";
import { useRef } from "react";
import { clubSummary, formatAed } from "@/data/products";
import { EXPAND_FROM, treatmentCategories } from "@/data/treatments";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Photo } from "../Photo";

/** Every club, in the grid's order, starting with the grid card that opens out. */
const slides = [
  ...treatmentCategories.filter((c) => c.slug === EXPAND_FROM),
  ...treatmentCategories.filter((c) => c.slug !== EXPAND_FROM),
];

/**
 * The Aesthetic Club card in the treatments grid opens out to fill the screen: this
 * section is pulled up so its first frame sits exactly over that card, then grows
 * while the rest of the grid scrolls away. The screen then holds while each therapy
 * takes its turn, with a marker on the right showing how far through you are.
 */
export function DripShowcase() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = ref.current!;
      const stage = section.querySelector<HTMLElement>("[data-stage]")!;

      // Desktop: the Aesthetic card opens out into the showcase. Phones and tablets: no
      // expansion, the showcase is simply a full-screen slideshow.
      gsap.matchMedia().add({ motion: MOTION_OK, desktop: "(min-width: 1024px)" }, (ctx) => {
        const { motion, desktop: expand } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;
        const card = expand ? document.querySelector<HTMLElement>("[data-expand-source]") : null;
        const grid = document.querySelector<HTMLElement>("[data-expand-section]");
        const imgs = gsap.utils.toArray<HTMLElement>("[data-img]");
        const texts = gsap.utils.toArray<HTMLElement>("[data-text]");
        const dots = gsap.utils.toArray<HTMLElement>("[data-dot]");
        const setActive = (n: number) => dots.forEach((d, i) => d.toggleAttribute("data-active", i === n));

        /*
         * Slide changes are timed, not tied to the scroll position: crossing a slide's mark
         * plays one short crossfade that always runs to the end, so stopping mid-scroll never
         * leaves two photographs half-blended. `-1` means the opening (no copy yet).
         */
        let current = -1;
        const show = (n: number) => {
          if (n === current) return;
          const prev = current;
          current = n;
          setActive(Math.max(0, n));
          const img = Math.max(0, n);
          imgs.forEach((el, i) => {
            if (i === img && i > 0) {
              gsap.to(el, { autoAlpha: 1, duration: 0.9, ease: "power2.inOut", overwrite: true });
              if (prev < n) {
                const inner = el.querySelector("[data-img-inner]");
                if (inner) gsap.fromTo(inner, { scale: 1.06 }, { scale: 1, duration: 1.6, ease: "power2.out", overwrite: true });
              }
            } else if (i > img) {
              gsap.to(el, { autoAlpha: 0, duration: 0.9, ease: "power2.inOut", overwrite: true });
            }
            // Photos below the current one stay as they are: it covers them once it is in.
          });
          texts.forEach((el, i) => {
            if (i === n) {
              gsap.fromTo(
                el,
                { autoAlpha: 0, y: prev < n ? 24 : -24 },
                { autoAlpha: 1, y: 0, duration: 0.6, delay: prev >= 0 ? 0.25 : 0, ease: "power2.out", overwrite: true },
              );
            } else {
              gsap.to(el, { autoAlpha: 0, y: prev < n ? -20 : 20, duration: 0.35, ease: "power2.in", overwrite: true });
            }
          });
        };

        // The card's resting box. The grid cards slide up into place as they reveal, so a
        // measurement taken mid-slide would put the stand-in too low: take that slide back out.
        const restingRect = () => {
          const r = card!.getBoundingClientRect();
          const slide = card!.closest<HTMLElement>("[data-stagger]");
          const y = slide ? Number(gsap.getProperty(slide, "y")) || 0 : 0;
          return { top: r.top - y, left: r.left, width: r.width, height: r.height };
        };

        // Where the card sits on screen at the moment the stage pins (card centred vertically).
        const cardBox = () => {
          const vw = stage.clientWidth;
          const vh = stage.clientHeight;
          if (!card) return { top: 0, left: 0, width: vw, height: vh };
          // Measured, not assumed: the card's offset from the top of this section. Both move
          // together until the hand-over, so this is exactly where the card sits on the stage.
          const r = restingRect();
          const top = r.top - section.getBoundingClientRect().top;
          return { top, left: r.left, width: r.width, height: r.height };
        };

        // Pull the section up so the stage pins exactly when the card is centred.
        const align = () => {
          section.style.marginTop = "0px";
          if (!card) return;
          const r = restingRect();
          const cardCentre = r.top + window.scrollY + r.height / 2;
          const pinAt = cardCentre - stage.clientHeight / 2;
          const natural = section.getBoundingClientRect().top + window.scrollY;
          section.style.marginTop = `${Math.min(0, pinAt - natural)}px`;
        };
        align();
        ScrollTrigger.addEventListener("refreshInit", align);

        // Fonts and images arriving after this point can nudge the grid by a few pixels, so
        // measure again once they are in: the stand-in must sit exactly on the card.
        let live = true;
        const remeasure = () => live && ScrollTrigger.refresh();
        document.fonts?.ready.then(remeasure);
        if (document.readyState !== "complete") window.addEventListener("load", remeasure, { once: true });

        // Anything above the card that changes height later (text re-wrapping, late images, a
        // section's own animation) moves the card and leaves the stand-in behind. Watch the page
        // and re-measure whenever the card's place on the page actually changes.
        // Layout position only (offsetTop ignores transforms), so the opening's own movement
        // never counts as a change.
        const cardPageTop = () => {
          let top = 0;
          for (let el: HTMLElement | null = card; el; el = el.offsetParent as HTMLElement | null) top += el.offsetTop;
          return top;
        };
        let measuredTop = cardPageTop();
        let pending = 0;
        let running = false; // true while the showcase is pinned: never re-measure mid-scene
        const watcher = new ResizeObserver(() => {
          window.clearTimeout(pending);
          pending = window.setTimeout(() => {
            if (!live || running) return;
            const now = cardPageTop();
            if (Math.abs(now - measuredTop) > 0.5) {
              measuredTop = now;
              ScrollTrigger.refresh();
            }
          }, 200);
        });
        if (card) {
          // Each block above the card, so a change of height inside one is caught.
          for (let el = grid?.previousElementSibling; el; el = el.previousElementSibling) watcher.observe(el);
          if (grid) watcher.observe(grid);
        }

        if (expand) section.style.backgroundColor = "transparent";
        // The stand-in's starting box. Measured on refresh, then measured again, live, at the
        // hand-off itself (see onToggle), where the card is pinned exactly where it will be.
        let box = cardBox();
        const start = box;
        gsap.set("[data-frame]", { ...start, autoAlpha: expand ? 0 : 1 });
        gsap.set("[data-card-skin]", { autoAlpha: expand ? 1 : 0 });
        gsap.set("[data-shade]", { autoAlpha: expand ? 0 : 1 });
        gsap.set("[data-ui]", { autoAlpha: expand ? 0 : 1 });
        gsap.set(texts, { autoAlpha: 0 });

        let settled = false;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            invalidateOnRefresh: true,
            // Time after the opening grow; each therapy owns one unit, switching half-way between.
            onRefresh: () => {
              box = cardBox();
            },
            onToggle: (self) => {
              running = self.isActive;
              // Entering from above: the grid is now pinned, so the card on screen is exactly
              // where the stand-in has to start. Take that box and re-record the opening from it.
              if (expand && card && self.isActive && self.direction > 0) {
                const r = card.getBoundingClientRect();
                const s = stage.getBoundingClientRect();
                const seen = { top: r.top - s.top, left: r.left - s.left, width: r.width, height: r.height };
                if (Math.abs(seen.top - box.top) > 0.5 || Math.abs(seen.left - box.left) > 0.5) {
                  box = seen;
                  const p = tl.progress();
                  tl.invalidate().progress(p);
                }
              }
            },
            onUpdate: (self) => {
              // The stand-in takes over from the card the moment the opening begins. If the
              // grid's cards are still sliding into place, or haven't started (a fast scroll), put
              // them in place now,
              // so the card is where the stand-in is and the two never show apart.
              if (expand && self.progress > 0 && !settled) {
                settled = true;
                const cards = grid ? gsap.utils.toArray<HTMLElement>("[data-stagger]", grid) : [];
                gsap.killTweensOf(cards);
                gsap.set(cards, { opacity: 1, y: 0, filter: "none" });
              }
              const t = self.progress * tl.duration() - 1;
              show(expand && t < -0.25 ? -1 : Math.max(0, Math.min(slides.length - 1, Math.round(t))));
            },
          },
        });

        // Opening: the card grows to the full screen and sheds its grid styling. The frame
        // shows the moment the timeline leaves its start, in step with its size, so it never pops.
        if (expand) {
          tl.fromTo("[data-frame]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.001 }, 0)
            .fromTo(
              "[data-frame]",
              { top: () => box.top, left: () => box.left, width: () => box.width, height: () => box.height },
              { top: 0, left: 0, width: () => stage.clientWidth, height: () => stage.clientHeight, duration: 1, ease: "power2.inOut" },
              0,
            )
            .to(Array.from(document.querySelectorAll("[data-expand-fade]")), { autoAlpha: 0, scale: 0.97, duration: 0.45, stagger: 0.04 }, 0)
            .to("[data-card-skin]", { autoAlpha: 0, duration: 0.3 }, 0.05)
            .to("[data-shade]", { autoAlpha: 1, duration: 0.5 }, 0.5)
            .to("[data-ui]", { autoAlpha: 1, duration: 0.35 }, 0.7);
        } else {
          // No opening on small screens: the frame already fills the stage, so the first unit of
          // scroll simply stays on the first club.
          tl.set("[data-frame]", { top: 0, left: 0, width: () => stage.clientWidth, height: () => stage.clientHeight }, 0);
        }

        // Scroll room for each therapy after the opening (same length as before); the changes
        // themselves are played by show() above.
        tl.to({}, { duration: slides.length - 0.1 }, 1);
        setActive(0);
        // Without the opening, the first club is on screen from the start.
        if (!expand) show(0);

        // While the card grows, the grid is pinned in place (position: fixed, so the browser
        // holds it — no script chasing the scroll), then released once the card fills the screen.
        const growDistance = () => (section.offsetHeight - stage.clientHeight) / tl.duration();
        if (expand && grid) {
          ScrollTrigger.create({
            trigger: section,
            start: "top top",
            end: () => `+=${growDistance()}`,
            pin: grid,
            pinSpacing: false,
            invalidateOnRefresh: true,
          });
        }

        return () => {
          live = false;
          watcher.disconnect();
          window.clearTimeout(pending);
          window.removeEventListener("load", remeasure);
          ScrollTrigger.removeEventListener("refreshInit", align);
          section.style.marginTop = "";
          section.style.backgroundColor = "";
        };
      });
    },
    { scope: ref },
  );

  const first = slides[0];

  return (
    <section
      ref={ref}
      aria-labelledby="showcase-title"
      // Pulled up over the treatments grid, so let the pointer through to the cards beneath;
      // the copy and buttons opt back in with pointer-events-auto once they are visible.
      className="pointer-events-none relative z-10 bg-ink text-ivory motion-safe:h-[var(--showcase-h)]"
      // One screen, plus the same scroll per club as before (420svh across a 4.9-unit timeline).
      style={{ ["--showcase-h" as string]: `${Math.round(100 + (420 * (slides.length + 0.9)) / 4.9)}svh` }}
    >
      <div data-stage className="pointer-events-none sticky top-0 h-svh min-h-[560px] overflow-hidden">
        {/* Photographs — the frame starts as the grid card and grows to the whole screen */}
        <div data-frame className="absolute inset-0 overflow-hidden">
          {slides.map((s, i) => (
            <div key={s.slug} data-img className={`absolute inset-0 ${i ? "invisible opacity-0" : ""}`}>
              <div data-img-inner className="h-full w-full will-change-transform">
                {/* Landscape photos, so they fill the wide screen with little cropped. */}
                <Photo
                  src={s.wide?.src ?? s.image}
                  position={s.wide?.position}
                  mirror={s.wide?.mirror}
                  shot={s.shot}
                  alt=""
                  tone="dark"
                  caption="top"
                  sizes="100vw"
                  className="h-full w-full"
                />
              </div>
            </div>
          ))}

          {/* The card's own styling, so the hand-over from the grid is seamless */}
          <div data-card-skin aria-hidden className="invisible absolute inset-0 opacity-0">
            <div className="absolute inset-0 bg-ink/35" />
            <div className="fade-bottom [--fade:55%] [--fade-color:rgba(27,28,25,0.85)]" />
            <div className="absolute inset-0 z-[2] flex flex-col items-center justify-center px-6 pb-[5.5rem] pt-6 text-center md:pb-24">
              <p className="text-[clamp(1.3rem,2vw,1.75rem)] font-light uppercase leading-tight tracking-[0.14em]">{first.title}</p>
              <p className="mt-3 max-w-[30ch] text-[13px] leading-relaxed text-ivory/75">
                {first.treatments.map((t) => t.name).join(", ")}
              </p>
            </div>
          </div>

          <div data-shade aria-hidden className="absolute inset-0">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(27,28,25,0.75)_0%,rgba(27,28,25,0.25)_45%,rgba(27,28,25,0.72)_100%)]" />
            <div className="fade-top [--fade:22%]" />
            <div className="fade-bottom [--fade:30%]" />
          </div>
        </div>

        {/* Copy */}
        <div data-ui className="pointer-events-auto relative z-[2] mx-auto grid h-full max-w-[1440px] grid-rows-[auto_1fr] gap-8 pb-28 pl-6 pr-14 pt-28 sm:pb-14 md:grid-cols-2 md:grid-rows-1 md:items-center md:py-0 md:pl-10 md:pr-20 lg:pl-16 lg:pr-28">
          <div className="self-start md:self-auto">
            <p className="text-[clamp(1rem,1.4vw,1.25rem)] font-light">IV</p>
            <h2 id="showcase-title" className="-mt-1 text-[clamp(3.2rem,7vw,6.5rem)] font-light leading-none tracking-[-0.01em]">
              Therapy
            </h2>
            <p className="mt-6 hidden max-w-xs text-[14px] leading-relaxed text-ivory/65 md:block">
              {slides.length} clubs of IV drips, each given at our Abu Dhabi clinic after a personal consultation.
            </p>
          </div>

          <div className="relative grid self-end md:self-auto">
            {slides.map((s, i) => {
              const firstTreatment = s.treatments[0];
              const info = clubSummary(s.slug);
              const shown = info.items.slice(0, 4);
              const more = info.items.length - shown.length;
              return (
                <article
                  key={s.slug}
                  data-text
                  className={`col-start-1 row-start-1 w-full max-w-[30rem] md:justify-self-end ${i ? "invisible opacity-0" : ""}`}
                >
                  <p className="text-[11px] uppercase tracking-[0.24em] text-ivory/60">
                    <span className="text-ivory">{String(i + 1).padStart(2, "0")}</span> / {String(slides.length).padStart(2, "0")}
                    <span className="mx-3 text-ivory/30">·</span>
                    {s.label}
                  </p>
                  <h3 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3rem)] font-light leading-tight">{s.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-ivory/75">{s.summary}</p>

                  {/* At a glance */}
                  <dl className="mt-6 grid grid-cols-3 border-y border-ivory/20 py-4">
                    <div>
                      <dt className="text-[10.5px] uppercase tracking-[0.2em] text-ivory/70">From</dt>
                      <dd className="mt-1 text-[14px] md:text-[15px]">{info.from === null ? "On request" : formatAed(info.from)}</dd>
                    </div>
                    <div className="border-l border-ivory/15 pl-4">
                      <dt className="text-[10.5px] uppercase tracking-[0.2em] text-ivory/70">Session</dt>
                      <dd className="mt-1 text-[14px] md:text-[15px]">{info.duration.replace(/\s*–\s*/, "–")}</dd>
                    </div>
                    <div className="border-l border-ivory/15 pl-4">
                      <dt className="text-[10.5px] uppercase tracking-[0.2em] text-ivory/70">Packages</dt>
                      <dd className="mt-1 text-[14px] md:text-[15px]">{info.maxSessions > 1 ? `Up to ${info.maxSessions}` : "Single"}</dd>
                    </div>
                  </dl>

                  {/* The drips, with prices */}
                  <ul className="mt-2">
                    {shown.map((d, n) => (
                      <li key={d.slug} className={n >= 3 ? "hidden md:block" : undefined}>
                        <Link
                          href={`/shop/${d.slug}`}
                          className="group flex items-baseline justify-between gap-4 border-b border-ivory/10 py-2.5 text-[13px] md:text-[14px]"
                        >
                          <span className="text-ivory/85 transition-colors group-hover:text-ivory">{d.name}</span>
                          <span className="shrink-0 text-ivory/55 transition-colors group-hover:text-ivory">
                            {d.price === null ? "On request" : formatAed(d.price)}
                            <span aria-hidden className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {more > 0 && (
                    <p className="mt-2 hidden text-[12px] text-ivory/50 md:block">+ {more} more in this club</p>
                  )}

                  {/* What goes in */}
                  <div className="mt-5 hidden md:block">
                    <p className="text-[10.5px] uppercase tracking-[0.2em] text-ivory/70">Key ingredients</p>
                    <ul className="mt-2.5 flex flex-wrap gap-2">
                      {info.keyIngredients.map((name) => (
                        <li key={name} className="border border-ivory/20 px-3 py-1 text-[12px] text-ivory/75">
                          {name}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-6">
                    <Link
                      href={`/book?treatment=${firstTreatment.slug}`}
                      className="inline-flex h-11 items-center border border-ivory/60 px-7 text-[11px] uppercase tracking-[0.2em] transition-colors hover:bg-ivory hover:text-charcoal"
                    >
                      Book
                    </Link>
                    <Link href={`/treatments/${s.slug}`} className="text-[11px] uppercase tracking-[0.2em] text-ivory/70 underline-offset-[6px] hover:text-ivory hover:underline">
                      Club details
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Progress */}
        <ol data-ui aria-hidden className="absolute right-4 top-1/2 z-[2] flex -translate-y-1/2 flex-col items-center gap-4 md:right-8">
          {slides.map((s, i) => (
            <li
              key={s.slug}
              data-dot
              {...(i === 0 ? { "data-active": "" } : {})}
              className="h-2 w-2 rounded-full border border-ivory/60 transition-all duration-500 data-[active]:h-3.5 data-[active]:w-3.5 data-[active]:bg-ivory data-[active]:shadow-[0_0_0_5px_rgba(245,242,236,0.12)]"
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
