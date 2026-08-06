"use client";

import { useState } from "react";
import Image from "@/components/Img";
import { motion } from "framer-motion";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sent");
  }

  return (
    <section id="Contact" className="flex flex-col md:flex-row">
      <div className="flex w-full flex-col items-center justify-center px-6 py-24 md:w-1/2 md:min-h-[800px] md:px-0">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full max-w-[470px]"
        >
          <div className="mb-10 text-center md:text-left">
            <div className="mb-3 text-[13px] tracking-[2px] text-muted uppercase">
              Contact Us
            </div>
            <h1 className="mt-0">Want to know more? Get in touch.</h1>
          </div>

          {status === "sent" ? (
            <div className="bg-[#5cbe7c] p-5 text-center font-medium text-white">
              Thank you! Your submission has been received!
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col">
              <div className="relative mb-[10px]">
                <Image
                  src="/images/icon-user.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="pointer-events-none absolute left-[15px] top-1/2 -translate-y-1/2"
                />
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  className="h-[55px] w-full border-0 border-b border-[#dce7e9] pl-[45px] text-[14px] shadow-[14px_14px_50px_-20px_rgba(0,0,0,0.05)] outline-none transition-colors focus:border-black"
                />
              </div>

              <div className="relative mb-[10px]">
                <Image
                  src="/images/icon-email.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="pointer-events-none absolute left-[15px] top-1/2 -translate-y-1/2"
                />
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="h-[55px] w-full border-0 border-b border-[#dce7e9] pl-[45px] text-[14px] shadow-[14px_14px_50px_-20px_rgba(0,0,0,0.05)] outline-none transition-colors focus:border-[#fc493e]"
                />
              </div>

              <div className="relative mb-[10px]">
                <Image
                  src="/images/icon-paper-plane.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="pointer-events-none absolute left-[15px] top-[17px]"
                />
                <textarea
                  required
                  placeholder="Enter your message"
                  rows={4}
                  className="w-full resize-none border-0 border-b border-[#dce7e9] pt-[15px] pb-[50px] pl-[45px] text-[14px] shadow-[14px_14px_50px_-20px_rgba(0,0,0,0.05)] outline-none transition-colors focus:border-black"
                />
              </div>

              <div className="mt-[15px] flex flex-col items-center justify-between">
                <button
                  type="submit"
                  className="w-full bg-ink px-[26px] py-[17px] text-white transition-colors duration-200 hover:bg-hover-fill"
                >
                  Send message
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>

      <div className="hidden w-1/2 bg-white md:block md:min-h-[800px]" />
    </section>
  );
}
