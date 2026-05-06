import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Link from "next/link";
import { ReactNode } from "react";

const protocols: { num: string; title: ReactNode; body: string }[] = [
  {
    num: "01",
    title: <>IV Nutrient <em className="font-normal italic text-gold-deep">Therapy</em></>,
    body: "A foundational blend of vitamins, minerals, and amino acids — restoring what daily life depletes.",
  },
  {
    num: "02",
    title: <>Immune Support <em className="font-normal italic text-gold-deep">Drip</em></>,
    body: "High-dose vitamin C, zinc, and antioxidants engineered to fortify your defenses.",
  },
  {
    num: "03",
    title: <>Energy & <em className="font-normal italic text-gold-deep">Performance</em></>,
    body: "B-complex with NAD+ and amino acids for sustained focus, drive, and endurance.",
  },
  {
    num: "04",
    title: <>Detox & <em className="font-normal italic text-gold-deep">Reset</em></>,
    body: "Glutathione-led cellular cleanse — the post-travel, post-indulgence ritual.",
  },
  {
    num: "05",
    title: <>Skin & Beauty <em className="font-normal italic text-gold-deep">Revive</em></>,
    body: "Biotin, glutathione, and vitamin C for luminous skin, healthy hair, and visible glow.",
  },
  {
    num: "06",
    title: <>Hydration <em className="font-normal italic text-gold-deep">Therapy</em></>,
    body: "Electrolyte infusion for full-body replenishment — deeper than any glass of water.",
  },
  {
    num: "07",
    title: <>Stress & Balance <em className="font-normal italic text-gold-deep">Infusion</em></>,
    body: "Magnesium, taurine, and adaptogenic nutrients to settle the nervous system.",
  },
  {
    num: "08",
    title: <>Weight & <em className="font-normal italic text-gold-deep">Metabolism</em></>,
    body: "Lipotropics, L-carnitine, and B12 — engineered support for metabolic function.",
  },
];

export default function Treatments() {
  return (
    <section
      className="treatments-rule relative overflow-hidden bg-cream-2 px-0 pt-40 pb-36"
      data-screen-label="03 Treatments"
    >
      <Container>
        <div className="relative z-10 mx-auto mb-16 max-w-[760px] text-center">
          <Eyebrow>— Signature Protocols</Eyebrow>
          <h2 className="mt-4 font-serif text-[clamp(3rem,6vw,5.4rem)] font-light leading-[1.05] tracking-tight">
            Eight ways to{" "}
            <em className="font-light italic text-gold-deep">begin again.</em>
          </h2>
          <span className="mt-7 block font-serif text-[1.1rem] italic tracking-[0.4em] text-gold-deep">
            — · —
          </span>
          <p className="mt-5 text-[1.02rem] leading-[1.7] text-ink-muted">
            Each protocol is built around a clinical objective, not a marketing
            one. Choose the one that meets you where you are — your physician
            will tailor it from there.
          </p>
        </div>

        <div
          className="relative z-10 mt-20 grid grid-cols-4 max-lg:grid-cols-2 max-sm:grid-cols-1"
          style={{
            borderTop: "1px solid rgba(119, 90, 25, 0.22)",
            borderBottom: "1px solid rgba(119, 90, 25, 0.22)",
          }}
        >
          {protocols.map((p) => (
            <DripCard key={p.num} num={p.num} title={p.title} body={p.body} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function DripCard({
  num,
  title,
  body,
}: {
  num: string;
  title: ReactNode;
  body: string;
}) {
  return (
    <Link
      href="/Treatments"
      className="drip-card relative flex min-h-[280px] flex-col gap-4.5 bg-transparent px-8 pt-14 pb-10"
    >
      <span className="drip-num relative inline-block self-start pb-3.5 font-serif text-[1.05rem] italic tracking-[0.18em] text-gold-deep transition-colors duration-300">
        {num}
        <span className="drip-num-rule absolute bottom-0 left-0 h-px w-6 bg-gold transition-colors duration-300" />
      </span>
      <h3 className="drip-title min-h-[2.4em] font-serif text-[1.55rem] font-normal leading-tight tracking-tight transition-colors duration-300">
        <span className="drip-title-base text-ink transition-colors duration-300">
          {title}
        </span>
      </h3>
      <p className="drip-body flex-1 text-[0.92rem] leading-[1.7] text-ink-muted transition-colors duration-300">
        {body}
      </p>
      <span className="drip-arrow self-start text-[1.15rem] text-gold-deep transition-[transform,color] duration-300">
        →
      </span>
    </Link>
  );
}
