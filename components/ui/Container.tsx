import { ReactNode } from "react";

export default function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto max-w-(--container-screen) px-8 max-md:px-5 ${className}`}
    >
      {children}
    </div>
  );
}
