import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { About } from "@/components/sections/About";
import { DripShowcase } from "@/components/sections/DripShowcase";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { Membership } from "@/components/sections/Membership";
import { Philosophy } from "@/components/sections/Philosophy";
import { PillarCurve } from "@/components/sections/PillarCurve";
import { ShopRail } from "@/components/sections/ShopRail";
import { Testimonials } from "@/components/sections/Testimonials";
import { Treatments } from "@/components/sections/Treatments";

/*
 * The homepage sits on one dark ground (ink). Photographic sections fade in and out
 * of it at their edges, so the page reads as one continuous scroll.
 */
export default function Home() {
  return (
    <div className="bg-ink text-ivory">
      <Header />
      <main>
        <Hero />
        <Philosophy />
        <PillarCurve />
        <Treatments />
        <DripShowcase />
        <ShopRail />
        <About />
        <Membership />
        <Testimonials />
        <Faq tone="dark" />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
