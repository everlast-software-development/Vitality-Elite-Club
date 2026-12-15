import type { Metadata } from "next";
import type React from "react";
import { Suspense } from "react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Container } from "@/components/ui";
import { contactSubjects } from "@/data/forms";
import { getProduct } from "@/data/products";
import { treatmentCategories } from "@/data/treatments";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Visit, call or write to Vitality Elite Club. Our team is always happy to help.",
};

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? null;

/** A club, or one drip in a club, named by its slug (from Book links: ?treatment=…). */
function treatmentName(slug: string | null) {
  if (!slug) return undefined;
  for (const c of treatmentCategories) {
    if (c.slug === slug) return `the ${c.title}`;
    const t = c.treatments.find((t) => t.slug === slug);
    if (t) return `the ${t.name}`;
  }
  return undefined;
}

/**
 * Pre-fills the form from links such as /contact?subject=shop&product=nad-iv-therapy, or a Book
 * link: /contact?subject=treatments&treatment=aesthetic-club.
 */
async function ContactFormFromParams({ searchParams }: { searchParams: PageProps<"/contact">["searchParams"] }) {
  const sp = await searchParams;
  const product = getProduct(first(sp.product) ?? "");
  const treatment = treatmentName(first(sp.treatment));
  const subject = first(sp.subject) ?? (treatment ? "treatments" : null);
  const validSubject = contactSubjects.some((s) => s.value === subject) ? subject! : undefined;
  const message = product
    ? `I have a question about the ${product.name}.`
    : treatment
      ? `I'd like to book a consultation for ${treatment}.`
      : undefined;
  return <ContactForm key={`${validSubject}-${product?.slug}-${treatment}`} defaultSubject={validSubject} defaultMessage={message} />;
}

const socialIcons: Record<string, React.ReactNode> = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </>
  ),
  Facebook: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />,
  LinkedIn: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7.5 10v7M7.5 7v.01M11.5 17v-7M11.5 13a2.5 2.5 0 0 1 5 0v4" />
    </>
  ),
  YouTube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10 9.5v5l4.5-2.5z" fill="currentColor" />
    </>
  ),
};

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  const tel = `tel:${site.contact.phone.replace(/\s/g, "")}`;
  return (
    <div className="bg-ink text-ivory">
      <Header overlay={false} />
      <main className="pb-28 pt-40 md:pb-36 md:pt-48">
        <Container>
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
            {/* Details */}
            <section aria-labelledby="contact-title" className="lg:col-span-5 xl:col-span-4">
              <h1 id="contact-title" className="font-serif text-[clamp(3rem,5.5vw,4.6rem)] uppercase leading-[1.12] tracking-[0.02em]">
                Contact
              </h1>
              <p className="mt-8 text-[17px] leading-relaxed text-ivory/80">
                To book your consultation, send us a message with the form and our team will arrange a
                day and time with you. You can also call us on{" "}
                <a href={tel} className="whitespace-nowrap hover:text-taupe">
                  {site.contact.phone}
                </a>
                . We look forward to hearing from you!
              </p>

              <hr className="my-12 border-ivory/15" />

              <p className="text-[clamp(1.7rem,2.6vw,2.4rem)] font-light leading-[1.2]">
                For any questions or enquiries, fill in the form or email us and we&rsquo;ll be happy to help.
              </p>
              <ul className="mt-6 space-y-2 text-[17px] text-ivory/85">
                <li>
                  <a href={`mailto:${site.contact.email}`} className="break-words hover:text-taupe">
                    {site.contact.email}
                  </a>
                </li>
                <li className="text-ivory/60">{site.contact.address.join(", ")}</li>
              </ul>
              <ul className="mt-8 flex gap-5">
                {site.social.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="block text-ivory/80 transition-colors hover:text-ivory"
                    >
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        {socialIcons[s.label]}
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            {/* Form */}
            <section aria-label="Send us a message" className="lg:col-span-7 lg:col-start-6 lg:pt-16 xl:col-span-7 xl:col-start-6">
              <Suspense fallback={<ContactForm />}>
                <ContactFormFromParams searchParams={searchParams} />
              </Suspense>
            </section>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
