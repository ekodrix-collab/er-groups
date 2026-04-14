"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { MagneticButton } from "@/components/animations/MagneticButton";
import gsap from "gsap";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Simple GSAP setup for heading
    const text = "BUILDING THE FUTURE FOR THE LIFE";
    if (!headlineRef.current) return;
    
    // Break into words for animation
    headlineRef.current.innerHTML = "";
    const words = text.split(" ").map((word) => {
      const span = document.createElement("span");
      span.className = "inline-block overflow-hidden mr-[0.2em] relative";
      const innerSpan = document.createElement("span");
      innerSpan.className = "inline-block translate-y-full will-change-transform";
      innerSpan.innerText = word;
      span.appendChild(innerSpan);
      return innerSpan;
    });

    words.forEach(el => headlineRef.current?.appendChild(el.parentElement as Node));

    gsap.to(words, {
      y: 0,
      duration: 1.2,
      delay: 0.5,
      stagger: 0.1,
      ease: "power4.out",
    });

  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-brand-bg"
    >
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none z-[1]">
        <div className="bg-architect-grid w-full h-full" />
      </div>

      {/* Background Video & Overlay */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-60"
        >
          <source src="/4790151_Building_Working_4096x2160.mov" type="video/quicktime" />
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 flex flex-col items-center justify-center text-center mt-20">
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="w-12 h-[1px] bg-brand-gold" />
          <span className="font-body text-[10px] tracking-[0.5em] text-brand-gold uppercase font-bold">
            Legacy Since 1970
          </span>
          <div className="w-12 h-[1px] bg-brand-gold" />
        </motion.div>
        
        <h1 
          ref={headlineRef}
          className="font-heading text-4xl sm:text-6xl md:text-8xl lg:text-[140px] font-bold text-white max-w-7xl leading-[0.85] tracking-tighter mb-8 md:mb-12"
        >
           BUILDING THE FUTURE FOR THE LIFE
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex flex-col md:flex-row items-center gap-6"
        >
          {/* Explore Button */}
          <Link href="#divisions">
            <MagneticButton strength={0.2}>
              <div className="group relative px-10 py-5 bg-brand-gold overflow-hidden rounded-full transition-all duration-500 hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(197,164,126,0.3)]">
                <span className="relative z-10 font-body text-[11px] tracking-[4px] text-brand-bg uppercase font-black">
                  Explore Our Work
                </span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </div>
            </MagneticButton>
          </Link>

          {/* Vision Link */}
          <Link href="#about">
            <MagneticButton strength={0.4}>
              <div className="group flex items-center gap-3 px-8 py-4 border border-white/10 hover:border-brand-gold rounded-full transition-all duration-500">
                <span className="font-body text-[10px] tracking-[3px] text-white/40 group-hover:text-white uppercase font-bold">
                  Our Visionary Legacy
                </span>
                <ArrowUpRight size={16} className="text-brand-gold" />
              </div>
            </MagneticButton>
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="font-body text-[9px] uppercase tracking-[5px] text-brand-gold opacity-40">Scroll</span>
        <motion.div
           animate={{ y: [0, 10, 0] }}
           transition={{ repeat: Infinity, duration: 2 }}
           className="w-[1px] h-16 bg-gradient-to-b from-brand-gold via-brand-gold/20 to-transparent"
        />
      </motion.div>
    </section>
  );
}
