import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Reassurance } from "@/components/Reassurance";
import { Services } from "@/components/Services";
import { Urgence } from "@/components/Urgence";
import { Zone } from "@/components/Zone";
import { Avis } from "@/components/Avis";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenu">
        <Hero />
        <Reassurance />
        <Services />
        <Urgence />
        <Zone />
        <Avis />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
