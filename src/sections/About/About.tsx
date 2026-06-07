"use client";

import Container from "@/components/shared/Container";
import Section from "@/components/shared/Section";
import Reveal from "@/components/ui/Reveal";
import AboutContent from "./AboutContent";
import { motion } from "framer-motion";
import Image from "next/image";
import kolaseImg from "@/assets/images/kolase.png";

export default function About() {
  return (
    <Section id="about" className="bg-background/50">
      <Container>
        <div className="flex flex-col gap-16 lg:flex-row lg:items-center">
          {/* Left: Image Collage */}
          <div className="w-full lg:w-1/2">
            <Reveal width="100%">
              <div className="group relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-surface md:aspect-[3/4]">
                <Image
                  src={kolaseImg}
                  alt="Wira's Activity Collage"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Decorative elements */}
                <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-full bg-primary-accent/20 blur-3xl" />
                <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-secondary-accent/20 blur-3xl" />
                
                {/* Overlay Gradient for depth */}
                <motion.div 
                  initial={{ opacity: 0.2 }}
                  whileInView={{ opacity: 0.4 }}
                  className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none"
                />
                
                {/* Border Glow on Hover */}
                <div className="absolute inset-0 rounded-3xl border border-white/0 transition-colors duration-500 group-hover:border-primary-accent/30 pointer-events-none" />
              </div>
            </Reveal>
          </div>

          {/* Right: Content */}
          <div className="w-full lg:w-1/2">
            <AboutContent />
          </div>
        </div>
      </Container>
    </Section>
  );
}
