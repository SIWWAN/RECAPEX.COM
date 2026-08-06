"use client";

import Image from "@/components/Img";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Inspiration", href: "/inspiration" },
  { label: "Team", href: "/team" },
  { label: "Services", href: "/services" },
  { label: "Nordic facts", href: "/nordic-facts" },
  { label: "Contact", href: "/contact" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[999] flex h-[100px] items-center px-6 md:px-10">
        <Link href="/" className="relative flex-1">
          <Image
            src="/images/logo-full.png"
            alt="Recapex"
            width={133}
            height={36}
            className="h-auto w-[110px] md:w-[133px]"
            priority
          />
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex flex-1 items-center justify-end gap-[10px]"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <span className="relative -mt-px font-serif text-[16px] italic text-ink">
            {open ? "Close" : "Menu"}
          </span>
          <span className="relative flex h-[19px] w-[30px] flex-col justify-between">
            <span
              className={`h-px w-full bg-ink-3 transition-transform duration-300 ease-out ${
                open ? "translate-y-[8px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-full bg-ink transition-opacity duration-200 ease-out ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`h-px w-full bg-ink-3 transition-transform duration-300 ease-out ${
                open ? "-translate-y-[8px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[900] flex flex-col bg-ink md:flex-row"
          >
            <nav className="flex flex-1 flex-col items-center justify-center gap-2 px-6 pt-24 md:items-start md:pl-[50px] md:pt-0">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="group relative block px-5 py-3 text-center text-[32px] font-medium text-white transition-colors md:text-left"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="flex flex-col items-center justify-center gap-6 border-t border-white/10 px-6 py-10 md:w-[300px] md:items-start md:border-t-0 md:border-l md:border-white/10 md:px-8"
            >
              <div className="font-serif text-[17px] italic text-white">
                Email: Info@recapex.com
              </div>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-[46px] w-[46px] items-center justify-center rounded-full border-2 border-white text-white transition-colors hover:bg-white hover:text-ink"
              >
                <LinkedinIcon size={16} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
