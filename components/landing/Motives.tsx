"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { GlossaryTerm } from "./GlossaryTerm";

const POINTS = [
  {
    title: "Putting Kerala on the Quantum Map",
    body: <>To make God’s Own Country anchor a permanent coordinate as a global quantum hub.</>,
    image: "/images/kerala-map.png",
    imageClass: "w-full h-full object-contain p-2 scale-125",
  },
  {
    title: "National Quantum Mission",
    body: (
      <>
        India set a ₹6,003 Crore quantum goal by 2031 under the{" "}
        <GlossaryTerm id="national-quantum-mission">National Quantum Mission</GlossaryTerm>. We take local talent and
        teach them the exact skills the future needs: quantum code, secure data, and{" "}
        <GlossaryTerm id="quantum-sensors">advanced sensors</GlossaryTerm>.
      </>
    ),
    image: "/images/qtm-national.png",
    imageClass: "w-full h-full object-contain p-2 scale-110",
  },
  {
    title: "Beyond the Textbook",
    body: (
      <>
        Exploring how quantum principles manifest in real-world computing,{" "}
        <GlossaryTerm id="post-quantum-cryptography">post-quantum cryptography</GlossaryTerm>, biological sensing, and secure communication.
      </>
    ),
    image: "/images/qtm-textbook.png",
    imageClass: "w-full h-full object-contain p-2 scale-110 translate-y-6",
  },
  {
    title: "Persistent Mentorship Network",
    body: <>Connecting students, researchers, mentors, and industry in a structured ecosystem that persists well beyond the launch event.</>,
    image: "/images/qtm-mentorship.png?v=3",
    imageClass: "w-full h-full object-contain p-4 scale-110",
  },
];

