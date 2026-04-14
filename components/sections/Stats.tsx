"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { STATS } from "@/lib/data";
import { ArrowRight, Play } from "lucide-react";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { TextReveal } from "@/components/animations/TextReveal";

export default function LegacyVision() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // Parallax transforms
  const subjectY = useTransform(scrollYProgress, [0, 1], ["5%", "-15%"]);
  const pill1Y = useTransform(scrollYProgress, [0, 1], ["20%", "-40%"]);
  const pill2Y = useTransform(scrollYProgress, [0, 1], ["10%", "-20%"]);
  const bgTextX = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section 
      ref={sectionRef}
      id="about" 
      className="relative w-full bg-[#050A14] py-[120px] lg:py-[200px] overflow-hidden"
    >
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="bg-architect-grid w-full h-full" />
      </div>
      {/* ═══════════════════════════════════════════════════════
          BACKGROUND LAYER: Cinematic Gradient & Grid
      ═══════════════════════════════════════════════════════ */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(197,164,126,0.08)_0%,transparent_70%)]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
        
        {/* Massive Background Text */}
        <motion.div 
          style={{ x: bgTextX }}
          className="absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap opacity-[0.02] pointer-events-none select-none"
        >
          <span className="font-heading text-[30vw] font-black text-white uppercase tracking-tighter">
            ESTABLISHED 1970
          </span>
        </motion.div>
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        <div className="grid lg:grid-cols-[55%_45%] items-center gap-16 lg:gap-0">
          
          {/* ═══════════════════════════════════════════════════════
              LEFT CONTENT: Typography & CTAs
          ═══════════════════════════════════════════════════════ */}
          <div className="relative z-20 max-w-[700px]">
            <RevealOnScroll variant="fadeUp">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-[2px] bg-brand-gold" />
                <span className="font-body text-xs tracking-[0.4em] text-brand-gold uppercase font-bold">
                  Legacy & Vision
                </span>
              </div>
            </RevealOnScroll>

            <TextReveal 
              as="h2" 
              className="font-heading text-[36px] sm:text-[48px] md:text-[64px] lg:text-[96px] text-white leading-[0.9] tracking-[-2px] md:tracking-[-4px] mb-8 md:mb-10"
              mode="lines"
              duration={1.2}
              stagger={0.1}
            >
              From Aspirations <br />
              to <span className="text-brand-gold italic">Achievements</span>
            </TextReveal>

            <RevealOnScroll variant="blurUp" delay={0.4}>
              <h3 className="font-heading text-3xl md:text-4xl text-white/90 mb-8 font-medium leading-tight">
                Nurturing Ideal Realities
              </h3>
            </RevealOnScroll>

            <RevealOnScroll variant="fadeUp" delay={0.6}>
              <p className="font-body text-lg text-white/50 leading-relaxed mb-12 max-w-[500px] font-light">
                Embarking on a journey with a shared vision, we are dedicated to transforming ambitions into landmark achievements. We work side by side with our clients, shaping tomorrow&apos;s world through engineering excellence.
              </p>
            </RevealOnScroll>

            {/* Dual OG Buttons */}
            <div className="flex flex-wrap items-center gap-6">
              <MagneticButton strength={0.2}>
                <div className="group relative px-10 py-5 bg-brand-gold overflow-hidden rounded-full transition-all duration-500 hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(197,164,126,0.3)]">
                  <span className="relative z-10 font-body text-[11px] tracking-[4px] text-brand-bg uppercase font-black">
                    Get Started
                  </span>
                  <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </div>
              </MagneticButton>
              
              <MagneticButton strength={0.15}>
                <button className="group relative px-10 py-5 border border-white/10 hover:border-brand-gold rounded-full transition-all duration-500 hover:scale-105 active:scale-95">
                  <span className="font-body text-[11px] tracking-[3px] text-white/40 group-hover:text-white uppercase font-bold transition-colors">
                    Free Consultation
                  </span>
                </button>
              </MagneticButton>
            </div>

            {/* Stats Row Integrated */}
            <div className="mt-20 grid grid-cols-3 gap-10 lg:gap-20 border-t border-white/10 pt-10">
              {STATS.slice(0, 3).map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="font-numbers text-4xl text-brand-gold font-bold mb-2 tracking-tight">
                    {stat.value}
                  </span>
                  <span className="font-body text-[9px] text-white/40 uppercase tracking-[2px] font-bold">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ═══════════════════════════════════════════════════════
              RIGHT SIDE: The OG Composition (Cutout + Pills)
          ═══════════════════════════════════════════════════════ */}
          <div className="relative h-[350px] sm:h-[450px] md:h-[600px] lg:h-[800px] flex items-center justify-center mt-12 lg:mt-0">
            
            {/* LARGE CUTOUT SUBJECT */}
            <motion.div 
              style={{ y: subjectY }}
              className="absolute right-0 lg:right-[-20%] bottom-0 w-[100%] sm:w-[80%] lg:w-[120%] h-full lg:h-[120%] z-10"
            >
              <Image
                src="/architect-cutout.png"
                alt="Senior Architect"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
                className="object-contain object-bottom drop-shadow-[0_20px_100px_rgba(0,0,0,0.8)]"
                priority
              />
            </motion.div>

            {/* FLOATING PILL 1 (Construction) */}
            <motion.div
              style={{ y: pill1Y }}
              className="absolute left-[0%] top-[10%] w-[240px] h-[360px] rounded-[120px] overflow-hidden border-4 border-brand-gold/20 shadow-2xl z-20 backdrop-blur-sm hidden lg:block"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <Image
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070"
                alt="Construction"
                fill
                sizes="240px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-brand-gold/10 mix-blend-overlay" />
            </motion.div>

            {/* FLOATING PILL 2 (Modern Engineering) */}
            <motion.div
              style={{ y: pill2Y }}
              className="absolute left-[30%] bottom-[10%] w-[180px] h-[180px] rounded-full overflow-hidden border-4 border-white/10 shadow-2xl z-0 hidden lg:block"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              <Image
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=2070"
                alt="Engineering"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Secondary Badge Label */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="absolute right-[5%] bottom-[30%] z-30 pointer-events-none"
            >
              <div className="relative flex flex-col items-end">
                <div className="w-[1px] h-20 bg-brand-gold mb-6" />
                <div className="font-heading text-2xl text-white text-right leading-tight max-w-[180px] font-bold">
                  New Constructors <br />
                  Shaping Tomorrow&apos;s <br />
                  <span className="text-brand-gold">World</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}