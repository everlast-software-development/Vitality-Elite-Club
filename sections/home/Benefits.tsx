import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import { ReactNode } from "react";

const benefits: { num: string; title: ReactNode; body: string }[] = [
  {
    num: "01.",
    title: <>Glowing <em className="font-normal italic text-gold-deep">Vitality</em></>,
    body: "Experience renewed energy, radiance, and a revitalized sense of wellbeing every day.",
  },
  {
    num: "02.",
    title: <>Flawless <em className="font-normal italic text-gold-deep">Immunity</em></>,
    body: "Support your body's defenses and enjoy optimal health with our targeted wellness therapies.",
  },
  {
    num: "03.",
    title: <>Deep <em className="font-normal italic text-gold-deep">Hydration</em></>,
    body: "Replenish your body and skin from within for a fresh, youthful, and energized appearance.",
  },
  {
    num: "04.",
    title: <>Stress Relief & <em className="font-normal italic text-gold-deep">Balance</em></>,
    body: "Relax, restore, and maintain mental clarity with our tailored wellness programs.",
  },
  {
    num: "05.",
    title: <>Youthful <em className="font-normal italic text-gold-deep">Glow</em></>,
    body: "Enhance your skin's natural radiance and vitality with expert IV and holistic therapies.",
  },
  {
    num: "06.",
    title: <>Peak <em className="font-normal italic text-gold-deep">Performance</em></>,
    body: "Increase focus, energy, and endurance to thrive in every aspect of life.",
  },
];

export default function Benefits() {
  return (
    <section
      className="relative overflow-hidden bg-cream-2 px-0 py-32"
      data-screen-label="06 Benefits"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -top-[10%] left-1/2 aspect-square w-[70%] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(circle, rgba(254,212,136,0.14), transparent 65%)",
        }}
      />
      <Container>
        <div className="relative z-10 mx-auto mb-18 max-w-[720px] text-center">
          <Eyebrow>— Vitality Elite Club</Eyebrow>
          <h2 className="mt-4 font-serif text-[clamp(2.4rem,4.8vw,4rem)] font-normal leading-[1.05] tracking-tight">
            Benefits of <em className="font-normal italic text-gold-deep">Membership.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-[640px] text-[1.02rem] leading-[1.7] text-ink-muted">
            Exclusive access to personalized wellness programs, premium
            treatments, and ongoing support to help you achieve optimal health
            and vitality.
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {benefits.map((b) => (
            <BenefitCard key={b.num} num={b.num} title={b.title} body={b.body} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function BenefitCard({
  num,
  title,
  body,
}: {
  num: string;
  title: ReactNode;
  body: string;
}) {
  return (
    <article
      className="benefit relative flex flex-col gap-4 overflow-hidden rounded-xl bg-cream px-9 py-11 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_30px_70px_-30px_rgba(10,20,16,0.18)]"
    >
      <span className="font-serif text-[1rem] italic tracking-[0.06em] text-gold-deep">
        {num}
      </span>
      <h3 className="font-serif text-[1.55rem] font-medium leading-tight tracking-tight text-ink">
        {title}
      </h3>
      <p className="text-[0.95rem] leading-[1.7] text-ink-muted">{body}</p>
    </article>
  );
}
