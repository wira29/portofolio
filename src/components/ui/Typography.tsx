import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface TypographyProps {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
}

export function Heading({ children, className, as: Component = "h2" }: TypographyProps) {
  const styles = {
    h1: "text-5xl font-bold sm:text-7xl font-heading tracking-tight text-text-primary",
    h2: "text-4xl font-bold sm:text-5xl font-heading tracking-tight text-text-primary",
    h3: "text-2xl font-bold sm:text-3xl font-heading tracking-tight text-text-primary",
    h4: "text-xl font-bold sm:text-2xl font-heading text-text-primary",
    h5: "text-lg font-bold sm:text-xl font-heading text-text-primary",
    h6: "text-base font-bold sm:text-lg font-heading text-text-primary",
    p: "",
    span: "",
  };

  return (
    <Component className={cn(styles[Component as keyof typeof styles], className)}>
      {children}
    </Component>
  );
}

export function Text({ children, className, as: Component = "p" }: TypographyProps) {
  return (
    <Component className={cn("text-text-secondary leading-relaxed", className)}>
      {children}
    </Component>
  );
}

export function GradientText({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("bg-gradient-to-r from-primary-accent via-highlight to-secondary-accent bg-clip-text text-transparent", className)}>
      {children}
    </span>
  );
}
