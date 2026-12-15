import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { Faq } from "@/components/sections/Faq";
import { Container, Label } from "@/components/ui";
import { faqIntro, intro, mission, vision } from "@/data/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "Vitality Elite Club is a sanctuary for premium care, personalised attention and transformative results: our mission and vision.",
};

export default function AboutPage() {
  return (
    <>
      <Header overlay={false} />
      <main className="pt-[116px]">
        {/* About Vitality Elite Club */}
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
                <Label className="hero-in text-olive">Everlast Wellness</Label>
                <h1
                  id="about-title"
                  className="hero-in mt-8 font-serif text-[clamp(3rem,6vw,6rem)] font-light leading-[1.18]"
                  style={{ animationDelay: "120ms" }}
                >
                  About Vitality <em>Elite Club.</em>
                </h1>
                <div
                  className="hero-in mt-10 max-w-xl space-y-6 text-[17px] leading-relaxed text-charcoal/75"
                  style={{ animationDelay: "240ms" }}
                >
                  {intro.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="hero-in lg:col-span-5 lg:col-start-8" style={{ animationDelay: "200ms" }}>
                <Photo
                  src="/images/about-care.jpg"
                  shot="Clinician with a client"
                  alt="A clinician kneels beside a smiling client in a lounge chair, checking her IV line in soft morning light"
                  position="40% 50%"
                  tone="mid"
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="aspect-[4/5]"
                />
              </div>
            </div>
          </Container>
        </section>

        {/* Mission and vision */}
        <section aria-label="Our mission and vision" className="bg-charcoal py-28 text-ivory md:py-40">
          <Container>
            <div className="grid gap-16 md:grid-cols-2 md:gap-12">
              {[
                ["Our Mission", mission],
                ["Our Vision", vision],
              ].map(([title, body], i) => (
                <Reveal key={title} delay={i * 120} className="border-t border-ivory/20 pt-10">
                  <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] font-light leading-[1.18]">{title}</h2>
                  <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-ivory/75">{body}</p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        <Faq intro={faqIntro} />
      </main>
      <Footer />
    </>
  );
}
