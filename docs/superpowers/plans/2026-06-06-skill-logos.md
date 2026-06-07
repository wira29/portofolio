# Upgrading Skill Logos Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace placeholder emojis in the Technical Ecosystem with authentic, high-quality brand logos.

**Architecture:** Use `@iconify/react` to fetch and render vector brand icons. Update `src/constants/skills.ts` to include Iconify icon strings. Update `SkillNode.tsx` to render the `Icon` component.

**Tech Stack:** Next.js 15, @iconify/react, Tailwind CSS.

---

### Task 1: Install Iconify Dependency

- [ ] **Step 1: Install @iconify/react**
Run: `npm install @iconify/react`

- [ ] **Step 2: Commit**
```bash
git add package.json package-lock.json
git commit -m "chore: install @iconify/react for brand logos"
```

### Task 2: Update Skills Data with Icon IDs

**Files:**
- Modify: `src/constants/skills.ts`

- [ ] **Step 1: Add icon IDs to skills**
Map each technology to its corresponding Iconify identifier (e.g., `logos:flutter`, `logos:laravel`).

- [ ] **Step 2: Commit**
```bash
git add src/constants/skills.ts
git commit -m "feat: add iconify identifiers to skills data"
```

### Task 3: Update SkillNode Component

**Files:**
- Modify: `src/sections/Skills/SkillNode.tsx`

- [ ] **Step 1: Integrate Iconify Icon component**
Import `Icon` from `@iconify/react`. Replace the `getIcon` emoji logic with the `Icon` component.

- [ ] **Step 2: Style icons for consistency**
Ensure all logos fit within the nodes and maintain high visibility against the dark background.

- [ ] **Step 3: Commit**
```bash
git add src/sections/Skills/SkillNode.tsx
git commit -m "feat: render authentic brand logos in skill nodes"
```
