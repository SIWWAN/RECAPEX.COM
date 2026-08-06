"use client";

import Image from "@/components/Img";
import { motion } from "framer-motion";
import Button from "./Button";

const SERVICES = [
  {
    title: "Nordic roll out",
    description:
      "We make digital happen by helping international technology companies to reach the technology savvy 27 million strong Nordic population.",
    photo: "/images/feature-nordic.jpg",
    badge: "/images/feature-badge-1.svg",
    badgePos: "left-[10px] top-[10px]",
  },
  {
    title: "Scale up",
    description:
      "We make digital happen by helping Nordic ventures to grow and to scale their operations.",
    photo: "/images/feature-scaleup.jpg",
    badge: "/images/feature-badge-2.svg",
    badgePos: "right-[10%] bottom-[10%]",
  },
  {
    title: "Digital strategy",
    description:
      "We make digital happen by helping established and already successful companies and brands to leverage digital and technology driven initiatives.",
    photo: "/images/feature-strategy.jpg",
    badge: "/images/feature-badge-3.svg",
    badgePos: "right-[10%] top-[10px]",
  },
];

export default function Services() {
  return (
    <section className="px-[30px] pt-[100px] md:pt-[200px]">
      <div className="mx-auto max-w-[1200px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16 text-center md:mb-[100px]"
        >
          <div className="mb-3 text-[13px] tracking-[2px] text-muted uppercase">
            Services
          </div>
          <h1 className="mt-0">What we do</h1>
        </motion.div>

        <div className="grid grid-cols-1 gap-16 sm:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: "easeOut" }}
              className="mx-auto w-[80%] text-center sm:w-full"
            >
              <div className="relative mx-auto mb-6 h-[170px] w-[170px] overflow-hidden rounded-full grayscale">
                <Image
                  src={service.photo}
                  alt={service.title}
                  fill
                  sizes="170px"
                  className="object-cover"
                />
                <Image
                  src={service.badge}
                  alt=""
                  width={40}
                  height={40}
                  className={`absolute z-[1] w-[40px] ${service.badgePos}`}
                />
              </div>
              <h4 className="mb-[15px] text-[19px]">{service.title}</h4>
              <p>{service.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex justify-center md:mt-20">
          <Button href="/services">Read more</Button>
        </div>
      </div>
    </section>
  );
}
