

## Light Mode Project Modal Styling

The user wants the **ProjectModal** (the expanded view when clicking a project card) to have a light-mode-aware theme. Currently the modal uses hardcoded dark colors (`#141414` background, white text, `#aaaaaa` body text, `#1f1f1f` pill backgrounds).

### What to change

In `src/components/ProjectsSection.tsx`, make the `ProjectModal` component theme-aware for light mode:

1. **Modal background**: Change from hardcoded `#141414` to use a CSS class that switches to the bone white background (`hsl(var(--background))`) in light mode
2. **Modal overlay**: Keep dark overlay for both modes (works well for focus)
3. **Title text**: `#121212` in light mode (currently hardcoded white)
4. **Subtitle headings** ("The Challenge", "The Solution", "The Impact"): `#D4F53C` in both modes (already using `text-primary` class, which maps to lime — this already works)
5. **Tech stack pills**: Background and border adapted for light mode, text stays `#D4F53C`
6. **Body text**: `#121212` with slight opacity in light mode (currently `#aaaaaa`)
7. **Close button**: `#121212` in light mode (currently white)

### Implementation approach

Add a `useTheme` check or use Tailwind/CSS classes to conditionally apply styles. Since the modal uses inline styles heavily, the cleanest approach is to detect the current theme and swap color values accordingly.

**File: `src/components/ProjectsSection.tsx`**

- Read the current theme from `document.documentElement.dataset.theme` (or use a state variable)
- In `ProjectModal`, determine `isLight = theme === "light"`
- Swap inline style values:
  - Modal `background`: `isLight ? "hsl(43, 33%, 95%)" : "#141414"`
  - Title color: `isLight ? "#121212" : "white"`
  - Body text color: `isLight ? "#121212" : "#aaaaaa"`
  - Close button: `isLight ? "#121212" : "white"` with hover to `#D4F53C`
  - Tech pills background: `isLight ? "#e8e8e8" : "#1f1f1f"`, border: `isLight ? "#d0d0d0" : "#2a2a2a"`, text stays `#D4F53C`
  - Overlay backdrop: `isLight ? "rgba(0,0,0,0.6)" : "rgba(0,0,0,0.92)"`

This keeps dark mode completely untouched — all changes are gated behind the `isLight` conditional.

