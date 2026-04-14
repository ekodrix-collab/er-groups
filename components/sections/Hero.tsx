"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { FloatingElement } from "@/components/animations/FloatingElement";
import { MagneticButton } from "@/components/animations/MagneticButton";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const eyebrowLineRef = useRef<HTMLDivElement>(null);
  const eyebrowTextRef = useRef<HTMLDivElement>(null);
  const titleLine1Ref = useRef<HTMLDivElement>(null);
  const titleLine2Ref = useRef<HTMLDivElement>(null);
  const titleLine3Ref = useRef<HTMLDivElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);
  const scrollLineRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Initial hidden states: Slightly more aggressive translate for senior feel
    gsap.set([eyebrowTextRef.current, subtextRef.current, ctaWrapRef.current, bottomBarRef.current], { 
      opacity: 0, 
      y: 40 
    });
    gsap.set(eyebrowLineRef.current, { scaleX: 0 });
    
    // Split text setup
    const splits = [
      new SplitType(titleLine1Ref.current!, { types: "chars" }),
      new SplitType(titleLine2Ref.current!, { types: "chars" }),
      new SplitType(titleLine3Ref.current!, { types: "chars" }),
    ];
    gsap.set(splits.flatMap((s) => s.chars), { y: "110%", opacity: 0 });

    // Scroll line animation
    gsap.to(scrollLineRef.current, { 
      scaleY: 1, 
      transformOrigin: "top", 
      duration: 1.5, 
      ease: "power2.inOut", 
      repeat: -1 
    });

    const startAnimation = () => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      
      // Video entrance
      tl.to(videoRef.current, { opacity: 1, duration: 2.5, ease: "power2.inOut" }, 0);
      tl.to(overlayRef.current, { opacity: 0.6, duration: 2.5 }, 0);

      // Hero content timeline
      tl.to(eyebrowLineRef.current, { scaleX: 1, duration: 1.2 }, 0.6)
        .to(eyebrowTextRef.current, { opacity: 1, y: 0, duration: 1.2 }, "-=1.0");

      splits.forEach((split, i) => {
        tl.to(split.chars, { y: "0%", opacity: 1, duration: 1.8, stagger: 0.02 }, i === 0 ? "-=0.8" : "-=1.5");
      });

      tl.to(subtextRef.current, { opacity: 1, y: 0, duration: 1.5 }, "-=1.3")
        .to(ctaWrapRef.current, { opacity: 1, y: 0, duration: 1.5 }, "-=1.4")
        .to(bottomBarRef.current, { opacity: 1, y: 0, duration: 1.5 }, "-=1.2");
    };

    // Video parallax & zoom scrub
    gsap.to(videoRef.current, {
      yPercent: 20,
      scale: 1.25,
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    window.addEventListener("preloaderComplete", startAnimation);
    const fallbackTimer = setTimeout(startAnimation, 3800);

    return () => {
      splits.forEach((s) => s.revert());
      window.removeEventListener("preloaderComplete", startAnimation);
      clearTimeout(fallbackTimer);
    };
  }, { scope: container });

  const stats = [
    { num: "40+", label: "YEARS" },
    { num: "150K+", label: "PROFESSIONALS" },
    { num: "9", label: "COUNTRIES" },
    { num: "$25B+", label: "PROJECTS" },
  ];

  return (
    <section ref={container} className="relative w-full h-screen overflow-hidden bg-[#050A14] flex flex-col">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-[1.05] opacity-0"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>
        <div ref={overlayRef} className="absolute inset-0 z-10 bg-[#050A14] opacity-100" />
      </div>

      {/* Main Content: Moved Up slightly to avoid bottom Bar overlap */}
      <div className="relative z-30 flex-1 flex flex-col items-center justify-center px-6 md:px-16 text-center pt-[60px] pb-[160px]">
        <div className="flex flex-col items-center gap-4 mb-10">
          <div ref={eyebrowLineRef} className="h-[1px] w-[60px] bg-brand-gold origin-center" />
          <div ref={eyebrowTextRef} className="font-body text-[10px] tracking-[8px] text-brand-gold uppercase font-bold ml-[8px]">
            ESTABLISHED 1970 — DUBAI, UAE
          </div>
        </div>

        <h1 className="font-heading text-[54px] md:text-[90px] lg:text-[110px] leading-[0.85] tracking-[-3px] text-white select-none mb-12">
          <div className="overflow-hidden mb-[-2px] whitespace-nowrap"><div ref={titleLine1Ref}>Building</div></div>
          <div className="overflow-hidden mb-[-2px] whitespace-nowrap"><div ref={titleLine2Ref} className="italic text-white/90">the</div></div>
          <div className="overflow-hidden whitespace-nowrap"><div ref={titleLine3Ref} className="text-brand-gold">Future.</div></div>
        </h1>

        <p ref={subtextRef} className="font-body text-[15px] md:text-[17px] text-white/50 leading-[1.8] max-w-[560px] font-light mb-12 drop-shadow-sm">
          Redefining global skylines for over five decades. ER Groups delivers world-class infrastructure and vision across 9 countries.
        </p>

        <div ref={ctaWrapRef} className="flex flex-col sm:flex-row items-center gap-7">
          <MagneticButton strength={0.25}>
            <button className="relative bg-brand-gold text-brand-bg font-body px-12 py-[20px] text-[11px] tracking-[3px] uppercase font-black outline-none transition-all duration-500 hover:shadow-[0_20px_40px_rgba(197,164,126,0.5)] hover:bg-brand-gold-light border-2 border-brand-gold/50 active:scale-95 group shadow-2xl">
              <span className="relative z-10">Explore Our Work</span>
              <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
            </button>
          </MagneticButton>
          <MagneticButton strength={0.15}>
            <button className="text-white font-body text-[11px] tracking-[3px] outline-none group flex items-center gap-3">
              <span className="uppercase font-bold border-b border-white/20 group-hover:border-brand-gold transition-colors duration-500 pb-1">Our Story</span>
              <span className="text-brand-gold transform group-hover:translate-x-1.5 transition-transform duration-500">→</span>
            </button>
          </MagneticButton>
        </div>
      </div>

      {/* Bottom Status Bar: Professional 4-column layout, NO overlap */}
      <div ref={bottomBarRef} className="relative z-40 w-full border-t border-white/10 bg-[#050A14]/40 backdrop-blur-md px-6 md:px-16 py-8 md:py-10 grid grid-cols-2 lg:grid-cols-4 gap-8 pointer-events-none">
        {stats.map((stat, i) => (
          <div key={i} className="flex flex-col items-center lg:items-start">
            <div className="font-numbers text-[30px] md:text-[36px] text-white font-bold leading-none tracking-tight mb-1">
              {stat.num}
            </div>
            <div className="font-body text-[8px] tracking-[3px] text-brand-gold uppercase font-bold opacity-70">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Center Utilities: Scroll Indicator moved to handle Bar */}
      <div className="absolute z-50 left-1/2 -translate-x-1/2 bottom-[140px] pointer-events-none hidden lg:flex flex-col items-center gap-3">
        <div className="w-[1px] h-[40px] bg-white/10 relative overflow-hidden">
          <div ref={scrollLineRef} className="absolute top-0 w-full h-full bg-brand-gold scale-y-0" />
        </div>
      </div>

      <div className="absolute z-50 bottom-10 right-6 md:right-16 font-numbers text-[9px] text-white/15 tracking-[2px] font-medium hidden md:block">EST. 1970</div>
    </section>
  );
}
