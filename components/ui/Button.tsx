import Link from "next/link";
import { ReactNode } from "react";

type Variant = "gold" | "ghost" | "primary" | "link";

const base =
  "inline-flex items-center gap-2.5 text-[0.78rem] font-semibold uppercase tracking-[0.04em] transition-[transform,filter,background-color] duration-200";

const variants: Record<Variant, string> = {
  gold: "rounded-md px-6 py-3.5 text-deep hover:brightness-105",
  ghost:
    "rounded-md border border-gold-soft/30 bg-transparent px-6 py-3.5 text-on-deep hover:bg-gold-soft/10",
  primary:
    "rounded-md border border-gold-soft/20 px-6 py-3.5 text-gold-soft hover:brightness-110",
  link: "relative pb-1.5 pl-0 text-ink",
};

const goldGradient =
  "linear-gradient(135deg, var(--color-gold-soft), var(--color-gold))";
const primaryGradient =
  "linear-gradient(135deg, var(--color-deep), var(--color-emerald))";

export default function Button({
  href,
  variant = "gold",
  children,
  className = "",
}: {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
}) {
  const style: React.CSSProperties =
    variant === "gold"
      ? { background: goldGradient }
      : variant === "primary"
        ? { background: primaryGradient }
        : {};

  if (variant === "link") {
    return (
      <Link
        href={href}
        className={`${base} ${variants.link} group ${className}`}
      >
        <span className="relative">
          {children}
          <span className="absolute inset-x-0 -bottom-1.5 h-px bg-gold transition-transform duration-300 group-hover:scale-x-105" />
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      style={style}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
