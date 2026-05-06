import Eyebrow from "@/components/ui/Eyebrow";
import Link from "next/link";

export default function EliteClubCTA() {
  return (
    <section
      className="relative isolate overflow-hidden px-6 py-36 text-center text-on-deep"
      style={{
        background:
          "radial-gradient(ellipse at center, var(--color-emerald) 0%, var(--color-deep) 55%, var(--color-deeper) 100%)",
      }}
      data-screen-label="06 Elite Club"
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        <span className="aurora-orb aurora-orb-1" />
        <span className="aurora-orb aurora-orb-2" />
        <span className="aurora-orb aurora-orb-3" />
        <span className="aurora-grain" />
      </div>

      <div className="relative z-10 mx-auto max-w-[760px]">
        <Eyebrow className="text-gold">— Membership</Eyebrow>
        <h2 className="mt-4 font-serif text-[clamp(2.8rem,5.4vw,4.6rem)] font-normal leading-[1.05] tracking-tight text-cream">
          Join the{" "}
          <em className="font-light italic text-gold-soft">Elite Club</em>
        </h2>
        <p className="mt-6 text-[1.05rem] leading-[1.7] text-on-deep-muted">
          Unlock exclusive access to personalized wellness plans, priority
          service,
          <br className="max-md:hidden" /> and members-only protocols. Experience the
          pinnacle of self-care.
        </p>
        <div className="mt-10">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 rounded-full px-10 py-4.5 text-[0.84rem] font-semibold uppercase tracking-[0.2em] text-deep transition hover:-translate-y-0.5 hover:brightness-105"
            style={{
              background:
                "linear-gradient(135deg, var(--color-gold-soft), var(--color-gold))",
              boxShadow:
                "0 0 0 1px rgba(254,212,136,0.35), 0 20px 60px -20px rgba(254,212,136,0.4)",
            }}
          >
            Apply for Membership
          </Link>
        </div>
      </div>
    </section>
  );
}
