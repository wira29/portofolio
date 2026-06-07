"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Skill } from "@/constants/skills";
import { useState } from "react";
import SkillTooltip from "./SkillTooltip";
import { Icon } from "@iconify/react";

interface SkillNodeProps {
  skill: Skill;
  x: number;
  y: number;
}

export default function SkillNode({ skill, x, y }: SkillNodeProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="absolute"
      style={{
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        transform: "translate(-50%, -50%)",
        zIndex: isHovered ? 50 : 10,
      }}
    >
      <motion.div
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        onClick={() => setIsHovered(!isHovered)}
        whileHover={{ scale: 1.25 }}
        whileTap={{ scale: 0.9 }}
        className="group relative flex h-12 w-12 md:h-14 md:w-14 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-surface shadow-xl transition-all duration-300 hover:border-primary-accent/50 hover:bg-card hover:shadow-[0_0_20px_rgba(56,189,248,0.2)]"
      >
        <div className="flex items-center justify-center p-3 transition-transform duration-300 group-hover:scale-110">
          <Icon 
            icon={skill.icon} 
            className="h-full w-full grayscale-[0.5] transition-all duration-300 group-hover:grayscale-0 group-hover:filter group-hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.4)]"
          />
        </div>

        <AnimatePresence>
          {isHovered && <SkillTooltip skill={skill} />}
        </AnimatePresence>

        {/* Orbit pulse */}
        <div className="absolute inset-0 -z-10 rounded-full animate-ping bg-primary-accent/5 opacity-0 group-hover:opacity-100" />
      </motion.div>
    </div>
  );
}
