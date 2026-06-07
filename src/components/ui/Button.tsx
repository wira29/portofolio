"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode, forwardRef } from "react";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "icon";
  size?: "sm" | "md" | "lg" | "icon";
  className?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, variant = "primary", size = "md", className, ...props }, ref) => {
    const variants = {
      primary: "bg-primary-accent text-background hover:shadow-[0_0_20px_rgba(56,189,248,0.4)]",
      secondary: "bg-secondary-accent text-text-primary hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]",
      outline: "border border-white/10 bg-transparent text-text-primary hover:bg-white/5",
      ghost: "bg-transparent text-text-primary hover:bg-white/5",
      icon: "bg-surface border border-white/10 text-text-primary hover:bg-white/5 rounded-full p-3",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-8 py-3 text-base",
      lg: "px-10 py-4 text-lg",
      icon: "p-3",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          "relative inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none",
          variants[variant],
          variant !== "icon" && sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";

export default Button;
