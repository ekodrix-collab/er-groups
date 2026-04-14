"use client";

import { useState, useEffect } from "react";
import { NAVBAR_LINKS } from "@/lib/data";
import Link from "next/link";
import Image from "next/image";
import { clsx } from "clsx";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <nav
        className={clsx(
          "fixed top-0 left-0 w-full z-[100] transition-all duration-500 flex justify-between items-center",
          scrolled
            ? "bg-brand-bg-mid/90 backdrop-blur-xl border-b border-brand-gold/10 py-3 px-4 md:px-16"
            : "bg-transparent py-4 md:py-6 px-4 md:px-16"
        )}
      >
        {/* Logo */}
        <a 
          href="/" 
          className="group relative flex items-center gap-3 lg:gap-6 z-50 transition-all duration-300 transform active:scale-95"
        >
          <div className={clsx(
            "relative overflow-hidden transition-all duration-500 group-hover:scale-105",
            scrolled ? "w-7 h-7 md:w-9 md:h-9" : "w-9 h-9 md:w-11 md:h-11"
          )}>
            <Image 
              src="/logo.png"
              alt="ER Groups"
              fill
              sizes="44px"
              className="object-contain filter brightness-200 contrast-125"
              priority
            />
          </div>

          {/* Vertical Divider */}
          <div className={clsx(
            "bg-brand-gold/30 transition-all duration-500",
            scrolled ? "h-5 md:h-6 w-[1px]" : "h-7 md:h-9 w-[1px]"
          )} />

          {/* Logo Text */}
          <div className="flex flex-col leading-none">
            <span className={clsx(
              "font-heading font-bold tracking-[0.15em] md:tracking-[0.2em] text-white uppercase group-hover:text-brand-gold transition-all duration-300",
              scrolled ? "text-sm md:text-lg" : "text-base md:text-xl"
            )}>
              ER Groups
            </span>
            <span className={clsx(
              "tracking-[0.4em] md:tracking-[0.5em] text-brand-gold font-medium uppercase mt-1 md:mt-2 opacity-50 group-hover:opacity-100 transition-all duration-300 hidden sm:block",
              scrolled ? "text-[5px] md:text-[6px]" : "text-[6px] md:text-[7.5px]"
            )}>
              Excellence Redefined
            </span>
          </div>
        </a>

        {/* Nav Links (Desktop) */}
        <div className="hidden md:flex items-center gap-8 lg:gap-12">
          <ul className="flex items-center gap-8">
            {NAVBAR_LINKS.map((link, i) => (
              <li key={i}>
                <MagneticButton strength={0.3}>
                  <Link
                    href={`#${link.toLowerCase()}`}
                    className="font-body text-[11px] tracking-[2.5px] uppercase text-white/50 hover:text-white transition-colors duration-300 font-medium"
                  >
                    {link}
                  </Link>
                </MagneticButton>
              </li>
            ))}
          </ul>
          <MagneticButton strength={0.3}>
            <Link
              href="#contact"
              className="border border-brand-gold/40 px-6 py-2.5 text-brand-gold font-body text-[11px] tracking-[2px] uppercase hover:bg-brand-gold hover:text-brand-bg transition-all duration-300 min-w-[max-content] font-semibold"
            >
              Get in Touch
            </Link>
          </MagneticButton>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className="md:hidden flex flex-col items-end gap-[6px] z-50 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <motion.div 
            animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            className="w-7 h-[2px] bg-brand-gold origin-center transition-colors"
          />
          <motion.div 
            animate={menuOpen ? { opacity: 0, x: 20 } : { opacity: 1, x: 0 }}
            className="w-5 h-[2px] bg-white/50"
          />
          <motion.div 
            animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            className="w-7 h-[2px] bg-brand-gold origin-center transition-colors"
          />
        </button>
      </nav>

      {/* Mobile Full-Screen Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[99] bg-brand-bg/95 backdrop-blur-2xl flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-8">
              {NAVBAR_LINKS.map((link, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <Link
                    href={`#${link.toLowerCase()}`}
                    onClick={() => setMenuOpen(false)}
                    className="font-heading text-3xl text-white/80 hover:text-brand-gold uppercase tracking-[0.15em] transition-colors"
                  >
                    {link}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: NAVBAR_LINKS.length * 0.08 }}
                className="mt-4"
              >
                <Link
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="px-10 py-4 bg-brand-gold text-brand-bg font-body text-[11px] tracking-[4px] uppercase font-black rounded-full"
                >
                  Get in Touch
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
