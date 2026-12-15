import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Photo } from "@/components/Photo";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";
import { TreatmentCard } from "@/components/TreatmentCard";
import { ArrowLink, ButtonLink, Container, Label } from "@/components/ui";
import { formatAed } from "@/data/products";
import { getLiveProducts } from "@/data/store-prices";
import { site } from "@/data/site";
import { consultationSteps, safetyNotes, sharedCautions } from "@/data/treatment-details";
import { treatmentCategories } from "@/data/treatments";

// The whole page depends on the slug, and every slug is prerendered at build
// time, so there is no useful shared App Shell to stream into.
export const instant = false;

export function generateStaticParams() {
  return treatmentCategories.map((c) => ({ slug: c.slug }));
}

const getClub = (slug: string) => treatmentCategories.find((c) => c.slug === slug);

export async function generateMetadata({ params }: PageProps<"/treatments/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const cat = getClub(slug);
  if (!cat) return {};
  return {
    title: cat.title,
    description: cat.summary,
    openGraph: { images: cat.image ? [cat.image] : undefined },
  };
}

export default async function ClubPage({ params }: PageProps<"/treatments/[slug]">) {
  const { slug } = await params;
  const cat = getClub(slug);
  if (!cat) notFound();
  const drips = (await getLiveProducts()).filter((d) => d.clubs.includes(cat.slug));
  const from = Math.min(...drips.map((d) => d.price ?? Infinity));
  const bookHref = `${site.bookingHref}?subject=treatments&treatment=${cat.slug}`;
  const others = treatmentCategories.filter((c) => c.slug !== cat.slug).slice(0, 3);

  return (
    <>
      <Header overlay={false} />
      <main className="pt-[116px]">
        {/* Editorial hero */}
        <section aria-labelledby="club-title" className="border-b border-charcoal/10">
          <div className="mx-auto grid max-w-[1440px] lg:min-h-[calc(100svh-116px)] lg:grid-cols-12">
            <div className="flex flex-col justify-between px-6 pb-14 pt-10 md:px-10 lg:col-span-6 lg:px-16 lg:pb-16 lg:pt-14">
              <nav aria-label="Breadcrumb" className="hero-in">
                <ol className="flex flex-wrap gap-2 text-[12px] text-charcoal/55">
                  <li><Link href="/" className="hover:text-charcoal">Home</Link></li>
                  <li aria-hidden>/</li>
                  <li><Link href="/treatments" className="hover:text-charcoal">Treatments</Link></li>
                  <li aria-hidden>/</li>
                  <li aria-current="page" className="text-charcoal">{cat.title}</li>
                </ol>
              </nav>

              <div className="py-16 lg:py-0">
                <Label className="hero-in text-olive">{cat.label}</Label>
                <h1
                  id="club-title"
                  className="hero-in mt-6 font-serif text-[clamp(3rem,6.5vw,6.5rem)] font-light leading-[1.18]"
                  style={{ animationDelay: "120ms" }}
                >
                  {cat.title}
                </h1>
                <p className="hero-in mt-8 max-w-md text-[17px] leading-relaxed text-charcoal/75" style={{ animationDelay: "240ms" }}>
                  {cat.summary}
                </p>
                <div className="hero-in mt-10 flex flex-wrap gap-3" style={{ animationDelay: "360ms" }}>
                  <ButtonLink href="#drips">View the drips</ButtonLink>
                  <ButtonLink href={bookHref} variant="outline-dark">Book now</ButtonLink>
                </div>
              </div>

              <dl className="hero-in grid grid-cols-1 gap-6 border-t border-charcoal/10 pt-8 sm:grid-cols-3" style={{ animationDelay: "480ms" }}>
                {[
                  ["Drips", String(drips.length)],
                  ["From", Number.isFinite(from) ? formatAed(from) : "On request"],
                  ["Where", "At our clinic"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[10px] uppercase tracking-[0.24em] text-charcoal/50">{k}</dt>
                    <dd className="mt-2 font-serif text-[18px] leading-snug">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="hero-zoom relative min-h-[60vh] overflow-hidden lg:col-span-6 lg:min-h-0">
              <div className="absolute inset-0">
                <Photo src={cat.image} shot={cat.shot} alt={cat.title} priority sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full" />
              </div>
            </div>
          </div>
        </section>

        {/* The drips in this club */}
        <section id="drips" aria-labelledby="drips-title" className="scroll-mt-28 py-28 md:py-40">
          <Container>
            <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <Label className="text-olive">The drips</Label>
                <h2 id="drips-title" className="mt-8 font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] font-light leading-[1.18]">
                  Choose your drip.
                </h2>
              </div>
              <p className="max-w-sm text-[15px] leading-relaxed text-charcoal/70">
                Each drip has its own ingredients, benefits and session packages. Open one to see the details.
              </p>
            </Reveal>
            <ul className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {drips.map((d, i) => (
                <Reveal as="li" key={d.slug} delay={(i % 3) * 100}>
                  <ProductCard product={d} />
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>

        {/* Suitability */}
        <section aria-labelledby="suitability-title" className="border-y border-charcoal/10 bg-white py-28 md:py-40">
          <Container>
            <div className="grid gap-16 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <Label className="text-olive">Before you book</Label>
                <h2 id="suitability-title" className="mt-8 font-serif text-[clamp(2.4rem,4.4vw,4rem)] font-light leading-[1.18]">
                  Is IV therapy <em>right for you?</em>
                </h2>
                <p className="mt-8 max-w-md text-[16px] leading-relaxed text-charcoal/70">
                  Every plan starts with a consultation to understand your goals and check for any contraindications.
                  Please tell us if any of these apply to you.
                </p>
              </Reveal>
              <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
                <ul className="divide-y divide-charcoal/10 border-y border-charcoal/10">
                  {sharedCautions.map((s) => (
                    <li key={s} className="flex gap-4 py-5 text-[15px] leading-relaxed text-charcoal/75">
                      <span aria-hidden className="mt-[11px] h-px w-4 shrink-0 bg-taupe" />
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* How it works */}
        <section aria-labelledby="safety-title" className="bg-charcoal py-28 text-ivory md:py-40">
          <Container>
            <Reveal className="max-w-3xl">
              <Label className="text-taupe">How it works</Label>
              <h2 id="safety-title" className="mt-8 font-serif text-[clamp(2.4rem,4.4vw,4rem)] font-light leading-[1.18]">
                Your care, <em>step by step.</em>
              </h2>
            </Reveal>

            <ol className="mt-20 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
              {consultationSteps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 100} className="border-t border-ivory/20 pt-8">
                  <span className="font-serif text-[15px] italic text-taupe">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 font-serif text-[24px] font-light">{s.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-ivory/65">{s.body}</p>
                </Reveal>
              ))}
            </ol>

            <Reveal className="mt-20 border-t border-ivory/15 pt-10">
              <ul className="grid gap-x-10 gap-y-4 text-[14px] text-ivory/75 sm:grid-cols-2 lg:grid-cols-3">
                {safetyNotes.map((n) => (
                  <li key={n} className="flex gap-4">
                    <span aria-hidden className="mt-[10px] h-px w-4 shrink-0 bg-taupe" />
                    {n}
                  </li>
                ))}
              </ul>
            </Reveal>
          </Container>
        </section>

        {/* Other clubs */}
        <section aria-labelledby="others-title" className="py-28 md:py-36">
          <Container>
            <Reveal className="flex items-end justify-between gap-6">
              <h2 id="others-title" className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-light">You may also consider</h2>
              <ArrowLink href="/treatments" className="hidden md:inline-flex">All treatments</ArrowLink>
            </Reveal>
            <div className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-3">
              {others.map((o, i) => (
                <Reveal key={o.slug} delay={i * 100}>
                  <TreatmentCard cat={o} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
