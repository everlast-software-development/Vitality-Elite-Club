import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-16 ${className}`}>{children}</div>;
}

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[11px] font-medium uppercase tracking-[0.28em] ${className}`}>{children}</p>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "dark" | "light" | "outline-dark" | "outline-light";
  className?: string;
};

const variants = {
  dark: "bg-charcoal text-ivory hover:bg-olive",
  light: "bg-ivory text-charcoal hover:bg-beige",
  "outline-dark": "border border-charcoal/30 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory",
  "outline-light": "border border-white/50 text-white hover:bg-white hover:text-charcoal",
};

export function ButtonLink({ href, children, variant = "dark", className = "" }: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex h-12 items-center justify-center px-7 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

/** Understated text link with an animated underline and arrow. */
export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`arrow-link group/link inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.18em] ${className}`}>
      <span className="link-underline">{children}</span>
      <span aria-hidden className="transition-transform duration-300 group-hover/link:translate-x-1">→</span>
    </Link>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex flex-col leading-none ${className}`}>
      <span className="pb-[0.1em] font-serif text-[26px] font-normal tracking-[0.02em]">Vitality</span>
      <span className="mt-1 text-[8.5px] font-medium uppercase tracking-[0.5em]">Elite Club</span>
    </span>
  );
}
