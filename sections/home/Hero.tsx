import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function Hero() {
  return (
    <section
      className="relative pb-10 isolate flex h-[60vh] max-h-[760px] min-h-[560px] items-end overflow-hidden bg-deep pt-[110px] text-on-deep"
      data-screen-label="01 Hero"
    >
      <div
        className="hero-overlay absolute inset-0 z-0 bg-cover bg-top bg-no-repeat"
        style={{ backgroundImage: "url('/hero.webp')" }}
        role="img"
        aria-label="Quiet sanctuary interior with soft candlelight"
      />

      <Container className="relative z-10 w-full pb-16">
        <div className="grid grid-cols-[1.1fr_1fr] items-end gap-10 max-md:grid-cols-1">
          <div>
            <h1 className="text-7xl font-light mb-20 font-serif ">
              The quite Science of 
              <span className="ps-5 font-light italic text-gold-soft">
                feeling like yourself again
              </span>
            </h1>
          </div>

          <div className="text-right text-[0.82rem] uppercase tracking-[0.16em] text-on-deep-muted max-md:text-left">
            <div className="mt-7 flex flex-wrap justify-end gap-3.5 max-md:justify-start">
              <Button href="/contact" variant="gold">
                Book a Session
              </Button>
              <Button href="/Treatments" variant="ghost">
                Our Treatments →
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
