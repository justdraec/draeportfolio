

## Revert Light Mode Project Cards + Apply Lime Effect to Dark Mode

### What changes

**1. Remove light-mode lime card overrides (src/index.css lines 374-395)**
Delete the entire block that sets lime background, onyx hover, and icon color flips for `[data-theme="light"]`. The previous slate hover styles at lines 321-333 remain and will take effect again.

**2. Add dark-mode project card styles (src/index.css)**
Add new rules (no `[data-theme]` prefix needed since dark is default, but we'll scope to avoid conflicts):
```css
[data-theme="dark"] .project-card-hover {
  background: #D4F53C !important;
  border-color: rgba(212,245,60,0.2) !important;
}
[data-theme="dark"] .project-card-hover svg {
  fill: #121212 !important;
  stroke: #121212 !important;
}
[data-theme="dark"] .project-card-hover:hover {
  background: #121212 !important;
  box-shadow: 0 0 0 2px #121212, 0 0 32px rgba(18,18,18,0.3) !important;
}
[data-theme="dark"] .project-card-hover:hover svg {
  fill: white !important;
  stroke: white !important;
}
[data-theme="dark"] .project-card-hover:hover .project-label-badge {
  background: #121212 !important;
  color: #ffffff !important;
}
```

**3. Update inline card styles (src/components/ProjectsSection.tsx)**
The card currently has an inline `background: radial-gradient(...)` which will fight with the CSS override. Remove the inline background style so the CSS class can control it. Add `transition-colors duration-300` for smooth hover transitions.

### Files to modify
- `src/index.css` — delete lines 374-395, add dark-mode card rules
- `src/components/ProjectsSection.tsx` — remove inline background style from card div