export default function Motives() {
  const targetRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);

  // Track window scroll progress relative to the entire Motives section
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  // Calculate active index dynamically from scroll progress
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const part = 1 / POINTS.length;
    let index = Math.floor(latest / part);
    if (index >= POINTS.length) index = POINTS.length - 1;
    if (index < 0) index = 0;

    if (index !== activeCard) {
      setActiveCard(index);
    }
  });

  // Vertical offsets for centering the active card in the right column
  const containerHeight = 380;
  const cardHeight = 160;
  const centerYOffset = containerHeight / 2 - cardHeight / 2;
  const yOffset = centerYOffset - activeCard * cardHeight;

  return (
    <section
      ref={targetRef}
      id="why"
      aria-labelledby="qtm-motives-heading"
      className="relative h-auto md:h-[400vh]"
      style={{ backgroundColor: "#090710", borderTop: "1px solid #333333" }}
    >
      {/* MOBILE LAYOUT (No sticky scroll trap) */}
      <div className="flex md:hidden flex-col px-6 py-24 max-w-[1100px] mx-auto w-full">
        <div className="mb-12">
          <p
            className="text-[11px] font-black uppercase tracking-[0.25em] mb-2"
            style={{ color: "#FFFFFF", fontFamily: "var(--font-space-grotesk)" }}
          >
            — 02 / Mission
          </p>
          <h2
            className="leading-[1.0] tracking-[-0.03em]"
            style={{
              fontFamily: "var(--font-space-grotesk)",
              fontSize: "clamp(2rem, 5vw, 48px)",
              fontWeight: 900,
              color: "#FFFFFF",
            }}
          >
            Why Quantum Tech <span style={{ color: "#7B2FBE" }}>Matrix?</span>
          </h2>
        </div>

        <div className="flex flex-col gap-12 w-full">
          {POINTS.map((pt, i) => (
            <div key={i} className="flex flex-col gap-6">
              <div className="relative w-full aspect-video bg-[#120F1C] border border-[#333333] border-t-[3px] border-t-[#00fa9a] p-2 flex items-center justify-center overflow-hidden shadow-lg shadow-black/40">
                <ImageWithFallback key={pt.image} src={pt.image} alt={pt.title} index={i} imageClass={pt.imageClass} />
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-4">
                  <span
                    className="text-[32px] font-black leading-none text-[#00fa9a]"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3
                    className="text-[16px] font-black uppercase tracking-tight text-white pt-1"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {pt.title}
                  </h3>
                </div>
                <p
                  className="text-[14px] leading-[1.65] text-[#A3A3A3]"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  {pt.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DESKTOP LAYOUT (Sticky) */}
      <div className="hidden md:flex sticky top-0 h-screen flex-col justify-center overflow-hidden px-8">

        {/* Header */}
        <div className="max-w-[1100px] mx-auto w-full mb-8">
          <div>
            <p
              className="text-[11px] font-black uppercase tracking-[0.25em] mb-2"
              style={{ color: "#FFFFFF", fontFamily: "var(--font-space-grotesk)" }}
            >
              — 02 / Mission
            </p>
            <h2
              id="qtm-motives-heading"
              className="leading-[1.0] tracking-[-0.03em]"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                fontSize: "clamp(2rem, 5vw, 48px)",
                fontWeight: 900,
                color: "#FFFFFF",
              }}
            >
              Why Quantum Tech <span style={{ color: "#7B2FBE" }}>Matrix?</span>
            </h2>
          </div>
        </div>

        {/* Dynamic Sticky Grid Layout */}
        <div className="w-full max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center min-h-0 py-4">

          {/* Left Column: Sticky Image Panel */}
          <div className="hidden md:flex relative w-full aspect-[4/3] max-w-[480px] bg-[#120F1C] border border-[#333333] border-t-[3px] border-t-[#00fa9a] p-2 items-center justify-center overflow-hidden shadow-lg shadow-black/40 justify-self-center">
            {POINTS.map((pt, i) => {
              const isActive = i === activeCard;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    scale: isActive ? 1 : 0.95,
                    pointerEvents: isActive ? "auto" : "none",
                  }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-2 flex flex-col items-center justify-center"
                >
                  <ImageWithFallback key={pt.image} src={pt.image} alt={pt.title} index={i} imageClass={pt.imageClass} />
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Scroll-Linked Text List */}
          <div
            style={{ height: `${containerHeight}px` }}
            className="relative overflow-hidden w-full flex flex-col justify-start max-w-[500px] justify-self-center"
          >
            {/* Fade Gradients for modern look */}
            <div className="absolute top-0 left-0 w-full h-12 bg-gradient-to-b from-[#090710] to-transparent z-10 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-[#090710] to-transparent z-10 pointer-events-none" />

            <motion.div
              animate={{ y: yOffset }}
              transition={{ type: "spring", stiffness: 100, damping: 18 }}
              className="flex flex-col w-full"
            >
              {POINTS.map((pt, i) => {
                const isActive = i === activeCard;
                return (
                  <motion.div
                    key={i}
                    style={{ height: `${cardHeight - 20}px` }} // 140px card height + 20px padding/margin
                    animate={{
                      opacity: isActive ? 1 : 0.15,
                      scale: isActive ? 1.01 : 0.98,
                    }}
                    className={`flex gap-5 p-6 border transition-all duration-300 cursor-default mb-5 flex-shrink-0 select-none ${isActive
                      ? "bg-[#120F1C] border-[#00fa9a] shadow-[0_0_25px_rgba(0,250,154,0.15)]"
                      : "bg-transparent border-[#333333]"
                      }`}
                  >
                    {/* Step Number */}
                    <span
                      className="text-[32px] md:text-[38px] font-black leading-none flex-shrink-0 select-none transition-colors duration-300"
                      style={{
                        fontFamily: "var(--font-space-grotesk)",
                        color: isActive ? "#00fa9a" : "#444444",
                        lineHeight: 0.9,
                      }}
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    {/* Content */}
                    <div className="pt-1 flex flex-col gap-1.5 overflow-hidden">
                      <h3
                        className="text-[14px] md:text-[16px] font-black uppercase tracking-tight text-white"
                        style={{ fontFamily: "var(--font-space-grotesk)" }}
                      >
                        {pt.title}
                      </h3>
                      <p
                        className="text-[12px] md:text-[13px] leading-[1.6] line-clamp-3 md:line-clamp-none text-[#A3A3A3]"
                        style={{ fontFamily: "var(--font-space-grotesk)" }}
                      >
                        {pt.body}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

        </div>

        {/* Scroll Progress indicator bar */}
        <div className="w-full max-w-[1100px] mx-auto mt-6 flex items-center justify-between gap-4">
          <div className="flex-1 h-[2px] bg-[#333333] relative">
            <motion.div
              style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
              className="absolute inset-0 bg-gradient-to-r from-[#7B2FBE] to-[#00fa9a]"
            />
          </div>
          <span
            className="text-[9px] font-bold uppercase tracking-[0.2em] select-none text-[#A3A3A3]"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Scroll to Navigate Mission
          </span>
        </div>

      </div>
    </section>
  );
}

/* Helper Component: Image loader with sci-fi grid fallback */
function ImageWithFallback({ src, alt, index, imageClass }: { src: string; alt: string; index: number; imageClass?: string }) {
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete) {
      setLoading(false);
    }
  }, []);

  if (error) {
    return <TechFallback index={index} title={alt} />;
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#120F1C]">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#120F1C] z-10">
          <div className="w-8 h-8 border-2 border-t-[#00fa9a] border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" />
        </div>
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={`transition-opacity duration-500 ${
          imageClass || (src.endsWith('.png') ? 'w-full h-full object-contain p-2 scale-125' : 'w-full h-full object-cover')
        } ${loading ? 'opacity-0' : 'opacity-100'}`}
        onLoad={() => setLoading(false)}
        onError={() => {
          setError(true);
          setLoading(false);
        }}
      />
    </div>
  );
}

/* Sci-fi HUD / Quantum Console Fallback styling */
function TechFallback({ index, title }: { index: number; title: string }) {
  return (
    <div className="w-full h-full relative bg-[#0d0a16] flex flex-col items-center justify-center p-6 select-none overflow-hidden">
      {/* Status LED */}
      <div className="absolute top-4 right-4 flex items-center gap-1.5 z-10">
        <span className="w-1.5 h-1.5 rounded-full bg-[#00fa9a] animate-pulse shadow-[0_0_6px_#00fa9a]" />
        <span className="text-[7.5px] tracking-[0.15em] text-[#00fa9a] font-mono font-bold">ONLINE</span>
      </div>

      {/* Mesh/Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #7B2FBE 1px, transparent 1px),
            linear-gradient(to bottom, #7B2FBE 1px, transparent 1px)
          `,
          backgroundSize: "24px 24px",
        }}
      />

      {/* Glowing radial core */}
      <div className="absolute w-[180px] h-[180px] rounded-full bg-[#7B2FBE] opacity-10 blur-[50px]" />

      {/* Orbit/Circle SVG animation */}
      <div className="relative w-36 h-36 flex items-center justify-center mb-5 z-10">
        <svg className="absolute inset-0 w-full h-full transform -rotate-90">
          <circle
            cx="72"
            cy="72"
            r="62"
            className="stroke-[#221e33] fill-none"
            strokeWidth="1"
          />
          {/* Animated dashing ring */}
          <motion.circle
            cx="72"
            cy="72"
            r="62"
            className="stroke-[#7B2FBE] fill-none"
            strokeWidth="1.5"
            strokeDasharray="90 180"
            animate={{
              strokeDashoffset: [0, 540],
            }}
            transition={{
              repeat: Infinity,
              duration: 10,
              ease: "linear",
            }}
          />
          {/* Outer dotted ring (Green accent) */}
          <circle
            cx="72"
            cy="72"
            r="68"
            className="stroke-[#00fa9a] opacity-30 fill-none"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        </svg>

        {/* Step Number */}
        <div className="flex flex-col items-center justify-center">
          <span
            className="text-[40px] font-black leading-none text-white tracking-tighter"
            style={{
              fontFamily: "var(--font-space-grotesk)",
              textShadow: "0 0 12px rgba(123, 47, 190, 0.4)",
            }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className="text-[8px] font-bold tracking-[0.25em] text-[#00fa9a] mt-1"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            SYS NODE
          </span>
        </div>
      </div>

      {/* Text/Metadata overlay */}
      <div className="relative z-10 text-center max-w-[280px]">
        <div
          className="text-[12px] font-black uppercase tracking-wider text-white truncate mb-1"
          style={{
            fontFamily: "var(--font-space-grotesk)",
          }}
        >
          {title}
        </div>
        <div className="text-[8px] tracking-[0.15em] text-[#666666] font-mono">
          MATRIX.LOC_0{index + 1} {"//"} <span className="text-[#00fa9a]">Q_INIT_OK</span>
        </div>
      </div>

      {/* Decorative corners */}
      <div className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-[#7B2FBE]/40" />
      <div className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-[#7B2FBE]/40" />
      <div className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-[#7B2FBE]/40" />
      <div className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-[#7B2FBE]/40" />
    </div>
  );
}
