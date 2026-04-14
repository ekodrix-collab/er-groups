"use client";
import Link from "next/link";
import Image from "next/image";
import { DIVISIONS, OFFICES } from "@/lib/data";
import { StaggerReveal } from "@/components/animations/StaggerReveal";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { ParallaxSection } from "@/components/animations/ParallaxSection";
import { ScrollVelocityText } from "@/components/animations/ScrollVelocityText";

export default function Footer() {
  const companyLinks = ["Our Story", "Leadership", "Awards", "Sustainability", "Careers", "Media Profile", "Contact Us"];

  return (
    <footer className="relative w-full bg-brand-bg border-t border-brand-gold/15 overflow-hidden">
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="bg-architect-grid w-full h-full" />
      </div>

      {/* ✦ Golden Glow Velocity Strip ✦ */}
      <div className="relative py-8 md:py-14 border-b border-brand-gold/10">
        {/* Gold glow backdrop */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-gold/[0.03] to-transparent pointer-events-none" />
        
        <ScrollVelocityText
          text="CONSTRUCTION · HEALTHCARE · EDUCATION · REAL ESTATE · OIL & GAS · CSR"
          className="font-heading text-[32px] sm:text-[48px] md:text-[80px] lg:text-[100px] text-brand-gold/20 select-none uppercase tracking-[0.1em] md:tracking-[0.15em] golden-glow-text"
          baseSpeed={25}
          direction={1}
        />
      </div>

      {/* Top Section */}
      <div className="relative z-10 w-full px-6 md:px-16 pt-16 md:pt-[40px] pb-12 md:pb-[60px] max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12 lg:gap-8">
        {/* Col 1: Brand */}
        <RevealOnScroll variant="fadeUp">
          <div className="flex flex-col max-w-full md:max-w-[320px]">
            <div className="flex items-center gap-4 lg:gap-6 mb-6 md:mb-8">
              {/* Logo with Preloader Filter */}
              <div className="relative w-10 h-10 md:w-12 md:h-12">
                <Image 
                  src="/logo.png" 
                  alt="ER Groups" 
                  fill 
                  sizes="48px"
                  className="object-contain filter brightness-200 contrast-125" 
                />
              </div>

              {/* Matching Vertical Divider */}
              <div className="h-8 md:h-10 w-[1px] bg-brand-gold/30" />

              {/* Branding Text */}
              <div className="flex flex-col leading-none">
                <div className="font-heading text-xl md:text-2xl text-white font-bold tracking-[0.1em] uppercase">
                  ER Groups
                </div>
                <div className="font-body text-[7px] md:text-[8px] tracking-[0.4em] text-brand-gold uppercase mt-1.5 md:mt-2 font-bold opacity-60">
                  Legacy Since 1970
                </div>
              </div>
            </div>
            
            <div className="font-body text-[13px] text-white/30 leading-[1.6] mb-8 font-light">
              A premier global conglomerate dedicated to bridging innovation and structural longevity across all core operating divisions.
            </div>
            <div className="flex space-x-3">
              {["f", "t", "in", "yt", "ig"].map((ico) => (
                <div key={ico} className="w-[36px] h-[36px] border border-white/12 flex items-center justify-center text-white/50 text-[12px] uppercase font-body cursor-pointer hover:border-brand-gold hover:text-brand-gold hover:bg-brand-gold/[0.08] transition-colors font-bold">
                  {ico}
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>

        {/* Col 2: Business Divisions */}
        <div className="flex flex-col">
          <div className="font-body text-[9px] tracking-[4px] text-white/30 uppercase mb-[24px] font-semibold">Business Divisions</div>
          <StaggerReveal stagger={0.06} variant="fadeUp" className="flex flex-col gap-3">
            {DIVISIONS.map((div) => (
              <Link key={div.id} href="#" className="group flex items-center font-body text-[13px] text-white/45 hover:text-white/90 transition-colors duration-200 font-light">
                <span className="text-brand-gold/0 scale-0 group-hover:scale-100 group-hover:text-brand-gold/90 transition-all duration-200 mr-1.5 -ml-4 group-hover:ml-0">→</span>
                {div.title}
              </Link>
            ))}
          </StaggerReveal>
        </div>

        {/* Col 3: Global Offices */}
        <div className="flex flex-col">
          <div className="font-body text-[9px] tracking-[4px] text-white/30 uppercase mb-[24px] font-semibold">Global Offices</div>
          <StaggerReveal stagger={0.06} variant="fadeUp" className="flex flex-col gap-3">
            {OFFICES.map((city, i) => (
              <Link key={i} href="#" className="group flex items-center font-body text-[13px] text-white/45 hover:text-white/90 transition-colors duration-200 font-light">
                <span className="text-brand-gold/0 scale-0 group-hover:scale-100 group-hover:text-brand-gold/90 transition-all duration-200 mr-1.5 -ml-4 group-hover:ml-0">→</span>
                {city}
              </Link>
            ))}
          </StaggerReveal>
        </div>

        {/* Col 4: Company */}
        <div className="flex flex-col">
          <div className="font-body text-[9px] tracking-[4px] text-white/30 uppercase mb-[24px] font-semibold">Company</div>
          <StaggerReveal stagger={0.06} variant="fadeUp" className="flex flex-col gap-3">
            {companyLinks.map((link, i) => (
              <Link key={i} href="#" className="group flex items-center font-body text-[13px] text-white/45 hover:text-white/90 transition-colors duration-200 font-light">
                <span className="text-brand-gold/0 scale-0 group-hover:scale-100 group-hover:text-brand-gold/90 transition-all duration-200 mr-1.5 -ml-4 group-hover:ml-0">→</span>
                {link}
              </Link>
            ))}
          </StaggerReveal>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 w-full border-t border-white/[0.06] py-10 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0">
        <div className="font-body text-[11px] text-white/20 font-medium text-center md:text-left">© 2025 ER Groups. All Rights Reserved.</div>
        <div className="font-body text-[11px] tracking-[2px] text-brand-gold/60 uppercase font-semibold">Redesigned by Ekodrix</div>
        <div className="flex items-center gap-6 font-body text-[11px] text-white/20 font-medium">
          <Link href="#" className="hover:text-white/50 transition-colors">Terms</Link>
          <Link href="#" className="hover:text-white/50 transition-colors">Privacy</Link>
          <Link href="#" className="hover:text-white/50 transition-colors">Sitemap</Link>
        </div>
      </div>

      {/* Parallax Watermark */}
      <ParallaxSection speed={0.2} direction="up" className="absolute top-[60%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-0">
        <div className="font-heading text-[100px] md:text-[200px] text-white/[0.015] whitespace-nowrap pointer-events-none select-none tracking-tight">ER GROUPS</div>
      </ParallaxSection>
    </footer>
  );
}
