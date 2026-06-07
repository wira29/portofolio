"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";
import Image from "next/image";
import heroImg from "@/assets/images/hero.png";

export default function ProfileImage() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseY, [-100, 100], [15, -15]);
  const rotateY = useTransform(mouseX, [-100, 100], [-15, 15]);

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
    <Magnetic>
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative group h-[350px] w-[350px] md:h-[550px] md:w-[550px]"
      >
        {/* Glow Effect */}
        <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-primary-accent via-highlight to-secondary-accent opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20" />

        {/* Dynamic Shadow */}
        <motion.div
          style={{
            x: useTransform(mouseX, [-100, 100], [30, -30]),
            y: useTransform(mouseY, [-100, 100], [30, -30]),
          }}
          className="absolute inset-10 rounded-full bg-black/40 blur-2xl"
        />

        {/* Image Container */}
        <div className="relative h-full w-full">
          <Image
            src={heroImg}
            alt="Wira"
            fill
            priority
            className="object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Subtle Ambient Light Overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-primary-accent/10 via-transparent to-secondary-accent/10 pointer-events-none rounded-3xl mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        {/* Floating Decorative Elements */}
        <motion.div
          style={{
            translateZ: 100,
            x: useTransform(mouseX, [-100, 100], [-20, 20]),
            y: useTransform(mouseY, [-100, 100], [-20, 20]),
          }}
          className="absolute -right-4 top-1/4 rounded-2xl bg-white/5 p-4 backdrop-blur-md border border-white/10 shadow-xl hidden md:block"
        >
          <span className="text-2xl">🚀</span>
        </motion.div>
        
        <motion.div
          style={{
            translateZ: 80,
            x: useTransform(mouseX, [-100, 100], [15, -15]),
            y: useTransform(mouseY, [-100, 100], [15, -15]),
          }}
          className="absolute -left-8 bottom-1/4 rounded-2xl bg-white/5 p-4 backdrop-blur-md border border-white/10 shadow-xl hidden md:block"
        >
          <span className="text-2xl">💻</span>
        </motion.div>
      </motion.div>
    </Magnetic>
  );
}
