"use client";

import Image from "@/components/Img";
import { motion } from "framer-motion";

interface InspirationCardProps {
  image: string;
  alt: string;
  text: string;
  contain?: boolean;
}

export default function InspirationCard({
  image,
  alt,
  text,
  contain = false,
}: InspirationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="group flex flex-col"
    >
      <div className="relative mb-5 h-[220px] w-full overflow-hidden bg-[#f5f5f7]">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 640px) 100vw, 33vw"
          className={
            contain
              ? "object-contain p-10 transition-transform duration-500 group-hover:scale-105"
              : "object-cover transition-transform duration-500 group-hover:scale-105"
          }
        />
      </div>
      <p className="mb-2 grow">{text}</p>
      <span className="text-[13px] tracking-[1px] text-ink-2 underline underline-offset-2">
        Read more
      </span>
    </motion.div>
  );
}
