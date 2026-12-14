"use client";

import { useState } from "react";
import { testimonials } from "@/data/content";
import { Photo } from "../Photo";
import { Parallax } from "../motion/Parallax";
import { Container, Label } from "../ui";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  const go = (d: number) => setIndex((i) => (i + d + total) % total);

  return (
    <section aria-labelledby="testimonials-title" className="relative flex min-h-[90vh] items-center overflow-hidden bg-ink py-40 text-ivory">
      <Parallax className="absolute inset-x-0 -inset-y-[12%]" amount={10}>
        <Photo
          src="/images/pillar-personalised.jpg"
          shot="Two people in quiet conversation, warm and unposed"
          alt=""
          tone="dark"
          caption="top"
          className="h-full w-full"
        />
      </Parallax>
      <div aria-hidden className="absolute inset-0 bg-ink/60" />
      <div aria-hidden className="fade-top [--fade:40%]" />
      <div aria-hidden className="fade-bottom [--fade:45%]" />
      <Container className="relative z-[2]">
        <div className="mx-auto max-w-5xl text-center">
          <Label className="text-taupe">
            <span id="testimonials-title">In their words</span>
          </Label>

          <div className="relative mt-12 grid" aria-live="polite">
            {testimonials.map((t, i) => (
              <figure
                key={i}
                aria-hidden={i !== index}
                className={`col-start-1 row-start-1 transition-all duration-700 ease-[cubic-bezier(.2,.6,.2,1)] ${
                  i === index ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
                }`}
              >
                <blockquote className="font-serif text-[clamp(1.9rem,4vw,3.6rem)] font-light leading-[1.18]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-10 text-[12px] uppercase tracking-[0.2em] text-ivory/60">
                  {t.name} <span className="mx-2 text-taupe">·</span> {t.detail}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-14 flex items-center justify-center gap-8">
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="text-xl text-ivory/60 transition-colors hover:text-ivory">
              ←
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                  aria-current={i === index}
                  className={`h-px transition-all duration-500 ${i === index ? "w-10 bg-ivory" : "w-5 bg-ivory/30"}`}
                />
              ))}
            </div>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="text-xl text-ivory/60 transition-colors hover:text-ivory">
              →
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
