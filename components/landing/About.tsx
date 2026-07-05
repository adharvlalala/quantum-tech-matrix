"use client";

import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { GlossaryTerm } from "./GlossaryTerm";

type Stat = 
  | { type: "number"; value: number; label: string }
  | { type: "text"; prefix: string; highlight: string; label: string };

const STATS: Stat[] = [
  { type: "number", value: 75, label: "Participants" },
  { type: "number", value: 3, label: "Speakers" },
  { type: "number", value: 1, label: "Full Day" },
  { type: "text", prefix: "Kerala's ", highlight: "1st", label: "Quantum IG Launch" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

// Spring cascade variants for the stat chips
const statContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const statItemVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 260, damping: 18 },
  },
};

function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView && ref.current) {
      const controls = animate(0, value, {
        duration: 2,
        ease: "easeOut",
        onUpdate(v) {
          if (ref.current) {
            ref.current.textContent = Math.round(v).toString();
          }
        },
      });
      return () => controls.stop();
    }
  }, [value, inView]);

  return <span ref={ref}>0</span>;
}

export default function About() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined") {
      const raf = requestAnimationFrame(() => {
        setIsMobile(window.matchMedia("(pointer: coarse)").matches);
      });
      return () => cancelAnimationFrame(raf);
    }
  }, []);
  return (
    <section
      id="about"
      aria-labelledby="qtm-about-heading"
      className="relative py-16 md:py-24 lg:py-32 px-6 md:px-8"
      style={{ backgroundColor: "#090710", borderTop: "1px solid #333333" }}
    >
      <div className="max-w-[1100px] mx-auto">

        {/* Section index + heading row */}
        <div className="flex items-start gap-8 mb-12">
          {/* Large section number — stark muted gray watermark */}
          <div
            className="hidden md:flex flex-col items-center pt-2"
            aria-hidden="true"
          >
            <span
              className="text-[64px] font-black leading-none"
              style={{ color: "#444444", fontFamily: "var(--font-space-grotesk)", lineHeight: 1 }}
            >
              01
            </span>
            <div className="w-[1px] h-12 bg-[#333333] mt-2" />
          </div>

          <div className="flex-1">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4 }}
              className="text-[11px] font-black uppercase tracking-[0.25em] mb-3"
              style={{ color: "#FFFFFF", fontFamily: "var(--font-space-grotesk)" }}
            >
              — About
            </motion.p>

            <motion.h2
              id="qtm-about-heading"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="leading-[1.0] tracking-[-0.03em] mb-8"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                fontSize: "clamp(2rem, 5vw, 56px)",
                fontWeight: 900,
                color: "#FFFFFF",
              }}
            >
              About Quantum<br />Tech <span style={{ color: "#7B2FBE" }}>Matrix</span>
            </motion.h2>

            {/* Body */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mb-14 max-w-2xl space-y-4"
              style={{ borderLeft: "1px solid #333333", paddingLeft: "1.25rem" }}
            >
              <p
                className="text-[16px] leading-[1.75]"
                style={{ color: "#A3A3A3", fontFamily: "var(--font-space-grotesk)" }}
              >
                Quantum Tech Matrix is the landmark launch event of the{" "}
                <span style={{ color: "#FFFFFF", fontWeight: 700 }}>
                  MuLearn Quantum Technologies{" "}
                  <GlossaryTerm id="interest-group">Interest Group (IG)</GlossaryTerm>
                </span>{" "}
                — the first of its kind in Kerala. Bringing together students, researchers,
                faculty, and industry leaders under one roof.
              </p>
              <p
                className="text-[16px] leading-[1.75]"
                style={{ color: "#A3A3A3", fontFamily: "var(--font-space-grotesk)" }}
              >
                From keynote sessions and live lab demonstrations to networking and the
                official unveiling of{" "}<GlossaryTerm id="qwiki">QWiki</GlossaryTerm>{" "}— this is where theory meets action.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Event Logo with Smooth High-Tech Glitch */}
          <motion.div
            className="hidden lg:flex flex-col items-center justify-center pl-8 pt-4"
            initial={{ opacity: 0, filter: "blur(10px)", scale: 0.95, x: 20 }}
            whileInView={{
              opacity: [0, 1, 0.2, 1, 0.7, 1],
              scale: [0.95, 1.02, 0.98, 1.01, 0.99, 1],
              filter: [
                "blur(10px) brightness(2)",
                "blur(0px) brightness(1)",
                "blur(4px) brightness(1.5)",
                "blur(0px) brightness(1)",
                "blur(1px) brightness(1.2)",
                "blur(0px) brightness(1)"
              ],
              x: [20, -5, 5, -2, 2, 0],
              y: [0, 5, -5, 2, -2, 0]
            }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: "easeOut", times: [0, 0.15, 0.3, 0.5, 0.7, 1] }}
          >
            <img 
              src="/images/qtm-logo.png" 
              alt="Quantum Tech Matrix Logo" 
              className="w-full max-w-[280px] h-auto object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            />
          </motion.div>
        </div>

        {/* Stat chips — spring cascade: each chip bounces in staggered left-to-right */}
        <motion.div
          variants={statContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={statItemVariants}
              whileHover={isMobile ? undefined : { scale: 1.02, borderColor: "#7B2FBE", boxShadow: "0 0 20px rgba(123, 47, 190, 0.3)" }}
              className="group relative flex flex-col gap-2 justify-center p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden cursor-default"
            >
              {/* Inner Glow */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#7B2FBE] opacity-20 blur-3xl rounded-full" />
              
              <div className="relative z-10 flex flex-col gap-2">
                {stat.type === "number" ? (
                  <span className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-500 font-[family-name:var(--font-space-grotesk)]">
                    <AnimatedNumber value={stat.value} />
                  </span>
                ) : (
                  <div className="text-4xl md:text-5xl font-bold leading-tight flex flex-wrap items-baseline gap-2 font-[family-name:var(--font-space-grotesk)]">
                    <span className="bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-500">
                      {stat.prefix}
                    </span>
                    <motion.span
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                      className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-[#00fa9a] to-emerald-300"
                    >
                      {stat.highlight}
                    </motion.span>
                  </div>
                )}
                <span className="text-xs tracking-widest text-gray-400 mt-2 uppercase font-[family-name:var(--font-space-grotesk)]">
                  {stat.label}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
