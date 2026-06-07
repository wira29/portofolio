"use client";

import { motion } from "framer-motion";
import Container from "@/components/shared/Container";
import Section from "@/components/shared/Section";
import Reveal from "@/components/ui/Reveal";
import Magnetic from "@/components/ui/Magnetic";
import { Heading, Text, GradientText } from "@/components/ui/Typography";
import { Mail, Briefcase, Code, MessageCircle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Contact() {
  const CONTACT_METHODS = [
    {
      name: "Email",
      icon: Mail,
      label: "wiradarmanurmagikabagaskara@gmail.com",
      href: "mailto:wiradarmanurmagikabagaskara@gmail.com",
      color: "group-hover:text-primary-accent",
    },
    {
      name: "LinkedIn",
      icon: Briefcase,
      label: "Wiradarma Nurmagika Bagaskara",
      href: "https://linkedin.com/in/wiradarma-nurmagika-bagaskara-917859217",
      color: "group-hover:text-highlight",
    },
    {
      name: "GitHub",
      icon: Code,
      label: "@wira29",
      href: "https://github.com/wira29",
      color: "group-hover:text-text-primary",
    },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      label: "+6283848020120",
      href: "https://wa.me/6283848020120",
      color: "group-hover:text-secondary-accent",
    },
  ];

  return (
    <Section id="contact" className="relative">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-accent/10 blur-[120px]" />
      
      <Container>
        <div className="flex flex-col items-center text-center space-y-12">
          <div className="space-y-4">
            <Reveal>
              <Heading as="h2" className="text-4xl md:text-6xl font-bold">
                Let's Build Something <br />
                <GradientText>Amazing Together</GradientText>
              </Heading>
            </Reveal>
            <Reveal delay={0.3}>
              <Text className="max-w-2xl text-lg md:text-xl">
                I'm always open to discussing new projects, creative ideas, or 
                opportunities to be part of your vision.
              </Text>
            </Reveal>
          </div>

          <div className="grid w-full gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl auto-rows-fr">
            {CONTACT_METHODS.map((method, index) => (
              <Reveal key={method.name} delay={0.4 + index * 0.1} width="100%" className="h-full">
                <Magnetic>
                  <a
                    href={method.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col items-center justify-center space-y-4 rounded-3xl border border-white/5 bg-white/5 p-8 transition-all hover:border-primary-accent/20 hover:bg-white/10"
                  >
                    <div className={cn(
                      "flex h-16 w-16 items-center justify-center rounded-2xl bg-surface text-text-secondary transition-all group-hover:scale-110 group-hover:bg-primary-accent/10",
                      method.color
                    )}>
                      <method.icon size={32} />
                    </div>
                    <div className="space-y-1 overflow-hidden w-full">
                      <Text className="text-[10px] font-bold uppercase tracking-widest text-text-muted">
                        {method.name}
                      </Text>
                      <Heading as="h4" className="text-xs font-semibold break-all line-clamp-2 min-h-[2.5rem] flex items-center justify-center">
                        {method.label}
                      </Heading>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-primary-accent opacity-0 transition-opacity group-hover:opacity-100">
                      <span>LET'S CONNECT</span>
                      <ArrowRight size={12} />
                    </div>
                  </a>
                </Magnetic>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
