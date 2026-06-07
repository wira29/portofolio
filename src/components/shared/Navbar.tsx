"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/constants/navigation";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { useActiveSection } from "@/hooks/useActiveSection";
import Container from "./Container";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const scrollDirection = useScrollDirection();
  const activeSection = useActiveSection(NAV_LINKS.map((link) => link.href.replace("#", "")));
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "fixed top-0 z-[90] w-full transition-all duration-300",
        isScrolled ? "bg-background/80 py-4 backdrop-blur-md" : "bg-transparent py-6"
      )}
      role="navigation"
      aria-label="Main Navigation"
    >
      <Container>
        <div className="flex items-center justify-between">
          <Link href="#home" className="group flex items-center gap-2" aria-label="Wira Portfolio Home">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-accent text-background font-bold transition-transform group-hover:rotate-12">
              W
            </div>
            <span className="font-heading text-xl font-bold tracking-tight text-text-primary">
              Wira
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-sm font-medium transition-colors hover:text-primary-accent",
                  activeSection === link.href.replace("#", "")
                    ? "text-primary-accent"
                    : "text-text-secondary"
                )}
                aria-current={activeSection === link.href.replace("#", "") ? "page" : undefined}
              >
                {link.label}
                {activeSection === link.href.replace("#", "") && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute -bottom-1 left-0 h-0.5 w-full bg-primary-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-surface text-text-primary md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-surface md:hidden"
          >
            <Container className="py-8">
              <div className="flex flex-col gap-6">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "text-2xl font-bold font-heading transition-colors",
                      activeSection === link.href.replace("#", "")
                        ? "text-primary-accent"
                        : "text-text-primary"
                    )}
                    aria-current={activeSection === link.href.replace("#", "") ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
