"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Button from "./Button";

interface ServiceDetailProps {
  reverse?: boolean;
  title: string;
  intro: string;
  points: string[];
  footnote?: string;
}

export default function ServiceDetail({
  reverse = false,
  title,
  intro,
  points,
  footnote,
}: ServiceDetailProps) {
  return (
    <div className="mx-auto max-w-[1200px] px-[30px]">
      <div
        className={`flex flex-col items-start gap-4 md:flex-row md:gap-16 ${
          reverse ? "md:flex-row-reverse" : ""
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="md:w-1/3"
        >
          <h2 className="mt-0">{title}</h2>
          <p>{intro}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="md:w-2/3"
        >
          <ul className="mb-8 flex flex-col gap-3">
            {points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-[15px] leading-[26px] text-body"
              >
                <Check size={16} className="mt-[6px] shrink-0 text-ink" />
                {point}
              </li>
            ))}
          </ul>
          {footnote && <p className="max-w-lg">{footnote}</p>}
          <div className="mt-6">
            <Button href="/contact">Get In Touch</Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
