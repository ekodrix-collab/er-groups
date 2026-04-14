"use client";

import { SITE_INFO } from "@/constants/data";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { motion } from "framer-motion";

export default function StatsSection() {
  // Parse the stats string to exact numbers for the counter
  // "40+" -> value: 40, suffix: "+"
  // "1,50,000" -> value: 150000 -> but we might format it back. 
  // For simplicity, let's just make the counter handle numbers and we format the output manually.

  const parseStat = (str: string) => {
    let suffix = "";
    let prefix = "";
    let numberPart = str;

    if (str.includes("+")) {
      suffix = "+";
      numberPart = numberPart.replace("+", "");
    }
    if (str.includes("$")) {
      prefix = "$";
      numberPart = numberPart.replace("$", "");
    }
    if (str.includes("B")) {
      suffix = "B+"; 
      // if it's 25B+ we extract 25
      numberPart = numberPart.replace("B", "");
    }
    return {
      value: parseInt(numberPart.replace(/,/g, ""), 10),
      prefix,
      suffix
    };
  };

  return (
    <section className="py-24 bg-navy-mid border-t border-navy-card relative z-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 divide-y divide-navy-card md:divide-y-0 md:divide-x">
          {SITE_INFO.stats.map((stat, index) => {
            const { value, prefix, suffix } = parseStat(stat.value);

            return (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex flex-col items-center text-center pt-8 md:pt-0 px-4 group"
              >
                <div className="mb-4">
                  <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-gold group-hover:scale-110 transition-transform duration-500 will-change-transform">
                    <AnimatedCounter value={value} prefix={prefix} suffix={suffix} />
                  </h3>
                </div>
                <h4 className="text-offwhite font-medium tracking-widest text-sm uppercase mb-2">
                  {stat.label}
                </h4>
                <p className="text-muted-text text-sm">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
