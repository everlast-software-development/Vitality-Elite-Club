import { site } from "@/data/site";
import { FULL_SCREEN, Photo } from "../Photo";
import { Parallax } from "../motion/Parallax";
import { SplitReveal } from "../motion/SplitReveal";
import { Reveal } from "../Reveal";
import { ButtonLink, Container } from "../ui";

/** Closing invitation: the wordmark over a photograph that melts into the footer below. */
export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative flex min-h-[85vh] items-center overflow-hidden bg-ink text-ivory">
      <Parallax className="absolute inset-x-0 -inset-y-[14%]">
        <Photo
          sizes={FULL_SCREEN}
          src="/images/final-cta.jpg"
          shot="Wide, cinematic — figure walking into soft evening light by the sea"
          alt="Evening light over a calm coastline"
          tone="dark"
          caption="top"
          // Narrow screens keep only a slice of this wide photo: hold the walker, who is left of centre.
          position="var(--cta-pos)"
          className="h-full w-full [--cta-pos:16%_50%] md:[--cta-pos:35%_50%] lg:[--cta-pos:50%_50%]"
        />
      </Parallax>
      <div aria-hidden className="absolute inset-0 bg-ink/45" />
      <div aria-hidden className="fade-top [--fade:35%]" />
      <div aria-hidden className="fade-bottom [--fade:50%]" />
      <Container className="relative z-[2] py-32">
        <Reveal className="text-center">
          <p className="text-[clamp(0.9rem,1.4vw,1.2rem)] uppercase tracking-[0.4em] text-ivory/80">Welcome to</p>
          <SplitReveal id="cta-title" className="mt-4 font-serif text-[clamp(4.2rem,14vw,12rem)] font-light leading-[1.18]">
            Vitality
          </SplitReveal>
          <p className="mt-3 text-[clamp(0.6rem,1vw,0.85rem)] uppercase tracking-[0.7em] text-ivory/70">Elite Club</p>
          <ButtonLink href={site.bookingHref} variant="outline-light" className="mt-14">
            Book your consultation
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
