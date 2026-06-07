import Container from "@/components/shared/Container";
import Section from "@/components/shared/Section";
import Button from "@/components/ui/Button";
import { Card, GlassCard } from "@/components/ui/Card";
import Magnetic from "@/components/ui/Magnetic";
import Reveal from "@/components/ui/Reveal";
import { Heading, Text, GradientText } from "@/components/ui/Typography";

export default function DesignSystemPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <Section>
        <Container>
          <div className="mb-20 space-y-4">
            <Reveal>
              <Heading as="h1">Design System</Heading>
            </Reveal>
            <Reveal delay={0.3}>
              <Text className="text-xl">
                Reusable components and animations built for the premium portfolio experience.
              </Text>
            </Reveal>
          </div>

          <div className="space-y-24">
            {/* Typography */}
            <section className="space-y-8">
              <Reveal>
                <Heading as="h2" className="border-b border-white/10 pb-4">
                  Typography
                </Heading>
              </Reveal>
              <div className="space-y-4">
                <Reveal delay={0.1}>
                  <Heading as="h1">Heading 1</Heading>
                </Reveal>
                <Reveal delay={0.2}>
                  <Heading as="h2">Heading 2</Heading>
                </Reveal>
                <Reveal delay={0.3}>
                  <Heading as="h3">Heading 3</Heading>
                </Reveal>
                <Reveal delay={0.4}>
                  <GradientText className="text-4xl font-bold font-heading">
                    Gradient Heading Text
                  </GradientText>
                </Reveal>
                <Reveal delay={0.5}>
                  <Text>
                    Body text: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                    eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  </Text>
                </Reveal>
              </div>
            </section>

            {/* Buttons */}
            <section className="space-y-8">
              <Reveal>
                <Heading as="h2" className="border-b border-white/10 pb-4">
                  Buttons & Interactivity
                </Heading>
              </Reveal>
              <div className="flex flex-wrap gap-4">
                <Button variant="primary">Primary Button</Button>
                <Button variant="secondary">Secondary Button</Button>
                <Button variant="outline">Outline Button</Button>
                <Button variant="ghost">Ghost Button</Button>
                <Magnetic>
                  <Button variant="primary">Magnetic Button</Button>
                </Magnetic>
              </div>
              <Text className="mt-4">
                The custom cursor reacts when hovering over these interactive elements.
              </Text>
            </section>

            {/* Cards */}
            <section className="space-y-8">
              <Reveal>
                <Heading as="h2" className="border-b border-white/10 pb-4">
                  Cards
                </Heading>
              </Reveal>
              <div className="grid gap-6 md:grid-cols-2">
                <Reveal delay={0.1}>
                  <Card>
                    <Heading as="h3" className="mb-2">
                      Standard Card
                    </Heading>
                    <Text>
                      A clean, bordered card with a solid background for standard content blocks.
                    </Text>
                  </Card>
                </Reveal>
                <Reveal delay={0.2}>
                  <GlassCard>
                    <Heading as="h3" className="mb-2">
                      Glass Card
                    </Heading>
                    <Text>
                      A premium glassmorphism card with backdrop blur and dynamic gradient hover
                      effects.
                    </Text>
                  </GlassCard>
                </Reveal>
              </div>
            </section>

            {/* Scroll Animations */}
            <section className="space-y-8">
              <Reveal>
                <Heading as="h2" className="border-b border-white/10 pb-4">
                  Scroll Animations
                </Heading>
              </Reveal>
              <div className="grid gap-20">
                {[1, 2, 3].map((i) => (
                  <Reveal key={i} delay={i * 0.1}>
                    <GlassCard className="h-64 flex items-center justify-center">
                      <Heading as="h3">Revealing Item {i}</Heading>
                    </GlassCard>
                  </Reveal>
                ))}
              </div>
            </section>
          </div>
        </Container>
      </Section>
    </main>
  );
}
