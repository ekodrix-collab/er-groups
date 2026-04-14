"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Preloader() {
  const [isComplete, setIsComplete] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Smooth progress animation
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    // Complete after progress reaches 100
    const timer = setTimeout(() => {
      setIsComplete(true);
      window.dispatchEvent(new Event("preloaderComplete"));
    }, 3200);

    document.body.style.overflow = "hidden";

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <AnimatePresence mode="wait">
      {!isComplete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            y: "-100%",
            transition: { duration: 1.2, ease: [0.85, 0, 0.15, 1] }
          }}
          className="fixed inset-0 z-[9999] bg-brand-bg flex items-center justify-center overflow-hidden"
        >
          {/* Subtle Glow Background */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(197,164,126,0.05)_0%,transparent_70%)]" />

          {/* ═══════════════════════════════════════════════════════
              NEAT SLIDE CONTENT
          ═══════════════════════════════════════════════════════ */}
          <div className="relative z-10 flex items-center gap-5 md:gap-12 pl-4 pr-4">
            
            {/* Logo - Slides from Left */}
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ 
                duration: 1.2, 
                ease: [0.22, 1, 0.36, 1],
                delay: 0.2
              }}
              className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-32 md:h-32"
            >
              <Image
                src="/logo.png"
                alt="ER Groups"
                fill
                sizes="(max-width: 768px) 64px, 128px"
                className="object-contain filter grayscale invert brightness-200"
                priority
              />
            </motion.div>

            {/* Vertical Divider */}
            <motion.div 
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-12 md:h-20 w-[1px] bg-brand-gold/30" 
            />

            {/* Text Content - Slides from Right */}
            <div className="flex flex-col">
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ 
                    duration: 1.2, 
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.3
                  }}
                  className="font-heading text-xl sm:text-2xl md:text-6xl font-black text-white tracking-[0.1em] uppercase leading-tight"
                >
                  ER Groups
                </motion.h1>
              </div>
              
              <div className="overflow-hidden">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 1,
                    ease: "easeOut"
                  }}
                  className="mt-1 md:mt-2 flex items-center gap-2"
                >
                  <span className="font-body text-[8px] md:text-xs tracking-[0.3em] md:tracking-[0.5em] text-brand-gold uppercase font-bold">
                    Excellence Redefined
                  </span>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Minimalist Progress Bottom */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-20 flex flex-col items-center gap-4"
          >
            <div className="w-48 h-[1px] bg-white/10 relative">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: progress / 100 }}
                className="absolute inset-0 bg-brand-gold origin-left"
              />
            </div>
            <span className="font-numbers text-xs text-brand-gold/50 tracking-[0.3em] uppercase">
              {progress}%
            </span>
          </motion.div>

          {/* Bottom Slide Background */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: "100%" }}
            exit={{ 
              y: 0,
              transition: { duration: 1.2, ease: [0.85, 0, 0.15, 1], delay: 0.1 }
            }}
            className="absolute inset-0 bg-brand-gold/10 z-[20]"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}