"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="py-24 bg-gold relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-navy-deep max-w-2xl leading-tight mb-8"
          >
            BE PART OF OUR GLOBAL JOURNEY
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-navy-deep/80 text-lg md:text-xl font-medium mb-10 max-w-xl"
          >
            We are always looking for talented professionals to support the growth of our businesses worldwide.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link 
              href="/careers" 
              className="inline-flex h-12 items-center justify-center rounded-sm bg-navy-deep px-10 text-sm font-medium text-offwhite tracking-wider uppercase hover:bg-navy-mid transition-all hover:scale-105"
            >
              Explore Careers
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
