"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { NEWS } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/animations/MagneticButton";

export default function News() {
  const targetRef = useRef<HTMLDivElement>(null);

  return (
    <section 
      id="news" 
      className="relative w-full bg-brand-bg py-24 md:py-40 overflow-hidden"
    >
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="bg-architect-grid w-full h-full" />
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-16 relative z-10 mb-20 lg:mb-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-12 h-[1px] bg-brand-gold" />
              <span className="font-body text-xs tracking-[0.4em] text-brand-gold uppercase font-bold">
                Media Profile
              </span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-heading text-4xl sm:text-5xl md:text-7xl lg:text-9xl text-white leading-[0.85] tracking-tight"
            >
              Latest <br />
              <span className="text-brand-gold italic">Insights</span>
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
              Stay informed with our global developments, award-winning projects, and corporate milestones.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Horizontal Scroll Gallery */}
      <div 
        ref={targetRef}
        className="relative h-[420px] sm:h-[480px] md:h-[600px] w-full overflow-x-auto no-scrollbar pb-10"
      >
        <div className="flex gap-5 md:gap-8 px-4 md:px-12 lg:px-16 w-max h-full">
          {NEWS.map((item, i) => (
            <NewsCard key={i} item={item} index={i} />
          ))}
          
          {/* Final 'View All' Card */}
          <div className="flex items-center justify-center px-12 md:px-24">
            <MagneticButton strength={0.3}>
              <Link
                href="#"
                className="group flex flex-col items-center gap-6 text-center"
              >
                <div className="w-24 h-24 rounded-full border border-brand-gold/30 flex items-center justify-center group-hover:bg-brand-gold group-hover:text-brand-bg transition-all duration-700 group-hover:scale-110">
                  <ArrowUpRight size={32} />
                </div>
                <span className="font-body text-[11px] tracking-[5px] text-white/40 group-hover:text-brand-gold uppercase font-black transition-colors">
                  View All News
                </span>
              </Link>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}

function NewsCard({ item, index }: { item: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="group relative w-[300px] md:w-[450px] h-full"
      data-cursor="view"
    >
      <Link href="#" className="block h-full">
        <div className="relative h-full glass-card rounded-2xl overflow-hidden group-hover:-translate-y-4 transition-all duration-700">
          
          {/* News Thumbnail */}
          <div className="relative h-[60%] overflow-hidden bg-brand-bg-mid">
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover contrast-110 brightness-90 transition-all duration-1000 group-hover:scale-110 group-hover:brightness-100"
            />
            
            {/* Category Tag */}
            <div className="absolute top-6 left-6 px-4 py-2 bg-black/60 backdrop-blur-md border border-white/5 rounded-full z-20">
              <span className="font-body text-[9px] tracking-[2.5px] text-brand-gold uppercase font-black">
                {item.category}
              </span>
            </div>
          </div>

          {/* News Content */}
          <div className="p-8 md:p-10 flex flex-col justify-between h-[40%]">
            <div className="flex items-start gap-4">
              {/* Vertical Date Signature */}
              <div className="flex flex-col items-center">
                <span className="font-numbers text-2xl font-bold text-brand-gold leading-none">
                  {item.date}
                </span>
                <span className="font-body text-[8px] text-white/30 uppercase font-black tracking-widest mt-1">
                  {item.month.split(" ")[0]}
                </span>
              </div>
              
              <div className="w-[1px] h-10 bg-brand-gold/20" />
              
              <h3 className="font-heading text-lg md:text-xl text-white leading-snug group-hover:text-brand-gold transition-colors duration-500 line-clamp-2">
                {item.title}
              </h3>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span className="font-body text-[9px] tracking-[4px] text-white uppercase font-bold">
                Read Publication
              </span>
              <ArrowUpRight size={16} className="text-brand-gold" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
