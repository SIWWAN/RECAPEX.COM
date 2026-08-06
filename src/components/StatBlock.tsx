"use client";

import { motion } from "framer-motion";
import Button from "./Button";

interface StatBlockProps {
  stat: string;
  label?: string;
  text: string;
}

export default function StatBlock({ stat, label, text }: StatBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex flex-col items-center text-center md:items-start md:text-left"
    >
      <div className="text-[48px] leading-[52px] font-medium text-ink md:text-[64px] md:leading-[68px]">
        {stat}
      </div>
      {label && (
        <div className="mt-1 text-[13px] tracking-[2px] text-muted uppercase">
          {label}
        </div>
      )}
      <p className="mt-5">{text}</p>
      <Button href="/contact" className="mt-2">
        Get in touch
      </Button>
    </motion.div>
  );
}
