"use client";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { 
  Building2, 
  HeartPulse, 
  GraduationCap, 
  Home, 
  Droplets, 
  Globe,
  ArrowUpRight
} from "lucide-react";
import { DIVISIONS } from "@/lib/data";

const getIcon = (title: string) => {
  const t = title.toLowerCase();
  if (t.includes("construction")) return Building2;
  if (t.includes("healthcare")) return HeartPulse;
  if (t.includes("education")) return GraduationCap;
  if (t.includes("real estate")) return Home;
  if (t.includes("oil")) return Droplets;
  if (t.includes("csr")) return Globe;
  return Building2;
};

const getDivisionImage = (id: number) => {
  const images = [
    "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070", // Construction
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2070", // Healthcare
    "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?q=80&w=2070", // Education
    "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2070", // Real Estate
    "https://images.unsplash.com/photo-1518623489648-a173ef7824f3?q=80&w=2070", // Oil & Gas
    "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070", // CSR
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070", // Finance
    "https://images.unsplash.com/photo-1503387762-592dea58ef03?q=80&w=2070", // Infrastructure
    "https://images.unsplash.com/photo-1590402494587-44b71d7772f6?q=80&w=2070", // Trading
  ];
  return images[id - 1] || images[0];
};

export default function Divisions() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section 
      ref={sectionRef}
      id="divisions" 
      className="relative w-full bg-brand-bg py-24 md:py-40 overflow-hidden"
    >
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="bg-architect-grid w-full h-full" />
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 lg:mb-24 gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-12 h-[2px] bg-brand-gold" />
              <span className="font-body text-xs tracking-[0.4em] text-brand-gold uppercase font-bold">
                Core Divisions
              </span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-heading text-4xl sm:text-5xl md:text-7xl lg:text-9xl text-white leading-[0.85] tracking-tight"
            >
              Engineering <br />
              <span className="text-brand-gold italic">Excellence</span>
            </motion.h2>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:max-w-xs"
          >
            <p className="font-body text-[11px] text-white/40 leading-relaxed uppercase tracking-[3px] font-bold">
              Across nine nations and twenty companies, we deliver structural longevity and innovative performance.
            </p>
          </motion.div>
        </div>

        {/* Divisions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DIVISIONS.map((division, i) => (
            <DivisionCard key={division.id} division={division} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DivisionCard({ division, index }: { division: any; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const IconComponent = getIcon(division.title);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.8, 
        delay: (index % 3) * 0.1,
        ease: [0.21, 0.45, 0.27, 0.9]
      }}
      className="group"
    >
      <Link href={`/divisions/${division.id}`} data-cursor="view" className="block h-full cursor-none">
        <div className="relative h-full glass-card rounded-2xl overflow-hidden group-hover:-translate-y-3 transition-all duration-700">
          
          {/* Image Section with Deeper Parallax */}
          <div className="relative h-72 overflow-hidden bg-brand-bg-mid">
            <motion.div
              style={{ y: imgY, scale: 1.15 }}
              className="relative w-full h-full"
            >
              <Image
                src={getDivisionImage(parseInt(division.id))}
                alt={division.title}
                fill
                className="object-cover brightness-90 contrast-110 transition-all duration-1000 group-hover:brightness-100 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              
              {/* Gold Tint Overlay */}
              <div className="absolute inset-0 bg-brand-gold/5 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </motion.div>
            
            {/* Division Number Badge */}
            <div className="absolute top-6 left-6 w-12 h-12 bg-black/60 backdrop-blur-xl rounded-xl flex items-center justify-center border border-white/10 z-20">
              <span className="font-numbers text-lg font-bold text-brand-gold">
                {String(division.id).padStart(2, "0")}
              </span>
            </div>

            {/* Floating Icon */}
            <div className="absolute bottom-6 right-6 text-brand-gold/40 group-hover:text-brand-gold group-hover:scale-125 transition-all duration-700">
              <IconComponent size={32} strokeWidth={1} />
            </div>
          </div>

          {/* Content Section */}
          <div className="p-10">
            <h3 className="font-heading text-3xl text-white mb-4 group-hover:text-brand-gold transition-colors duration-500">
              {division.title}
            </h3>
            
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[1px] bg-brand-gold/30" />
              <p className="font-body text-[10px] tracking-[2px] text-brand-gold font-black uppercase">
                {division.stats}
              </p>
            </div>

            <p className="font-body text-[13px] text-white/40 leading-relaxed mb-10 line-clamp-3 group-hover:text-white/70 transition-colors duration-500">
              {division.description}
            </p>

            {/* Premium CTA Link */}
            <div className="flex items-center justify-between pt-8 border-t border-white/5 opacity-40 group-hover:opacity-100 transition-opacity">
              <span className="font-body text-[9px] tracking-[4px] text-white uppercase font-bold">
                Discover Legacy
              </span>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-brand-gold group-hover:text-brand-bg transition-all duration-700 group-hover:rotate-[360deg]">
                <ArrowUpRight size={18} />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}