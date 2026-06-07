# Epic 4: Navigation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a premium, responsive, and highly interactive navigation experience.

**Architecture:** A sticky `Navbar` component with glassmorphism styling. Uses a custom hook for scroll direction detection and active section tracking. Framer Motion for menu transitions and hover effects.

**Tech Stack:** Next.js 15, Framer Motion, Lucide Icons, clsx/tailwind-merge.

---

### Task 1: Navigation Constants & Hooks

**Files:**
- Create: `src/constants/navigation.ts`
- Create: `src/hooks/useActiveSection.ts`
- Create: `src/hooks/useScrollDirection.ts`

- [ ] **Step 1: Define navigation links**
Include Home, About, Experience, Projects, Skills, Contact.

- [ ] **Step 2: Create useActiveSection hook**
Use `IntersectionObserver` to track which section is currently in view.

- [ ] **Step 3: Create useScrollDirection hook**
Detect if the user is scrolling up or down to hide/show the navbar.

- [ ] **Step 4: Commit**
```bash
git add src/constants/navigation.ts src/hooks/
git commit -m "feat: add navigation constants and hooks"
```

### Task 2: Navbar Component Structure

**Files:**
- Create: `src/components/shared/Navbar.tsx`

- [ ] **Step 1: Implement basic Navbar layout**
Sticky position, glassmorphism background, logo, and desktop links.

- [ ] **Step 2: Implement Scroll Hide/Show behavior**
Use the `useScrollDirection` hook to translate the navbar out of view when scrolling down.

- [ ] **Step 3: Commit**
```bash
git add src/components/shared/Navbar.tsx
git commit -m "feat: implement sticky navbar with scroll hide/show"
```

### Task 3: Mobile Navigation

**Files:**
- Modify: `src/components/shared/Navbar.tsx`

- [ ] **Step 1: Create mobile menu overlay**
Fullscreen or slide-in menu for mobile devices with Framer Motion animations.

- [ ] **Step 2: Add Hamburger icon with animation**
Animate the icon when the menu opens/closes.

- [ ] **Step 3: Commit**
```bash
git add src/components/shared/Navbar.tsx
git commit -m "feat: add responsive mobile navigation"
```

### Task 4: Interactive Effects & Active State

**Files:**
- Modify: `src/components/shared/Navbar.tsx`

- [ ] **Step 1: Add hover underline animation**
Use Framer Motion's `layoutId` for a smooth moving underline between links.

- [ ] **Step 2: Integrate active section state**
Highlight the current section's link in the navbar.

- [ ] **Step 3: Commit**
```bash
git add src/components/shared/Navbar.tsx
git commit -m "feat: add navbar interactive effects and active state"
```

### Task 5: Integration

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Add Navbar to Root Layout**
Ensure the navbar is present on all pages.

- [ ] **Step 2: Commit**
```bash
git add src/app/layout.tsx
git commit -m "chore: integrate navbar into root layout"
```
