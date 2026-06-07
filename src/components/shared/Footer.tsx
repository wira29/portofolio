"use client";

import Container from "./Container";
import { Heading, Text } from "../ui/Typography";
import { Briefcase, Code, Mail, MessageCircle } from "lucide-react";
import Magnetic from "../ui/Magnetic";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const SOCIAL_LINKS = [
    { 
      icon: Mail, 
      href: "mailto:wiradarmanurmagikabagaskara@gmail.com", 
      label: "Email" 
    },
    { 
      icon: Briefcase, 
      href: "https://linkedin.com/in/wiradarma-nurmagika-bagaskara-917859217", 
      label: "LinkedIn" 
    },
    { 
      icon: Code, 
      href: "https://github.com/wira29", 
      label: "GitHub" 
    },
    { 
      icon: MessageCircle, 
      href: "https://wa.me/6283848020120", 
      label: "WhatsApp" 
    },
  ];

  return (
    <footer className="border-t border-white/5 bg-background py-12">
      <Container>
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <Heading as="h3" className="text-xl font-bold">
              Wira
            </Heading>
            <Text className="text-xs text-text-muted">
              © {currentYear} Wira. All rights reserved.
            </Text>
          </div>

          <div className="flex items-center gap-6">
            {SOCIAL_LINKS.map((link) => (
              <Magnetic key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary transition-colors hover:text-primary-accent"
                  aria-label={link.label}
                >
                  <link.icon size={20} />
                </a>
              </Magnetic>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
