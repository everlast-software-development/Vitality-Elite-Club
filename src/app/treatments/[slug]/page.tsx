import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";
import { TreatmentCard } from "@/components/TreatmentCard";
import { ArrowLink, ButtonLink, Container, Label } from "@/components/ui";
import { site } from "@/data/site";
import {
  consultationSteps,
  evidenceDescriptions,
  safetyNotes,
  sharedCautions,
  treatmentDetails,
  type EvidenceLevel,
} from "@/data/treatment-details";
import { treatmentCategories } from "@/data/treatments";

const PRICE_PLACEHOLDER = "Price to be confirmed";

// The whole page depends on the slug, and every slug is prerendered at build
// time, so there is no useful shared App Shell to stream into.
export const instant = false;

export function generateStaticParams() {
  return treatmentCategories.map((c) => ({ slug: c.slug }));
}

function getTreatment(slug: string) {
  const cat = treatmentCategories.find((c) => c.slug === slug);
  const detail = treatmentDetails[slug];
  return cat && detail ? { cat, detail } : null;
}

export async function generateMetadata({ params }: PageProps<"/treatments/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = getTreatment(slug);
  if (!t) return {};
  return {
    title: t.cat.title,
    description: t.detail.intro,
    openGraph: { images: t.cat.image ? [t.cat.image] : undefined },
  };
}

const evidenceStyles: Record<EvidenceLevel, string> = {
  Established: "border-olive bg-olive text-ivory",
  Emerging: "border-olive text-olive",
  Limited: "border-charcoal/25 text-charcoal/60",
};

function EvidenceTag({ level }: { level: EvidenceLevel }) {
  return (
    <span className={`inline-flex h-7 items-center border px-3 text-[10px] font-medium uppercase tracking-[0.2em] ${evidenceStyles[level]}`}>
      Evidence · {level}
    </span>
  );
}

