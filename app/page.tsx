import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Hero from "@/sections/home/Hero";
import FeatureStrip from "@/sections/home/FeatureStrip";
import Philosophy from "@/sections/home/Philosophy";
import Treatments from "@/sections/home/Treatments";
import Process from "@/sections/home/Process";
import Testimony from "@/sections/home/Testimony";
import Benefits from "@/sections/home/Benefits";
import EliteClubCTA from "@/sections/home/EliteClubCTA";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <FeatureStrip />
        <Philosophy />
        <Treatments />
        <Process />
        <Testimony />
        <Benefits />
        <EliteClubCTA />
      </main>
      <Footer />
    </>
  );
}
