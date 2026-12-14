import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Photo } from "@/components/Photo";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { Faq } from "@/components/sections/Faq";
import { ArrowLink, ButtonLink, Container, Label } from "@/components/ui";
import { categoryTitle, formatAed, getProduct, products } from "@/data/products";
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
  return { title: p.name, description: p.tagline, openGraph: { images: p.image ? [p.image] : undefined } };
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-8 divide-y divide-charcoal/10 border-y border-charcoal/10">
      {items.map((s) => (
        <li key={s} className="flex gap-4 py-5 text-[15px] leading-relaxed text-charcoal/75">
          <span aria-hidden className="mt-[11px] h-px w-4 shrink-0 bg-olive" />
          {s}
        </li>
      ))}
    </ul>
  );
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const club = p.clubs[0];
  const bookHref = `${site.bookingHref}?treatment=${p.slug}`;
  const related = products.filter((r) => r.clubs.some((c) => p.clubs.includes(c)) && r.slug !== p.slug);
  const more = (related.length >= 4 ? related : [...related, ...products.filter((r) => r.slug !== p.slug && !related.includes(r))]).slice(0, 4);

  return (
    <>
      <Header overlay={false} />
      <main className="pt-32 md:pt-40">
        <Container>
          <nav aria-label="Breadcrumb" className="text-[12px] uppercase tracking-[0.16em] text-charcoal/55">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/shop" className="hover:text-charcoal">Shop</Link></li>
              <li aria-hidden>/</li>
              <li><Link href={`/treatments/${club}`} className="hover:text-charcoal">{categoryTitle(club)}</Link></li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <Photo src={p.image} shot={p.name} alt={p.name} tone="light" priority sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/5]" />
            </Reveal>

            <Reveal delay={120} className="lg:col-span-6 lg:sticky lg:top-32 lg:self-start">
              <Label className="text-olive">{categoryTitle(club)}</Label>
              <h1 className="mt-5 font-serif text-[clamp(2.6rem,4.5vw,4rem)] font-light leading-[1.18]">{p.name}</h1>
              <p className="mt-4 font-serif text-[20px] italic leading-snug text-charcoal/70">{p.tagline}</p>

              <p className="mt-8 text-[16px] leading-relaxed text-charcoal/75">{p.description}</p>

              {/* Session packages */}
              <div className="mt-10">
                <p className="text-[11px] uppercase tracking-[0.22em] text-charcoal/55">Sessions &amp; pricing</p>
                <ul className="mt-4 divide-y divide-charcoal/10 border-y border-charcoal/10">
                  {p.packages.map((k) => (
                    <li key={k.sessions} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5">
                      <span className="font-serif text-[22px]">
                        {k.sessions} {k.sessions === 1 ? "session" : "sessions"}
                      </span>
                      <span className="text-right">
                        <span className="font-serif text-[22px]">{formatAed(k.total)}</span>
                        {k.sessions === 1 && p.compareAt && (
                          <s className="ml-2 text-[14px] text-charcoal/40">{formatAed(p.compareAt)}</s>
                        )}
                        {k.sessions > 1 && (
                          <span className="block text-[13px] text-charcoal/55">{formatAed(k.perSession)} per session</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[13px] text-charcoal/55">Session time: {p.duration} · At our clinic</p>
              </div>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={bookHref} className="flex-1">Book now</ButtonLink>
                <ButtonLink href={`/contact?subject=shop&product=${p.slug}`} variant="outline-dark" className="flex-1">Ask a question</ButtonLink>
              </div>
            </Reveal>
          </div>
        </Container>

        {/* Ingredients */}
        {p.ingredients.length > 0 && (
          <section aria-labelledby="ingredients-title" className="mt-32 border-y border-charcoal/10 bg-white py-24 md:py-32">
            <Container>
              <Reveal className="grid gap-12 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <Label className="text-olive">Ingredients</Label>
                  <h2 id="ingredients-title" className="mt-8 font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] font-light leading-[1.18]">
                    What&rsquo;s in your drip.
                  </h2>
                </div>
                <dl className="grid gap-px bg-charcoal/10 sm:grid-cols-2 lg:col-span-8">
                  {p.ingredients.map((ing) => (
                    <div key={ing.name} className="bg-white p-6">
                      <dt className="font-serif text-[22px]">{ing.name}</dt>
                      <dd className="mt-2 text-[14px] leading-relaxed text-charcoal/65">{ing.note}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </Container>
          </section>
        )}

        {/* Benefits & ideal for */}
        <section aria-label="Benefits and who it is for" className="py-24 md:py-32">
          <Container>
            <div className="grid gap-16 md:grid-cols-2 md:gap-20">
              {p.benefits.length > 0 && (
                <Reveal>
                  <Label className="text-olive">Benefits</Label>
                  <Bullets items={p.benefits} />
                </Reveal>
              )}
              {p.idealFor.length > 0 && (
                <Reveal delay={120}>
                  <Label className="text-olive">Ideal for</Label>
                  <Bullets items={p.idealFor} />
                </Reveal>
              )}
            </div>
          </Container>
        </section>

        {p.faqs.length > 0 && (
          <div className="border-t border-charcoal/10">
            <Faq
              items={p.faqs}
              label="FAQ"
              heading={<>About this <em>drip.</em></>}
              intro="Every treatment begins with a personalised consultation, so we can make sure it is right for you."
            />
          </div>
        )}

        <section aria-labelledby="more-title" className="border-t border-charcoal/10 py-24 md:py-32">
          <Container>
            <div className="flex items-end justify-between gap-6">
              <h2 id="more-title" className="font-serif text-[clamp(2rem,3.5vw,3rem)] font-light">You may also like</h2>
              <ArrowLink href="/shop">View all IV drips</ArrowLink>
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
