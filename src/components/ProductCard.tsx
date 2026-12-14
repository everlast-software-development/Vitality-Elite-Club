import Link from "next/link";
import { categoryTitle, formatPrice, type Product } from "@/data/products";
import { Photo } from "./Photo";

type Props = { product: Product; tone?: "light" | "dark"; sizes?: string };

export function ProductCard({ product: p, tone = "light", sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 80vw" }: Props) {
  const dark = tone === "dark";
  return (
    <Link href={`/shop/${p.slug}`} className="group block">
      <div className="relative">
        <Photo
          src={p.image}
          shot={p.shot}
          alt={p.name}
          tone={dark ? "dark" : "light"}
          zoom
          sizes={sizes}
          className="aspect-[4/5]"
        />
        {p.clinicianLed && (
          <span className={`absolute left-4 top-4 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] ${dark ? "bg-ink/70 text-ivory" : "bg-ivory/90 text-charcoal"}`}>
            Clinician-led
          </span>
        )}
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className={`text-[11px] uppercase tracking-[0.2em] ${dark ? "text-taupe" : "text-olive"}`}>{categoryTitle(p.category)}</p>
          <h3 className="mt-2 font-serif text-[24px] font-light leading-tight">{p.name}</h3>
          <p className={`mt-1 text-[14px] ${dark ? "text-ivory/60" : "text-charcoal/60"}`}>{p.tagline}</p>
        </div>
        <p className={`shrink-0 pt-6 text-[14px] ${dark ? "text-ivory/80" : "text-charcoal/80"}`}>{formatPrice(p.price)}</p>
      </div>
    </Link>
  );
}
