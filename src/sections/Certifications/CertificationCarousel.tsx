"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { CERTIFICATIONS } from "@/constants/certifications";
import CertificationCard from "@/components/ui/CertificationCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CertificationCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll);
      // Initial check
      checkScroll();
      window.addEventListener("resize", checkScroll);
    }
    return () => {
      if (el) el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -400 : 400;
      scrollRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative w-full group">
      {/* Scroll Buttons */}
      <div className="absolute inset-y-0 left-4 z-20 flex items-center">
        <AnimatePresence>
          {canScrollLeft && (
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onClick={() => scroll("left")}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-background/80 text-primary-accent shadow-2xl backdrop-blur-md transition-colors hover:bg-primary-accent hover:text-background"
              aria-label="Scroll left"
            >
              <ChevronLeft size={24} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <div className="absolute inset-y-0 right-4 z-20 flex items-center">
        <AnimatePresence>
          {canScrollRight && (
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              onClick={() => scroll("right")}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-background/80 text-primary-accent shadow-2xl backdrop-blur-md transition-colors hover:bg-primary-accent hover:text-background"
              aria-label="Scroll right"
            >
              <ChevronRight size={24} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Edge Fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />

      {/* Main Scroll Area */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory px-24 py-10"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {CERTIFICATIONS.map((cert) => (
          <div key={cert.id} className="snap-center">
            <CertificationCard cert={cert} />
          </div>
        ))}
      </div>

      {/* CSS to hide scrollbar for Chrome/Safari */}
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
