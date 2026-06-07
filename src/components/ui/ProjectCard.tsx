"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Project } from "@/constants/projects";
import { GlassCard } from "./Card";
import { Heading, Text } from "./Typography";
import { ExternalLink, Code } from "lucide-react";
import Button from "./Button";
import Image from "next/image";

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseY, [-100, 100], [10, -10]);
  const rotateY = useTransform(mouseX, [-100, 100], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group perspective-1000"
    >
      <GlassCard className="h-full flex flex-col p-0 overflow-hidden border-white/5 group-hover:border-primary-accent/30 transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(56,189,248,0.1)]">
        {/* Project Image Area */}
        <div className="relative aspect-video w-full overflow-hidden bg-surface">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Category Badge */}
          <div className="absolute left-4 top-4 rounded-full bg-background/60 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-accent backdrop-blur-md border border-white/10">
            {project.category}
          </div>

          {/* Links Overlay */}
          <div className="absolute inset-0 flex items-center justify-center gap-4 bg-background/60 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
            <Button variant="icon" size="sm" className="bg-background/80 hover:bg-primary-accent hover:text-background">
              <Code size={18} />
            </Button>
            <Button variant="icon" size="sm" className="bg-background/80 hover:bg-primary-accent hover:text-background">
              <ExternalLink size={18} />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-6 space-y-4">
          <div className="space-y-1">
            <Heading as="h3" className="text-xl group-hover:text-primary-accent transition-colors">
              {project.title}
            </Heading>
            <Text className="text-xs font-semibold text-highlight">
              {project.role}
            </Text>
          </div>

          <Text className="text-sm line-clamp-2 text-text-secondary">
            {project.description}
          </Text>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-lg bg-white/5 px-2 py-1 text-[10px] font-medium text-text-muted border border-white/5"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="text-[10px] text-text-muted flex items-center italic">
                +{project.technologies.length - 3} more
              </span>
            )}
          </div>
          
          <div className="pt-4 mt-auto">
            <Button
              variant="outline"
              size="sm"
              onClick={onClick}
              className="w-full text-xs font-bold group-hover:bg-primary-accent group-hover:text-background group-hover:border-primary-accent transition-all"
            >
              VIEW DETAILS
            </Button>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
