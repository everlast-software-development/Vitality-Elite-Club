import { Photo } from "../Photo";
import { Reveal } from "../Reveal";
import { ArrowLink, Container, Label } from "../ui";

const values = [
  {
    title: "Clinical expertise",
    body: "Treatments are prescribed and administered by registered clinicians, within rigorous safety protocols.",
  },
  {
    title: "Personalised care",
    body: "Longer appointments, continuity with the same team, and plans that change as you do.",
  },
  {
    title: "The people behind us",
    body: "A small team of doctors, nurses and hosts who believe care should feel as good as it is.",
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-ink py-28 text-ivory md:py-40">
      <Container>
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="relative self-start lg:col-span-6">
            <Photo
              src="/images/about-founders.jpg"
              shot="Founders portrait — two clinicians in the clinic, natural, unposed"
              alt="The founders of Vitality Elite Club"
              tone="dark"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="aspect-[4/5] w-full md:w-[85%]"
            />
            <div className="absolute -bottom-12 right-0 hidden w-[42%] border-[10px] border-ink md:block">
              <Photo
                src="/images/about-detail.jpg"
                shot="Detail — hands preparing a treatment tray"
                alt="A clinician preparing a treatment"
                tone="mid"
                sizes="(min-width: 1024px) 20vw, 40vw"
                className="aspect-[3/4]"
              />
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-5 lg:col-start-8 lg:pt-16">
            <Label className="text-taupe">About Us</Label>
            <h2 id="about-title" className="mt-8 font-serif text-[clamp(2.4rem,4.4vw,4rem)] font-light leading-[1.05]">
              Science meets a more <em>personal</em> approach to wellness.
            </h2>
            <div className="mt-8 space-y-5 text-[16px] leading-relaxed text-ivory/65">
              <p>
                Vitality Elite Club was founded on a simple belief: that good care takes time. We built
                a clinic where conversations come before treatments, and where the science is explained
                honestly — including where it is still developing.
              </p>
              <p>
                Our founders bring together clinical experience and a lifelong interest in how we can
                live well for longer. The result is a calm, private space, and a team who will know you
                by name.
              </p>
            </div>

            <dl className="mt-12 divide-y divide-ivory/10 border-y border-ivory/10">
              {values.map((v) => (
                <div key={v.title} className="grid gap-2 py-6 sm:grid-cols-[180px_1fr] sm:gap-6">
                  <dt className="font-serif text-[20px]">{v.title}</dt>
                  <dd className="text-[14px] leading-relaxed text-ivory/60">{v.body}</dd>
                </div>
              ))}
            </dl>

            <ArrowLink href="/about#team" className="mt-10 text-ivory">
              Meet the team
            </ArrowLink>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
