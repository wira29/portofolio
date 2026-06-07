# Epic 3: Animation Infrastructure Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Establish a centralized and reusable animation architecture using Framer Motion and GSAP for a premium user experience.

**Architecture:** A combination of Framer Motion for component-level animations and GSAP for complex timeline-based and scroll-triggered animations. Custom cursor and scroll progress will be global components.

**Tech Stack:** Next.js 15, Framer Motion, GSAP, ScrollTrigger, Lenis.

---

### Task 1: Framer Motion Animation Variants

**Files:**
- Create: `src/constants/animations.ts`

- [ ] **Step 1: Define reusable animation variants**
Create common animation patterns like FadeUp, FadeIn, Stagger, etc.

```typescript
export const FADE_UP = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

export const STAGGER_CHILDREN = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};
```

- [ ] **Step 2: Commit**
```bash
git add src/constants/animations.ts
git commit -m "feat: add reusable framer motion animation variants"
```

### Task 3: GSAP Global Configuration & ScrollTrigger

**Files:**
- Create: `src/lib/gsap.ts`

- [ ] **Step 1: Setup GSAP with ScrollTrigger**
Register plugins and configure defaults.

- [ ] **Step 2: Commit**
```bash
git add src/lib/gsap.ts
git commit -m "chore: setup global gsap configuration and scrolltrigger"
```

### Task 4: Custom Cursor & Follower

**Files:**
- Create: `src/components/shared/CustomCursor.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Implement Custom Cursor**
Create a premium cursor that follows the mouse with a slight lag (follower) and changes state on hover.

- [ ] **Step 2: Add to Root Layout**
Wrap the application with the custom cursor.

- [ ] **Step 3: Commit**
```bash
git add src/components/shared/CustomCursor.tsx src/app/layout.tsx
git commit -m "feat: implement premium custom cursor"
```

### Task 5: Scroll Progress Indicator

**Files:**
- Create: `src/components/shared/ScrollProgress.tsx`

- [ ] **Step 1: Implement Scroll Progress Bar**
A thin gradient bar at the top of the page indicating scroll depth.

- [ ] **Step 2: Commit**
```bash
git add src/components/shared/ScrollProgress.tsx
git commit -m "feat: add scroll progress indicator"
```