export default async function TreatmentPage({ params }: PageProps<"/treatments/[slug]">) {
  const { slug } = await params;
  const t = getTreatment(slug);
  if (!t) notFound();
  const { cat, detail } = t;
  const bookHref = `${site.bookingHref}?treatment=${cat.slug}`;
  const others = treatmentCategories.filter((c) => c.slug !== cat.slug).slice(0, 3);

  return (
    <>
      <Header overlay={false} />
      <main className="pt-[116px]">
        {/* 1 — Editorial hero */}
        <section aria-labelledby="treatment-title" className="border-b border-charcoal/10">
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
                <Label className="hero-in text-olive">{cat.label} Treatment</Label>
                <h1
                  id="treatment-title"
                  className="hero-in mt-6 font-serif text-[clamp(3rem,6.5vw,6.5rem)] font-light leading-[0.95]"
                  style={{ animationDelay: "120ms" }}
                >
                  {cat.title}
                </h1>
                <p className="hero-in mt-8 max-w-md text-[17px] leading-relaxed text-charcoal/75" style={{ animationDelay: "240ms" }}>
                  {detail.intro}
                </p>
                <div className="hero-in mt-10 flex flex-wrap gap-3" style={{ animationDelay: "360ms" }}>
                  <ButtonLink href={bookHref}>Book Consultation</ButtonLink>
                  <ButtonLink href="#pricing" variant="outline-dark">Duration &amp; pricing</ButtonLink>
                </div>
              </div>

              <dl className="hero-in grid grid-cols-1 gap-6 border-t border-charcoal/10 pt-8 sm:grid-cols-3" style={{ animationDelay: "480ms" }}>
                {[
                  ["Duration", detail.durationSummary],
                  ["Consultation", "Required before treatment"],
                  ["Delivered by", "Registered clinicians"],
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

        {/* 2 — Introduction */}
        <section aria-labelledby="intro-title" className="py-28 md:py-40">
          <Container>
            <Reveal className="grid gap-10 lg:grid-cols-12">
              <Label className="text-olive lg:col-span-3">Introduction</Label>
              <div className="lg:col-span-9">
                <h2 id="intro-title" className="font-serif text-[clamp(2.4rem,4.6vw,4.4rem)] font-light leading-[1.05]">
                  <em>{detail.headline}</em>
                </h2>
                <div className="mt-12 text-[16px] leading-relaxed text-charcoal/70 md:columns-2 md:gap-12 [&>p]:mb-8 [&>p]:break-inside-avoid">
                  {detail.overview.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </div>
            </Reveal>
          </Container>
        </section>

        {/* 3 — Overview & ingredients */}
        <section aria-labelledby="ingredients-title" className="border-y border-charcoal/10 bg-white py-28 md:py-40">
          <Container>
            <div className="grid items-center gap-16 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <Photo src={detail.secondaryImage} shot="Secondary editorial image" alt="" sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/5]" />
              </Reveal>
              <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
                <Label className="text-olive">Overview &amp; ingredients</Label>
                <h2 id="ingredients-title" className="mt-8 font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] font-light leading-[1.05]">
                  What&rsquo;s in your treatment.
                </h2>
                <dl className="mt-12 divide-y divide-charcoal/10 border-y border-charcoal/10">
                  {detail.ingredients.map((ing) => (
                    <div key={ing.name} className="grid gap-2 py-6 sm:grid-cols-[200px_1fr] sm:gap-8">
                      <dt className="font-serif text-[22px]">{ing.name}</dt>
                      <dd className="text-[15px] leading-relaxed text-charcoal/65">{ing.note}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 text-[13px] text-charcoal/55">
                  Exact ingredients and doses are set by your prescriber following consultation.
                </p>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* 4 — Treatments in this category */}
        <section id="pricing" aria-labelledby="options-title" className="scroll-mt-28 py-28 md:py-40">
          <Container>
            <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <Label className="text-olive">Duration &amp; pricing</Label>
                <h2 id="options-title" className="mt-8 font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] font-light leading-[1.05]">
                  Choose your treatment.
                </h2>
              </div>
              <p className="max-w-sm text-[15px] leading-relaxed text-charcoal/70">
                Every treatment begins with a consultation. Members receive preferential pricing.
              </p>
            </Reveal>

            <Reveal as="ul" className="mt-16 border-t border-charcoal/15">
              {cat.treatments.map((tr) => (
                <li key={tr.slug} id={tr.slug} className="grid scroll-mt-32 items-center gap-4 border-b border-charcoal/15 py-8 md:grid-cols-12 md:gap-8">
                  <h3 className="font-serif text-[clamp(1.6rem,2.4vw,2.1rem)] font-light md:col-span-5">{tr.name}</h3>
                  <p className="text-[14px] text-charcoal/65 md:col-span-2">
                    <span className="block text-[10px] uppercase tracking-[0.22em] text-charcoal/45">Duration</span>
                    {tr.duration}
                  </p>
                  <p className="text-[14px] text-charcoal/65 md:col-span-3">
                    <span className="block text-[10px] uppercase tracking-[0.22em] text-charcoal/45">Price</span>
                    {PRICE_PLACEHOLDER}
                  </p>
                  <div className="md:col-span-2 md:text-right">
                    <ArrowLink href={`${site.bookingHref}?treatment=${tr.slug}`}>Book</ArrowLink>
                  </div>
                </li>
              ))}
            </Reveal>
            <Reveal className="mt-10">
              <ArrowLink href="/membership">Explore membership pricing</ArrowLink>
            </Reveal>
          </Container>
        </section>

        {/* 5 — Potential benefits & evidence */}
        <section aria-labelledby="benefits-title" className="bg-beige py-28 md:py-40">
          <Container>
            <Reveal className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Label className="text-olive">Potential benefits</Label>
                <h2 id="benefits-title" className="mt-8 font-serif text-[clamp(2.4rem,4.4vw,4rem)] font-light leading-[1.05]">
                  What the evidence <em>says.</em>
                </h2>
              </div>
              <p className="text-[16px] leading-relaxed text-charcoal/70 lg:col-span-6 lg:col-start-7 lg:pt-12">
                We believe you should know exactly how strong the evidence is before you decide. Each potential
                benefit below is labelled with the current level of scientific support. Individual results vary,
                and no treatment can be guaranteed to produce a particular outcome.
              </p>
            </Reveal>

            <div className="mt-20 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {detail.benefits.map((b, i) => (
                <Reveal key={b.title} delay={i * 100} className="border-t border-charcoal/20 pt-8">
                  <EvidenceTag level={b.evidence} />
                  <h3 className="mt-6 font-serif text-[26px] font-light leading-tight">{b.title}</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-charcoal/70">{b.body}</p>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-20 grid gap-12 border-t border-charcoal/20 pt-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-[11px] uppercase tracking-[0.24em] text-charcoal/55">How we grade evidence</p>
                <dl className="mt-6 space-y-4">
                  {(Object.keys(evidenceDescriptions) as EvidenceLevel[]).map((lvl) => (
                    <div key={lvl} className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-5">
                      <dt className="shrink-0 sm:w-44"><EvidenceTag level={lvl} /></dt>
                      <dd className="text-[14px] leading-relaxed text-charcoal/65">{evidenceDescriptions[lvl]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              {detail.references && (
                <div className="lg:col-span-6 lg:col-start-7">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-charcoal/55">Further reading</p>
                  <ol className="mt-6 space-y-4">
                    {detail.references.map((r, i) => (
                      <li key={r.title} className="flex gap-4 text-[14px] leading-relaxed text-charcoal/70">
                        <span className="font-serif text-olive">{i + 1}.</span>
                        <span>
                          {r.authors} ({r.year}). <em>{r.title}</em>. {r.source}.
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </Reveal>
          </Container>
        </section>

        {/* 6 — Suitability */}
        <section aria-labelledby="suitability-title" className="py-28 md:py-40">
          <Container>
            <Reveal className="max-w-3xl">
              <Label className="text-olive">Suitability</Label>
              <h2 id="suitability-title" className="mt-8 font-serif text-[clamp(2.4rem,4.4vw,4rem)] font-light leading-[1.05]">
                Is this treatment <em>right for you?</em>
              </h2>
            </Reveal>
            <div className="mt-16 grid gap-16 md:grid-cols-2 md:gap-20">
              <Reveal>
                <h3 className="font-serif text-[26px]">Who may be suitable</h3>
                <ul className="mt-8 divide-y divide-charcoal/10 border-y border-charcoal/10">
                  {detail.suitableFor.map((s) => (
                    <li key={s} className="flex gap-4 py-5 text-[15px] leading-relaxed text-charcoal/75">
                      <span aria-hidden className="mt-[11px] h-px w-4 shrink-0 bg-olive" />
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={120}>
                <h3 className="font-serif text-[26px]">When we may advise against it</h3>
                <ul className="mt-8 divide-y divide-charcoal/10 border-y border-charcoal/10">
                  {[...sharedCautions, ...(detail.cautions ?? [])].map((s) => (
                    <li key={s} className="flex gap-4 py-5 text-[15px] leading-relaxed text-charcoal/75">
                      <span aria-hidden className="mt-[11px] h-px w-4 shrink-0 bg-taupe" />
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-[13px] leading-relaxed text-charcoal/55">
                  This list is not exhaustive. Your clinician will confirm suitability at consultation.
                </p>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* 7 — Consultation & safety */}
        <section aria-labelledby="safety-title" className="bg-charcoal py-28 text-ivory md:py-40">
          <Container>
            <Reveal className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <Label className="text-taupe">Consultation &amp; safety</Label>
                <h2 id="safety-title" className="mt-8 font-serif text-[clamp(2.4rem,4.4vw,4rem)] font-light leading-[1.05]">
                  Your care, <em>step by step.</em>
                </h2>
              </div>
              <p className="text-[16px] leading-relaxed text-ivory/70 lg:col-span-5 lg:col-start-8 lg:pt-12">
                {detail.deliveredBy}. Nothing is administered without a medical consultation and your informed consent.
              </p>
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

        {/* 8 — Booking */}
        <section aria-labelledby="book-title" className="py-28 md:py-36">
          <Container>
            <Reveal className="grid items-end gap-12 border-b border-charcoal/10 pb-20 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Label className="text-olive">Book</Label>
                <h2 id="book-title" className="mt-8 font-serif text-[clamp(2.4rem,4.4vw,4rem)] font-light leading-[1.05]">
                  Begin with a conversation.
                </h2>
                <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-charcoal/70">
                  Book a consultation to discuss {cat.title}. If it isn&rsquo;t right for you, we&rsquo;ll tell you — and
                  suggest what may help instead.
                </p>
              </div>
              <div className="flex flex-col gap-4 lg:col-span-4 lg:col-start-9">
                <dl className="grid grid-cols-2 gap-6 border-t border-charcoal/10 pt-6">
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.24em] text-charcoal/50">Duration</dt>
                    <dd className="mt-2 font-serif text-[18px]">{detail.durationSummary}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.24em] text-charcoal/50">Pricing</dt>
                    <dd className="mt-2 font-serif text-[18px]">{PRICE_PLACEHOLDER}</dd>
                  </div>
                </dl>
                <ButtonLink href={bookHref} className="mt-4 w-full">Book Consultation</ButtonLink>
                <p className="text-[13px] text-charcoal/55">
                  Or call us on <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="underline underline-offset-4">{site.contact.phone}</a>
                </p>
              </div>
            </Reveal>

            {/* 9 — Other treatments */}
            <Reveal className="mt-24 flex items-end justify-between gap-6">
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-light">You may also consider</h2>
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
