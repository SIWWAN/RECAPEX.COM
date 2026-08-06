"use client";

import Image from "@/components/Img";
import { motion } from "framer-motion";
import Button from "./Button";

interface FeatureSplitProps {
  reverse?: boolean;
  grayscale?: boolean;
  eyebrow: string;
  title: string;
  paragraph: string;
  href: string;
  image?: string;
  imageAlt?: string;
}

export default function FeatureSplit({
  reverse = false,
  grayscale = false,
  eyebrow,
  title,
  paragraph,
  href,
  image,
  imageAlt,
}: FeatureSplitProps) {
  return (
    <div
      className={`mx-auto flex max-w-[1200px] flex-col items-center gap-12 px-[30px] md:flex-row md:items-center md:gap-0 ${
        reverse ? "md:flex-row-reverse" : ""
      }`}
    >
      <div className="w-full md:w-[50%]">
        {image && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <Image
              src={image}
              alt={imageAlt ?? ""}
              width={1172}
              height={780}
              className={`w-full ${grayscale ? "grayscale" : ""}`}
            />
          </motion.div>
        )}
      </div>

      <div className="w-full md:w-[50%]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className={`text-center md:text-left ${
            reverse
              ? "md:mr-[100px] md:text-right"
              : "md:ml-[100px]"
          }`}
        >
          <div
            className={`flex items-center gap-4 justify-center md:justify-start ${
              reverse ? "md:flex-row-reverse" : ""
            }`}
          >
            <span className="hidden h-px w-10 bg-ink md:block" />
            <span className="text-[13px] tracking-[2px] text-muted uppercase">
              <strong className="font-medium">{eyebrow}</strong>
            </span>
          </div>

          <h2 className="mt-10 mb-[10px]">{title}</h2>

          <p className="mt-[30px]">{paragraph}</p>

          <div
            className={`mt-10 flex justify-center md:justify-start ${
              reverse ? "md:justify-end" : ""
            }`}
          >
            <Button href={href}>Read more</Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
