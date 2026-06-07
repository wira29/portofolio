"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { EXPERIENCES } from "@/constants/experience";
import TimelineItem from "./TimelineItem";

export default function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="relative mx-auto max-w-5xl px-4 py-20">
      {/* Central Progress Line */}
      <div className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-white/5 hidden md:block">
        <motion.div
          style={{ scaleY }}
          className="h-full w-full origin-top bg-gradient-to-b from-primary-accent via-highlight to-secondary-accent"
        />
      </div>

      {/* Timeline Items */}
      <div className="space-y-12">
        {EXPERIENCES.map((item, index) => (
          <TimelineItem key={item.id} item={item} index={index} />
        ))}
      </div>
    </div>
  );
}
