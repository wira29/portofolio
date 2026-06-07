"use client";

import Container from "@/components/shared/Container";
import Section from "@/components/shared/Section";
import Reveal from "@/components/ui/Reveal";
import { Heading, Text, GradientText } from "@/components/ui/Typography";
import ProjectGrid from "./ProjectGrid";

export default function Projects() {
  return (
    <Section id="projects" className="bg-background/50">
      <Container>
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <Reveal>
            <Heading as="h2">
              Featured <GradientText>Showcase</GradientText>
            </Heading>
          </Reveal>
          <Reveal delay={0.3}>
            <Text className="max-w-2xl text-lg">
              A selection of my most significant projects across mobile development, 
              fullstack engineering, and industrial IoT solutions.
            </Text>
          </Reveal>
        </div>

        <ProjectGrid />
      </Container>
    </Section>
  );
}
