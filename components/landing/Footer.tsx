"use client";

import Link from "next/link";
import { BorderBeam } from "@/registry/magicui/border-beam";

const PARTNERS_DATA: { id: string; name: string; role: string; description: string; isPlatinum?: boolean; isGold?: boolean; isSilver?: boolean; image?: string; bgBlack?: boolean; bgWhite?: boolean; imageClassName?: string; url?: string }[] = [
  { id: "p1", name: "ALTOS", role: "Platinum Sponsor", description: "An Acer Group Company.", isPlatinum: true, image: "/images/altos.png", bgBlack: true, url: "https://www.altoscomputing.com/en-IN" },
  { id: "p2", name: "ChatQLM", role: "Gold Sponsor", description: "Driving the future of deep tech and computational boundaries.", isGold: true, image: "/images/chatqlm.png", bgWhite: true, url: "https://www.chatqlm.com/" },
  { id: "p3", name: "nanoStuffs", role: "Gold Sponsor", description: "Lets Grow Together!", isGold: true, image: "/images/nanostuffs.png", bgBlack: true, imageClassName: "scale-125 origin-left", url: "https://www.nanostuffs.com/" },
  { id: "p4", name: "ebiz", role: "Silver Sponsor", description: "Emerging Technologies", isSilver: true, image: "/images/ebiz.png", bgWhite: true, imageClassName: "scale-150 translate-x-3" },
];

const FOOTER_LINKS = [
  { href: "#about", label: "About" },
  { href: "#why", label: "Mission" },
  { href: "#guests", label: "Guests" },
  { href: "#schedule", label: "Agenda" },
  { href: "/privacy", label: "Privacy Policy" },
];


