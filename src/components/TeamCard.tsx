"use client";

import Image from "@/components/Img";
import { motion } from "framer-motion";

interface TeamCardProps {
  photo: string;
  name: string;
  role: string;
  bio: string;
}

export default function TeamCard({ photo, name, role, bio }: TeamCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mx-auto flex w-full max-w-[280px] flex-col items-center text-center"
    >
      <div className="relative mb-6 h-[170px] w-[170px] overflow-hidden rounded-full grayscale">
        <Image src={photo} alt={name} fill sizes="170px" className="object-cover" />
      </div>
      <div className="mb-1 text-[13px] tracking-[1px] text-muted uppercase">
        {role}
      </div>
      <h4 className="mt-0 mb-3 text-[19px]">{name}</h4>
      <p>{bio}</p>
    </motion.div>
  );
}
