import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import FeatureSplit from "@/components/FeatureSplit";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import KnowledgeHeader from "@/components/KnowledgeHeader";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <About />

        <Services />

        <section className="px-[30px] pt-[100px] md:pt-[200px]">
          <KnowledgeHeader />
        </section>

        <section className="flex flex-col gap-24 py-16 md:gap-[200px] md:py-0">
          <FeatureSplit
            eyebrow="Why love the Nordics as an international business?"
            title="Nordic facts"
            paragraph="Over the past two decades, we at RECAPEX have been involved in establishing offerings in the Nordic region, often with technology playing a big part. We have been on all sides of the table, from representing the incumbent wanting to protect their home market, to investing in - or being - the entrepreneur challenging the established structure or working with the international technology player with ambitions in the Nordic region."
            href="/nordic-facts"
            image="/images/nordic-facts-photo.png"
            imageAlt="Nordic facts"
          />
          <FeatureSplit
            reverse
            grayscale
            eyebrow="Steal with pride"
            title="Inspiration"
            paragraph="One of the best ways to learn is to look at others. People, brands, situations and events that can be translated to your own world. We have the privilege to have many different kinds of relations with many different kinds of champions. Some of them you can meet here, as well as a few thoughts from our side."
            href="/inspiration"
            image="/images/inspiration-photo.jpg"
            imageAlt="Inspiration"
          />
        </section>

        <div className="h-16 md:h-[200px]" />

        <Contact />
      </main>
      <Footer />
    </>
  );
}
