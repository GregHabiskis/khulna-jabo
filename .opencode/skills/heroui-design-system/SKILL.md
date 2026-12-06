---
name: heroui-design-system
description: Implement the site's cohesive HeroUI semantic tokens and tactile components without replacing the framework.
---

# HeroUI design system

Own implementation, following `ui-deslop-audit`; use `ux-polish-review` to verify.
Reuse installed HeroUI v3, Next.js, and Tailwind v4. Do not install v2 alongside v3,
add competing UI kits, or change CMS/backend/deployment for a styling task.

- Define one palette in `src/app/globals.css`: `background`, `foreground`,
  `content1`–`content4`, `default`, `primary`, `secondary`, `success`, `warning`,
  `danger`, `divider`, `focus`, and corresponding foreground tokens. Map v3
  `accent`, `surface`, `border`, `field`, and status variables to these semantics.
- Register Tailwind aliases so `bg-content1`, `border-divider`, `outline-focus`,
  and semantic color utilities resolve. No disconnected token declarations.
- Use crisp 1px subtle borders and layered surface colors, not muddy shadows.
  Use `rounded-medium` (12px), `rounded-large` (14px), and full radii for pills.
  Cards use 20–24px internal padding; remove redundant nested cards.
- Preserve the current sans-serif font. Use tight heading tracking, balanced
  heading wraps, readable body line-height and restrained line length.
- Interactive controls use 150–200ms transitions, visible keyboard focus,
  distinct hover/selected/disabled states, and subtle press scaling at 0.98.
  Apply press feedback only to actionable controls, not static cards.
- Honor reduced motion. Avoid glows, light sweeps, animated blur, broad
  `transition: all`, decorative motion, and framework rewrites.
- Preserve existing semantics, accessible names, form errors, editable Tina
  content, preview prop wiring, shared actions, and date/time behavior.
