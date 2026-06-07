"use client";

import Container from "@/components/shared/Container";
import Section from "@/components/shared/Section";
import Reveal from "@/components/ui/Reveal";
import { Heading, Text, GradientText } from "@/components/ui/Typography";
import ExperienceTimeline from "./ExperienceTimeline";

export default function Experience() {
  return (
    <Section id="experience">
      <Container>
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <Reveal>
            <Heading as="h2">
              Professional <GradientText>Journey</GradientText>
            </Heading>
          </Reveal>
          <Reveal delay={0.3}>
            <Text className="max-w-2xl text-lg">
              A timeline of my key projects, professional experiences, and the technical 
              milestones I've achieved along the way.
            </Text>
          </Reveal>
        </div>

        <ExperienceTimeline />
      </Container>
    </Section>
  );
}
