"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";
import { SITE_INFO } from "@/constants/data";
import { cn } from "@/lib/utils";
import { MagneticButton } from "@/components/animations/MagneticButton";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const logoRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-[999] transition-all duration-700 pointer-events-auto",
        isScrolled
          ? "bg-brand-bg/85 backdrop-blur-xl border-b border-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.4)] py-3 lg:py-4"
          : "bg-transparent/70 backdrop-blur-sm py-6 lg:py-8"
      )}
    >
      <div className="container mx-auto px-4 md:px-8 lg:px-16 flex items-center justify-between relative">
        
        {/* ═══════════════════════════════════════════════════════
            MAGNETIC LOGO WITH 3D HOVER
        ═══════════════════════════════════════════════════════ */}
        <Link 
          href="/" 
          className="group relative flex items-center gap-4 lg:gap-6 z-50 transition-all duration-300 transform active:scale-95"
          ref={logoRef}
        >
          {/* Logo Container - Neat & Clean */}
          <div className="relative w-10 h-10 lg:w-12 lg:h-12 overflow-hidden transition-transform duration-500 group-hover:scale-105">
            <Image 
              src="/logo.png"
              alt="ER Groups"
              fill
              className="object-contain filter brightness-200 contrast-125"
              priority
            />
          </div>

          {/* Vertical Divider (Sync'd with Preloader) */}
          <div className="h-8 w-[1px] bg-brand-gold/30" />

          {/* Logo Text */}
          <div className="flex flex-col leading-none">
            <span className="font-heading text-lg md:text-xl font-bold tracking-[0.2em] text-white uppercase group-hover:text-brand-gold transition-colors duration-300">
              ER Groups
            </span>
            <span className="text-[7.5px] tracking-[0.5em] text-brand-gold font-medium uppercase mt-2 opacity-50 group-hover:opacity-100 transition-opacity duration-300">
              Excellence Redefined
            </span>
          </div>
        </Link>

        {/* ═══════════════════════════════════════════════════════
            MAGNETIC NAV LINKS (Desktop)
        ═══════════════════════════════════════════════════════ */}
        <nav className="hidden lg:flex items-center gap-2 lg:gap-1 xl:gap-3 relative">
          {SITE_INFO.navLinks.map((link, i) => (
            <MagneticButton key={link.href} strength={0.15}>
              <Link
                href={link.href}
                className={cn(
                  "relative px-4 py-2 text-sm lg:text-base tracking-[0.1em] font-medium uppercase group overflow-hidden",
                  pathname === link.href 
                    ? "text-brand-gold" 
                    : "text-white/80 hover:text-white"
                )}
              >
                {/* Link Text */}
                <span className="relative z-10">{link.label}</span>
                
                {/* Floating Underline */}
                <motion.span 
                  layoutId={`underline-${link.href}`}
                  className={cn(
                    "absolute inset-0 bg-gradient-to-r from-brand-gold/20 to-brand-gold/40 backdrop-blur-sm rounded-full -z-10",
                    pathname === link.href ? "opacity-100 scale-x-100" : "opacity-0 group-hover:opacity-100 scale-x-0"
                  )}
                  initial={false}
                  animate={pathname === link.href ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
              </Link>
            </MagneticButton>
          ))}

          {/* Premium Badge */}
          <motion.div 
            className="ml-4 px-3 py-1.5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-xs tracking-[0.2em] uppercase text-brand-gold/80 font-bold"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            Premium
          </motion.div>
        </nav>

        {/* ═══════════════════════════════════════════════════════
            MOBILE MENU TOGGLE
        ═══════════════════════════════════════════════════════ */}
        <button
          className="lg:hidden relative p-2.5 rounded-full border border-white/10 text-white/80 hover:bg-white/10 hover:text-brand-gold transition-all duration-300 backdrop-blur-sm"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={22} strokeWidth={2} /> : <Menu size={22} strokeWidth={2} />}
        </button>

        {/* ═══════════════════════════════════════════════════════
            PREMIUM MOBILE MENU (Slide + Expand)
        ═══════════════════════════════════════════════════════ */}
        <AnimatePresence mode="wait">
          {isOpen && (
            <>
              {/* Backdrop Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-brand-bg/95 backdrop-blur-2xl z-40"
                onClick={() => setIsOpen(false)}
              />
              
              {/* Slide Down Menu */}
              <motion.div
                initial={{ y: "-100%", opacity: 0, scale: 0.95 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: "-100%", opacity: 0, scale: 0.95 }}
                transition={{ 
                  type: "spring", 
                  stiffness: 300, 
                  damping: 30,
                  duration: 0.6
                }}
                className="fixed top-0 left-0 w-full h-[70vh] lg:h-[80vh] bg-brand-bg/90 backdrop-blur-3xl border-b border-white/5 shadow-2xl z-50 overflow-hidden"
              >
                {/* Gradient Border Top */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-gold to-transparent" />
                
                {/* Content */}
                <div className="h-full flex flex-col pt-20 px-8">
                  {/* Close Button */}
                  <motion.button
                    onClick={() => setIsOpen(false)}
                    whileHover={{ scale: 0.95, rotate: [0, -10, 0] }}
                    whileTap={{ scale: 0.9 }}
                    className="self-end mb-12 p-2 rounded-full bg-white/5 border border-white/10 text-white hover:bg-brand-gold/20 hover:text-brand-gold transition-all duration-300"
                  >
                    <X size={20} strokeWidth={2} />
                  </motion.button>

                  {/* Logo in Menu */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex items-center gap-4 mb-16 self-start"
                  >
                    <div className="w-10 h-10 relative">
                      <Image src="/logo.png" alt="Logo" fill className="object-contain" />
                    </div>
                    <span className="font-heading text-2xl font-black text-white tracking-widest uppercase">
                      Menu
                    </span>
                  </motion.div>

                  {/* Nav Links */}
                  <nav className="flex-1 flex flex-col justify-center gap-8">
                    {SITE_INFO.navLinks.map((link, i) => (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ delay: 0.3 + (i * 0.1) }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className={cn(
                            "group flex items-center gap-4 text-3xl lg:text-4xl font-heading font-black tracking-widest text-white/80 hover:text-brand-gold transition-all duration-500 cursor-pointer",
                            pathname === link.href && "text-brand-gold"
                          )}
                        >
                          <span className="w-2 h-12 rounded-full bg-gradient-to-b from-brand-gold/30 to-transparent group-hover:w-3 transition-all" />
                          <span>{link.label}</span>
                          <ChevronRight className="w-8 h-8 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      </motion.div>
                    ))}
                  </nav>

                  {/* Bottom CTA */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="pt-8 border-t border-white/5 self-center"
                  >
                    <Link 
                      href="/contact" 
                      className="px-8 py-4 bg-brand-gold/10 hover:bg-brand-gold/20 border border-brand-gold/30 rounded-full text-brand-gold font-bold uppercase tracking-wider text-sm transition-all duration-300 backdrop-blur-sm"
                      onClick={() => setIsOpen(false)}
                    >
                      Get In Touch
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Particles (Desktop Only) */}
      <div className="hidden lg:block absolute top-1/2 right-4 pointer-events-none z-30">
        <motion.div 
          animate={{ 
            y: [0, -10, 0],
            opacity: [0.4, 0.8, 0.4]
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity,
            repeatType: "reverse"
          }}
          className="w-1 h-1 bg-brand-gold/40 rounded-full"
        />
        <motion.div 
          animate={{ 
            y: [0, 10, 0],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity,
            delay: 1
          }}
          className="w-0.5 h-0.5 bg-brand-gold/30 rounded-full mt-2"
        />
      </div>
    </header>
  );
}