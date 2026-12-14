import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { ArrowLink, ButtonLink, Container, Label } from "@/components/ui";
import {
  comparison,
  joiningSteps,
  membershipFaqs,
  membershipTiers,
  type ComparisonValue,
  type MembershipTier,
} from "@/data/membership";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Membership",
  description:
    "Three memberships — Member, Founder and Executive — offering continuity of care, priority access and a clinical team who know you.",
};

const principles = [
  {
    title: "Continuity",
    body: "The same clinical team, who know your history and how you respond to treatment.",
  },
  {
    title: "Rhythm",
    body: "Regular, planned care rather than one-off visits — reviewed as your needs change.",
  },
  {
    title: "Priority",
    body: "Reserved booking windows and, for some memberships, private suites and concierge scheduling.",
  },
  {
    title: "Value",
    body: "Treatments included each month, and preferential pricing on anything additional.",
  },
];

function enquireHref(slug: string) {
  return `${site.bookingHref}?membership=${slug}`;
}

function TierSection({ tier, index }: { tier: MembershipTier; index: number }) {
  const dark = tier.featured;
  const flip = index % 2 === 1;
  return (
    <section
      id={tier.slug}
      aria-labelledby={`${tier.slug}-title`}
      className={`scroll-mt-24 py-24 md:py-36 ${dark ? "bg-charcoal text-ivory" : index === 0 ? "" : "bg-beige"}`}
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
            <Photo
              src={tier.image}
              shot={tier.shot}
              alt={`${tier.name} membership`}
              tone={dark ? "dark" : "light"}
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="aspect-[4/3]"
            />
          </Reveal>

          <Reveal delay={120} className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
            <div className="flex items-center gap-4">
              <span className={`font-serif text-[15px] italic ${dark ? "text-taupe" : "text-olive"}`}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <Label className={dark ? "text-taupe" : "text-olive"}>{tier.tagline}</Label>
            </div>
            <h2 id={`${tier.slug}-title`} className="mt-6 font-serif text-[clamp(3rem,5.5vw,5rem)] font-light leading-none">
              {tier.name}
            </h2>
            <p className={`mt-6 max-w-md text-[16px] leading-relaxed ${dark ? "text-ivory/75" : "text-charcoal/70"}`}>
              {tier.description}
            </p>

            <p className={`mt-10 border-t pt-6 font-serif text-[22px] ${dark ? "border-ivory/15" : "border-charcoal/15"}`}>
              {tier.access}
            </p>
            <ul className="mt-6 space-y-3">
              {tier.benefits.map((b) => (
                <li key={b} className={`flex gap-3 text-[15px] ${dark ? "text-ivory/80" : "text-charcoal/75"}`}>
                  <span aria-hidden className={`mt-[10px] h-px w-3 shrink-0 ${dark ? "bg-taupe" : "bg-olive"}`} />
                  {b}
                </li>
              ))}
            </ul>

            <div className={`mt-10 flex flex-wrap items-center gap-6 border-t pt-8 ${dark ? "border-ivory/15" : "border-charcoal/15"}`}>
              <div className="mr-auto">
                <p className={`text-[10px] uppercase tracking-[0.24em] ${dark ? "text-ivory/50" : "text-charcoal/50"}`}>Monthly</p>
                <p className="mt-1 font-serif text-[20px]">{tier.price}</p>
              </div>
              <ButtonLink href={enquireHref(tier.slug)} variant={dark ? "light" : "dark"}>
                Enquire about {tier.name}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Cell({ value }: { value: ComparisonValue }) {
  if (value === true)
    return (
      <>
        <span aria-hidden className="inline-block h-[7px] w-[7px] rounded-full bg-olive" />
        <span className="sr-only">Included</span>
      </>
    );
  if (value === false)
    return (
      <>
        <span aria-hidden className="text-charcoal/30">—</span>
        <span className="sr-only">Not included</span>
      </>
    );
  return <span className="text-[14px] text-charcoal/80">{value}</span>;
}

export default function MembershipPage() {
  return (
    <>
      <Header overlay={false} />
      <main className="pt-[116px]">
        {/* Hero */}
        <section aria-labelledby="membership-title" className="pb-24 pt-16 md:pb-32 md:pt-24">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <Label className="hero-in text-olive">Membership</Label>
                <h1
                  id="membership-title"
                  className="hero-in mt-8 font-serif text-[clamp(3.2rem,7.5vw,7.5rem)] font-light leading-[0.95]"
                  style={{ animationDelay: "120ms" }}
                >
                  An invitation to a <em>better way</em> of living.
                </h1>
              </div>
              <div className="hero-in lg:col-span-4" style={{ animationDelay: "240ms" }}>
                <p className="text-[16px] leading-relaxed text-charcoal/70">
                  Three memberships, each designed to make considered, clinician-led care a regular part of your life.
                </p>
                <ArrowLink href="#compare" className="mt-8">
                  Compare memberships
                </ArrowLink>
              </div>
            </div>

            <nav aria-label="Memberships" className="mt-16 md:mt-20">
              <ul className="grid gap-6 md:grid-cols-3">
                {membershipTiers.map((t, i) => (
                  <li key={t.slug} className="hero-in" style={{ animationDelay: `${360 + i * 120}ms` }}>
                    <a href={`#${t.slug}`} className="group relative block overflow-hidden">
                      <Photo
                        src={t.image}
                        shot={t.shot}
                        alt=""
                        tone={t.featured ? "dark" : "light"}
                        zoom
                        priority={i === 1}
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="aspect-[4/5] md:aspect-[3/4]"
                      />
                      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(37,38,34,0)_45%,rgba(37,38,34,0.7)_100%)]" />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white md:p-8">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.24em] text-white/75">{t.tagline}</p>
                          <p className="mt-2 font-serif text-[36px] font-light leading-none">{t.name}</p>
                        </div>
                        <span aria-hidden className="text-xl transition-transform duration-300 group-hover:translate-y-1">↓</span>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Container>
        </section>

        {/* Why membership */}
        <section aria-labelledby="why-title" className="border-t border-charcoal/10 py-28 md:py-40">
          <Container>
            <Reveal className="grid gap-10 lg:grid-cols-12">
              <Label className="text-olive lg:col-span-3">Why membership</Label>
              <div className="lg:col-span-9">
                <h2 id="why-title" className="font-serif text-[clamp(2.4rem,4.6vw,4.4rem)] font-light leading-[1.05]">
                  Good care isn&rsquo;t a single appointment. It&rsquo;s <em>a relationship.</em>
                </h2>
                <p className="mt-8 max-w-2xl text-[16px] leading-relaxed text-charcoal/70">
                  Membership gives you a regular rhythm of care with a team who know you — and the flexibility to adapt
                  as your life and goals change. Every membership is guided by a medical consultation, and your
                  clinician will always put your wellbeing ahead of any allowance.
                </p>
              </div>
            </Reveal>

            <div className="mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {principles.map((p, i) => (
                <Reveal key={p.title} delay={i * 100} className="border-t border-charcoal/20 pt-8">
                  <h3 className="font-serif text-[26px] font-light">{p.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-charcoal/65">{p.body}</p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* Tiers */}
        <div className="border-t border-charcoal/10">
          {membershipTiers.map((tier, i) => (
            <TierSection key={tier.slug} tier={tier} index={i} />
          ))}
        </div>

        {/* Comparison */}
        <section id="compare" aria-labelledby="compare-title" className="scroll-mt-24 bg-white py-28 md:py-40">
          <Container>
            <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <Label className="text-olive">Compare</Label>
                <h2 id="compare-title" className="mt-8 font-serif text-[clamp(2.4rem,4.4vw,4rem)] font-light leading-[1.05]">
                  Find your membership.
                </h2>
              </div>
              <p className="max-w-sm text-[15px] leading-relaxed text-charcoal/70">
                Not sure which is right for you? We&rsquo;ll recommend a membership at your consultation.
              </p>
            </Reveal>

            <Reveal className="mt-16 -mx-6 overflow-x-auto px-6 md:mx-0 md:px-0">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <caption className="sr-only">Comparison of membership benefits</caption>
                <thead>
                  <tr className="border-b border-charcoal/20">
                    <th scope="col" className="sticky left-0 z-10 w-[34%] bg-white py-6 align-bottom">
                      <span className="sr-only">Benefit</span>
                    </th>
                    {membershipTiers.map((t) => (
                      <th
                        key={t.slug}
                        scope="col"
                        className={`px-6 py-6 align-bottom font-normal ${t.featured ? "bg-beige/70" : ""}`}
                      >
                        <span className="block text-[10px] uppercase tracking-[0.24em] text-olive">
                          {t.featured ? "Most chosen" : " "}
                        </span>
                        <span className="mt-2 block font-serif text-[30px] font-light">{t.name}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                {comparison.map((group) => (
                  <tbody key={group.group}>
                    <tr>
                      <th colSpan={4} scope="colgroup" className="pb-3 pt-10 text-[11px] font-medium uppercase tracking-[0.24em] text-charcoal/50">
                        <span className="sticky left-0">{group.group}</span>
                      </th>
                    </tr>
                    {group.rows.map((row) => (
                      <tr key={row.label} className="border-t border-charcoal/10">
                        <th scope="row" className="sticky left-0 z-10 bg-white py-5 pr-6 text-[15px] font-normal text-charcoal/80">
                          {row.label}
                        </th>
                        {row.values.map((v, i) => (
                          <td key={i} className={`px-6 py-5 ${membershipTiers[i].featured ? "bg-beige/70" : ""}`}>
                            <Cell value={v} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                ))}
                <tfoot>
                  <tr className="border-t border-charcoal/20">
                    <th scope="row" className="sticky left-0 z-10 bg-white py-8 pr-6 text-[11px] font-medium uppercase tracking-[0.24em] text-charcoal/50">
                      Monthly
                    </th>
                    {membershipTiers.map((t) => (
                      <td key={t.slug} className={`px-6 py-8 align-top ${t.featured ? "bg-beige/70" : ""}`}>
                        <p className="font-serif text-[18px]">{t.price}</p>
                        <ArrowLink href={enquireHref(t.slug)} className="mt-5">
                          Enquire
                        </ArrowLink>
                      </td>
                    ))}
                  </tr>
                </tfoot>
              </table>
            </Reveal>
          </Container>
        </section>

        {/* Joining */}
        <section aria-labelledby="joining-title" className="py-28 md:py-40">
          <Container>
            <Reveal className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <Label className="text-olive">Joining</Label>
                <h2 id="joining-title" className="mt-8 font-serif text-[clamp(2.4rem,4.4vw,4rem)] font-light leading-[1.05]">
                  How membership <em>begins.</em>
                </h2>
              </div>
              <div className="lg:col-span-5 lg:col-start-8 lg:pt-12">
                <p className="text-[16px] leading-relaxed text-charcoal/70">
                  Membership is by consultation. It gives us the chance to get to know you, and you the chance to
                  get to know us, before you commit to anything.
                </p>
                <ButtonLink href={site.bookingHref} className="mt-8">
                  Book Consultation
                </ButtonLink>
              </div>
            </Reveal>
            <ol className="mt-20 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
              {joiningSteps.map((s, i) => (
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
          <Faq
            items={membershipFaqs}
            label="Membership FAQ"
            heading={
              <>
                Membership, <em>explained.</em>
              </>
            }
            intro="If you have a question that isn't answered here, our team will be glad to help."
          />
        </div>

        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
