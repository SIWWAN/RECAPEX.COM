"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { BASE_PATH } from "@/lib/basePath";

interface SubHeroProps {
  eyebrow: string;
  title: ReactNode;
}

export default function SubHero({ eyebrow, title }: SubHeroProps) {
  return (
    <section
      className="relative flex min-h-[420px] items-center justify-center bg-[#f1f1f7] bg-cover bg-center bg-fixed px-6 pt-[100px] text-center md:min-h-[700px]"
      style={{
        backgroundImage: `linear-gradient(to top, #fff, rgba(255,255,255,0.77)), url(${BASE_PATH}/images/sub-banner-bg.jpg)`,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="mb-3 text-[13px] tracking-[2px] text-muted uppercase">
          {eyebrow}
        </div>
        <h1 className="mt-0 text-[32px] leading-[40px] md:text-[46px] md:leading-[50px]">
          {title}
        </h1>
      </motion.div>
    </section>
  );
}
