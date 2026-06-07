"use client";

import { motion } from "framer-motion";
import { ExperienceItem } from "@/constants/experience";
import { Heading, Text } from "@/components/ui/Typography";
import { GlassCard } from "@/components/ui/Card";
import { Calendar, Circle } from "lucide-react";

interface TimelineItemProps {
  item: ExperienceItem;
  index: number;
}

export default function TimelineItem({ item, index }: TimelineItemProps) {
  const isEven = index % 2 === 0;

  return (
    <div className="relative mb-12 flex w-full flex-col items-center md:flex-row md:justify-between">
      {/* Connector Dot */}
      <div className="absolute left-1/2 top-0 z-10 hidden -translate-x-1/2 md:block">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary-accent bg-background"
        >
          <div className="h-2 w-2 rounded-full bg-primary-accent animate-pulse" />
        </motion.div>
      </div>

      {/* Content Card */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, type: "spring" }}
        viewport={{ once: true }}
        className={`w-full md:w-[45%] ${isEven ? "md:text-right" : "md:order-last md:text-left"}`}
      >
        <GlassCard className="group transition-all hover:border-primary-accent/30">
          <div className={`flex flex-col space-y-2 ${isEven ? "md:items-end" : "md:items-start"}`}>
            <div className="flex items-center gap-2 text-primary-accent">
              <Calendar size={14} />
              <span className="text-xs font-semibold uppercase tracking-wider">{item.duration}</span>
            </div>
            
            <Heading as="h3" className="text-2xl font-bold text-text-primary group-hover:text-primary-accent transition-colors">
              {item.company}
            </Heading>
            
            <Text className="text-sm font-semibold text-highlight">
              {item.role}
            </Text>
            
            <Text className="text-sm text-text-secondary leading-relaxed">
              {item.description}
            </Text>

            <div className={`flex flex-wrap gap-2 pt-4 ${isEven ? "md:justify-end" : "md:justify-start"}`}>
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-white/5 px-3 py-1 text-[10px] font-medium text-text-muted border border-white/5 group-hover:border-primary-accent/20 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Empty space for the other side on desktop */}
      <div className="hidden w-[45%] md:block" />
    </div>
  );
}
