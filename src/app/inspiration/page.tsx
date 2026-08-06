import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import SubHero from "@/components/SubHero";
import InspirationCard from "@/components/InspirationCard";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Inspiration | Recapex",
  description: "Digital friends, brands and champions that inspire RECAPEX.",
};

const CARDS = [
  {
    image: "/images/inspiration/savr.jpg",
    alt: "SAVR",
    text: "We like rebels. We like SAVR.",
    contain: true,
  },
  {
    image: "/images/inspiration/tesla.png",
    alt: "Tesla",
    text: "Who would think Elon Musk would allow himself to sell on Amazon? Well, now it happens, supporting the trend of global platform domination.",
    contain: true,
  },
  {
    image: "/images/inspiration/nrf-bigshow.jpg",
    alt: "NRF Big Show",
    text: "RECAPEX took the journalist badge on for a few days visiting NRF Big Show in NY.",
  },
  {
    image: "/images/inspiration/wistrand.jpg",
    alt: "Wistrand Start Up Star",
    text: "Wistrand Start Up Star has for eight years been awarding the best and the brightest of early stage innovation, supported by SEB.",
  },
  {
    image: "/images/inspiration/relate.png",
    alt: "Relate",
    text: "RECAPEX is a proud advisor to our friends at Relate who are taking digital dating to the next level by basing it on values rather than looks.",
    contain: true,
  },
  {
    image: "/images/inspiration/winnow.png",
    alt: "Winnow Solutions",
    text: "Our friends at Winnow Solutions are doing great for business and the world - IKEA partnership saving 1 million meals makes a difference.",
    contain: true,
  },
  {
    image: "/images/inspiration/j12.png",
    alt: "J12",
    text: "RECAPEX celebrates the early and brave, the ones daring to believe in bold technology ideas. The team behind J12 is a natural digital soulmate.",
    contain: true,
  },
  {
    image: "/images/inspiration/silicon-vikings.jpg",
    alt: "Silicon Vikings",
    text: "Silicon Vikings celebrating 20 years of bridging Silicon Valley and 45 000 Vikings, with RECAPEX as a partner and represented on the board.",
  },
  {
    image: "/images/inspiration/slush.png",
    alt: "Slush",
    text: "Slack IPO'd in 2019, what more to come? Here are some speculations to review for the ones not having yet lost confidence in tech stocks.",
    contain: true,
  },
  {
    image: "/images/inspiration/alexa.png",
    alt: "Alexa",
    text: "Our friends at Sophiahemmet inspired us with this video on how Alexa is taking on healthcare.",
    contain: true,
  },
  {
    image: "/images/inspiration/fishbrain.png",
    alt: "Fishbrain",
    text: "Our fishing friends at Fishbrain are gearing up with help from Facebook founders and Ivy League investors.",
    contain: true,
  },
  {
    image: "/images/inspiration/ohmy-epicenter.jpg",
    alt: "Digital friends",
    text: "We love friends that make great things come to life. An awesome mix of communication, digital talent and entrepreneurship.",
  },
];

export default function InspirationPage() {
  return (
    <>
      <Navigation />
      <main>
        <SubHero eyebrow="Inspiration" title="Make it with passion" />

        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-x-10 gap-y-16 px-[30px] py-20 sm:grid-cols-2 md:py-32 lg:grid-cols-3">
          {CARDS.map((card) => (
            <InspirationCard key={card.alt} {...card} />
          ))}
        </div>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
