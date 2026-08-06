"use client";

import Image from "@/components/Img";
import { motion } from "framer-motion";
import Button from "./Button";

export default function About() {
  return (
    <section id="scroll-down" className="relative px-[30px] pt-[100px] pb-[120px] md:pt-[130px] md:pb-[200px]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-16 md:flex-row md:items-center md:gap-0">
        {/* Photo */}
        <div className="w-full md:w-[50%]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative mx-auto flex max-w-[460px] items-center justify-center md:mb-[30px]"
          >
            <Image
              src="/images/about-shape.png"
              alt=""
              width={180}
              height={180}
              className="absolute -left-10 -top-10 z-0 hidden w-[150px] sm:block"
            />
            <div className="relative w-full overflow-hidden">
              <Image
                src="/images/about-photo.jpg"
                alt="Recapex team"
                width={1600}
                height={1067}
                className="relative z-[1] w-full grayscale"
              />
              <div className="absolute inset-0 z-[2] flex items-center justify-center">
                <div className="bg-white px-10 py-8 text-center sm:px-[50px] sm:py-10 md:px-[76px] md:py-[76px]">
                  <div className="text-[70px] leading-[80px] text-ink sm:text-[110px] sm:leading-[130px] md:text-[140px] md:leading-[150px]">
                    17
                  </div>
                  <div className="mt-2 text-[12px] font-normal tracking-[4px] text-body uppercase sm:mt-5 sm:text-[14px] sm:tracking-[5px]">
                    Years of experience
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="hidden w-[8.3333%] md:block" />

        {/* Text */}
        <div className="w-full md:w-[41.6667%]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-center md:pr-[50px] md:text-left"
          >
            <div className="mb-3 text-[13px] tracking-[2px] text-muted uppercase">
              About Us
            </div>
            <h1 className="mt-0">We are digital nerds</h1>
            <p>
              We do what we do based on passion for digital change and
              advances in technology, but with a firm foundation in metrics
              and financials.
              <br />
              <br />
              We have our base in the tech savvy Nordic region and we believe
              the Nordic citizens deserve to be on the leading edge with
              access to a world class ecosystem of digital products and
              services. This for a more efficient life, for a more
              sustainable life as well as a more fulfilling life.
            </p>
            <div className="mt-10 flex justify-center md:justify-start">
              <Button href="/contact">Get in touch</Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
