import { membershipTiers } from "@/data/membership";
import { Photo } from "../Photo";
import { BlurReveal } from "../motion/BlurReveal";
import { Parallax } from "../motion/Parallax";
import { StaggerReveal } from "../motion/StaggerReveal";
import { ArrowLink, ButtonLink, Container, Label } from "../ui";

/**
 * A photographic band that melts in and out of the dark page, carrying the heading,
 * with the three tiers rising beneath it.
 */
export function Membership() {
  return (
    <section id="membership" aria-labelledby="membership-title" className="relative bg-ink text-ivory">
      <div className="relative flex min-h-[78vh] items-center justify-center overflow-hidden">
        <Parallax className="absolute inset-x-0 -inset-y-[12%]" amount={8}>
          <Photo
            src="/images/membership-founder.jpg"
            shot="Members' lounge at dusk, low warm light"
            alt=""
            tone="dark"
            caption="top"
            className="h-full w-full"
          />
        </Parallax>
        <div aria-hidden className="absolute inset-0 bg-ink/55" />
        <div aria-hidden className="fade-top [--fade:45%]" />
        <div aria-hidden className="fade-bottom [--fade:55%]" />

        <Container className="relative z-[2] py-32">
          <BlurReveal className="mx-auto max-w-3xl text-center">
            <Label className="text-taupe">Membership</Label>
            <h2 id="membership-title" className="mt-8 font-serif text-[clamp(2.8rem,6.5vw,6rem)] font-light uppercase leading-[0.95] tracking-[0.02em]">
              Founding
              <br />
              membership
            </h2>
            <p className="mx-auto mt-8 max-w-xl text-[16px] leading-relaxed text-ivory/75">
              Three ways to make considered care part of your life — each with continuity, priority access and a
              clinical team who know you.
            </p>
          </BlurReveal>
        </Container>
      </div>

      <Container className="relative z-[2] -mt-24 pb-28 md:pb-36">
        <StaggerReveal as="ul" className="grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-10">
          {membershipTiers.map((tier) => (
            <li key={tier.slug} data-stagger className="flex flex-col">
              <Photo
                src={tier.image}
                shot={tier.shot}
                alt={`${tier.name} membership`}
                tone="dark"
                sizes="(min-width: 768px) 30vw, 100vw"
                className="aspect-[16/10]"
              />
              <Label className="mt-8 text-taupe">{tier.tagline}</Label>
              <h3 className="mt-3 font-serif text-[34px] font-light leading-none">{tier.name}</h3>
              <p className="mt-5 text-[15px] leading-relaxed text-ivory/65">{tier.description}</p>
              <p className="mt-5 border-t border-ivory/10 pt-5 text-[14px] text-ivory/80">{tier.access}</p>
              <div className="mt-auto pt-8">
                <ButtonLink href={`/membership#${tier.slug}`} variant="outline-light" className="w-full">
                  Explore {tier.name}
                </ButtonLink>
              </div>
            </li>
          ))}
        </StaggerReveal>

        <BlurReveal className="mt-16 text-center">
          <ArrowLink href="/membership" className="text-ivory">
            Compare memberships
          </ArrowLink>
        </BlurReveal>
      </Container>
    </section>
  );
}
