# Epic 9: Featured Projects Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Showcase Wira's best work through a premium, interactive project gallery.

**Architecture:** A responsive grid of `ProjectCard` components. Cards feature 3D tilt interaction and category filtering. Uses `Reveal` for entrance and Framer Motion for filter transitions.

**Tech Stack:** Next.js 15, Framer Motion, Lucide Icons, Tailwind CSS.

---

### Task 1: Project Data & Constants

**Files:**
- Create: `src/constants/projects.ts`

- [ ] **Step 1: Define project data**
Include name, description, role, tech stack, category (Mobile, Fullstack, IoT), and placeholder image for each project mentioned in DESIGN.md.

- [ ] **Step 2: Commit**
```bash
git add src/constants/projects.ts
git commit -m "feat: add featured projects constants"
```

### Task 2: Project Card Component

**Files:**
- Create: `src/components/ui/ProjectCard.tsx`

- [ ] **Step 1: Implement ProjectCard layout**
A premium card with image area, title, tech stack tags, and a "View Details" button.

- [ ] **Step 2: Implement 3D Tilt Effect**
Reuse the 3D tilt logic from `ProfileImage` or create a reusable `Tilt` wrapper.

- [ ] **Step 3: Add Glow Border & Hover Effects**
Implement the specific hover interactions from DESIGN.md (slight lift, shadow increase, border glow).

- [ ] **Step 4: Commit**
```bash
git add src/components/ui/ProjectCard.tsx
git commit -m "feat: add interactive project card with 3d tilt"
```

### Task 3: Project Grid & Filtering System

**Files:**
- Create: `src/sections/Projects/ProjectGrid.tsx`

- [ ] **Step 1: Implement Filtering logic**
State management for current category (All, Mobile, Fullstack, IoT).

- [ ] **Step 2: Implement Animated Grid**
Use Framer Motion's `layout` prop for smooth transitions when filtering projects.

- [ ] **Step 3: Commit**
```bash
git add src/sections/Projects/ProjectGrid.tsx
git commit -m "feat: implement animated project grid with filtering"
```

### Task 4: Projects Section Integration

**Files:**
- Create: `src/sections/Projects/Projects.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Assemble the Projects section**
Combine `ProjectGrid` with a section heading and category filter buttons.

- [ ] **Step 2: Update Home Page**
Replace the projects placeholder in `src/app/page.tsx`.

- [ ] **Step 3: Commit**
```bash
git add src/sections/Projects/Projects.tsx src/app/page.tsx
git commit -m "feat: integrate featured projects section"
```
