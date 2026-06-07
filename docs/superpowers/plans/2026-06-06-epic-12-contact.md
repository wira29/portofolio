# Epic 12: Contact Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a high-impact, professional contact section to convert visitors into opportunities.

**Architecture:** A centered layout with a bold call-to-action. Responsive buttons for various communication channels. Uses `Reveal` for entrance animations and `Magnetic` for button interactions.

**Tech Stack:** Next.js 15, Framer Motion, Lucide Icons, Tailwind CSS.

---

### Task 1: Contact Section Structure & Content

**Files:**
- Create: `src/sections/Contact/Contact.tsx`

- [ ] **Step 1: Implement basic Contact layout**
Centered section with a bold heading "Let's Build Something Amazing Together" and a descriptive subtext.

- [ ] **Step 2: Add decorative background**
Implement a subtle radial glow or mesh gradient to make the section stand out.

- [ ] **Step 3: Commit**
```bash
git add src/sections/Contact/Contact.tsx
git commit -m "feat: add contact section base structure"
```

### Task 2: Interactive Communication Buttons

**Files:**
- Modify: `src/sections/Contact/Contact.tsx`

- [ ] **Step 1: Implement Contact Buttons**
Create buttons for Email, LinkedIn, GitHub, and WhatsApp using the `Button` component and `Magnetic` wrapper.

- [ ] **Step 2: Add hover icons and transitions**
Ensure icons animate smoothly and buttons have consistent premium styling.

- [ ] **Step 3: Commit**
```bash
git add src/sections/Contact/Contact.tsx
git commit -m "feat: add interactive contact and social buttons"
```

### Task 3: Home Page Integration

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Replace contact placeholder**
Update `src/app/page.tsx` to use the new `Contact` section.

- [ ] **Step 2: Commit**
```bash
git add src/app/page.tsx
git commit -m "feat: integrate contact section into home page"
```
