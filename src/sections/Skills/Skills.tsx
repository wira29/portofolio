"use client";

import Container from "@/components/shared/Container";
import Section from "@/components/shared/Section";
import Reveal from "@/components/ui/Reveal";
import { Heading, Text, GradientText } from "@/components/ui/Typography";
import OrbitalSystem from "./OrbitalSystem";

export default function Skills() {
  return (
    <Section id="skills" className="overflow-visible relative z-20">
      <Container>
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <Reveal>
            <Heading as="h2">
              Technical <GradientText>Ecosystem</GradientText>
            </Heading>
          </Reveal>
          <Reveal delay={0.3}>
            <Text className="max-w-2xl text-lg">
              Exploring the intersection of mobile development, fullstack engineering, and 
              industrial IoT. Hover over the nodes to explore my proficiency.
            </Text>
          </Reveal>
        </div>

        <Reveal width="100%" delay={0.5}>
          <OrbitalSystem />
        </Reveal>
      </Container>
    </Section>
  );
}
