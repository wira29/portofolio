"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SKILLS } from "@/constants/skills";
import SkillNode from "./SkillNode";

export default function OrbitalSystem() {
  const [time, setTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let animationFrameId: number;
    
    const animate = () => {
      if (!isPaused) {
        setTime((prev) => prev + 1);
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused]);

  const orbits = [120, 200, 280];

  return (
    <div 
      className="relative flex h-[700px] w-full items-center justify-center pt-20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Orbital Paths */}
      <svg className="absolute inset-0 h-full w-full pointer-events-none">
        {orbits.map((radius) => (
          <circle
            key={radius}
            cx="50%"
            cy="50%"
            r={radius}
            fill="none"
            stroke="white"
            strokeWidth="1"
            className="opacity-5"
          />
        ))}
      </svg>

      {/* Center Avatar Placeholder */}
      <motion.div
        animate={{
          boxShadow: ["0 0 20px rgba(56,189,248,0.2)", "0 0 40px rgba(56,189,248,0.4)", "0 0 20px rgba(56,189,248,0.2)"]
        }}
        transition={{ duration: 4, repeat: Infinity }}
        className="relative z-20 flex h-24 w-24 items-center justify-center rounded-full border-2 border-primary-accent bg-background text-4xl shadow-[0_0_20px_rgba(56,189,248,0.3)]"
      >
        🧑‍💻
      </motion.div>

      {/* Skill Nodes */}
      {SKILLS.map((skill) => {
        const angle = skill.initialAngle + time * skill.orbitSpeed;
        const x = Math.cos(angle) * skill.orbitRadius;
        const y = Math.sin(angle) * skill.orbitRadius;

        return (
          <SkillNode
            key={skill.name}
            skill={skill}
            x={x}
            y={y}
          />
        );
      })}

      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.05)_0%,transparent_70%)]" />
    </div>
  );
}
