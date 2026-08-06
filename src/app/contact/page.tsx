import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact | Recapex",
  description: "Want to know more? Get in touch with Recapex.",
};

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main>
        <div className="h-[100px]" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
