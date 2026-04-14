"use client";
import { ScrollWordReveal } from "@/components/animations/ScrollWordReveal";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { FloatingElement } from "@/components/animations/FloatingElement";

export default function Quote() {
  return (
    <section className="relative w-full bg-brand-bg py-[160px] lg:py-[220px] px-6 md:px-16 text-center overflow-hidden">
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="bg-architect-grid w-full h-full" />
      </div>

      {/* Floating decorative quote mark */}
      <FloatingElement yRange={10} duration={5} className="absolute top-[-40px] md:top-[-80px] left-1/2 -translate-x-1/2">
        <div className="font-heading text-[180px] md:text-[320px] text-brand-gold/[0.04] select-none pointer-events-none leading-none">&ldquo;</div>
      </FloatingElement>

      <div className="relative z-10 max-w-[1100px] mx-auto">
        <ScrollWordReveal
          text="We don't just build structures. We build legacies that stand the test of time."
          className="font-heading text-[30px] sm:text-[42px] md:text-[56px] lg:text-[72px] leading-[1.2] tracking-tight mb-12 md:mb-16"
          activeColor="#ffffff"
          inactiveColor="rgba(255,255,255,0.1)"
          scrub={2}
          start="top 65%"
          end="bottom 50%"
        />

        <RevealOnScroll variant="fadeUp" delay={0.3}>
          <div className="flex flex-col items-center justify-center">
            <div className="w-[60px] h-[1px] bg-brand-gold mb-6" />
            <div className="font-body text-[11px] tracking-[4px] text-brand-gold/70 uppercase font-medium">
              H.E. Ravi K. Pillai — Founder &amp; Chairman, ER Groups
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
