"use client";

import { motion } from "framer-motion";
import { Certification } from "@/constants/certifications";
import { Heading, Text } from "./Typography";
import { GlassCard } from "./Card";
import { Award } from "lucide-react";
import Image from "next/image";

export default function CertificationCard({ cert }: { cert: Certification }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative h-full w-[300px] shrink-0 md:w-[350px]"
    >
      <GlassCard className="h-full flex flex-col p-0 overflow-hidden border-white/5 group-hover:border-primary-accent/30 transition-all duration-500">
        {/* Certificate Image */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
          <Image
            src={cert.image}
            alt={cert.name}
            fill
            className="object-cover opacity-80 transition-all duration-500 group-hover:scale-110 group-hover:opacity-100"
          />
          
          {/* Shine Effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out" />
          
          {/* Badge Overlay */}
          <div className="absolute right-4 top-4 rounded-full bg-primary-accent/20 p-2 backdrop-blur-md border border-primary-accent/30 text-primary-accent">
            <Award size={20} />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-2">
          <Heading as="h3" className="text-lg font-bold text-text-primary group-hover:text-primary-accent transition-colors truncate">
            {cert.name}
          </Heading>
          
          <div className="flex flex-col gap-1">
            <Text className="text-xs font-medium text-highlight uppercase tracking-wider line-clamp-1">
              {cert.issuer}
            </Text>
            <span className="w-fit text-[10px] font-bold text-text-muted bg-white/5 px-2 py-0.5 rounded-md">
              {cert.year}
            </span>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
