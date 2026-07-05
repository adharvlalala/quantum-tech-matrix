"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { GlossaryTerm } from "./GlossaryTerm";

const AUDIENCE = [
  {
    role: "Students",
    desc: "Curious about quantum computing and emerging deep-tech. Whether you've studied it or only heard the word — there's a place for you.",
  },
  {
    role: "Researchers & Faculty",
    desc: "Exploring quantum-aligned curricula, research directions, or collaboration opportunities within Kerala's academic ecosystem.",
  },
  {
    role: "Industry & Sponsors",
    desc: "Building Kerala's quantum ecosystem from the ground up. Connect with the next generation of quantum engineers and researchers.",
  },
  {
    role: "Beginners",
    desc: "No prior quantum knowledge needed. This is the on-ramp to one of the most transformative fields of the 21st century.",
  },
];

export default function Audience() {
  // null = none open; number = that index is open
  // Works on both click (mobile touch) and keyboard
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const toggle = (i: number) => setActiveIdx((prev) => (prev === i ? null : i));

  return (
    <section
      id="audience"
      aria-labelledby="qtm-audience-heading"
      className="relative py-16 md:py-24 lg:py-32 px-6 md:px-8"
      style={{ backgroundColor: "#090710", borderTop: "1px solid #333333" }}
    >
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
        
        {/* Left Column: Sticky Header */}
        <div className="lg:col-span-5 lg:sticky lg:top-32">
          <p
            className="text-[11px] font-black uppercase tracking-[0.25em] mb-3"
            style={{ color: "#FFFFFF", fontFamily: "var(--font-space-grotesk)" }}
          >
            — 05 / For You
          </p>
          <h2
            id="qtm-audience-heading"
            className="leading-[1.0] tracking-[-0.03em] mb-6"
            style={{
              fontFamily: "var(--font-space-grotesk)",
              fontSize: "clamp(2.5rem, 5vw, 56px)",
              fontWeight: 900,
              color: "#FFFFFF",
            }}
          >
            Who Should<br /><span style={{ color: "#7B2FBE" }}>Participate?</span>
          </h2>
          <p 
            className="text-[15px] leading-relaxed text-[#A3A3A3] max-w-sm"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Whether you are writing quantum algorithms, building curriculum, or simply exploring the possibilities of{" "}
            <GlossaryTerm id="post-classical-computation">post-classical computation</GlossaryTerm>, we have designed a space for you.
          </p>
        </div>

        {/* Right Column: Tap/Click Accordion */}
        <div className="lg:col-span-7 w-full border-t border-[#333333]">
          {AUDIENCE.map((item, i) => {
            const isOpen = activeIdx === i;
            return (
              <div
                key={item.role}
                className="border-b border-[#333333] relative"
              >
                {/* Growing left-border rail — animates in as the row enters viewport */}
                <motion.div
                  aria-hidden="true"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.55, ease: "easeOut", delay: i * 0.12 }}
                  className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#00fa9a]"
                  style={{ transformOrigin: "top" }}
                />
                {/* Clickable row — works on touch + mouse + keyboard */}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggle(i)}
                  className="w-full py-6 md:py-8 pl-4 md:pl-6 pr-2 flex items-center justify-between gap-6 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-5 md:gap-8">
                    {/* Index */}
                    <span 
                      className={`text-sm font-black transition-colors duration-300 ${isOpen ? "text-[#00fa9a]" : "text-[#444444]"}`}
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {/* Role Title */}
                    <h3 
                      className={`text-xl md:text-3xl font-black uppercase tracking-tight transition-colors duration-300 ${isOpen ? "text-white" : "text-[#A3A3A3]"}`}
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      {item.role}
                    </h3>
                  </div>
                  
                  {/* Rotate indicator */}
                  <motion.div
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className={`w-6 h-6 flex items-center justify-center border rounded-full flex-shrink-0 transition-colors duration-300 ${isOpen ? "border-[#00fa9a] text-[#00fa9a]" : "border-[#333333] text-[#444444]"}`}
                  >
                    ↗
                  </motion.div>
                </button>

                {/* Description Drawer */}
                <motion.div
                  initial={false}
                  animate={{ 
                    height: isOpen ? "auto" : 0,
                    opacity: isOpen ? 1 : 0
                  }}
                  transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                  className="overflow-hidden"
                >
                  <p 
                    className="pb-6 md:pb-8 pl-10 md:pl-16 pr-6 md:pr-8 text-[14px] md:text-[15px] leading-relaxed text-white max-w-xl"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {item.desc}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
