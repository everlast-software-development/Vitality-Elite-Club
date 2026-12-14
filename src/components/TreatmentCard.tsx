import Link from "next/link";
import type { TreatmentCategory } from "@/data/treatments";
import { treatmentCategories } from "@/data/treatments";
import { Photo } from "./Photo";
import { Label } from "./ui";

export function TreatmentCard({ cat, headingLevel = "h3" }: { cat: TreatmentCategory; headingLevel?: "h2" | "h3" }) {
  const i = treatmentCategories.findIndex((c) => c.slug === cat.slug);
  const Heading = headingLevel;
  return (
    <Link href={`/treatments/${cat.slug}`} className="group block">
      <Photo
        src={cat.image}
        shot={cat.shot}
        alt={cat.title}
        tone={i % 2 ? "mid" : "light"}
        zoom
        sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
        className="aspect-[4/5]"
      />
      <div className="mt-7 flex items-baseline justify-between gap-4">
        <Label className="text-olive">{cat.label}</Label>
        <span className="text-[12px] text-charcoal/45">
          {String(i + 1).padStart(2, "0")} / {String(treatmentCategories.length).padStart(2, "0")}
        </span>
      </div>
      <Heading className="mt-3 font-serif text-[30px] font-light leading-tight">{cat.title}</Heading>
      <p className="mt-3 text-[15px] leading-relaxed text-charcoal/70">{cat.summary}</p>
      <span className="mt-6 inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.18em]">
        <span className="link-underline">View Treatment</span>
        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}
