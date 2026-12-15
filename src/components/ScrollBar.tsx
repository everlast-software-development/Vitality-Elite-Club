"use client";

import { useEffect, useRef, useState } from "react";
import { getLenis } from "./motion/SmoothScroll";

/*
 * The site's own scrollbar: a hairline down the right edge with a slim thumb, drawn in
 * "difference" so it reads on the ivory pages and on the dark photographs alike. The browser's
 * own bar is hidden (globals.css), so nothing appears or disappears as sections hold the page.
 *
 * In the clubs showcase the two indicators become one: the thumb draws itself into the middle
 * of the edge and turns into one mark per club, the current one long and bright. The showcase
 * reports where it is with a `showcase:clubs` event; clicking a mark sends `showcase:go`.
 * Dragging the thumb sends `scrollbar:drag` (start / end) so the showcase can step aside.
 */

export type ClubsDetail = { count: number; active: number } | null;

const SEG = 18; // a club's mark
const SEG_ACTIVE = 40; // the current club's mark
const GAP = 8;

export function ScrollBar() {
  const thumb = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [clubs, setClubs] = useState<ClubsDetail>(null);
  const [morphing, setMorphing] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [hidden, setHidden] = useState(true);
  const clubsRef = useRef<ClubsDetail>(null);

  // The showcase tells us when it holds the clubs, and which one is showing.
  useEffect(() => {
    let t = 0;
    const onClubs = (e: Event) => {
      const next = (e as CustomEvent<ClubsDetail>).detail;
      const was = clubsRef.current;
      clubsRef.current = next;
      setClubs(next);
      // Animate the thumb between its place and the club marks only while it changes shape.
      if (!!was !== !!next) {
        setMorphing(true);
        window.clearTimeout(t);
        t = window.setTimeout(() => setMorphing(false), 700);
      }
    };
    window.addEventListener("showcase:clubs", onClubs);
    return () => {
      window.removeEventListener("showcase:clubs", onClubs);
      window.clearTimeout(t);
    };
  }, []);

  // Thumb size and place, from the page's scroll.
  useEffect(() => {
    let frame = 0;
    const place = () => {
      frame = 0;
      const el = thumb.current;
      if (!el) return;
      const vh = window.innerHeight;
      const doc = document.documentElement.scrollHeight;
      const room = doc - vh;
      setHidden(room < 4);
      if (room < 4) return;
      const c = clubsRef.current;
      if (c) {
        // Drawn into the club marks: the column of marks, centred on the edge.
        const h = c.count * SEG + (c.count - 1) * GAP + (SEG_ACTIVE - SEG);
        el.style.height = `${h}px`;
        el.style.transform = `translateY(${(vh - h) / 2}px)`;
        return;
      }
      const h = Math.max(48, (vh / doc) * vh);
      el.style.height = `${h}px`;
      el.style.transform = `translateY(${(window.scrollY / room) * (vh - h)}px)`;
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(place);
    };
    place();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    const ro = new ResizeObserver(request);
    ro.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      ro.disconnect();
    };
  }, [clubs]);

  // Drag the thumb, or press the track to jump there.
  const onPointerDown = (e: React.PointerEvent) => {
    if (clubsRef.current || e.button !== 0) return;
    const el = thumb.current;
    if (!el) return;
    e.preventDefault();
    const r = el.getBoundingClientRect();
    const onThumb = e.clientY >= r.top && e.clientY <= r.bottom;
    const grab = onThumb ? e.clientY - r.top : r.height / 2;
    const target = e.currentTarget as HTMLElement;
    target.setPointerCapture(e.pointerId);
    setDragging(true);
    window.dispatchEvent(new CustomEvent("scrollbar:drag", { detail: "start" }));
    const to = (y: number) => {
      const vh = window.innerHeight;
      const room = document.documentElement.scrollHeight - vh;
      const h = el.getBoundingClientRect().height;
      const k = Math.min(1, Math.max(0, (y - grab) / (vh - h)));
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(k * room, { immediate: true, force: true });
      else window.scrollTo(0, k * room);
    };
    to(e.clientY);
    const move = (ev: PointerEvent) => to(ev.clientY);
    const up = () => {
      target.removeEventListener("pointermove", move);
      target.removeEventListener("pointerup", up);
      target.removeEventListener("pointercancel", up);
      setDragging(false);
      window.dispatchEvent(new CustomEvent("scrollbar:drag", { detail: "end" }));
    };
    target.addEventListener("pointermove", move);
    target.addEventListener("pointerup", up);
    target.addEventListener("pointercancel", up);
  };

  const active = clubs?.active ?? -1;

  return (
    <div
      ref={bar}
      aria-hidden
      onPointerDown={onPointerDown}
      data-dragging={dragging || undefined}
      className={`group/bar fixed inset-y-0 right-0 z-[70] w-4 touch-none select-none mix-blend-difference transition-opacity duration-500 ${
        hidden ? "pointer-events-none opacity-0" : ""
      } ${clubs ? "pointer-events-none" : "cursor-pointer"}`}
    >
      {/* The hairline track, which steps back while the club marks show. */}
      <div
        className={`absolute inset-y-0 right-[7px] w-px bg-white/15 transition-opacity duration-500 ${clubs ? "opacity-0" : ""}`}
      />
      {/* The thumb. */}
      <div
        ref={thumb}
        className={`absolute right-[6px] top-0 w-[3px] rounded-full bg-white will-change-transform group-hover/bar:right-[5px] group-hover/bar:w-[5px] group-data-[dragging]/bar:right-[5px] group-data-[dragging]/bar:w-[5px] ${
          morphing ? "transition-[transform,height,opacity,width,right] duration-[600ms] ease-[cubic-bezier(.65,0,.35,1)]" : "transition-[width,right,opacity] duration-300"
        } ${clubs ? "opacity-0 delay-300" : "opacity-80"}`}
      />
      {/* The club marks, in the thumb's place while the showcase holds the clubs. */}
      {clubs && (
        <ol className="absolute right-[6px] top-1/2 flex -translate-y-1/2 flex-col items-end" style={{ gap: GAP }}>
          {Array.from({ length: clubs.count }, (_, i) => (
            <li key={i} className="pointer-events-auto">
              <button
                type="button"
                tabIndex={-1}
                onClick={() => window.dispatchEvent(new CustomEvent("showcase:go", { detail: i }))}
                className="group/mark relative -mr-[6px] block w-4 cursor-pointer transition-[height] duration-500 ease-[cubic-bezier(.65,0,.35,1)]"
                style={{ height: i === active ? SEG_ACTIVE : SEG }}
              >
                <span
                  className={`absolute inset-y-0 right-[6px] w-[3px] rounded-full bg-white transition-[opacity,width] duration-500 animate-[bar-mark_0.5s_ease-out_both] group-hover/mark:w-[5px] ${
                    i === active ? "opacity-100" : "opacity-35 group-hover/mark:opacity-70"
                  }`}
                  style={{ animationDelay: `${150 + i * 40}ms` }}
                />
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
