

## Plan: Standardize Widths, Font Hierarchy, and Custom Scrollbar

### 1. Standardize Section Widths

**Current state**: HowWeWork, Projects, About, and Contact all use the same `container mx-auto px-6` pattern. Hero is full-width centered (no container). Despite identical markup, the sections may render at different widths due to the Tailwind `container` class having `padding: 2rem` (32px) in config while `px-6` (24px) overrides it inconsistently.

**Fix**: Remove the `padding: "2rem"` from the Tailwind container config (or set it to match `px-6`). Then ensure all non-Hero sections use the exact same wrapper:
```
<section className="py-24 relative overflow-hidden">
  <div className="container mx-auto px-6 relative z-10">
```

Files: `tailwind.config.ts`, verify all four section components use identical wrappers.

### 2. Branded Font Hierarchy

**Current state**: Fonts are imported (Bebas Neue, Space Grotesk, Inter, Dancing Script) but usage is inconsistent — `body` defaults to Inter in CSS, while Tailwind config sets `font-sans` to Space Grotesk. Headings mix inline `fontFamily` styles with Tailwind classes.

**Fix** — establish a clear hierarchy in `src/index.css` base layer and enforce it:

| Role | Font | Usage |
|------|------|-------|
| **Display / H1** | Bebas Neue (`font-display`) | Hero title, modal titles, section main headings |
| **Headings / H2-H4** | Space Grotesk Bold (`font-sans`) | Section headings, card titles |
| **Body** | Space Grotesk Regular (`font-sans`) | Paragraphs, form fields |
| **Labels / UI** | Inter (`font-body` or explicit) | Section labels, nav links, buttons, pills, small caps |
| **Signature** | Dancing Script (`font-brittany`) | The "D" monogram |

Changes:
- **`src/index.css`**: Change `body` font-family from Inter to Space Grotesk (matching Tailwind `font-sans`). Add base heading styles.
- **`src/components/HowWeWorkSection.tsx`**: Ensure h2 uses `font-display` (Bebas Neue) for consistency with the display heading pattern, or keep as `font-bold` Space Grotesk if that's the intended style for sub-page headings. Will standardize to one pattern.
- **`src/components/ProjectsSection.tsx`**: Modal title already uses Bebas Neue inline — convert to `font-display` class.
- **`src/components/admin/CMSEditor.tsx`** and **`AdminDashboard.tsx`**: Ensure admin UI uses the same font stack.

### 3. On-Brand Custom Scrollbar

Add branded scrollbar styles to `src/index.css` that apply globally (site, modals, containers, admin):

- **Track**: transparent or subtle dark (`#1a1a1a` dark / `#f0ede6` light)
- **Thumb**: Electric Lime `#D4F53C` with rounded corners, slightly thinner (6-8px)
- **Hover**: Brighter lime on hover
- **Light mode**: Dark thumb (`#121212`) on bone white track

Applied via:
- `*::-webkit-scrollbar`, `*::-webkit-scrollbar-track`, `*::-webkit-scrollbar-thumb` (Webkit)
- `scrollbar-color` and `scrollbar-width` (Firefox)
- This covers the page body, the project modal `overflow-y-auto`, admin dashboard scroll areas, and any Radix ScrollArea components.

Also update the project modal's `overflow-y-auto` container in `ProjectsSection.tsx` to inherit the global scrollbar styles.

### Files Changed

| File | Changes |
|------|---------|
| `tailwind.config.ts` | Fix container padding to align with `px-6` |
| `src/index.css` | Body font → Space Grotesk, base heading styles, global scrollbar CSS (dark + light mode) |
| `src/components/HowWeWorkSection.tsx` | Standardize heading font class |
| `src/components/ProjectsSection.tsx` | Modal title → `font-display` class, ensure section wrapper matches |
| `src/components/AboutSection.tsx` | Verify section wrapper matches |
| `src/components/ContactSection.tsx` | Verify section wrapper matches |
| `src/pages/AdminDashboard.tsx` | Remove inline fontFamily, use Tailwind classes; scrollbar inherits globally |
| `src/components/admin/CMSEditor.tsx` | Font consistency check |

