import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Photo } from "@/components/Photo";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { ArrowLink, ButtonLink, Container, Label } from "@/components/ui";
import { categoryTitle, formatPrice, getProduct, products } from "@/data/products";
import { site } from "@/data/site";

// Every product is prerendered at build time, so there is no shared shell to stream into.
export const instant = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return { title: p.name, description: p.description, openGraph: { images: p.image ? [p.image] : undefined } };
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const related = products.filter((r) => r.category === p.category && r.slug !== p.slug);
  const more = (related.length >= 3 ? related : [...related, ...products.filter((r) => r.category !== p.category)]).slice(0, 4);

  return (
    <>
      <Header overlay={false} />
      <main className="pb-24 pt-32 md:pt-40">
        <Container>
          <nav aria-label="Breadcrumb" className="text-[12px] uppercase tracking-[0.16em] text-charcoal/55">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/shop" className="hover:text-charcoal">Shop</Link></li>
              <li aria-hidden>/</li>
              <li>{categoryTitle(p.category)}</li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <Photo src={p.image} shot={p.shot} alt={p.name} tone="light" priority sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[4/5] md:aspect-[5/4] lg:aspect-[4/5]" />
            </Reveal>

            <Reveal delay={120} className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
              <Label className="text-olive">{categoryTitle(p.category)}</Label>
              <h1 className="mt-5 font-serif text-[clamp(2.6rem,4.5vw,4rem)] font-light leading-[1.02]">{p.name}</h1>
              <p className="mt-3 text-[15px] text-charcoal/60">{p.tagline}</p>
              <p className="mt-8 font-serif text-[28px]">{formatPrice(p.price)}</p>
              <p className="mt-1 text-[13px] text-charcoal/55">{p.size}</p>

              <p className="mt-8 text-[16px] leading-relaxed text-charcoal/75">{p.description}</p>

              {p.clinicianLed && (
                <p className="mt-8 border-l-2 border-olive bg-beige/60 px-5 py-4 text-[14px] leading-relaxed text-charcoal/75">
                  This product is offered after a consultation with one of our clinicians, so it fits with the rest of your care.
                </p>
              )}

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                {p.clinicianLed ? (
                  <ButtonLink href={site.bookingHref} className="flex-1">Book a consultation</ButtonLink>
                ) : (
                  <ButtonLink href={`/contact?subject=shop&product=${p.slug}`} className="flex-1">Enquire to order</ButtonLink>
                )}
                <ButtonLink href="/shop" variant="outline-dark" className="flex-1">Back to shop</ButtonLink>
              </div>

              <dl className="mt-12 divide-y divide-charcoal/10 border-y border-charcoal/10">
                {p.details.map((d) => (
                  <div key={d.label} className="grid gap-1 py-5 sm:grid-cols-[140px_1fr] sm:gap-6">
                    <dt className="text-[12px] uppercase tracking-[0.16em] text-charcoal/55">{d.label}</dt>
                    <dd className="text-[14px] leading-relaxed text-charcoal/80">{d.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-[12px] leading-relaxed text-charcoal/50">
                Food supplements should not replace a varied, balanced diet and a healthy lifestyle. Speak to your
                doctor before use if you are pregnant, breastfeeding, taking medication or under medical supervision.
              </p>
            </Reveal>
          </div>
        </Container>

        <section aria-labelledby="more-title" className="mt-32 border-t border-charcoal/10 pt-24">
          <Container>
            <div className="flex items-end justify-between gap-6">
              <h2 id="more-title" className="font-serif text-[clamp(2rem,3.5vw,3rem)] font-light">You may also like</h2>
              <ArrowLink href="/shop">Shop all</ArrowLink>
            </div>
            <ul className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {more.map((r) => (
                <li key={r.slug}><ProductCard product={r} /></li>
              ))}
            </ul>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
