import { ReactNode } from "react";

export default function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`text-[0.78rem] font-medium uppercase tracking-[0.32em] text-gold ${className}`}
    >
      {children}
    </span>
  );
}
