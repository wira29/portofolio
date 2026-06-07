"use client";

import { Heading, Text, GradientText } from "@/components/ui/Typography";
import { Award, Briefcase, CheckCircle, Code, Coffee } from "lucide-react";
import StatCard from "@/components/ui/StatCard";
import Reveal from "@/components/ui/Reveal";

const STATS = [
  { label: "Years Experience", value: 4, suffix: "+", icon: Briefcase },
  { label: "Projects Delivered", value: 20, suffix: "+", icon: CheckCircle },
  { label: "Technologies Used", value: 15, suffix: "+", icon: Code },
  { label: "Certifications", value: 5, suffix: "+", icon: Award },
];

export default function AboutContent() {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <Reveal>
          <Heading as="h2">
            Driven by <GradientText>Innovation</GradientText>
          </Heading>
        </Reveal>
        <Reveal delay={0.3}>
          <Text className="text-lg">
           I am a passionate software engineer specializing in web development, mobile application development, and DevOps engineering. With experience in building scalable web platforms, cross-platform mobile applications, and modern deployment infrastructures, I enjoy transforming ideas into reliable and impactful digital solutions. 
          </Text>
        </Reveal>
        <Reveal delay={0.4}>
          <Text className="text-lg">
            My expertise spans across Flutter, Laravel, React, cloud and server management, and CI/CD practices, enabling me to deliver high-quality products from development to deployment. I also have experience working with IoT systems, particularly in data monitoring and real-time applications, further broadening my ability to solve complex technical challenges.
          </Text>
        </Reveal>
      </div>

      <div className="grid grid-cols-2 gap-4 auto-rows-fr">
        {STATS.map((stat, index) => (
          <Reveal 
            key={stat.label} 
            delay={0.5 + index * 0.1} 
            className="h-full"
            width="100%"
          >
            <StatCard {...stat} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
