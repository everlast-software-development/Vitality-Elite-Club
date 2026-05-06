export default function Testimony() {
  return (
    <section className="bg-cream px-0 py-36" data-screen-label="05 Testimonial">
      <div className="mx-auto max-w-[920px] px-8 text-center max-md:px-5">
        <span className="mb-6 block font-serif text-[6rem] leading-[0.5] text-gold">
          &ldquo;
        </span>
        <blockquote className="font-serif text-[clamp(1.5rem,2.6vw,2.4rem)] font-light italic leading-[1.4] text-ink">
          I came in skeptical and tired. I left with the energy I had at
          thirty-two and the focus I&apos;d been chasing for a decade. Vitality
          is the only standing appointment in my calendar.
        </blockquote>
        <cite className="mt-9 block font-sans text-[0.78rem] uppercase not-italic tracking-[0.22em] text-ink-muted">
          <strong className="mb-1 block font-semibold text-gold-deep">
            Dr. Lena Marchetti
          </strong>
          Member since 2024 · Cardiologist
        </cite>
      </div>
    </section>
  );
}
