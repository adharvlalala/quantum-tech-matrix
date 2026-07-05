"use client";

import { motion } from "framer-motion";
import { GlossaryTerm } from "./GlossaryTerm";

const EVENTS = [
  { title: "Keynote by Shri CP John", desc: <>Opening address from the Hon&apos;ble Transport Minister of Kerala, signaling strong institutional backing for the state&apos;s quantum ambitions.</> },
  { title: "Website Launch", desc: <>Official public launch of QWiki — Kerala&apos;s first community-built quantum knowledge base.</> },
  { title: "Keynote — Prof. Mathew Chandrankunnel", desc: <>A deep-dive into the philosophical and scientific foundations of <GlossaryTerm id="quantum-mechanics">quantum mechanics</GlossaryTerm> and real-world implications.</> },
  { title: "ChatQLM Lab Demo", desc: <>Hands-on with <GlossaryTerm id="chatqlm">ChatQLM</GlossaryTerm>, a quantum language model simulator. Experience quantum computation interactively.</> },
  { title: "Networking", desc: <>Curated sessions connecting students, researchers, mentors, and industry professionals in the quantum space.</> },
  { title: "Certificates for All", desc: <>Every attendee receives an official MuLearn certificate — a verified credential for your quantum journey.</> },
];

const containerVariants = {
  hidden: {},
  // Slower stagger so each card reads like a line of terminal output
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  // Slight left offset on entry — items appear to emerge from left, like terminal text
  hidden: { opacity: 0, y: 24, x: -6 },
  visible: { opacity: 1, y: 0, x: 0, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function Schedule() {
  return (
    <section
      id="schedule"
      aria-labelledby="qtm-schedule-heading"
      className="relative py-16 md:py-24 lg:py-32 px-6 md:px-8"
      style={{ backgroundColor: "#090710", borderTop: "1px solid #333333" }}
    >
      <div className="max-w-[1100px] mx-auto">

        {/* Header row */}
        <div className="flex items-end justify-between mb-14 gap-4">
          <div>
            <p
              className="text-[11px] font-black uppercase tracking-[0.25em] mb-3"
              style={{ color: "#FFFFFF", fontFamily: "var(--font-space-grotesk)" }}
            >
              — 04 / Programme
            </p>
            <motion.h2
              id="qtm-schedule-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="leading-[1.0] tracking-[-0.03em]"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                fontSize: "clamp(2rem, 5vw, 56px)",
                fontWeight: 900,
                color: "#FFFFFF",
              }}
            >
              What to <span style={{ color: "#7B2FBE" }}>Expect</span>
            </motion.h2>
          </div>
          {/* Counter watermark */}
          <span
            className="hidden md:block text-[64px] font-black leading-none text-right select-none"
            style={{ color: "#444444", fontFamily: "var(--font-space-grotesk)" }}
            aria-hidden="true"
          >
            06
          </span>
        </div>

        {/* Card grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-[#333333]"
          style={{ border: "1px solid #333333" }}
        >
          {EVENTS.map((ev, i) => (
            <motion.article
              key={ev.title}
              variants={cardVariants}
              className="relative flex flex-col justify-between p-5 md:p-8 cursor-default group overflow-hidden min-h-[auto] md:min-h-[260px] transition-colors duration-500 ease-out bg-[#120F1C] hover:bg-[#00fa9a]"
            >
              {/* Giant Background Number */}
              <div 
                className="absolute top-2 right-4 text-[80px] font-black leading-none transition-colors duration-500 select-none text-white/[0.03] group-hover:text-[#090710]/[0.1]"
                style={{ fontFamily: "var(--font-space-grotesk)", letterSpacing: "-0.05em" }}
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </div>

              {/* Top content */}
              <div className="relative z-10 flex flex-col gap-4">
                {/* Decorative accent line */}
                <div className="w-12 h-[3px] transition-colors duration-500 bg-[#333333] group-hover:bg-[#090710]" />
                
                {/* Title */}
                <h3
                  className="text-xl md:text-2xl font-black leading-[1.15] tracking-tight mt-4 transition-colors duration-500 text-white group-hover:text-[#090710]"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  {ev.title}
                </h3>
              </div>

              {/* Desc */}
              <p
                className="relative z-10 text-[14px] md:text-[15px] leading-[1.6] mt-6 transition-colors duration-500 text-[#A3A3A3] group-hover:text-[#090710]"
                style={{ fontFamily: "var(--font-space-grotesk)", fontWeight: 500 }}
              >
                {ev.desc}
              </p>

            </motion.article>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
