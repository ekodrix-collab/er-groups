"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SITE_INFO } from "@/constants/data";

export default function BusinessGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Optional subtle parallax if needed
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  return (
    <section ref={containerRef} className="py-24 bg-navy-mid">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h2 className="text-sm tracking-[0.3em] uppercase text-gold mb-4 font-medium">Business Divisions</h2>
            <h3 className="text-3xl md:text-5xl font-serif font-bold text-offwhite max-w-2xl leading-tight">
              Driving global excellence across multiple sectors
            </h3>
          </div>
          <Link href="/business-divisions" className="group flex items-center gap-2 text-gold hover:text-gold-light transition-colors font-medium">
            View All Divisions
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SITE_INFO.divisions.map((division, index) => (
            <motion.div
              key={division.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <Link href={`/business-divisions#${division.id}`} className="group block relative h-[450px] overflow-hidden rounded-md bg-navy-deep">
                {/* Image */}
                <Image
                  src={division.image}
                  alt={division.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/40 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
                
                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-8 transform transition-transform duration-500 ease-out translate-y-8 group-hover:translate-y-0">
                  <h4 className="text-2xl font-serif font-bold text-offwhite mb-3 flex items-center gap-4">
                    {division.title}
                    <ArrowRight size={20} className="text-gold opacity-0 -translate-x-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0" />
                  </h4>
                  <p className="text-muted-text max-w-md opacity-0 transition-opacity duration-500 delay-100 group-hover:opacity-100 line-clamp-2">
                    {division.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
