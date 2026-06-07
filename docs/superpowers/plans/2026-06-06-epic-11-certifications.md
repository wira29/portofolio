# Epic 11: Certifications Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Showcase Wira's professional credentials through an interactive, animated certifications carousel.

**Architecture:** A horizontal infinite carousel using Framer Motion for drag and scroll behavior. Cards feature advanced CSS animations for shine and zoom effects.

**Tech Stack:** Next.js 15, Framer Motion, Lucide Icons, Tailwind CSS.

---

### Task 1: Certification Data & Constants

**Files:**
- Create: `src/constants/certifications.ts`

- [ ] **Step 1: Define certification data**
Include name, issuer, year, and a placeholder image path for various certifications (e.g., Google, Cisco, Dicoding, etc.).

- [ ] **Step 2: Commit**
```bash
git add src/constants/certifications.ts
git commit -m "feat: add certifications data constants"
```

### Task 2: Certification Card Component

**Files:**
- Create: `src/components/ui/CertificationCard.tsx`

- [ ] **Step 1: Implement CertificationCard layout**
Display certificate image (placeholder), name, issuer, and year.

- [ ] **Step 2: Add Hover Zoom & Shine Animation**
Implement a CSS-based shine effect and Framer Motion zoom on hover.

- [ ] **Step 3: Commit**
```bash
git add src/components/ui/CertificationCard.tsx
git commit -m "feat: add certification card with hover effects"
```

### Task 3: Infinite Horizontal Carousel

**Files:**
- Create: `src/sections/Certifications/CertificationCarousel.tsx`

- [ ] **Step 1: Implement Carousel logic**
Use Framer Motion to create a draggable horizontal container. Handle infinite looping by duplicating items.

- [ ] **Step 2: Add navigation controls (optional but premium)**
Subtle arrows or progress indicators.

- [ ] **Step 3: Commit**
```bash
git add src/sections/Certifications/CertificationCarousel.tsx
git commit -m "feat: implement infinite horizontal certification carousel"
```

### Task 4: Certifications Section Integration

**Files:**
- Create: `src/sections/Certifications/Certifications.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Assemble the Certifications section**
Combine `CertificationCarousel` with a section heading and background elements.

- [ ] **Step 2: Update Home Page**
Replace the certifications placeholder in `src/app/page.tsx`.

- [ ] **Step 3: Commit**
```bash
git add src/sections/Certifications/Certifications.tsx src/app/page.tsx
git commit -m "feat: integrate certifications section"
```
