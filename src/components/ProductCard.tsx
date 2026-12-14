import Link from "next/link";
import { categoryTitle, formatAed, priceLine, type Product } from "@/data/products";
import { Photo } from "./Photo";

type Props = { product: Product; tone?: "light" | "dark"; sizes?: string };

export function ProductCard({ product: p, tone = "light", sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 80vw" }: Props) {
  const dark = tone === "dark";
  const bundle = !p.packages.some((k) => k.sessions === 1);
  return (
    <Link href={`/shop/${p.slug}`} className="group block">
      <div className="relative">
        <Photo
          src={p.image}
          shot={p.name}
          alt={p.name}
          tone={dark ? "dark" : "light"}
          zoom
          sizes={sizes}
          className="aspect-[4/5]"
        />
        {bundle && (
          <span className={`absolute left-4 top-4 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] ${dark ? "bg-ink/70 text-ivory" : "bg-ivory/90 text-charcoal"}`}>
            {p.packages[0].sessions}-session bundle
          </span>
        )}
      </div>
      <div className="mt-5">
        <p className={`text-[11px] uppercase tracking-[0.2em] ${dark ? "text-taupe" : "text-olive"}`}>{categoryTitle(p.clubs[0])}</p>
        <h3 className="mt-2 font-serif text-[24px] font-light leading-tight">{p.name}</h3>
        <p className={`mt-2 line-clamp-2 text-[14px] leading-relaxed ${dark ? "text-ivory/60" : "text-charcoal/60"}`}>{p.tagline}</p>
        <p className={`mt-3 text-[14px] ${dark ? "text-ivory/85" : "text-charcoal/85"}`}>
          {priceLine(p)}
          {p.compareAt && !bundle && (
            <s className={`ml-2 text-[13px] ${dark ? "text-ivory/40" : "text-charcoal/40"}`}>{formatAed(p.compareAt)}</s>
          )}
        </p>
      </div>
    </Link>
  );
}
