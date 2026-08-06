import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import SubHero from "@/components/SubHero";
import ServiceDetail from "@/components/ServiceDetail";
import ClientLogos from "@/components/ClientLogos";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Services | Recapex",
  description:
    "We make digital happen — Scale ups, Nordic roll out and Digital strategy services from Recapex.",
};

export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <main>
        <SubHero eyebrow="Services" title="We make digital happen" />

        <div className="flex flex-col gap-24 px-0 py-20 md:gap-32 md:py-32">
          <ServiceDetail
            title="Scale ups"
            intro="Our clients engage us to help Nordic ventures to grow and to scale their operations, often our focus is to:"
            points={[
              "Develop executional strategy",
              "Execute marketing & PR",
              "Drive sales and build partnership",
              "Build organisation",
              "Prepare for international success",
            ]}
            footnote="We act primarily as consultants and advisors, but at times we also invest financially in cases we fall in love with."
          />

          <ServiceDetail
            reverse
            title="Nordic Roll out"
            intro="We help international technology companies to reach the technology savvy 27 million strong Nordic population. Our clients engage us for:"
            points={[
              "Strategy localisation",
              "Execute marketing & PR",
              "Drive sales and build partnership",
              "Build organisation",
              "Localization in practise",
            ]}
          />

          <ServiceDetail
            title="Digital Strategy"
            intro="We help established and already successful companies and brands to leverage digital and technology driven initiatives. Our clients engage us for:"
            points={[
              "Digital Strategy validation",
              "Competitive benchmarking",
              "Digital networking and collaboration",
              "Inspiration and knowledge sharing",
              "Digital project execution",
              "Talent mapping and sourcing",
            ]}
          />
        </div>

        <div className="pb-20 md:pb-32">
          <ClientLogos />
        </div>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
