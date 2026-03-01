

## Light Mode Color Palette Update

This is a light-mode-only styling overhaul. No dark mode changes. The work spans CSS variables and several component files.

### Files to modify

| File | Changes |
|------|---------|
| `src/index.css` | Update `[data-theme="light"]` CSS variables to match the new palette |
| `src/components/HeroSection.tsx` | Light-mode-aware classes for "SPECIALIST" text, body text, buttons |
| `src/components/Navigation.tsx` | No changes needed — already uses `text-foreground` which maps to CSS vars |
| `src/components/Footer.tsx` | Light-mode footer text and border styling |
| `src/components/AboutSection.tsx` | Photo frame border, "D" watermark color, body text colors |
| `src/components/ContactSection.tsx` | Input field styling, contact text colors, form border/focus |
| `src/components/HowWeWorkSection.tsx` | Heading/subtitle text colors |
| `src/components/ProcessNodesRow.tsx` | Step card background, border, hover states for light mode |
| `src/components/ProjectsSection.tsx` | Minor adjustments (cards are intentionally dark) |

### Step 1 — Update CSS Variables (`src/index.css`)

Update `[data-theme="light"]` block:
- `--background`: convert `#FBFBF9` to HSL → `60 20% 98%`
- `--foreground`: `#121212` → `0 0% 7%`
- `--card` / `--popover`: `#F4FBD9` (Glass Lime) → `72 80% 91%`
- `--card-foreground` / `--popover-foreground`: `0 0% 7%`
- `--muted-foreground`: `#64748B` → `215 16% 47%`
- `--muted`: Glass Lime
- `--secondary` / `--secondary-foreground`: match card / foreground
- `--border` / `--input`: `#121212` at ~10% → `0 0% 85%` (visual equivalent of rgba(18,18,18,0.10) on white bg)
- `--surface`: match card

### Step 2 — Hero Section (`src/components/HeroSection.tsx`)

- "SPECIALIST" span: change `text-white` to `text-foreground` (which is #121212 in light, white in dark — wait, dark foreground is white already). Actually `text-white` works for dark but in light mode we need `#121212`. Use `text-foreground` since foreground is white in dark, #121212 in light. But currently it says `text-white` which was just added. Change to `text-foreground`.
- Actually reviewing: in dark mode `--foreground` is `0 0% 100%` (white), in light mode we're setting it to `0 0% 7%` (#121212). So `text-foreground` works perfectly for both modes.
- Body paragraph: already uses `text-muted-foreground` — will auto-update via CSS var
- "GET IN TOUCH" button: add light-mode hover with Glass Lime. Use `[data-theme="light"] &` or just add a class. Simpler: add `hover:bg-[#F4FBD9]` with a dark mode override. Actually, use `data-[theme=light]` approach or just set hover to a subtle color that works. Since the button already has `hover:bg-foreground hover:text-background`, in light mode that would make it dark bg + light text which is fine, but user wants `hover:bg-[#F4FBD9]` in light mode. Best approach: remove the current hover styles and use CSS-variable-aware classes. Or add a themed wrapper. Simplest: use a custom CSS class in index.css.

### Step 3 — About Section (`src/components/AboutSection.tsx`)

- "D" watermark: add `opacity-20` and use `text-foreground` (already is `text-foreground`)
- Photo frame border: change from `border: 2px solid hsl(var(--primary))` to use `border-border` in light mode or keep primary. User says "1px solid #121212/10" — use `hsl(var(--border))`.
- Body text: first paragraph already `text-muted-foreground`. Second paragraph is `text-foreground/80` — change to `text-muted-foreground`.

### Step 4 — Contact Section (`src/components/ContactSection.tsx`)

- Input fields: update `bg-card` (will auto-update to Glass Lime via CSS var, but user wants `#FBFBF9` for inputs). Need to use `bg-background` instead of `bg-card` for inputs. Border already uses `border-border`. Focus border already `focus:border-primary`.
- "Looking to start a project..." text: change from `text-muted-foreground` to differentiate heading vs body. User says heading should be `#121212` — use `text-foreground`.
- "Manila, Philippines": already `text-foreground text-sm` — user wants `#64748B`. Change to `text-muted-foreground`.
- Input border radius: change `rounded-xl` to `rounded-lg`.

### Step 5 — Process/Steps Section

- Step cards (`TextCard`): add light-mode card background. Currently uses `bg-card/60`. The card CSS var will become Glass Lime, so this works.
- Card border hover: add `hover:border-primary` class.
- Card title: already `text-foreground`, card body already `text-muted-foreground`.

### Step 6 — Footer

- Footer border: already `border-t border-border` — will auto-update.
- Copyright: change to `text-muted-foreground` (already is).
- Footer "D": already `text-foreground`.

### Step 7 — Hero "GET IN TOUCH" button light mode hover

Add CSS in `src/index.css`:
```css
[data-theme="light"] .btn-outline-themed:hover {
  background: #F4FBD9;
  border-color: #121212;
  color: #121212;
}
```
And apply the class in HeroSection.

### Summary of approach

Most changes are achieved by updating the CSS variables in `[data-theme="light"]`. Component-level changes are minimal:
1. CSS variables update (biggest impact)
2. "SPECIALIST" → `text-foreground` instead of `text-white`
3. Contact inputs → `bg-background` instead of `bg-card`
4. Contact "Manila" → `text-muted-foreground`
5. Contact heading → `text-foreground`
6. About second paragraph → `text-muted-foreground`
7. About photo border → `hsl(var(--border))`
8. Hero "GET IN TOUCH" button → themed hover via CSS class
9. Input border radius → `rounded-lg`

