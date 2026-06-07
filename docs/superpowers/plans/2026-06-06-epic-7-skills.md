# Epic 7: Skills Visualization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a high-end, interactive orbital system to showcase Wira's diverse technical expertise.

**Architecture:** A central "sun" (avatar) with multiple orbiting "planets" (technology nodes). Use Framer Motion for rotation and hover interactions. SVG for orbital paths.

**Tech Stack:** Next.js 15, Framer Motion, Lucide Icons, Tailwind CSS.

---

### Task 1: Skills Data & Constants

**Files:**
- Create: `src/constants/skills.ts`

- [ ] **Step 1: Define skills data**
Include name, icon, description, level, and orbit radius/speed for each technology (Flutter, Laravel, Arduino, etc.).

- [ ] **Step 2: Commit**
```bash
git add src/constants/skills.ts
git commit -m "feat: add skills visualization constants"
```

### Task 2: Skill Node & Tooltip Component

**Files:**
- Create: `src/sections/Skills/SkillNode.tsx`
- Create: `src/sections/Skills/SkillTooltip.tsx`

- [ ] **Step 1: Implement SkillNode component**
An interactive circle with the tech icon that handles hover expansion.

- [ ] **Step 2: Implement SkillTooltip component**
A premium tooltip that shows description and a progress bar for experience level.

- [ ] **Step 3: Commit**
```bash
git add src/sections/Skills/SkillNode.tsx src/sections/Skills/SkillTooltip.tsx
git commit -m "feat: add skill node and tooltip components"
```

### Task 3: Orbital System Component

**Files:**
- Create: `src/sections/Skills/OrbitalSystem.tsx`

- [ ] **Step 1: Implement Orbital System logic**
Calculate node positions along circular paths. Handle continuous rotation using Framer Motion or requestAnimationFrame.

- [ ] **Step 2: Add SVG orbital paths**
Faint circular lines to guide the eye.

- [ ] **Step 3: Commit**
```bash
git add src/sections/Skills/OrbitalSystem.tsx
git commit -m "feat: implement interactive orbital skills system"
```

### Task 4: Skills Section Integration

**Files:**
- Create: `src/sections/Skills/Skills.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Assemble the Skills section**
Combine `OrbitalSystem` with a section heading and description.

- [ ] **Step 2: Update Home Page**
Replace the skills placeholder in `src/app/page.tsx`.

- [ ] **Step 3: Commit**
```bash
git add src/sections/Skills/Skills.tsx src/app/page.tsx
git commit -m "feat: integrate skills visualization section"
```
