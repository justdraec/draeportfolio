

## Plan: Add "Powered By" Subsection to About Section

### What
Add a "Powered By" label with the Style Driven SVG logo below the photo + social bar in the left column of the About section.

### Changes

| Action | File |
|--------|------|
| Copy | `user-uploads://style-driven-logo-2026-2.svg` → `src/assets/logos/style-driven.svg` (overwrite existing) |
| Edit | `src/components/AboutSection.tsx` — add a "Powered By" block below the `SocialBar` inside the left column's `motion.div` |

### Layout
Below the social bar, add a small animated block:
- Muted uppercase label "Powered By" (same style as other section labels — `text-muted-foreground`, small, tracking-wider)
- The Style Driven SVG logo imported as a component/image, sized to ~200px width
- Wrapped in the same `fadeUp` animation variant for consistency
- Subtle top margin (`mt-8`) to separate from the social bar

