"use client";

import Image from "@/components/Img";
import { motion } from "framer-motion";
import Button from "./Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white px-[30px] pt-[140px] pb-20 md:h-[80vh] md:min-h-[640px] md:pt-0 md:pb-0">
      {/* Full-bleed pale texture, right half */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 md:block">
        <div className="relative h-full w-full">
          <Image
            src="/images/hero-bg-texture.jpg"
            alt=""
            fill
            sizes="50vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/40 to-white/10" />
        </div>
        <Image
          src="/images/shape-decor-2.png"
          alt=""
          width={100}
          height={100}
          className="absolute bottom-[10%] right-[8%] w-[90px] opacity-80"
        />
      </div>

      <div className="relative z-[1] mx-auto flex h-full max-w-[1200px] flex-col justify-center">
        <div className="w-full text-center md:w-[42%] md:text-left">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mt-0 text-[32px] leading-[40px] font-medium text-ink sm:text-[38px] sm:leading-[46px] md:text-[42px] md:leading-[50px]"
          >
            We make digital happen
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="mx-auto max-w-[420px] text-[16px] leading-6 text-muted-2 md:mx-0"
          >
            Recapex is a partner to owners and management of companies wanting
            to realise opportunities created by an ever-faster changing
            world.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative mt-10 flex justify-center md:justify-start"
          >
            <Button href="#Contact">Contact us</Button>
            <Image
              src="/images/shape-decor-1.png"
              alt=""
              width={110}
              height={60}
              className="pointer-events-none absolute -bottom-9 left-4 hidden w-[90px] opacity-90 md:block"
            />
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 z-[1] mx-auto hidden max-w-[1200px] px-[30px] md:block">
        <a
          href="#scroll-down"
          aria-label="Scroll down"
          className="flex h-[38px] w-6 items-start justify-center rounded-[12px] border border-black pt-[6px]"
        >
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-1 w-1 rounded-full bg-black"
          />
        </a>
      </div>
    </section>
  );
}
