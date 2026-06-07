"use client";

import { motion } from "framer-motion";
import Container from "@/components/shared/Container";
import Section from "@/components/shared/Section";
import HeroBackground from "./Background";
import HeroContent from "./HeroContent";
import ProfileImage from "./ProfileImage";

export default function Hero() {
  return (
    <Section id="home" className="relative flex min-h-screen items-center py-0 overflow-hidden">
      <HeroBackground />

      <Container className="z-10 pt-20">
        <div className="flex flex-col-reverse items-center justify-between gap-12 lg:flex-row lg:gap-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-20 w-full lg:w-1/2"
          >
            <HeroContent />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 1.2, 
              delay: 0.4,
              type: "spring",
              stiffness: 50
            }}
            className="relative z-10 flex w-full items-center justify-center lg:w-1/2"
          >
            <ProfileImage />
          </motion.div>
        </div>
      </Container>
...
      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-text-muted">Scroll</span>
        <div className="h-12 w-[2px] bg-gradient-to-b from-primary-accent to-transparent" />
      </motion.div>
    </Section>
  );
}
