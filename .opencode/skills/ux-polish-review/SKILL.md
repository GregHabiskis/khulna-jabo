---
name: ux-polish-review
description: Verify responsive behavior, accessibility, links, and interactions after this site's UI changes.
---

# UX polish review

Own final verification, not a second visual style. Review the implemented
`heroui-design-system` against the `ui-deslop-audit` findings.

1. Check 375px, 768px, 1024px, and 1440px layouts; include 320px when compact
   forms are changed. Look for document overflow, overlap, clipping, and awkward
   wrapping. Check focus and active states in a real browser.
2. Measure WCAG AA contrast: normal text 4.5:1; large text and meaningful control
   boundaries 3:1. Report measured combinations and untested states honestly.
3. Verify semantic header/main/nav/section/button structure, heading hierarchy,
   accessible field labels, visible keyboard focus, focus order, and error
   associations. Keep required labels marked and interactive targets usable.
4. Check all internal anchors and contact destinations. Do not send real phone,
   WhatsApp, Telegram, or booking requests just to test a link.
5. Exercise mobile menu open/close/Escape, FAQ disclosure, validation, submission
   success/error/reset, date formatting and service-hour rejection. Mock
   submissions; preview must never create leads.
6. Preserve Tina live preview and shared labels. Verify representative edits if
   content rendering or prop flow changed. Preserve noindex on preview routes.
7. Run focused tests, type checking, `pnpm lint`, and `pnpm build`. Report exact
   commands, exit status, evidence paths, and limitations. Never claim WCAG
   conformance from automated checks alone.
