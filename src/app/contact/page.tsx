import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { ArrowLink, ButtonLink, Container, Label } from "@/components/ui";
import { contactSubjects } from "@/data/forms";
import { getProduct } from "@/data/products";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Visit, call or write to Vitality Elite Club. Our team is always happy to help.",
};

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? null;

/** Pre-fills the form from links such as /contact?subject=shop&product=gift-card. */
async function ContactFormFromParams({ searchParams }: { searchParams: PageProps<"/contact">["searchParams"] }) {
  const sp = await searchParams;
  const subject = first(sp.subject);
  const product = getProduct(first(sp.product) ?? "");
  const validSubject = contactSubjects.some((s) => s.value === subject) ? subject! : undefined;
  const message = product ? `I'd like to order: ${product.name} (${product.size}).` : undefined;
  return <ContactForm key={`${validSubject}-${product?.slug}`} defaultSubject={validSubject} defaultMessage={message} />;
}

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  const tel = `tel:${site.contact.phone.replace(/\s/g, "")}`;
  return (
    <>
      <Header overlay={false} />
      <main className="pt-[116px]">
        {/* Intro */}
        <section aria-labelledby="contact-title" className="pb-20 pt-10 md:pb-28 lg:pt-14">
          <Container>
            <nav aria-label="Breadcrumb" className="hero-in">
              <ol className="flex gap-2 text-[12px] text-charcoal/55">
                <li><Link href="/" className="hover:text-charcoal">Home</Link></li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-charcoal">Contact</li>
              </ol>
            </nav>
            <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <Label className="hero-in text-olive">Contact</Label>
                <h1
                  id="contact-title"
                  className="hero-in mt-8 font-serif text-[clamp(3.2rem,7.5vw,7.5rem)] font-light leading-[0.95]"
                  style={{ animationDelay: "120ms" }}
                >
                  We&rsquo;d love to <em>hear from you.</em>
                </h1>
              </div>
              <p className="hero-in text-[16px] leading-relaxed text-charcoal/70 lg:col-span-4" style={{ animationDelay: "240ms" }}>
                Whether you have a question about a treatment, membership or an existing appointment, our team is
                here to help.
              </p>
            </div>

            <dl className="hero-in mt-20 grid gap-px bg-charcoal/10 sm:grid-cols-3" style={{ animationDelay: "360ms" }}>
              <div className="bg-ivory py-8 sm:pr-8">
                <dt className="text-[11px] uppercase tracking-[0.24em] text-charcoal/50">Visit</dt>
                <dd className="mt-4 font-serif text-[22px] leading-snug">
                  {site.contact.address.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </dd>
                <dd className="mt-3 text-[14px] text-charcoal/60">{site.contact.hours}</dd>
              </div>
              <div className="bg-ivory py-8 sm:px-8">
                <dt className="text-[11px] uppercase tracking-[0.24em] text-charcoal/50">Call</dt>
                <dd className="mt-4 font-serif text-[22px]">
                  <a href={tel} className="hover:text-olive">{site.contact.phone}</a>
                </dd>
                <dd className="mt-3 text-[14px] text-charcoal/60">During opening hours</dd>
              </div>
              <div className="bg-ivory py-8 sm:pl-8">
                <dt className="text-[11px] uppercase tracking-[0.24em] text-charcoal/50">Write</dt>
                <dd className="mt-4 break-words font-serif text-[22px]">
                  <a href={`mailto:${site.contact.email}`} className="hover:text-olive">{site.contact.email}</a>
                </dd>
                <dd className="mt-3 flex gap-5 text-[12px] uppercase tracking-[0.16em] text-charcoal/60">
                  {site.social.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-charcoal">
                      {s.label}
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </Container>
        </section>

        {/* Form + image */}
        <section aria-labelledby="enquiry-title" className="border-t border-charcoal/10 bg-white py-24 md:py-32">
          <Container>
            <div className="grid gap-16 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <Label className="text-olive">Send a message</Label>
                <h2 id="enquiry-title" className="mt-8 font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] font-light leading-[1.05]">
                  How can we help?
                </h2>
                <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-charcoal/70">
                  Looking to book? The quickest way is to request a consultation directly.
                </p>
                <ArrowLink href={site.bookingHref} className="mt-6">
                  Book a consultation
                </ArrowLink>
                <Photo
                  src="/images/treatment-vitamin.jpg"
                  shot="Clinic lounge"
                  alt="The clinic's treatment lounge"
                  sizes="(min-width: 1024px) 35vw, 100vw"
                  className="mt-14 hidden aspect-[4/5] lg:block"
                />
              </Reveal>
              <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
                <Suspense fallback={<ContactForm />}>
                  <ContactFormFromParams searchParams={searchParams} />
                </Suspense>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* Location */}
        <section aria-labelledby="visit-title" className="py-24 md:py-32">
          <Container>
            <Reveal className="grid items-center gap-12 lg:grid-cols-12">
              <Photo
                src="/images/membership-member.jpg"
                shot="Clinic interior"
                alt="Inside the clinic"
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="aspect-[16/10] lg:col-span-7"
              />
              <div className="lg:col-span-4 lg:col-start-9">
                <Label className="text-olive">Visit us</Label>
                <h2 id="visit-title" className="mt-8 font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] font-light leading-[1.05]">
                  A calm, private space.
                </h2>
                <p className="mt-6 text-[15px] leading-relaxed text-charcoal/70">
                  Our clinic is designed for unhurried care, with private suites and a quiet lounge. Directions and
                  parking details are sent with every appointment confirmation.
                </p>
                <ButtonLink href={site.bookingHref} className="mt-10">
                  Book Consultation
                </ButtonLink>
              </div>
            </Reveal>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
