# Epic 2: Design System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a robust, premium, and reusable UI component library based on the design specification.

**Architecture:** Atomic design-inspired components using Tailwind CSS for styling and Framer Motion for micro-interactions. Components will be located in `src/components/ui`.

**Tech Stack:** Next.js 15, Tailwind CSS 4, Framer Motion, Lucide Icons, clsx/tailwind-merge.

---

### Task 1: Typography Components

**Files:**
- Create: `src/components/ui/Typography.tsx`

- [ ] **Step 1: Implement Typography components**
Create `Heading`, `Text`, and `GradientText` components.

```typescript
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface TypographyProps {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
}

export function Heading({ children, className, as: Component = "h2" }: TypographyProps) {
  const styles = {
    h1: "text-5xl font-bold sm:text-7xl font-heading tracking-tight",
    h2: "text-4xl font-bold sm:text-5xl font-heading tracking-tight",
    h3: "text-2xl font-bold sm:text-3xl font-heading tracking-tight",
    h4: "text-xl font-bold sm:text-2xl font-heading",
    h5: "text-lg font-bold sm:text-xl font-heading",
    h6: "text-base font-bold sm:text-lg font-heading",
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
```

- [ ] **Step 2: Commit**
```bash
git add src/components/ui/Typography.tsx
git commit -m "feat: add typography components"
```

### Task 2: Button Components

**Files:**
- Create: `src/components/ui/Button.tsx`

- [ ] **Step 1: Implement Button components**
Create a polymorphic `Button` component with variants (primary, secondary, ghost, icon). Include Framer Motion for hover/tap effects.

- [ ] **Step 2: Commit**
```bash
git add src/components/ui/Button.tsx
git commit -m "feat: add interactive button components"
```

### Task 3: Card Components

**Files:**
- Create: `src/components/ui/Card.tsx`

- [ ] **Step 1: Implement Basic and Glass cards**
Create components for `Card` and `GlassCard` with premium borders and backgrounds.

- [ ] **Step 2: Commit**
```bash
git add src/components/ui/Card.tsx
git commit -m "feat: add card and glass card components"
```

### Task 4: Animation Utilities

**Files:**
- Create: `src/components/ui/Reveal.tsx`
- Create: `src/components/ui/Magnetic.tsx`

- [ ] **Step 1: Implement Reveal component**
Create a scroll-reveal component using Framer Motion.

- [ ] **Step 2: Implement Magnetic wrapper**
Create a component that makes its children magnetically follow the cursor.

- [ ] **Step 3: Commit**
```bash
git add src/components/ui/Reveal.tsx src/components/ui/Magnetic.tsx
git commit -m "feat: add animation utility components"
```

### Task 5: Component Showcase

**Files:**
- Create: `src/app/design-system/page.tsx`

- [ ] **Step 1: Create a design system preview page**
Assemble all components on one page to verify look, feel, and interactions.

- [ ] **Step 2: Commit**
```bash
git add src/app/design-system/page.tsx
git commit -m "feat: add design system preview page"
```
