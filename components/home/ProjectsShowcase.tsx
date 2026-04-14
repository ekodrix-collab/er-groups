"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

const PROJECTS = [
  {
    id: 1,
    title: "Dubai Skyline Tower",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1574621100236-d25088eb8810?q=80&w=2072&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Oasis Medical Center",
    category: "Healthcare",
    image: "https://images.unsplash.com/photo-1586776977627-3a61f4faaff4?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Pearl Residency",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2065&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Marina Port Expansion",
    category: "Infrastructure",
    image: "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop"
  }
];

export default function ProjectsShowcase() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <section ref={targetRef} className="relative h-[200vh] bg-navy-deep">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        {/* Header */}
        <div className="container mx-auto px-4 md:px-6 mb-12 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm tracking-[0.3em] uppercase text-gold mb-4 font-medium">Signature Projects</h2>
            <h3 className="text-3xl md:text-5xl font-serif font-bold text-offwhite max-w-xl">
              Shaping the skyline of tomorrow
            </h3>
          </motion.div>
        </div>

        {/* Horizontal Scroll Area */}
        <motion.div style={{ x }} className="flex gap-8 px-4 md:px-12 pb-12 w-[200vw]">
          {PROJECTS.map((project) => (
            <div 
              key={project.id}
              className="relative w-[80vw] sm:w-[50vw] md:w-[40vw] lg:w-[30vw] h-[50vh] shrink-0 group rounded-lg overflow-hidden"
            >
              <Image 
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <span className="text-gold tracking-widest text-xs uppercase mb-2 block">{project.category}</span>
                <h4 className="text-2xl font-serif font-bold text-offwhite">{project.title}</h4>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
