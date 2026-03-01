

## Targeted Updates Plan

Four files need changes. All are small, surgical edits.

### 1. Theme Toggle — `src/components/ThemeToggle.tsx`

**Line 25**: Change light mode track color from `hsl(var(--primary))` to `#121212`
**Line 30**: Change light mode knob from `white` to `#FBFBF9`

### 2. Step Labels — `src/components/ProcessNodesRow.tsx`

**Line 99**: Change non-active label class from `text-foreground/70` to `text-foreground` so labels are solid `#121212` by default in light mode.

### 3. Section Labels — `src/index.css`

After line 118 (end of `.section-label span`), add:
```css
[data-theme="light"] .section-label span {
  color: #121212;
}
```
This changes "PROJECTS", "ABOUT", "CONTACT" labels from `#D4F53C` to `#121212` in light mode only. Dark mode stays lime.

### 4. Dark Mode Project Card Stack Tags — `src/index.css`

**Lines 315-321**: Replace the `.project-card-label-stack` rules:
- Default: `color: #121212` (solid, not `rgba(0,0,0,0.5)`)
- Hover: `color: #D4F53C` (solid, no opacity)

```css
.project-card-label-stack {
  color: #121212;
}
.project-card:hover .project-card-label-stack {
  color: #D4F53C;
}
```

### Files changed
| File | Change |
|------|--------|
| `ThemeToggle.tsx` | Toggle track `#121212`, knob `#FBFBF9` in light mode |
| `ProcessNodesRow.tsx` | Step label default `text-foreground` (no `/70`) |
| `src/index.css` | Light mode section labels `#121212`; stack tags solid hex |

