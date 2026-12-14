import Link from "next/link";
import { EXPAND_FROM, treatmentCategories } from "@/data/treatments";
import { Photo } from "../Photo";
import { StaggerReveal } from "../motion/StaggerReveal";
import { BlurReveal } from "../motion/BlurReveal";
import { Reveal } from "../Reveal";
import { TreatmentCard } from "../TreatmentCard";
import { Container, Label } from "../ui";

/** "A, B, C + 4 more" — keeps long clubs to a short line. */
export function treatmentList(ts: { name: string }[], max = 3) {
  const names = ts.slice(0, max).map((t) => t.name).join(", ");
  return ts.length > max ? `${names} + ${ts.length - max} more` : names;
}

/*
 * Seven clubs sit as two rows on large screens: four across, then three across, so
 * neither row has a gap. On two-column screens the last card spans the full width.
 */
const FIRST_ROW = 4;
const span = (i: number, widenLast = true) =>
  i < FIRST_ROW
    ? "lg:col-span-3"
    : `lg:col-span-4${widenLast && i === treatmentCategories.length - 1 && i % 2 === 0 ? " sm:col-span-2" : ""}`;
/**
 * Both rows share one height on large screens: the four narrower cards are 3:4, the
 * three wider ones square. The full-width card on two-column screens is wide, so it doesn't tower.
 */
const aspect = (i: number) => {
  const lg = i < FIRST_ROW ? "lg:aspect-[3/4]" : "lg:aspect-square";
  const wide = i === treatmentCategories.length - 1 && i % 2 === 0 ? " sm:aspect-[2/1]" : "";
  return `aspect-[4/5]${wide} ${lg}`;
};

export function TreatmentGrid() {
  return (
    <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-20">
      {treatmentCategories.map((cat, i) => (
        <Reveal key={cat.slug} delay={(i % FIRST_ROW) * 120} className={span(i, false)}>
          <TreatmentCard cat={cat} />
        </Reveal>
      ))}
    </div>
  );
}

/** Homepage grid: tall photographs with the title set over the image, as a menu. */
export function Treatments() {
  return (
    <section id="treatments" data-expand-section aria-labelledby="treatments-title" className="glow relative pb-28 pt-24 text-ivory md:pb-36 md:pt-32">
      <Container>
        <BlurReveal className="text-center">
          <div data-expand-fade>
            <Label className="text-taupe">Treatments</Label>
            <h2 id="treatments-title" className="mt-6 font-serif text-[clamp(2.4rem,5vw,4.4rem)] font-light uppercase leading-[1.12] tracking-[0.04em]">
              Our treatments
            </h2>
          </div>
        </BlurReveal>

        <StaggerReveal as="ul" className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {treatmentCategories.map((cat, i) => (
            <li key={cat.slug} data-stagger className={span(i)}>
              <Link
                href={`/treatments/${cat.slug}`}
                className="group relative block overflow-hidden"
                {...(cat.slug === EXPAND_FROM ? { "data-expand-source": "" } : { "data-expand-fade": "" })}
              >
                <Photo
                  src={cat.slug === EXPAND_FROM ? (cat.wide?.src ?? cat.image) : cat.image}
                  position={cat.slug === EXPAND_FROM ? cat.wide?.position : undefined}
                  mirror={cat.slug === EXPAND_FROM ? cat.wide?.mirror : undefined}
                  shot={cat.shot}
                  alt=""
                  tone={i % 2 ? "dark" : "mid"}
                  zoom
                  caption="top"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className={aspect(i)}
                />
                <div aria-hidden className="absolute inset-0 bg-ink/35 transition-colors duration-700 group-hover:bg-ink/55" />
                <div aria-hidden className="fade-bottom [--fade:55%] [--fade-color:rgba(27,28,25,0.85)]" />
                <div className="absolute inset-0 z-[2] flex flex-col items-center justify-center px-6 pb-[5.5rem] pt-6 text-center md:pb-24">
                  <h3 className="text-[clamp(1.3rem,2vw,1.75rem)] font-light uppercase leading-tight tracking-[0.14em]">
                    {cat.title}
                  </h3>
                  <p className="mt-3 max-w-[30ch] text-[13px] leading-relaxed text-ivory/75">
                    {treatmentList(cat.treatments)}
                  </p>
                </div>
                {/* Explore: pinned to the same spot on every card, whatever the copy above it.
                    On hover an ivory fill sweeps across from the left and the text turns dark. */}
                <span className="absolute inset-x-0 bottom-8 z-[3] flex translate-y-2 justify-center opacity-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 md:bottom-10">
                  <span className="relative overflow-hidden border border-ivory/60 px-7 py-3 text-[11px] uppercase tracking-[0.2em] transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-ivory before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-ivory hover:text-charcoal hover:before:scale-x-100">
                    <span className="relative">Explore</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </StaggerReveal>
      </Container>
    </section>
  );
}
