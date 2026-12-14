import { BlurReveal } from "../motion/BlurReveal";
import { ButtonLink, Container, Label } from "../ui";

/** "Welcome" — the first words after the hero, pulled into focus as they rise. */
export function Philosophy() {
  return (
    <section aria-labelledby="welcome-title" className="bg-ink pb-32 pt-10 text-ivory md:pb-44">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <BlurReveal>
            <Label className="text-taupe">Welcome</Label>
            <h2 id="welcome-title" className="mt-8 font-serif text-[clamp(2.6rem,5.5vw,5rem)] font-light leading-[1.02]">
              Feel better. Live better.
              <br />
              <em>Become your best.</em>
            </h2>
          </BlurReveal>
          <BlurReveal className="mt-10 space-y-6 text-[16px] leading-relaxed text-ivory/65">
            <p>
              Vitality Elite Club is a clinician-led longevity and wellness clinic. We combine careful assessment,
              personalised IV and nutritional therapies and thoughtful lifestyle guidance to help you feel and function
              at your best.
            </p>
            <p>
              Our approach is built on clinical judgement, honest evidence and ongoing care — not quick fixes or promises
              the science can&rsquo;t keep.
            </p>
          </BlurReveal>
          <BlurReveal className="mt-12">
            <ButtonLink href="/treatments" variant="outline-light">
              Go to treatments
            </ButtonLink>
          </BlurReveal>
        </div>
      </Container>
    </section>
  );
}
