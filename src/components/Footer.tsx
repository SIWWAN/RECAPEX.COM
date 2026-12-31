import Image from "@/components/Img";
import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Team", href: "/team" },
  { label: "Services", href: "/services" },
  { label: "Inspiration", href: "/inspiration" },
  { label: "Nordic facts", href: "/nordic-facts" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border-2 px-[20px] py-[50px] md:px-[50px] md:py-[90px]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 md:flex-row md:flex-wrap">
        <div className="md:w-[8.3333%]">
          <Link href="/">
            <Image
              src="/images/logo-full.png"
              alt="Recapex"
              width={153}
              height={41}
              className="h-auto w-[130px]"
            />
          </Link>
        </div>

        <div className="hidden md:block md:w-1/4" />

        <div className="md:w-[16.6667%]">
          <ul className="flex flex-col gap-[7px]">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[15px] font-medium text-body transition-colors hover:text-ink-2"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                data-cookie-settings
                className="cursor-pointer text-[15px] font-medium text-body transition-colors hover:text-ink-2"
              >
                Cookies
              </button>
            </li>
          </ul>
        </div>

        <div className="hidden md:block md:w-1/6" />
        <div className="hidden md:block md:w-[8.3333%]" />

        <div className="md:w-1/4">
          <p className="mb-0 text-[15px] leading-[26px] text-body">
            111 57 Stockholm
            <br />
            Mäster Samuelsgatan 36
            <br />
            <br />
            E: info@recapex.com
            <br />
            P: +46-70-771 14 00
          </p>
        </div>
      </div>
    </footer>
  );
}
