"use client";

import { motion } from "framer-motion";
import { SITE_INFO } from "@/constants/data";

export default function InspiringSection() {
  return (
    <section className="py-32 bg-navy-deep relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-serif font-bold text-offwhite uppercase tracking-widest mb-6"
          >
            Inspiring People To Excel
          </motion.h2>
          
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-[1px] w-32 bg-gold mx-auto mb-8 origin-left"
          />

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-muted-text text-lg md:text-xl font-light"
          >
            {SITE_INFO.description}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
