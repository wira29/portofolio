"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { Heading, Text, GradientText } from "@/components/ui/Typography";
import Link from "next/link";

const ROLES = ["Mobile Developer", "Fullstack Developer", "IoT Enthusiast"];

export default function HeroContent() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    const typingSpeed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      } else {
        setDisplayText((prev) =>
          isDeleting ? prev.slice(0, -1) : currentRole.slice(0, prev.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <div className="flex flex-col items-center text-center lg:items-start lg:text-left space-y-8">
      <div className="space-y-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-accent opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-accent"></span>
          </span>
          <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">
            Available for new projects
          </span>
        </motion.div>

        <Heading as="h1" className="text-5xl md:text-7xl lg:text-8xl">
          Hi, I'm <GradientText>Wira</GradientText>
        </Heading>

        <div className="h-12 md:h-16 flex items-center">
          <Text className="text-2xl md:text-4xl font-heading font-bold text-text-primary">
            {displayText}
            <span className="ml-1 animate-pulse border-r-4 border-primary-accent h-8 md:h-10"></span>
          </Text>
        </div>
      </div>

      <Text className="max-w-xl text-lg md:text-xl text-text-secondary">
        Passionate about building web platforms, mobile applications, and deployment systems that are scalable, reliable, and easy to maintain. I enjoy transforming ideas into digital products that create real-world impact.
      </Text>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <Link href="#projects" className="w-full sm:w-auto">
          <Button variant="primary" size="lg" className="w-full">
            View Projects
          </Button>
        </Link>
        <Link href="#contact" className="w-full sm:w-auto">
          <Button variant="outline" size="lg" className="w-full">
            Contact Me
          </Button>
        </Link>
      </div>
    </div>
  );
}
