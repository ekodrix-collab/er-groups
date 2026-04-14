"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS, PROJECT_IMAGES } from "@/lib/data";
import { TextReveal } from "@/components/animations/TextReveal";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (gridRef.current) {
      const cards = gsap.utils.toArray(gridRef.current.children);
      cards.forEach((card: any, i: number) => {
        const img = card.querySelector("img");
        
        // Cinematic Entrance
        gsap.fromTo(card,
          { clipPath: "inset(10% 20% 10% 20%)", opacity: 0, y: 100 },
          {
            clipPath: "inset(0% 0% 0% 0%)", opacity: 1, y: 0,
            duration: 1.8, delay: i * 0.1, ease: "expo.out",
            scrollTrigger: { trigger: card, start: "top 95%" },
          }
        );

        // Subtle Parallax on Image
        if (img) {
          gsap.fromTo(img,
            { scale: 1.2, y: -20 },
            { 
              scale: 1.05, y: 20, 
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true
              }
            }
          );
        }
      });
    }
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="projects" className="relative w-full bg-brand-bg py-20 md:py-[160px] lg:py-[220px] text-white overflow-hidden">
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="bg-architect-grid w-full h-full" />
      </div>

      {/* Header */}
      <div className="container mx-auto px-6 md:px-16 mb-16 md:mb-[100px] lg:mb-[140px] relative z-10">
        <RevealOnScroll variant="fadeRight" duration={1.2}>
          <div className="flex items-center gap-4 md:gap-6 mb-6 md:mb-8">
            <div className="w-10 md:w-[60px] h-[1px] bg-brand-gold" />
            <div className="font-body text-[8px] md:text-[10px] tracking-[4px] md:tracking-[6px] text-brand-gold uppercase font-bold">PORTFOLIO EXCELLENCE</div>
          </div>
        </RevealOnScroll>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-10">
          <TextReveal as="h2" className="font-heading text-4xl sm:text-6xl md:text-[90px] lg:text-[110px] leading-[0.85] tracking-tight" mode="words" duration={1.5} stagger={0.05}>
            Landmark <br /><span className="italic text-brand-gold">Infrastructure.</span>
          </TextReveal>
          <RevealOnScroll variant="blurUp" delay={0.4} duration={1.2}>
            <p className="max-w-[420px] font-body text-[16px] text-white/40 leading-[1.8] font-light">
              Architectural marvels and structural legacies that have redefined the skyline of nine nations over five decades.
            </p>
          </RevealOnScroll>
        </div>
      </div>

      <div className="px-6 md:px-16 relative z-10">
        <div ref={gridRef} className="w-full grid grid-cols-12 gap-6 lg:gap-10 max-w-[1700px] mx-auto">
          {PROJECTS.map((project, i) => (
            <div 
              key={project.id} 
              data-cursor="view" 
              className={`group relative overflow-hidden glass-card p-2 md:p-3 ${project.gridStyle}`}
            >
              {/* Image Frame with Matte Look */}
              <Link 
                href={`/projects/${project.id}`} 
                data-cursor="view"
                className="relative w-full h-full block cursor-none overflow-hidden bg-brand-bg-mid rounded-lg"
              >
                <Image 
                  src={PROJECT_IMAGES[i]} 
                  alt={project.name} 
                  fill 
                  className="object-cover brightness-75 contrast-110 transition-all duration-1000 group-hover:brightness-100 group-hover:scale-110 ease-out will-change-transform" 
                  sizes="(min-width: 768px) 50vw, 100vw" 
                />
                
                {/* Cinematic Overlays */}
                <div className="absolute inset-0 bg-brand-bg opacity-40 group-hover:opacity-10 transition-opacity duration-700 z-10" />
                <div className="absolute bottom-0 left-0 w-full h-[70%] bg-gradient-to-t from-brand-bg opacity-90 z-20" />
                
                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 z-30 transform group-hover:-translate-y-2 transition-transform duration-700">
                  <div className="overflow-hidden mb-3">
                    <div className="font-numbers text-[11px] text-brand-gold uppercase tracking-[4px] font-bold transform translate-y-full group-hover:translate-y-0 transition-transform duration-700">
                      {project.focus} &nbsp;·&nbsp; {project.year}
                    </div>
                  </div>
                  
                  <h3 className="font-heading text-[28px] md:text-[36px] text-white leading-[1.1] mb-6">
                    {project.name}<br />
                    <span className="text-brand-gold text-[20px] md:text-[24px] font-black italic">{project.location}</span>
                  </h3>
                  
                  <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-200">
                     <div className="w-[30px] h-[1px] bg-brand-gold" />
                     <div className="font-body text-[11px] text-white/90 tracking-[2px] uppercase font-black">View Case Study</div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
