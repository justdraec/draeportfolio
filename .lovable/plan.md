

## Fix: Update subtitle color in light mode project modal

In `src/components/ProjectsSection.tsx`, the section headings ("The Challenge", "The Solution", "The Impact") use `text-primary` which maps to the lime green `#D4F53C` — too bright on the light background.

### Change

Update the three `<h4>` subtitle elements to use a conditional color: `#b4d10d` in light mode, keep `text-primary` in dark mode.

**File: `src/components/ProjectsSection.tsx`**

Replace the three `<h4>` tags that have `text-primary`:
- Instead of `className="... text-primary"`, use inline `style={{ color: isLight ? "#b4d10d" : "#d4f53c" }}` alongside the existing classes (removing `text-primary`).

This affects lines ~284, ~289, ~296 (the Challenge, Solution, Impact headings). Also apply to tech pills text color: change from `#d4f53c` to `#b4d10d` in light mode.

