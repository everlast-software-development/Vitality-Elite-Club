import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";

export default function Philosophy() {
  return (
    <section className="bg-cream px-0 pt-36 pb-24" data-screen-label="02 Philosophy">
      <Container>
        <div className="grid grid-cols-2 items-center gap-20 max-md:grid-cols-1 max-md:gap-12">
          <div>
            <Eyebrow>— Our Philosophy</Eyebrow>
            <h2 className="mt-4.5 max-w-[14ch] font-serif text-[clamp(2.4rem,4.8vw,4rem)] font-normal leading-[1.04] tracking-tight text-ink">
              Cellular wellness, treated as a{" "}
              <em className="font-normal italic text-gold-deep">private ritual.</em>
            </h2>
            <p className="mt-7 max-w-[52ch] text-[1.08rem] leading-[1.7] text-ink-soft">
              NAD+ is the molecule that lets your cells make energy. As you age,
              your levels fall — and so does your spark. We restore it the way
              your body actually wants to receive it: slowly, intravenously, in
              a setting that calms your nervous system instead of fraying it.
            </p>

            <div className="mt-9 flex flex-wrap gap-12">
              <MetaItem label="Sessions / month" value="240+" />
              <MetaItem label="Member retention" value="96%" />
              <MetaItem label="Avg. session" value="90 min" />
            </div>

            <div className="mt-10">
              <Button href="/about" variant="link">
                Read our manifesto <span>→</span>
              </Button>
            </div>
          </div>

          <ImageStack />
        </div>
      </Container>
    </section>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-gold-deep">
        {label}
      </div>
      <div className="mt-1.5 font-serif text-[1.6rem] text-ink">{value}</div>
    </div>
  );
}

function ImageStack() {
  return (
    <div className="relative aspect-[4/5] rounded-xl">
      {/* Panel 1 — emerald with IV bag */}
      <div
        className="absolute inset-0 right-[30%] bottom-[30%] flex items-center justify-center overflow-hidden rounded-xl bg-emerald"
        style={{ boxShadow: "0 30px 80px -40px rgba(0,21,12,0.4)" }}
      >
        <div className="iv-vis relative aspect-square w-[70%]">
          <div className="iv-bag" />
          <div className="absolute left-1/2 top-[30%] z-10 -translate-x-1/2 -translate-y-1/2 text-center font-serif text-[1.6rem] tracking-[0.18em] text-deep">
            NAD<sup className="text-[0.6em]">+</sup>
            <small className="mt-1.5 block font-sans text-[0.6rem] font-medium tracking-[0.32em] text-gold-deep">
              500MG · DRIP
            </small>
          </div>
        </div>
      </div>

      {/* Panel 2 — serene portrait */}
      <div
        className="absolute inset-x-0 inset-y-0 left-[35%] top-[25%] flex items-center justify-center overflow-hidden rounded-xl bg-cream-warm"
        style={{ boxShadow: "0 30px 80px -40px rgba(0,21,12,0.4)" }}
      >
        <div
          className="serene relative aspect-[4/5] w-4/5 overflow-hidden rounded-xl"
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, rgba(254,212,136,0.2), transparent 60%), linear-gradient(160deg, #1a3d2c 0%, #0b2b1f 60%, #00150c 100%)",
          }}
        >
          <span className="absolute left-6 top-6 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-gold-soft/60">
            // suite 04 · 21°C
          </span>
        </div>
      </div>
    </div>
  );
}
