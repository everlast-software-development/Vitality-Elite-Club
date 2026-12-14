import Link from "next/link";
import { EXPAND_FROM, treatmentCategories } from "@/data/treatments";
import { Photo } from "../Photo";
import { StaggerReveal } from "../motion/StaggerReveal";
import { BlurReveal } from "../motion/BlurReveal";
import { Reveal } from "../Reveal";
import { TreatmentCard } from "../TreatmentCard";
import { ArrowLink, Container, Label } from "../ui";

export function TreatmentGrid() {
  return (
    <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-24">
      {treatmentCategories.map((cat, i) => (
        <Reveal key={cat.slug} delay={(i % 3) * 120} className={i % 3 === 1 ? "lg:mt-24" : ""}>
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
            <h2 id="treatments-title" className="mt-6 font-serif text-[clamp(2.4rem,5vw,4.4rem)] font-light uppercase leading-none tracking-[0.04em]">
              Our treatments
            </h2>
          </div>
        </BlurReveal>

        <StaggerReveal as="ul" className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {treatmentCategories.map((cat, i) => (
            <li key={cat.slug} data-stagger>
              <Link
                href={`/treatments/${cat.slug}`}
                className="group relative block overflow-hidden"
                {...(cat.slug === EXPAND_FROM ? { "data-expand-source": "" } : { "data-expand-fade": "" })}
              >
                <Photo
                  src={cat.image}
                  shot={cat.shot}
                  alt=""
                  tone={i % 2 ? "dark" : "mid"}
                  zoom
                  caption="top"
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  className="aspect-[4/5]"
                />
                <div aria-hidden className="absolute inset-0 bg-ink/35 transition-colors duration-700 group-hover:bg-ink/55" />
                <div aria-hidden className="fade-bottom [--fade:55%] [--fade-color:rgba(27,28,25,0.85)]" />
                <div className="absolute inset-0 z-[2] flex flex-col items-center justify-center p-8 text-center">
                  <h3 className="text-[clamp(1.3rem,2vw,1.75rem)] font-light uppercase leading-tight tracking-[0.14em]">
                    {cat.title}
                  </h3>
                  <p className="mt-3 max-w-[30ch] text-[13px] leading-relaxed text-ivory/75">
                    {cat.treatments.map((t) => t.name).join(", ")}
                  </p>
                  <span className="mt-8 translate-y-2 border border-ivory/50 px-6 py-3 text-[11px] uppercase tracking-[0.2em] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    Explore
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </StaggerReveal>

        <BlurReveal className="mt-14 text-center">
          <div data-expand-fade>
            <ArrowLink href="/treatments" className="text-ivory">
              View all treatments
            </ArrowLink>
          </div>
        </BlurReveal>
      </Container>
    </section>
  );
}
