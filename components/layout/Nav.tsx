import Link from "next/link";

const links = [
  { href: "/", label: "Home", active: true },
  { href: "/Treatments", label: "Treatments", active: false },
  { href: "/about", label: "About", active: false },
  { href: "/contact", label: "Contact", active: false },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 py-4 transition-all">
      <div className="mx-auto flex max-w-(--container-screen) items-center justify-between gap-6 px-8 max-md:px-5">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-serif text-[1.45rem] tracking-wide text-gold-soft"
        >
          
          Vitality
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`nav-link relative py-2 text-[0.82rem] uppercase tracking-[0.16em] transition-colors hover:text-gold-soft ${
                l.active ? "is-active text-gold-soft" : "text-on-deep"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="hidden rounded-md px-4 py-2.5 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-deep transition hover:-translate-y-px hover:brightness-105 md:inline-block"
          style={{
            background:
              "linear-gradient(135deg, var(--color-gold-soft), var(--color-gold))",
          }}
        >
          Book Session
        </Link>

        <button
          aria-label="Menu"
          className="flex items-center gap-2 text-[0.78rem] uppercase tracking-[0.18em] text-on-deep md:hidden"
        >
          Menu
        </button>
      </div>
    </header>
  );
}
