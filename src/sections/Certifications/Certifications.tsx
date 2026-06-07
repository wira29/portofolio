"use client";

import Container from "@/components/shared/Container";
import Section from "@/components/shared/Section";
import Reveal from "@/components/ui/Reveal";
import { Heading, Text, GradientText } from "@/components/ui/Typography";
import CertificationCarousel from "./CertificationCarousel";

export default function Certifications() {
  return (
    <Section id="certifications">
      <Container>
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <Reveal>
            <Heading as="h2">
              Verified <GradientText>Credentials</GradientText>
            </Heading>
          </Reveal>
          <Reveal delay={0.3}>
            <Text className="max-w-2xl text-lg">
              A showcase of my professional certifications and technical validations from 
              industry-leading organizations.
            </Text>
          </Reveal>
        </div>
      </Container>
      
      <Reveal width="100%" delay={0.5}>
        <CertificationCarousel />
      </Reveal>
    </Section>
  );
}
