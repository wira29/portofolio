"use client";

import { motion } from "framer-motion";
import { Skill } from "@/constants/skills";
import { Heading, Text } from "@/components/ui/Typography";

export default function SkillTooltip({ skill }: { skill: Skill }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: 10 }}
      className="pointer-events-none absolute -top-32 left-1/2 z-50 w-64 -translate-x-1/2 rounded-2xl border border-white/10 bg-card p-4 shadow-2xl backdrop-blur-xl"
    >
      <div className="space-y-2">
        <Heading as="h4" className="text-primary-accent">
          {skill.name}
        </Heading>
        <Text className="text-xs leading-tight">{skill.description}</Text>
        
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] uppercase tracking-wider text-text-muted">
            <span>Experience Level</span>
            <span>{skill.level}%</span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${skill.level}%` }}
              transition={{ duration: 1, delay: 0.2 }}
              className="h-full bg-gradient-to-r from-primary-accent to-highlight"
            />
          </div>
        </div>
      </div>
      
      {/* Arrow */}
      <div className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-b border-r border-white/10 bg-card" />
    </motion.div>
  );
}
