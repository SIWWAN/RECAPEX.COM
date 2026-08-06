"use client";

import { motion } from "framer-motion";

export default function KnowledgeHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mx-auto mb-16 max-w-[1200px] text-center md:mb-[100px] md:text-left"
    >
      <div className="mb-3 text-[13px] tracking-[2px] text-muted uppercase">
        Knowledge
      </div>
      <h1 className="mt-0">Sharing is caring</h1>
    </motion.div>
  );
}
