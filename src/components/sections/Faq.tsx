"use client";

import { useRef, useState, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { faqs } from "@/data/content";
import { site } from "@/data/site";
import { ArrowLink, Container, Label } from "../ui";

type Props = {
  items?: { q: string; a: string }[];
  label?: string;
  heading?: ReactNode;
  intro?: string;
  /** "dark" sets the section on the homepage's dark ground. */
  tone?: "light" | "dark";
};

export function Faq({
  items = faqs,
  label = "FAQ",
  heading = (
    <>
      Questions, <em>answered.</em>
    </>
  ),
  tone = "light",
  intro = "Anything else you would like to know? Our team is always happy to talk things through before you book.",
}: Props) {
  const [open, setOpen] = useState<number | null>(0);
  const dark = tone === "dark";
  const line = `pointer-events-none absolute inset-x-0 h-px origin-center ${dark ? "bg-white" : "bg-charcoal/15"}`;
  const list = useRef<HTMLUListElement>(null);

  // The dividers open out from the centre, top to bottom, as the list comes into view.
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from("[data-faq-line]", {
          scaleX: 0,
          duration: 1.3,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: list.current, start: "top 85%", once: true },
        });
      });
    },
    { scope: list },
  );

  return (
    <section id="faq" aria-labelledby="faq-title" className={`py-28 md:py-40 ${dark ? "bg-ink text-ivory" : ""}`}>
      <Container>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Label className={dark ? "text-taupe" : "text-olive"}>{label}</Label>
            <h2 id="faq-title" className="mt-8 font-serif text-[clamp(2.4rem,4.4vw,4rem)] font-light leading-[1.18]">
              {heading}
            </h2>
            <p className={`mt-6 max-w-sm text-[15px] leading-relaxed ${dark ? "text-ivory/65" : "text-charcoal/70"}`}>
              {intro}
            </p>
            <ArrowLink href={site.bookingHref} className={`mt-8 ${dark ? "text-ivory" : ""}`}>
              Speak to our team
            </ArrowLink>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <ul ref={list} className="relative">
              <span aria-hidden data-faq-line className={`${line} top-0`} />
              {items.map((f, i) => {
                const isOpen = open === i;
                const id = `faq-panel-${i}`;
                return (
                  <li key={f.q} className="relative">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={id}
                        onClick={() => setOpen(isOpen ? null : i)}
                        className={`flex w-full items-center justify-between gap-6 py-7 text-left font-serif text-[clamp(1.25rem,2vw,1.6rem)] transition-colors ${dark ? "hover:text-taupe" : "hover:text-olive"}`}
                      >
                        {f.q}
                        <span aria-hidden className="relative h-4 w-4 shrink-0">
                          <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
                          <span
                            className={`absolute left-0 top-1/2 h-px w-4 bg-current transition-transform duration-500 ${
                              isOpen ? "rotate-0" : "rotate-90"
                            }`}
                          />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={id}
                      role="region"
                      className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.6,.2,1)] ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className={`max-w-2xl pb-8 pr-10 text-[15px] leading-relaxed ${dark ? "text-ivory/65" : "text-charcoal/70"}`}>{f.a}</p>
                      </div>
                    </div>
                    <span aria-hidden data-faq-line className={`${line} bottom-0`} />
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
