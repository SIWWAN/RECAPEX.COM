import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import SubHero from "@/components/SubHero";
import TeamCard from "@/components/TeamCard";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Team | Recapex",
  description: "Meet the RECAPEX partners.",
};

const TEAM = [
  {
    photo: "/images/team/helena-ehnbom.jpg",
    name: "Helena Ehnbom",
    role: "Partner",
    bio: "An experienced digital leader with a soft spot for building and developing agile brands for game changing companies.",
  },
  {
    photo: "/images/team/johan-siwers.jpg",
    name: "Johan Siwers",
    role: "Founding Partner",
    bio: "A seasoned digital executive with a passion for entrepreneurial game changing technologies, practices and companies.",
  },
  {
    photo: "/images/team/christopher-persson.jpg",
    name: "Christopher Persson",
    role: "Partner",
    bio: "A longtime entrepreneur whose first job was as a plate cleaner in a bakery at the age of 14.",
  },
  {
    photo: "/images/team/niklas-eklund.jpg",
    name: "Niklas Eklund",
    role: "Partner",
    bio: "The computer software geek and wizard that turned businessman and investor.",
  },
  {
    photo: "/images/team/cathrine-siwers.png",
    name: "Cathrine Siwers",
    role: "Partner",
    bio: "A senior financial executive combining the experience from entrepreneurial, investor and corporate environments.",
  },
];

export default function TeamPage() {
  return (
    <>
      <Navigation />
      <main>
        <SubHero eyebrow="Team" title="Our Partners" />

        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-16 px-[30px] py-20 sm:grid-cols-2 md:py-32 lg:grid-cols-3">
          {TEAM.map((member) => (
            <TeamCard key={member.name} {...member} />
          ))}
        </div>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
