import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { BlurReveal } from "@/components/motion/BlurReveal";
import { ShopCatalog } from "@/components/shop/ShopCatalog";
import { Container, Label } from "@/components/ui";

export const metadata: Metadata = {
  title: "Shop",
  description: "Supplements, at-home testing kits and everyday rituals, chosen with our clinical team.",
};

export default function ShopPage() {
  return (
    <>
      <Header overlay={false} />
      <main className="pb-32 pt-44 md:pt-52">
        <Container>
          <BlurReveal className="max-w-3xl">
            <Label className="text-olive">The Collection</Label>
            <h1 className="mt-8 font-serif text-[clamp(2.8rem,6vw,5.4rem)] font-light leading-[1.02]">
              Care that continues <em>at home.</em>
            </h1>
            <p className="mt-8 max-w-xl text-[16px] leading-relaxed text-charcoal/70">
              A small edit of supplements, testing kits and everyday rituals. Products marked clinician-led are
              offered after a consultation, so they fit with the rest of your care.
            </p>
          </BlurReveal>

          <div className="mt-20">
            <ShopCatalog />
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
