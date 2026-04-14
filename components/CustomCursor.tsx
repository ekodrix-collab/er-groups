"use client";
import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");

  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const cursorX = useSpring(mousePosition.x, springConfig);
  const cursorY = useSpring(mousePosition.y, springConfig);

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      
      // Simple logic to read data-cursor attribute from target or closest parent
      const cursorTarget = target.closest('[data-cursor]');
      
      if (cursorTarget) {
        const type = cursorTarget.getAttribute('data-cursor');
        if (type === 'view') {
          setCursorVariant("view");
        } else if (type === 'hover') {
          setCursorVariant("hover");
        }
      } else {
        setCursorVariant("default");
      }
    };

    window.addEventListener("mousemove", mouseMove);
    return () => {
      window.removeEventListener("mousemove", mouseMove);
    };
  }, []);

  const variants = {
    default: {
      height: 44,
      width: 44,
      x: "-50%",
      y: "-50%",
      borderColor: "rgba(197,164,126,0.3)", // gold border 1px somewhat opaque
      backgroundColor: "transparent",
      scale: 1,
    },
    hover: {
      height: 44,
      width: 44,
      x: "-50%",
      y: "-50%",
      borderColor: "rgba(197,164,126,0.8)",
      backgroundColor: "rgba(197,164,126,0.1)",
      scale: 2.5,
    },
    view: {
      height: 44,
      width: 44,
      x: "-50%",
      y: "-50%",
      borderColor: "rgba(197,164,126,1)",
      backgroundColor: "rgba(197,164,126,0.2)",
      scale: 2.5, 
    }
  };

  return (
    <>
       {/* Small Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-[6px] h-[6px] bg-brand-gold rounded-full pointer-events-none z-[9999] hidden md:block"
        style={{
          x: mousePosition.x - 3, // instant follow
          y: mousePosition.y - 3,
        }}
      />
      {/* Outer Spring Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-brand-gold pointer-events-none z-[9998] hidden md:flex items-center justify-center font-body text-[4px] text-white tracking-[1px] font-bold"
        variants={variants}
        animate={cursorVariant}
        style={{
          x: cursorX,
          y: cursorY,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
      >
        {cursorVariant === 'view' ? "VIEW" : ""}
      </motion.div>
    </>
  );
}
