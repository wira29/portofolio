# Epic 8: Experience Timeline Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a premium vertical interactive timeline to showcase Wira's professional journey and key projects.

**Architecture:** A vertical timeline with a central progress line that animates as the user scrolls. Alternating cards (left/right) with scroll-reveal entrance. Detailed hover states for each experience item.

**Tech Stack:** Next.js 15, Framer Motion, GSAP (for scroll line), Lucide Icons, Tailwind CSS.

---

### Task 1: Experience Data & Constants

**Files:**
- Create: `src/constants/experience.ts`

- [ ] **Step 1: Define experience data**
Include company/project name, role, duration, description, and technologies for each item mentioned in DESIGN.md (GrowScan, AnemiaCare, MiJurnal, etc.).

- [ ] **Step 2: Commit**
```bash
git add src/constants/experience.ts
git commit -m "feat: add experience timeline constants"
```

### Task 2: Timeline Item Component

**Files:**
- Create: `src/sections/Experience/TimelineItem.tsx`

- [ ] **Step 1: Implement TimelineItem component**
A responsive card that displays role, company, duration, and description. Include technology tags. Use alternating layout (left/right) on desktop.

- [ ] **Step 2: Add hover effects**
Scale card on hover and enhance the visual of technologies used.

- [ ] **Step 3: Commit**
```bash
git add src/sections/Experience/TimelineItem.tsx
git commit -m "feat: add interactive timeline item component"
```

### Task 3: Vertical Timeline Structure & Progress Line

**Files:**
- Create: `src/sections/Experience/ExperienceTimeline.tsx`

- [ ] **Step 1: Implement Timeline container**
A vertical container with a central line.

- [ ] **Step 2: Implement Scroll-triggered Progress Line**
Use Framer Motion `useScroll` to animate the height of the timeline line as the user scrolls through the section.

- [ ] **Step 3: Commit**
```bash
git add src/sections/Experience/ExperienceTimeline.tsx
git commit -m "feat: implement vertical timeline with scroll progress line"
```

### Task 4: Experience Section Integration

**Files:**
- Create: `src/sections/Experience/Experience.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Assemble the Experience section**
Combine the `ExperienceTimeline` with a section heading and description.

- [ ] **Step 2: Update Home Page**
Replace the experience placeholder in `src/app/page.tsx`.

- [ ] **Step 3: Commit**
```bash
git add src/sections/Experience/Experience.tsx src/app/page.tsx
git commit -m "feat: integrate experience timeline section"
```
