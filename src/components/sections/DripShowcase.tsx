"use client";

import Link from "next/link";
import { useRef } from "react";
import { EXPAND_FROM, treatmentCategories } from "@/data/treatments";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Photo } from "../Photo";

/** The therapies shown, in order. The first is the grid card that opens out. */
const SHOWCASE = [EXPAND_FROM, "recovery-performance", "nad-therapy", "iv-vitamin-therapy"];
const slides = SHOWCASE.map((slug) => treatmentCategories.find((c) => c.slug === slug)!).filter(Boolean);

/**
 * The Skin & Beauty card in the treatments grid opens out to fill the screen: this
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

      gsap.matchMedia().add(MOTION_OK, () => {
        const card = document.querySelector<HTMLElement>("[data-expand-source]");
        const grid = document.querySelector<HTMLElement>("[data-expand-section]");
        const imgs = gsap.utils.toArray<HTMLElement>("[data-img]");
        const texts = gsap.utils.toArray<HTMLElement>("[data-text]");
        const dots = gsap.utils.toArray<HTMLElement>("[data-dot]");
        const setActive = (n: number) => dots.forEach((d, i) => d.toggleAttribute("data-active", i === n));

        // Where the card sits on screen at the moment the stage pins (card centred vertically).
        const cardBox = () => {
          const vw = stage.clientWidth;
          const vh = stage.clientHeight;
          if (!card) {
            const w = vw * 0.32;
            const h = Math.min(vh * 0.52, w * 1.25);
            return { top: (vh - h) / 2, left: (vw - w) / 2, width: w, height: h };
          }
          // Measured, not assumed: the card's offset from the top of this section. Both move
          // together until the hand-over, so this is exactly where the card sits on the stage.
          const r = card.getBoundingClientRect();
          const top = r.top - section.getBoundingClientRect().top;
          return { top, left: r.left, width: r.width, height: r.height };
        };

        // Pull the section up so the stage pins exactly when the card is centred.
        const align = () => {
          section.style.marginTop = "0px";
          if (!card) return;
          const r = card.getBoundingClientRect();
          const cardCentre = r.top + window.scrollY + r.height / 2;
          const pinAt = cardCentre - stage.clientHeight / 2;
          const natural = section.getBoundingClientRect().top + window.scrollY;
          section.style.marginTop = `${Math.min(0, pinAt - natural)}px`;
        };
        align();
        ScrollTrigger.addEventListener("refreshInit", align);

        section.style.backgroundColor = "transparent";
        const start = cardBox();
        gsap.set("[data-frame]", { ...start, autoAlpha: 0 });
        gsap.set("[data-card-skin]", { autoAlpha: 1 });
        gsap.set("[data-shade]", { autoAlpha: 0 });
        gsap.set("[data-ui]", { autoAlpha: 0 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const t = self.progress * tl.duration() - 1;
              setActive(Math.max(0, Math.min(slides.length - 1, Math.round(t))));
            },
          },
        });

        // Opening: the card grows to the full screen and sheds its grid styling. The frame
        // shows the moment the timeline leaves its start, in step with its size, so it never pops.
        tl.fromTo("[data-frame]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.001 }, 0).fromTo(
          "[data-frame]",
          { top: () => cardBox().top, left: () => cardBox().left, width: () => cardBox().width, height: () => cardBox().height },
          { top: 0, left: 0, width: () => stage.clientWidth, height: () => stage.clientHeight, duration: 1, ease: "power2.inOut" },
          0,
        )
          .to(Array.from(document.querySelectorAll("[data-expand-fade]")), { autoAlpha: 0, scale: 0.97, duration: 0.45, stagger: 0.04 }, 0)
          .to("[data-card-skin]", { autoAlpha: 0, duration: 0.3 }, 0.05)
          .to("[data-shade]", { autoAlpha: 1, duration: 0.5 }, 0.5)
          .to("[data-ui]", { autoAlpha: 1, duration: 0.35 }, 0.7)
          .fromTo(texts[0], { autoAlpha: 0, y: 30, filter: "blur(8px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.35 }, 0.75);

        // Each therapy in turn.
        slides.forEach((_, i) => {
          if (i === 0) return;
          const at = i + 0.5;
          tl.fromTo(imgs[i], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, at)
            .fromTo(imgs[i].querySelector("[data-img-inner]"), { scale: 1.12 }, { scale: 1, duration: 0.8 }, at)
            .to(texts[i - 1], { autoAlpha: 0, y: -30, filter: "blur(8px)", duration: 0.3 }, at)
            .fromTo(texts[i], { autoAlpha: 0, y: 30, filter: "blur(8px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.3 }, at + 0.25);
        });
        tl.to({}, { duration: 0.6 }); // hold on the last therapy
        setActive(0);

        // While the card grows, the grid is pinned in place (position: fixed, so the browser
        // holds it — no script chasing the scroll), then released once the card fills the screen.
        const growDistance = () => (section.offsetHeight - stage.clientHeight) / tl.duration();
        if (grid) {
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
      className="relative z-10 bg-ink text-ivory motion-safe:h-[520svh]"
    >
      <div data-stage className="pointer-events-none sticky top-0 h-svh min-h-[560px] overflow-hidden">
        {/* Photographs — the frame starts as the grid card and grows to the whole screen */}
        <div data-frame className="absolute inset-0 overflow-hidden">
          {slides.map((s, i) => (
            <div key={s.slug} data-img className={`absolute inset-0 ${i ? "invisible opacity-0" : ""}`}>
              <div data-img-inner className="h-full w-full will-change-transform">
                <Photo src={s.image} shot={s.shot} alt="" tone="dark" caption="top" sizes="100vw" className="h-full w-full" />
              </div>
            </div>
          ))}

          {/* The card's own styling, so the hand-over from the grid is seamless */}
          <div data-card-skin aria-hidden className="invisible absolute inset-0 opacity-0">
            <div className="absolute inset-0 bg-ink/35" />
            <div className="fade-bottom [--fade:55%] [--fade-color:rgba(27,28,25,0.85)]" />
            <div className="absolute inset-0 z-[2] flex flex-col items-center justify-center p-8 text-center">
              <p className="text-[clamp(1.3rem,2vw,1.75rem)] font-light uppercase leading-tight tracking-[0.14em]">{first.title}</p>
              <p className="mt-3 max-w-[30ch] text-[13px] leading-relaxed text-ivory/75">
                {first.treatments.map((t) => t.name).join(", ")}
              </p>
            </div>
          </div>

          <div data-shade aria-hidden className="absolute inset-0">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(27,28,25,0.75)_0%,rgba(27,28,25,0.2)_50%,rgba(27,28,25,0.6)_100%)]" />
            <div className="fade-top [--fade:22%]" />
            <div className="fade-bottom [--fade:30%]" />
          </div>
        </div>

        {/* Copy */}
        <div data-ui className="pointer-events-auto relative z-[2] mx-auto grid h-full max-w-[1440px] grid-rows-[auto_1fr] gap-8 px-6 pb-28 pt-28 sm:pb-14 md:grid-cols-2 md:grid-rows-1 md:items-center md:px-10 md:py-0 lg:px-16">
          <div className="self-start md:self-auto">
            <p className="text-[clamp(1rem,1.4vw,1.25rem)] font-light">IV</p>
            <h2 id="showcase-title" className="-mt-1 text-[clamp(3.2rem,7vw,6.5rem)] font-light leading-none tracking-[-0.01em]">
              Therapy
            </h2>
          </div>

          <div className="relative grid self-end md:self-auto">
            {slides.map((s, i) => {
              const firstTreatment = s.treatments[0];
              return (
                <article
                  key={s.slug}
                  data-text
                  className={`col-start-1 row-start-1 max-w-md md:justify-self-end ${i ? "invisible opacity-0" : ""}`}
                >
                  <h3 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-light leading-tight">{s.title}</h3>
                  <span aria-hidden className="mt-5 block h-px w-full bg-ivory/40" />
                  <p className="mt-5 text-[14px] leading-relaxed text-ivory/75">{s.summary}</p>
                  <p className="mt-4 text-[12px] uppercase tracking-[0.16em] text-ivory/55">
                    {s.treatments.map((t) => t.name).join("  ·  ")}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-6">
                    <Link
                      href={`/book?treatment=${firstTreatment.slug}`}
                      className="inline-flex h-11 items-center border border-ivory/60 px-7 text-[11px] uppercase tracking-[0.2em] transition-colors hover:bg-ivory hover:text-charcoal"
                    >
                      Book
                    </Link>
                    <Link href={`/treatments/${s.slug}`} className="text-[11px] uppercase tracking-[0.2em] text-ivory/70 underline-offset-[6px] hover:text-ivory hover:underline">
                      Details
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
