"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Home } from "lucide-react";
import { MagneticButton } from "@/components/animations/MagneticButton";

export default function NotFound() {
  return (
    <main className="relative min-h-screen w-full bg-brand-bg flex flex-col items-center justify-center overflow-hidden">
      {/* Background Architectural Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="bg-architect-grid w-full h-full" />
      </div>

      {/* Floating Decorative 404 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.03, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 flex items-center justify-center font-heading text-[30vw] font-black text-white pointer-events-none select-none"
      >
        404
      </motion.div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Animated Icon */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-8"
        >
          <div className="w-20 h-20 rounded-full border border-brand-gold/20 flex items-center justify-center bg-brand-gold/[0.05] backdrop-blur-sm relative">
             <div className="absolute inset-0 rounded-full bg-brand-gold/10 animate-ping opacity-20" />
             <div className="w-2 h-2 rounded-full bg-brand-gold shadow-[0_0_15px_rgba(197,164,126,0.8)]" />
          </div>
        </motion.div>

        {/* Headings */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="font-heading text-6xl md:text-8xl text-white mb-6 tracking-tighter">
            Lost <span className="italic text-brand-gold text-4xl md:text-6xl align-middle">in the</span> Architecture
          </h1>
          <p className="font-body text-white/40 max-w-md mx-auto mb-12 text-sm md:text-base leading-relaxed tracking-wide">
            The structure you're looking for has been removed or relocated to another blueprint.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link href="/">
            <MagneticButton strength={0.3}>
              <div className="flex items-center gap-3 px-10 py-5 bg-brand-gold rounded-full text-brand-bg font-black font-body text-[11px] tracking-[4px] uppercase transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(197,164,126,0.2)]">
                <Home size={14} />
                Back to Safety
              </div>
            </MagneticButton>
          </Link>

          <button onClick={() => window.history.back()}>
            <MagneticButton strength={0.3}>
              <div className="flex items-center gap-3 px-10 py-5 border border-white/10 hover:border-brand-gold rounded-full text-white/60 hover:text-white font-bold font-body text-[11px] tracking-[4px] uppercase transition-all duration-300">
                <ArrowLeft size={14} />
                Previous Page
              </div>
            </MagneticButton>
          </button>
        </motion.div>
      </div>

      {/* Decorative Corner Lines */}
      <div className="absolute bottom-10 right-10 w-32 h-32 border-r border-b border-brand-gold/10 pointer-events-none" />
      <div className="absolute top-10 left-10 w-32 h-32 border-l border-t border-brand-gold/10 pointer-events-none" />
    </main>
  );
}
