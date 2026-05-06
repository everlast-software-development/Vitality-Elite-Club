import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";

const steps = [
  {
    num: "i",
    title: "Consultation",
    body: "A 20-minute physician call to review labs, history, and the outcome you want.",
  },
  {
    num: "ii",
    title: "Arrival",
    body: "A nurse arrives with everything sterile, sealed, and ready. Robe optional.",
  },
  {
    num: "iii",
    title: "Infusion",
    body: "90 minutes. Tea, music, deep sleep — most members nap through it.",
  },
  {
    num: "iv",
    title: "Aftercare",
    body: "A take-home protocol, a follow-up text, and a session report in your account.",
  },
];

export default function Process() {
  return (
    <section
      className="relative overflow-hidden bg-deep px-0 py-32 text-on-deep"
      data-screen-label="04 Process"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-full w-[60%]"
        style={{
          background:
            "radial-gradient(ellipse at 80% 50%, rgba(254,212,136,0.05), transparent 60%)",
        }}
      />

      <Container>
        <div className="mx-auto mb-16 max-w-[720px] text-center">
          <Eyebrow className="text-gold">— The Visit</Eyebrow>
          <h2 className="mt-4 font-serif text-[clamp(2.4rem,4.8vw,4rem)] font-normal leading-[1.05] tracking-tight text-cream">
            What a session{" "}
            <em className="font-normal italic text-gold-soft">actually feels like.</em>
          </h2>
          <p className="mt-5 text-[1.02rem] leading-[1.7] text-on-deep-muted">
            Ninety minutes. Four steps. Engineered to be the calmest part of
            your week.
          </p>
        </div>

        <div className="grid grid-cols-4 gap-2 max-md:grid-cols-2 max-md:gap-y-10 max-sm:grid-cols-1">
          {steps.map((s, i) => (
            <Step key={i} index={i} {...s} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function Step({
  index,
  num,
  title,
  body,
}: {
  index: number;
  num: string;
  title: string;
  body: string;
}) {
  return (
    <div className="relative px-6">
      {index > 0 && (
        <span
          aria-hidden
          className="absolute left-0 top-7 h-15 w-px max-md:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(254,212,136,0.3), transparent)",
          }}
        />
      )}
      <span className="mb-4 block font-serif text-[4.5rem] italic leading-none text-gold-soft/20">
        {num}
      </span>
      <h4 className="mb-3 font-serif text-[1.4rem] font-medium text-gold-soft">
        {title}
      </h4>
      <p className="text-[0.92rem] leading-[1.65] text-on-deep-muted">{body}</p>
    </div>
  );
}
