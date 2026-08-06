import type { Metadata } from "next";
import Image from "@/components/Img";
import Navigation from "@/components/Navigation";
import SubHero from "@/components/SubHero";
import StatBlock from "@/components/StatBlock";
import Button from "@/components/Button";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Nordic Facts | Recapex",
  description:
    "We love the Nordics, you should too. 27 million people, 80%+ speaking English, 94% internet penetration.",
};

export default function NordicFactsPage() {
  return (
    <>
      <Navigation />
      <main>
        <SubHero
          eyebrow="We love the nordics. you should too."
          title="Nordic facts"
        />

        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-16 px-[30px] py-20 sm:grid-cols-3 md:py-32">
          <StatBlock
            stat="27M"
            label="People"
            text="Why love the Nordics as an international business? Over the past two decades, we at RECAPEX have been involved in establishing offerings in the Nordic region, often with technology playing a big part."
          />
          <StatBlock
            stat="80%+"
            label="Speak English"
            text="We have been part of paving the way for tv and radio advertising, web development, web portal plays, online advertising and quite a few specific services such as online restaurant reservation, mobility services and online dating."
          />
          <StatBlock
            stat="94%"
            label="Internet penetration"
            text="During the ride we have developed a deep interest and understanding of the Nordic consumer and passion for helping the greatest offerings of the world find their audience in the Nordic region."
          />
        </div>

        <div className="mx-auto max-w-[1200px] px-[30px] pb-20 md:pb-32">
          <Image
            src="/images/nordic-facts-photo.png"
            alt="Welcome to the Nordics infographic"
            width={1172}
            height={1440}
            className="w-full"
          />
        </div>

        <div className="mx-auto max-w-[1200px] px-[30px] pb-20 text-center md:pb-32">
          <h2 className="mt-0">Why love the Nordics as an international business?</h2>
          <p className="mx-auto max-w-2xl">
            We have been on all sides of the table, from representing the
            incumbent wanting to protect their home market, to investing in -
            or being - the entrepreneur challenging the established
            structure or working with the international technology player
            with ambitions in the Nordic region.
          </p>
          <div className="mt-6 flex justify-center">
            <Button href="/contact">Download document</Button>
          </div>
        </div>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
