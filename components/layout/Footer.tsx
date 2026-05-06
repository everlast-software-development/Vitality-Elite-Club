import Link from "next/link";

const siteLinks = [
  { href: "/", label: "Home" },
  { href: "/Treatments", label: "Treatments" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const careLinks = [
  { href: "/contact", label: "Book a Session" },
  { href: "/contact", label: "Membership" },
  { href: "/contact", label: "Concierge Line" },
  { href: "/contact", label: "Press" },
];

export default function Footer() {
  return (
    <footer className="relative bg-deeper px-0 pt-20 pb-8 text-on-deep">
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(254,212,136,0.4), transparent)",
        }}
      />
      <div className="mx-auto max-w-(--container-screen) px-8 max-md:px-5">
        <div className="grid grid-cols-[2fr_1fr_1fr_1.2fr] gap-12 max-lg:grid-cols-2 max-sm:grid-cols-1">
          <div>
            <Link
              href="/"
              className="mb-4 inline-flex items-center gap-2.5 font-serif text-[1.45rem] tracking-wide text-gold-soft"
            >
              <span
                className="h-[22px] w-[22px] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 35% 35%, var(--color-gold-soft), var(--color-gold-deep) 75%)",
                  boxShadow:
                    "0 0 0 1px rgba(254,212,136,0.25), 0 0 18px rgba(254,212,136,0.25)",
                }}
                aria-hidden
              />
              Vitality
            </Link>
            <p className="mt-3.5 max-w-[32ch] text-[0.92rem] text-on-deep-muted">
              A private IV NAD+ sanctuary. Cellular wellness, delivered with
              the discretion of a private clinic and the warmth of a friend's
              home.
            </p>
          </div>

          <FooterColumn title="Site" links={siteLinks} />
          <FooterColumn title="Care" links={careLinks} />

          <div>
            <h5 className="mb-5 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-gold">
              Visit
            </h5>
            <p className="text-[0.92rem] text-on-deep-muted">
              1240 N Beverly Glen Blvd
              <br />
              Los Angeles, CA 90077
            </p>
            <p className="mt-2.5 text-[0.92rem] text-on-deep-muted">
              Mon–Sat · 9am–8pm
              <br />
              By appointment only
            </p>
          </div>
        </div>

        <div className="relative mt-16 flex flex-wrap justify-between gap-4 pt-6 text-[0.78rem] tracking-[0.06em] text-on-deep-muted">
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-px"
            style={{ background: "rgba(254,212,136,0.12)" }}
          />
          <span>© 2026 Vitality Wellness Co. All rights reserved.</span>
          <span>Privacy &nbsp;·&nbsp; Terms &nbsp;·&nbsp; Cookie Settings</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h5 className="mb-5 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-gold">
        {title}
      </h5>
      <ul className="flex flex-col gap-3">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="text-[0.92rem] text-on-deep-muted transition-colors hover:text-gold-soft"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
