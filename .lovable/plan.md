

## Three Targeted Light-Mode Updates

### 1. Hero Sparkle Star → #121212 in Light Mode

The sparkle star below "SPECIALIST" uses the `.sparkle-star` CSS class which sets `color: hsl(var(--primary))` (lime). 

**Change in `src/index.css`**: Add a light-mode override:
```css
[data-theme="light"] .sparkle-star {
  color: #121212;
}
```

### 2. Step Labels (01, 02, 03) Match Node Glow Color in Light Mode

Currently the STEP labels use `text-primary` when active (lime). In light mode, the node icons already glow with Deep Onyx via CSS overrides. The step labels should match.

**Change in `src/index.css`**: Add:
```css
[data-theme="light"] .process-step-label-active {
  color: #121212 !important;
}
```

**Change in `src/components/ProcessNodesRow.tsx`**: Add a class `process-step-label-active` to the active step label `<motion.div>` so the CSS override can target it. The active condition already exists (`isActive ? "text-primary" : "text-muted-foreground"`).

### 3. Project Cards → #D4F53C Background, Hover to #121212 with Label

Currently cards have a dark radial gradient background. Change to lime (#D4F53C) base with hover transitioning to #121212.

**Changes in `src/components/ProjectsSection.tsx`**:
- Card background: change from dark radial gradient to `#D4F53C`
- Card hover shadow: change to `#121212` border on hover
- Remove the lime overlay on hover (no longer needed since base is lime)
- Icon SVGs: change fill from white to `#121212` for contrast on lime
- On hover: card bg transitions to `#121212`, icons back to white
- Slide-up label badge: keep as-is (already has light mode CSS override to slate)

**Changes in `src/index.css`**:
- Update `.project-card-hover:hover` for light mode to use `#121212` border/shadow
- Update `.project-label-badge` light mode to use `#121212` bg with white text on hover

This requires restructuring the card slightly to support hover background color transitions via CSS classes rather than inline styles, using a light-mode-specific approach.

### Files to modify
- `src/index.css` — sparkle star override, step label override, project card hover overrides
- `src/components/ProcessNodesRow.tsx` — add class to active step label
- `src/components/ProjectsSection.tsx` — card background/hover styling with light-mode classes

