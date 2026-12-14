import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BookingForm } from "@/components/forms/BookingForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Photo } from "@/components/Photo";
import { Container, Label } from "@/components/ui";
import { interestFromParams } from "@/data/forms";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Request a consultation with our clinical team. Every treatment and membership at Vitality Elite Club begins with a conversation.",
};

const expectations = [
  { title: "A reply from our team", body: "We'll be in touch to find a time that suits you." },
  { title: "Your consultation", body: "Around 45 minutes with a clinician, in clinic or by video." },
  { title: "No obligation", body: "If a treatment isn't right for you, we'll tell you — and suggest what may help." },
];

function first(v: string | string[] | undefined) {
  return (Array.isArray(v) ? v[0] : v) ?? null;
}

/** Pre-selects the treatment or membership from booking links (?treatment= / ?membership=). */
async function BookingFormFromParams({ searchParams }: { searchParams: PageProps<"/book">["searchParams"] }) {
  const sp = await searchParams;
  const interest = interestFromParams(first(sp.treatment), first(sp.membership));
  return <BookingForm key={interest} defaultInterest={interest} />;
}

export default function BookPage({ searchParams }: PageProps<"/book">) {
  return (
    <>
      <Header overlay={false} bookingBar={false} />
      <main className="pt-[116px]">
        <Container className="pb-28 pt-10 md:pb-36 lg:pt-14">
          <nav aria-label="Breadcrumb" className="hero-in">
            <ol className="flex gap-2 text-[12px] text-charcoal/55">
              <li><Link href="/" className="hover:text-charcoal">Home</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-charcoal">Book a consultation</li>
            </ol>
          </nav>

          <div className="mt-12 grid gap-14 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-12">
            {/* Intro */}
            <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
              <Label className="hero-in text-olive">Book a consultation</Label>
              <h1
                className="hero-in mt-8 font-serif text-[clamp(3rem,5.5vw,5.4rem)] font-light leading-[0.98]"
                style={{ animationDelay: "120ms" }}
              >
                Begin with a <em>conversation.</em>
              </h1>
              <p className="hero-in mt-8 max-w-md text-[16px] leading-relaxed text-charcoal/70" style={{ animationDelay: "240ms" }}>
                Tell us a little about yourself and what you&rsquo;d like to discuss. Every treatment and membership
                begins with a medical consultation.
              </p>
            </div>

            {/* Form */}
            <section aria-label="Consultation request form" className="hero-in lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:self-start" style={{ animationDelay: "300ms" }}>
              <div className="bg-white p-6 sm:p-10 md:p-14">
                <Suspense fallback={<BookingForm />}>
                  <BookingFormFromParams searchParams={searchParams} />
                </Suspense>
              </div>
            </section>

            {/* Details — below the form on phones, under the intro on desktop */}
            <aside aria-label="What to expect" className="lg:col-span-5 lg:col-start-1 lg:row-start-2">
              <div className="hero-in hidden lg:block" style={{ animationDelay: "360ms" }}>
                <Photo
                  src="/images/pillar-personalised.jpg"
                  shot="Consultation"
                  alt="A clinician in conversation with a client"
                  sizes="40vw"
                  className="aspect-[5/4]"
                />
              </div>

              <dl className="hero-in mt-12 divide-y divide-charcoal/10 border-y border-charcoal/10" style={{ animationDelay: "420ms" }}>
                {expectations.map((x, i) => (
                  <div key={x.title} className="flex gap-6 py-5">
                    <span className="font-serif text-[14px] italic text-olive">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <dt className="font-serif text-[20px]">{x.title}</dt>
                      <dd className="mt-1 text-[14px] text-charcoal/65">{x.body}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              <p className="mt-8 text-[14px] text-charcoal/65">
                Prefer to speak to someone?{" "}
                <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="underline underline-offset-4 hover:text-charcoal">
                  {site.contact.phone}
                </a>
                <span className="block mt-1 text-charcoal/50">{site.contact.hours}</span>
              </p>
            </aside>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
