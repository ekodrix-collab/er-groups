"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AWARDS, CERTS } from "@/lib/data";
import { TextReveal } from "@/components/animations/TextReveal";
import { StaggerReveal } from "@/components/animations/StaggerReveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Awards() {
  const awardListRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (awardListRef.current) {
      const items = gsap.utils.toArray(awardListRef.current.children);
      items.forEach((item: any) => {
        const yearText = item.querySelector(".award-year");
        const lineFill = item.querySelector(".award-line");
        gsap.from(item, { opacity: 0, x: -30, duration: 0.8, scrollTrigger: { trigger: item, start: "top 80%" } });
        if (yearText) gsap.to(yearText, { color: "var(--color-brand-gold)", duration: 0.5, scrollTrigger: { trigger: item, start: "top 70%" } });
        if (lineFill) gsap.to(lineFill, { scaleY: 1, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: item, start: "top 70%" } });
      });
    }
  });

  return (
    <section className="relative w-full bg-brand-bg py-20 md:py-[160px] lg:py-[220px] px-4 md:px-16 overflow-hidden">
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="bg-architect-grid w-full h-full" />
      </div>

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 lg:gap-32 relative z-10">
        <div className="flex flex-col">
          <TextReveal as="h2" className="font-heading text-4xl sm:text-5xl md:text-6xl text-white leading-[0.85] tracking-tighter mb-10 md:mb-16" mode="words" stagger={0.05}>
            Recognition & <br /> <span className="text-brand-gold italic">Awards</span>
          </TextReveal>
          <div ref={awardListRef} className="flex flex-col">
            {AWARDS.map((award, i) => (
              <div key={i} className="flex gap-6 lg:gap-8 items-stretch pt-2 group relative border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors duration-500">
                <div className="award-year font-numbers text-[40px] md:text-[52px] text-white/5 min-w-[70px] md:min-w-[90px] leading-none transition-colors duration-500 font-bold">{award.year}</div>
                <div className="relative w-[1px] bg-white/10 hidden md:block">
                  <div className="award-line absolute top-0 left-0 w-full h-full bg-brand-gold scale-y-0 origin-top" />
                </div>
                <div className="flex flex-col justify-start pb-10 pt-2">
                  <div className="font-body text-[16px] text-white/90 font-medium mb-1 group-hover:text-brand-gold transition-colors">{award.name}</div>
                  <div className="font-body text-[10px] text-white/30 uppercase tracking-[2px] font-bold">{award.awarder}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          <TextReveal as="h2" className="font-heading text-4xl sm:text-5xl md:text-6xl text-white leading-[0.85] tracking-tighter mb-10 md:mb-16" mode="words" stagger={0.05}>
            Industry <br /> <span className="text-brand-gold italic">Certifications</span>
          </TextReveal>
          <StaggerReveal stagger={0.1} variant="scaleUp" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-4">
            {CERTS.map((cert, i) => (
              <div key={i} className="border border-white/10 bg-white/[0.03] p-6 md:p-8 flex flex-col items-center justify-center text-center hover:border-brand-gold/40 hover:bg-brand-gold/[0.04] hover:-translate-y-1 transition-all duration-500 group">
                <div className="w-[40px] h-[40px] rounded-full border border-brand-gold/40 flex items-center justify-center mb-4 group-hover:bg-brand-gold/10 group-hover:scale-110 transition-all duration-300">
                  <span className="text-brand-gold text-[14px]">✓</span>
                </div>
                <div className="font-body text-[9px] md:text-[10px] tracking-[3px] text-white/80 uppercase leading-[1.4] font-bold">{cert}</div>
              </div>
            ))}
          </StaggerReveal>
        </div>
      </div>
    </section>
  );
}