export default function Footer({ hidePartners = false }: { hidePartners?: boolean }) {
  const row1Items = PARTNERS_DATA.filter((_, idx) => idx % 2 === 0);
  const row2Items = PARTNERS_DATA.filter((_, idx) => idx % 2 !== 0);

  // Repeat items to fill marquee width without visual gaps
  const row1 = [...row1Items, ...row1Items, ...row1Items, ...row1Items];
  const row2 = [...row2Items, ...row2Items, ...row2Items, ...row2Items];

  return (
    <footer
      aria-label="Quantum Tech Matrix footer"
      className="relative animate-fade-up"
      style={{ backgroundColor: "#090710", borderTop: "1px solid #333333" }}
    >
      {/* Partners */}
      {!hidePartners && (
        <section
          aria-labelledby="qtm-partners-heading"
          className="py-16 md:py-24 border-b border-[#333333] overflow-hidden"
        >
          <div className="max-w-[1100px] mx-auto px-6 md:px-8 mb-12">
            <p
              className="text-[11px] font-black uppercase tracking-[0.25em] mb-2"
              style={{ color: "#FFFFFF", fontFamily: "var(--font-space-grotesk)" }}
            >
              — 06 / Partners
            </p>
            <h2
              id="qtm-partners-heading"
              className="text-[32px] md:text-[42px] font-black tracking-[-0.02em] text-white uppercase"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Our <span style={{ color: "#7B2FBE" }}>Partners</span>
            </h2>
          </div>

          {/* Dynamic Infinite Marquees */}
          <div className="marquee-container flex flex-col gap-5 relative w-full select-none">
            {/* Row 1: Leftward moving track */}
            <div className="flex overflow-hidden w-full relative">
              {/* Soft gradient masks for seamless sides */}
              <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#090710] to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#090710] to-transparent z-10 pointer-events-none" />

              <div className="flex animate-marquee gap-5 whitespace-nowrap min-w-full pr-5">
                {row1.map((p, i) => (
                  <a
                    key={`${p.id}-r1-${i}`}
                    href={p.url || "#"}
                    target={p.url ? "_blank" : undefined}
                    rel={p.url ? "noopener noreferrer" : undefined}
                    className={`w-[260px] h-[130px] shrink-0 border transition-all duration-500 rounded-md p-4 flex flex-col justify-between group relative overflow-hidden block ${p.url ? 'cursor-pointer' : 'cursor-default'} ${p.bgWhite ? "bg-white border-[#e5e5e5]" : p.bgBlack ? "bg-black border-[#222222]" : "backdrop-blur-md bg-[#120F1C]/75 border-[#222222]"} ${p.isPlatinum
                        ? "hover:border-[#ffffff]/50 hover:bg-[#0f172a] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
                        : p.isGold
                          ? "hover:border-[#FFD700]/50 hover:bg-[#1A1600] hover:shadow-[0_0_20px_rgba(255,215,0,0.3)]"
                          : p.isSilver
                            ? "hover:border-[#C0C0C0]/50 hover:bg-[#1A1A1A] hover:shadow-[0_0_20px_rgba(192,192,192,0.3)]"
                            : "hover:border-[#7B2FBE]/50 hover:bg-[#151224] hover:shadow-[0_0_20px_rgba(123,47,190,0.2)]"
                      }`}
                  >
                    <BorderBeam
                      size={p.isPlatinum ? 120 : 80}
                      duration={p.isPlatinum ? 3 : 4.5}
                      delay={i * 0.4}
                      colorFrom={p.isPlatinum ? "#ffffff" : p.isGold ? "#FFD700" : p.isSilver ? "#C0C0C0" : "#7B2FBE"}
                      colorTo={p.isPlatinum ? "#94a3b8" : p.isGold ? "#FFA500" : p.isSilver ? "#808080" : "#00fa9a"}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    {/* Top: Badge */}
                    <div className="flex items-center justify-end opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-1 h-1 rounded-full ${p.bgWhite ? (p.isPlatinum ? "bg-[#64748B]" : p.isGold ? "bg-[#B8860B]" : p.isSilver ? "bg-[#737373]" : "bg-[#737373]") : (p.isPlatinum ? "bg-[#ffffff]" : p.isGold ? "bg-[#FFD700]" : p.isSilver ? "bg-[#C0C0C0]" : "bg-[#888888]")}`} />
                        <span className={`text-[9px] font-bold uppercase tracking-[0.15em] ${p.bgWhite ? (p.isPlatinum ? "text-[#64748B]" : p.isGold ? "text-[#B8860B]" : p.isSilver ? "text-[#737373]" : "text-[#737373]") : (p.isPlatinum ? "text-[#E2E8F0]" : p.isGold ? "text-[#FFD700]" : p.isSilver ? "text-[#C0C0C0]" : "text-[#A3A3A3]")}`}>
                          {p.role}
                        </span>
                      </div>
                    </div>

                    {/* Bottom: Name & Info */}
                    <div className="flex flex-col gap-1 mt-auto relative z-10">
                      {p.image ? (
                        <div className="w-full h-[60px] flex items-end">
                          <img src={p.image} alt={p.name} className={`max-h-full max-w-[95%] object-contain filter group-hover:brightness-125 transition-all duration-300 ${p.imageClassName || ""}`} />
                        </div>
                      ) : (
                        <>
                          <h3 className={`text-[13px] font-black uppercase tracking-[0.05em] text-white transition-colors duration-300 ${p.isGold ? "group-hover:text-[#FFD700]" : p.isSilver ? "group-hover:text-[#C0C0C0]" : "group-hover:text-[#00fa9a]"
                            }`}>
                            {p.name}
                          </h3>
                          <p className="text-[9.5px] leading-[130%] text-[#888888] group-hover:text-[#A3A3A3] transition-colors duration-300 line-clamp-2 whitespace-normal">
                            {p.description}
                          </p>
                        </>
                      )}
                    </div>
                    {/* Platinum Sparkle Effect */}
                    {p.isPlatinum && (
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[100px] bg-[#ffffff]/15 blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                    )}
                    {/* Gold Sparkle Effect */}
                    {p.isGold && (
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[100px] bg-[#FFD700]/10 blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                    )}
                    {/* Silver Sparkle Effect */}
                    {p.isSilver && (
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[100px] bg-[#C0C0C0]/10 blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                    )}
                  </a>
                ))}
              </div>
            </div>

            {/* Row 2: Rightward moving track */}
            <div className="flex overflow-hidden w-full relative">
              {/* Soft gradient masks for seamless sides */}
              <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#090710] to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#090710] to-transparent z-10 pointer-events-none" />

              <div className="flex animate-marquee-reverse gap-5 whitespace-nowrap min-w-full pr-5">
                {row2.map((p, i) => (
                  <a
                    key={`${p.id}-r2-${i}`}
                    href={p.url || "#"}
                    target={p.url ? "_blank" : undefined}
                    rel={p.url ? "noopener noreferrer" : undefined}
                    className={`w-[260px] h-[130px] shrink-0 border transition-all duration-500 rounded-md p-4 flex flex-col justify-between group relative overflow-hidden block ${p.url ? 'cursor-pointer' : 'cursor-default'} ${p.bgWhite ? "bg-white border-[#e5e5e5]" : p.bgBlack ? "bg-black border-[#222222]" : "backdrop-blur-md bg-[#120F1C]/75 border-[#222222]"} ${p.isPlatinum
                        ? "hover:border-[#ffffff]/50 hover:bg-[#0f172a] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
                        : p.isGold
                          ? "hover:border-[#FFD700]/50 hover:bg-[#1A1600] hover:shadow-[0_0_20px_rgba(255,215,0,0.3)]"
                          : p.isSilver
                            ? "hover:border-[#C0C0C0]/50 hover:bg-[#1A1A1A] hover:shadow-[0_0_20px_rgba(192,192,192,0.3)]"
                            : "hover:border-[#7B2FBE]/50 hover:bg-[#151224] hover:shadow-[0_0_20px_rgba(123,47,190,0.2)]"
                      }`}
                  >
                    <BorderBeam
                      size={p.isPlatinum ? 120 : 80}
                      duration={p.isPlatinum ? 3 : 4.5}
                      delay={i * 0.4}
                      colorFrom={p.isPlatinum ? "#ffffff" : p.isGold ? "#FFD700" : p.isSilver ? "#C0C0C0" : "#00fa9a"}
                      colorTo={p.isPlatinum ? "#94a3b8" : p.isGold ? "#FFA500" : p.isSilver ? "#808080" : "#7B2FBE"}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    {/* Top: Badge */}
                    <div className="flex items-center justify-end opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-1 h-1 rounded-full ${p.bgWhite ? (p.isPlatinum ? "bg-[#64748B]" : p.isGold ? "bg-[#B8860B]" : p.isSilver ? "bg-[#737373]" : "bg-[#737373]") : (p.isPlatinum ? "bg-[#ffffff]" : p.isGold ? "bg-[#FFD700]" : p.isSilver ? "bg-[#C0C0C0]" : "bg-[#888888]")}`} />
                        <span className={`text-[9px] font-bold uppercase tracking-[0.15em] ${p.bgWhite ? (p.isPlatinum ? "text-[#64748B]" : p.isGold ? "text-[#B8860B]" : p.isSilver ? "text-[#737373]" : "text-[#737373]") : (p.isPlatinum ? "text-[#E2E8F0]" : p.isGold ? "text-[#FFD700]" : p.isSilver ? "text-[#C0C0C0]" : "text-[#A3A3A3]")}`}>
                          {p.role}
                        </span>
                      </div>
                    </div>

                    {/* Bottom: Name & Info */}
                    <div className="flex flex-col gap-1 mt-auto relative z-10">
                      {p.image ? (
                        <div className="w-full h-[60px] flex items-end">
                          <img src={p.image} alt={p.name} className={`max-h-full max-w-[95%] object-contain filter group-hover:brightness-125 transition-all duration-300 ${p.imageClassName || ""}`} />
                        </div>
                      ) : (
                        <>
                          <h3 className={`text-[13px] font-black uppercase tracking-[0.05em] text-white transition-colors duration-300 ${p.isGold ? "group-hover:text-[#FFD700]" : p.isSilver ? "group-hover:text-[#C0C0C0]" : "group-hover:text-[#00fa9a]"
                            }`}>
                            {p.name}
                          </h3>
                          <p className="text-[9.5px] leading-[130%] text-[#888888] group-hover:text-[#A3A3A3] transition-colors duration-300 line-clamp-2 whitespace-normal">
                            {p.description}
                          </p>
                        </>
                      )}
                    </div>
                    {/* Platinum Sparkle Effect */}
                    {p.isPlatinum && (
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[100px] bg-[#ffffff]/15 blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                    )}
                    {/* Gold Sparkle Effect */}
                    {p.isGold && (
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[100px] bg-[#FFD700]/10 blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                    )}
                    {/* Silver Sparkle Effect */}
                    {p.isSilver && (
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[100px] bg-[#C0C0C0]/10 blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="max-w-[1100px] mx-auto px-6 md:px-8 mt-8">
            <p
              className="text-[13px]"
              style={{ color: "#A3A3A3", fontFamily: "var(--font-space-grotesk)" }}
            >
              Interested in sponsoring?{" "}
              <span className="font-bold" style={{ color: "#00fa9a" }}>
                CONTACT US
              </span>
            </p>
          </div>
        </section>
      )}

      {/* Thick divider */}
      <div style={{ height: "1px", backgroundColor: "#333333" }} />

      {/* Oversized wordmark + links */}
      <div className="px-6 md:px-8 py-16 max-w-[1100px] mx-auto flex flex-col gap-10">

        {/* Massive wordmark — ghost stroke + outlined logo */}
        <div className="flex flex-row items-center justify-between gap-4 md:gap-10">
          <div
            className="font-black select-none leading-none tracking-[-0.04em] overflow-hidden"
            style={{
              fontFamily: "var(--font-space-grotesk)",
              fontSize: "clamp(2rem, 8vw, 88px)",
              color: "transparent",
              WebkitTextStroke: "1px #333333",
            }}
            aria-label="Quantum Tech Matrix"
          >
            QUANTUM<br />TECH MATRIX
          </div>

          <div className="w-48 h-48 md:w-72 md:h-72 flex-shrink-0 translate-y-5 md:translate-y-10">
            <img
              src="/images/logo_only.png"
              alt="Quantum Tech Matrix Logo"
              className="w-full h-full object-contain opacity-80"
              style={{ filter: "url(#outline)" }}
            />
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-4">
            <p
              className="text-[12px] uppercase tracking-[0.15em]"
              style={{ color: "#A3A3A3", fontFamily: "var(--font-space-grotesk)" }}
            >
              Organized by{" "}
              <a
                href="https://mulearn.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-black hover:underline transition-all"
                style={{ color: "#00fa9a" }}
              >
                MuLearn
              </a>{" "}
              · Quantum Technologies IG
            </p>

            <div
              className="text-[11px] uppercase tracking-[0.12em] flex flex-col sm:flex-row gap-2 sm:gap-4"
              style={{ color: "#A3A3A3", fontFamily: "var(--font-space-grotesk)" }}
            >
              <span className="font-black">Contact:</span>
              <a
                href="https://wa.me/918921915789"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors flex items-center gap-1"
              >
                Adharvlal <span style={{ color: "#7B2FBE" }}>+91 89219 15789</span>
              </a>
              <span className="hidden sm:inline text-[#333333]">|</span>
              <a
                href="https://wa.me/917510630753"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors flex items-center gap-1"
              >
                Akhila Sunesh <span style={{ color: "#7B2FBE" }}>+91 75106 30753</span>
              </a>
            </div>
          </div>

          {/* Footer nav */}
          <nav aria-label="Footer links">
            <ul className="flex flex-wrap gap-0">
              {FOOTER_LINKS.map((l, i) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="block px-4 py-2 text-[11px] font-black uppercase tracking-[0.12em] hover:text-[#FFFFFF] hover:bg-[#120F1C] transition-colors focus-visible:outline-none"
                    style={{
                      color: "#A3A3A3",
                      fontFamily: "var(--font-space-grotesk)",
                      borderLeft: i > 0 ? "1px solid #333333" : "none",
                    }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Copyright */}
        <div
          className="flex items-center justify-between pt-4"
          style={{ borderTop: "1px solid #333333" }}
        >
          <p
            className="text-[11px]"
            style={{ color: "#A3A3A3", fontFamily: "var(--font-space-grotesk)" }}
          >
            © {new Date().getFullYear()} MuLearn Quantum Technologies IG · All rights reserved
          </p>
          <div className="flex gap-2">
            <span className="w-2 h-2 bg-[#00fa9a]" aria-hidden="true" />
          </div>
        </div>

      </div>
      {/* SVG filter for outlining transparent PNG */}
      <svg className="absolute w-0 h-0 pointer-events-none" style={{ position: "absolute", width: 0, height: 0 }}>
        <defs>
          <filter id="outline">
            <feMorphology in="SourceAlpha" result="DILATED" operator="dilate" radius="1" />
            <feComposite in="DILATED" in2="SourceAlpha" operator="out" result="OUTLINE" />
            <feFlood floodColor="#333333" result="COLOR" />
            <feComposite in="COLOR" in2="OUTLINE" operator="in" />
          </filter>
        </defs>
      </svg>
    </footer>
  );
}
