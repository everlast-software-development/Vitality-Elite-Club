import Link from "next/link";
import { membershipTiers } from "@/data/membership";
import { mainNav, site } from "@/data/site";
import { treatmentCategories } from "@/data/treatments";
import { Container, Label, Logo } from "./ui";

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <Label className="text-taupe">{title}</Label>
      <ul className="mt-6 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[14px] text-ivory/70 transition-colors hover:text-ivory">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Circular "Book" badge with its ring of text turning slowly. */
function BookBadge({ className = "" }: { className?: string }) {
  return (
    <Link
      href={site.bookingHref}
      aria-label="Book a consultation"
      className={`group relative flex h-28 w-28 items-center justify-center ${className}`}
    >
      <svg viewBox="0 0 100 100" aria-hidden className="spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id="badge-ring" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <circle cx="50" cy="50" r="49" fill="none" stroke="currentColor" strokeOpacity="0.25" />
        <text fontSize="8.2" letterSpacing="3.1" fill="currentColor" fillOpacity="0.7">
          <textPath href="#badge-ring">BOOK A CONSULTATION · BOOK A CONSULTATION ·</textPath>
        </text>
      </svg>
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ivory text-[11px] uppercase tracking-[0.16em] text-charcoal transition-transform duration-500 group-hover:scale-110">
        Book
      </span>
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink pb-24 text-ivory sm:pb-0">
      <Container className="pt-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center justify-between gap-6 lg:block">
              <Logo />
              <BookBadge className="lg:mt-10" />
            </div>
            <p className="mt-8 max-w-xs font-serif text-[24px] font-light leading-snug text-ivory/85">
              Clinician-led IV NAD+ and wellness, for a longer, fuller life.
            </p>
            <ul className="mt-8 flex gap-6">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-[12px] uppercase tracking-[0.16em] text-ivory/60 transition-colors hover:text-ivory">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            <Column title="Explore" links={mainNav.map(({ label, href }) => ({ label, href }))} />
            <Column
              title="Treatments"
              links={treatmentCategories.map((c) => ({ label: c.title, href: `/treatments/${c.slug}` }))}
            />
            <Column
              title="Membership"
              links={[
                ...membershipTiers.map((t) => ({ label: t.name, href: `/membership#${t.slug}` })),
                { label: "Compare memberships", href: "/membership" },
              ]}
            />
            <div className="col-span-2 sm:col-span-1">
              <Label className="text-taupe">Contact</Label>
              <address className="mt-6 space-y-3 text-[14px] not-italic text-ivory/70">
                <p>
                  {site.contact.address.map((line) => (
                    <span key={line} className="block">{line}</span>
                  ))}
                </p>
                <p>
                  <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="hover:text-ivory">{site.contact.phone}</a>
                </p>
                <p>
                  <a href={`mailto:${site.contact.email}`} className="break-words hover:text-ivory">{site.contact.email}</a>
                </p>
                <p>{site.contact.hours}</p>
              </address>
            </div>
          </div>
        </div>

        <p className="mt-20 max-w-3xl text-[12px] leading-relaxed text-ivory/45">
          All treatments are subject to a medical consultation and are not suitable for everyone.
          Information on this website is not a substitute for professional medical advice.
        </p>

        <div className="mt-10 flex flex-col gap-4 border-t border-ivory/10 py-8 text-[12px] text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.name}. All rights reserved.</p>
          <ul className="flex gap-6">
            <li><Link href="/privacy" className="hover:text-ivory">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-ivory">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
