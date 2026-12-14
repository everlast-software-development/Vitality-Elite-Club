import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";
import { ArrowLink, ButtonLink, Container, Label } from "@/components/ui";
import { beliefs, registration, standards, story, team } from "@/data/about";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Science meets a more personal approach to wellness. Meet the clinic, the standards we hold ourselves to, and the team behind Vitality Elite Club.",
};

export default function AboutPage() {
  return (
    <>
      <Header overlay={false} />
      <main className="pt-[116px]">
        {/* Hero */}
        <section aria-labelledby="about-title" className="pb-28 pt-10 md:pb-40 lg:pt-14">
          <Container>
            <nav aria-label="Breadcrumb" className="hero-in">
              <ol className="flex gap-2 text-[12px] text-charcoal/55">
                <li>
                  <Link href="/" className="hover:text-charcoal">Home</Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-charcoal">About</li>
              </ol>
            </nav>

            <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6 lg:pt-10">
                <Label className="hero-in text-olive">About us</Label>
                <h1
                  id="about-title"
                  className="hero-in mt-8 font-serif text-[clamp(3rem,6vw,6rem)] font-light leading-[0.98]"
                  style={{ animationDelay: "120ms" }}
                >
                  Science meets a more <em>personal</em> approach to wellness.
                </h1>
                <p className="hero-in mt-10 max-w-md text-[16px] leading-relaxed text-charcoal/70" style={{ animationDelay: "240ms" }}>
                  A private clinic for longevity and wellbeing, built around clinical care, honest science and the
                  time to get to know you.
                </p>
                <div className="hero-in mt-10 flex flex-wrap items-center gap-8" style={{ animationDelay: "320ms" }}>
                  <ButtonLink href={site.bookingHref}>Book Consultation</ButtonLink>
                  <ArrowLink href="#team">Meet the team</ArrowLink>
                </div>
              </div>

              <div className="hero-in relative lg:col-span-5 lg:col-start-8" style={{ animationDelay: "200ms" }}>
                <Photo
                  src="/images/about-founders.jpg"
                  shot="Founders portrait"
                  alt="Two clinicians in the clinic"
                  tone="mid"
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="aspect-[4/5]"
                />
                <div className="absolute -bottom-14 -left-10 hidden w-[44%] border-[10px] border-ivory md:block lg:-left-24">
                  <Photo
                    src="/images/about-detail.jpg"
                    shot="Treatment preparation"
                    alt="A clinician preparing a treatment"
                    tone="light"
                    sizes="20vw"
                    className="aspect-[3/4]"
                  />
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Story */}
        <section aria-labelledby="story-title" className="border-t border-charcoal/10 bg-beige/60 py-28 md:py-40">
          <Container>
            <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
              <Reveal className="lg:col-span-5">
                <Label className="text-olive">Our story</Label>
                <h2 id="story-title" className="sr-only">Our story</h2>
                <blockquote className="mt-8 font-serif text-[clamp(2.2rem,3.8vw,3.6rem)] font-light italic leading-[1.1]">
                  &ldquo;{story.quote}&rdquo;
                </blockquote>
              </Reveal>
              <Reveal delay={120} className="space-y-6 text-[17px] leading-relaxed text-charcoal/75 lg:col-span-6 lg:col-start-7 lg:pt-14">
                {story.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </Reveal>
            </div>
          </Container>
        </section>

        {/* Beliefs */}
        <section aria-labelledby="beliefs-title" className="py-28 md:py-40">
          <Container>
            <Reveal className="max-w-3xl">
              <Label className="text-olive">What we believe</Label>
              <h2 id="beliefs-title" className="mt-8 font-serif text-[clamp(2.4rem,4.6vw,4.4rem)] font-light leading-[1.02]">
                Four principles behind <em>every</em> appointment.
              </h2>
            </Reveal>
            <ol className="mt-20 grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {beliefs.map((b, i) => (
                <Reveal as="li" key={b.title} delay={i * 90} className="border-t border-charcoal/15 pt-8">
                  <p className="font-serif text-[15px] italic text-olive">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-6 font-serif text-[26px] leading-tight">{b.title}</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-charcoal/65">{b.body}</p>
                </Reveal>
              ))}
            </ol>
          </Container>
        </section>

        {/* Standards */}
        <section aria-labelledby="standards-title" className="bg-charcoal py-28 text-ivory md:py-40">
          <Container>
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
              <Reveal className="lg:col-span-5">
                <Label className="text-taupe">Our standards</Label>
                <h2 id="standards-title" className="mt-8 font-serif text-[clamp(2.4rem,4.2vw,4rem)] font-light leading-[1.05]">
                  Clinical care, <em>without compromise.</em>
                </h2>
                <p className="mt-8 max-w-md text-[16px] leading-relaxed text-ivory/70">
                  Wellness should never come at the expense of safety. These are the commitments we make to everyone
                  who walks through our door.
                </p>
                <Photo
                  src="/images/treatment-nad.jpg"
                  shot="Treatment suite"
                  alt="A private treatment suite"
                  tone="dark"
                  sizes="(min-width: 1024px) 35vw, 100vw"
                  className="mt-12 hidden aspect-[4/3] lg:block"
                />
              </Reveal>
              <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
                <ul className="divide-y divide-ivory/15 border-y border-ivory/15">
                  {standards.map((s, i) => (
                    <li key={s} className="flex gap-6 py-7">
                      <span className="font-serif text-[14px] italic text-taupe">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-[17px] leading-relaxed text-ivory/85">{s}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-8 text-[13px] text-ivory/50">{registration}</p>
                <ArrowLink href="/treatments" className="mt-10 text-ivory">
                  Explore our treatments
                </ArrowLink>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* Team */}
        <section id="team" aria-labelledby="team-title" className="scroll-mt-24 py-28 md:py-40">
          <Container>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <Reveal className="lg:col-span-7">
                <Label className="text-olive">The team</Label>
                <h2 id="team-title" className="mt-8 font-serif text-[clamp(2.4rem,4.6vw,4.4rem)] font-light leading-[1.02]">
                  The people who will <em>know you by name.</em>
                </h2>
              </Reveal>
              <Reveal delay={100} className="lg:col-span-4 lg:col-start-9">
                <p className="text-[16px] leading-relaxed text-charcoal/70">
                  A small team of doctors, nurses and hosts, so you see familiar faces at every visit.
                </p>
              </Reveal>
            </div>

            <ul className="mt-20 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-8 sm:gap-y-16 lg:grid-cols-4">
              {team.map((m, i) => (
                <Reveal as="li" key={m.role} delay={i * 90}>
                  <Photo
                    src={m.image}
                    shot={`Portrait — ${m.role}`}
                    alt={`${m.name}, ${m.role}`}
                    tone={i % 2 ? "light" : "mid"}
                    sizes="(min-width: 1024px) 22vw, 50vw"
                    className="aspect-[4/5]"
                  />
                  <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.2em] text-olive sm:mt-6 sm:text-[11px] sm:tracking-[0.22em]">{m.role}</p>
                  <h3 className="mt-2 font-serif text-[19px] leading-tight sm:mt-3 sm:text-[24px]">{m.name}</h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-charcoal/65 sm:text-[14px]">{m.body}</p>
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>

        {/* The space */}
        <section aria-labelledby="space-title" className="border-t border-charcoal/10 py-28 md:py-40">
          <Container>
            <div className="grid gap-6 md:grid-cols-12">
              <Reveal className="md:col-span-7">
                <Photo
                  src="/images/membership-member.jpg"
                  shot="Clinic interior"
                  alt="A private treatment room"
                  sizes="(min-width: 768px) 58vw, 100vw"
                  className="aspect-[4/3]"
                />
              </Reveal>
              <Reveal delay={120} className="flex flex-col gap-6 md:col-span-5">
                <Photo
                  src="/images/treatment-vitamin.jpg"
                  shot="Lounge"
                  alt="The clinic lounge"
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="aspect-[4/3]"
                />
                <div className="pt-4">
                  <Label className="text-olive">The clinic</Label>
                  <h2 id="space-title" className="mt-6 font-serif text-[clamp(2rem,3.4vw,3rem)] font-light leading-[1.05]">
                    A calm, private space to slow down.
                  </h2>
                  <p className="mt-5 max-w-md text-[15px] leading-relaxed text-charcoal/70">
                    Private suites, natural light and quiet corners — designed so that time spent with us feels
                    restorative in itself.
                  </p>
                  <ArrowLink href="/contact" className="mt-8">
                    Visit us
                  </ArrowLink>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
