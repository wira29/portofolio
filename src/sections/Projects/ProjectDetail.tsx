"use client";

import { motion } from "framer-motion";
import { Project } from "@/constants/projects";
import { Heading, Text, GradientText } from "@/components/ui/Typography";
import { CheckCircle2, Layout, Lightbulb, Target } from "lucide-react";
import Image from "next/image";

interface ProjectDetailProps {
  project: Project;
}

export default function ProjectDetail({ project }: ProjectDetailProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col"
    >
      {/* Hero Image */}
      <div className="relative aspect-[21/9] w-full overflow-hidden bg-surface">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        
        {/* Title Overlay */}
        <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">
          <motion.div variants={itemVariants} className="space-y-2">
            <div className="inline-flex rounded-full bg-primary-accent/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-accent border border-primary-accent/20 backdrop-blur-md">
              {project.category}
            </div>
            <Heading as="h1" className="text-4xl md:text-6xl font-bold">
              {project.title}
            </Heading>
          </motion.div>
        </div>
      </div>

      <div className="p-8 md:p-12 space-y-16">
        {/* Problem & Solution */}
        <div className="grid gap-12 md:grid-cols-2">
          <motion.div variants={itemVariants} className="space-y-4">
            <div className="flex items-center gap-2 text-highlight font-bold uppercase tracking-tighter text-sm">
              <Target size={18} />
              <span>The Problem</span>
            </div>
            <Text className="text-lg leading-relaxed text-text-primary">
              {project.problem}
            </Text>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-4">
            <div className="flex items-center gap-2 text-primary-accent font-bold uppercase tracking-tighter text-sm">
              <Lightbulb size={18} />
              <span>The Solution</span>
            </div>
            <Text className="text-lg leading-relaxed text-text-primary">
              {project.solution}
            </Text>
          </motion.div>
        </div>

        {/* Technologies */}
        <motion.div variants={itemVariants} className="space-y-6">
          <div className="flex items-center gap-2 text-secondary-accent font-bold uppercase tracking-tighter text-sm">
            <Layout size={18} />
            <span>Technologies Used</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:border-primary-accent/30 hover:text-text-primary"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Responsibilities & Results */}
        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div variants={itemVariants} className="space-y-6">
            <Heading as="h3" className="text-2xl font-bold">Key <GradientText>Responsibilities</GradientText></Heading>
            <div className="space-y-4">
              {project.responsibilities.map((resp, i) => (
                <div key={i} className="flex gap-3">
                  <div className="mt-1 flex-shrink-0 text-primary-accent">
                    <CheckCircle2 size={16} />
                  </div>
                  <Text className="text-sm">{resp}</Text>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <Heading as="h3" className="text-2xl font-bold">Business <GradientText>Results</GradientText></Heading>
            <div className="space-y-4">
              {project.results.map((res, i) => (
                <div key={i} className="rounded-2xl border border-white/5 bg-white/5 p-4 transition-colors hover:bg-white/10">
                  <Text className="text-sm font-medium text-text-primary">{res}</Text>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
