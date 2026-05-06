import Container from "@/components/ui/Container";
import { ReactNode } from "react";

const features = [
  {
    iconSrc: "/icons/lifestyle.svg",
    title: (
      <>
        Wellness <em className="font-normal italic text-gold-deep">Lifestyle</em>
      </>
    ),
    body: "A daily rhythm of restoration — not a quick fix. Built into the way you live.",
  },
  {
    iconSrc: "/icons/meal.svg",
    title: (
      <>
        Personalized <em className="font-normal italic text-gold-deep">Care</em>
      </>
    ),
    body: "Every protocol designed around your labs, your goals, your private timeline.",
  },
  {
    iconSrc: "/icons/protection.svg",
    title: (
      <>
        Luxury <em className="font-normal italic text-gold-deep">Health</em>
      </>
    ),
    body: "Pharmaceutical-grade therapies delivered with the discretion of a private suite.",
  },
];

export default function FeatureStrip() {
  return (
    <Container className="relative z-20 mt-[-70px]">
      <div
        className="feature-card-rule relative grid grid-cols-3 rounded-xl bg-cream px-6 py-14 max-md:grid-cols-1 max-md:px-5 max-md:py-10"
        style={{ boxShadow: "0 40px 100px -40px rgba(0,21,12,0.55)" }}
      >
        {features.map((f, i) => (
          <Feat
            key={i}
            isLast={i === features.length - 1}
            iconSrc={f.iconSrc}
            title={f.title}
            body={f.body}
          />
        ))}
      </div>
    </Container>
  );
}

function Feat({
  iconSrc,
  title,
  body,
  isLast,
}: {
  iconSrc: string;
  title: ReactNode;
  body: string;
  isLast?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center gap-3.5 px-11 py-2 text-center max-md:px-5 max-md:py-8 max-md:not-last:border-b max-md:not-last:border-gold-deep/15 ${
        !isLast ? "border-r border-gold-deep/15 max-md:border-r-0" : ""
      }`}
    >
      <span className="mb-1 grid h-20 w-20 place-items-center rounded-full border border-gold-deep/30 text-gold-deep">
        <span
          aria-hidden
          className="block h-10 w-10 bg-current"
          style={{
            WebkitMaskImage: `url('${iconSrc}')`,
            maskImage: `url('${iconSrc}')`,
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            maskPosition: "center",
            WebkitMaskSize: "contain",
            maskSize: "contain",
          }}
        />
      </span>
      <h4 className="font-serif text-[1.45rem] font-medium tracking-tight text-ink">
        {title}
      </h4>
      <p className="max-w-[28ch] text-[0.92rem] leading-relaxed text-ink-muted">
        {body}
      </p>
    </div>
  );
}
