---
name: ui-deslop-audit
description: Audit this site's visual hierarchy and copy for generic AI styling before a frontend rewrite.
---

# UI deslop audit

Own diagnosis, not theme tokens or final verification. Use with
`heroui-design-system` for implementation and `ux-polish-review` for checks.
These are local critique guidelines, not an installation of external tooling.

1. Read the current components, editable content, and global CSS. Record specific
   file-level findings before editing; do not assume every card or gradient is bad.
2. Remove generic SaaS clichés and robotic marketing copy. Prefer concise,
   concrete booking instructions. Never invent rider availability, reviews,
   statistics, safety guarantees, or service promises.
3. Replace repetitive three-column icon-card grids with the structure the content
   needs: ordered steps, short lists, dividers, or a genuine grouped surface.
4. Remove gratuitous gradients, glows, oversized shadows, nested decorative
   containers, inconsistent radii, and overcrowded layouts.
5. Establish a clear heading/action hierarchy and intentional whitespace. Keep
   one obvious booking action; no eyebrow text above headings.
6. Preserve existing useful information and behavior. This project uses TinaCMS:
   keep copy editable and shared labels connected; never re-hardcode copy.
7. Output a concise audit, exact token/component plan, and touched files before
   implementation. Distinguish observable issues from stylistic preferences.
