import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { BlurReveal } from "@/components/motion/BlurReveal";
import { ShopCatalog } from "@/components/shop/ShopCatalog";
import { Container, Label } from "@/components/ui";

export const metadata: Metadata = {
  title: "Shop IV Drips",
  description: "Our full IV therapy collection — NAD+, energy, recovery, detox, vitality and skin drips, with session packages.",
};

export default function ShopPage() {
  return (
    <>
      <Header overlay={false} />
      <main className="pb-28 pt-36 md:pt-40">
        <Container>
          <BlurReveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Label className="text-olive">Our IV Therapy Collection</Label>
              <h1 className="mt-6 font-serif text-[clamp(2.4rem,4.6vw,4.2rem)] font-light leading-[1.18]">
                Every drip, <em>in one place.</em>
              </h1>
            </div>
            <p className="max-w-sm text-[15px] leading-relaxed text-charcoal/70 md:pb-2">
              Choose a club to see its drips. Single sessions and packages, all given at our clinic after a
              personal consultation.
            </p>
          </BlurReveal>

          <div className="mt-12">
            <ShopCatalog />
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
