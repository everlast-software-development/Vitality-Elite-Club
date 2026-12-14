import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { TreatmentGrid } from "@/components/sections/Treatments";
import { ButtonLink, Container, Label } from "@/components/ui";
import { site } from "@/data/site";
import { consultationSteps } from "@/data/treatment-details";
import { treatmentCategories } from "@/data/treatments";

export const metadata: Metadata = {
  title: "Treatments",
  description:
    "Clinician-led IV NAD+, vitamin, cellular wellness, recovery, skin and personalised infusions — every treatment begins with a medical consultation.",
};

export default function TreatmentsPage() {
  return (
    <>
      <Header overlay={false} />
      <main className="pt-[116px]">
        {/* Intro */}
        <section aria-labelledby="treatments-title" className="pb-20 pt-16 md:pb-28 md:pt-24">
          <Container>
            <nav aria-label="Breadcrumb" className="hero-in">
              <ol className="flex gap-2 text-[12px] text-charcoal/55">
                <li><Link href="/" className="hover:text-charcoal">Home</Link></li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-charcoal">Treatments</li>
              </ol>
            </nav>
            <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <Label className="hero-in text-olive">Treatments</Label>
                <h1
                  id="treatments-title"
                  className="hero-in mt-8 font-serif text-[clamp(3.2rem,8vw,8rem)] font-light leading-[0.95]"
                  style={{ animationDelay: "120ms" }}
                >
                  Treatments, <br />
                  <em>thoughtfully</em> curated.
                </h1>
              </div>
              <div className="hero-in lg:col-span-4" style={{ animationDelay: "240ms" }}>
                <p className="text-[16px] leading-relaxed text-charcoal/70">
                  Six areas of care, each led by our clinicians. Every treatment begins with a medical consultation, and
                  we will always explain what the evidence does — and does not — show.
                </p>
                <ButtonLink href={site.bookingHref} className="mt-8">
                  Book Consultation
                </ButtonLink>
              </div>
            </div>

            {/* Category index */}
            <nav aria-label="Treatment categories" className="hero-in mt-20 border-y border-charcoal/10" style={{ animationDelay: "360ms" }}>
              <ul className="grid grid-cols-2 gap-px bg-charcoal/10 md:grid-cols-3 lg:grid-cols-6">
                {treatmentCategories.map((c, i) => (
                  <li key={c.slug} className="bg-ivory">
                    <Link href={`/treatments/${c.slug}`} className="group flex h-full flex-col gap-2 px-5 py-6 transition-colors hover:bg-beige/60">
                      <span className="font-serif text-[13px] italic text-olive">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-serif text-[19px] leading-tight">{c.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Container>
        </section>

        {/* Grid */}
        <section aria-label="All treatments" className="bg-white py-24 md:py-32">
          <Container>
            <TreatmentGrid />
          </Container>
        </section>

        {/* How it works */}
        <section aria-labelledby="process-title" className="py-28 md:py-40">
          <Container>
            <Reveal className="max-w-3xl">
              <Label className="text-olive">How it works</Label>
              <h2 id="process-title" className="mt-8 font-serif text-[clamp(2.4rem,4.4vw,4rem)] font-light leading-[1.05]">
                Every treatment begins with <em>a conversation.</em>
              </h2>
            </Reveal>
            <ol className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
              {consultationSteps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 100} className="border-t border-charcoal/20 pt-8">
                  <span className="font-serif text-[15px] italic text-olive">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 font-serif text-[24px] font-light">{s.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-charcoal/65">{s.body}</p>
                </Reveal>
              ))}
            </ol>
          </Container>
        </section>

        <div className="border-t border-charcoal/10">
          <Faq />
        </div>
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
