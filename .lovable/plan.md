

## Layered Text-Image Blend Effect for Hero Section

The reference image shows text that weaves through the subject — parts appear behind the cactus, parts in front — creating a depth illusion. The current hero already places "AUTOMATION SPECIALIST" behind the photo, but the text is fully hidden behind it. To achieve the blended look:

### Approach: Dual-layer text with blend mode

1. **Keep existing background text layer** (z-index 1, behind photo) — unchanged
2. **Add a duplicate foreground text layer** (z-index 3, in front of photo) with `mix-blend-mode: screen` (dark theme) so text appears to weave through the portrait
3. The foreground copy will have reduced opacity (~0.4–0.6) so the image remains visible through it, while the combined layers make the text readable
4. On light theme, use `mix-blend-mode: multiply` instead

### File to modify
| File | Change |
|------|--------|
| `src/components/HeroSection.tsx` | Duplicate the giant title `<h1>` as a second layer above the photo with blend mode styling |

### Technical detail
```
Layer stack (bottom to top):
  z[1]  "AUTOMATION SPECIALIST" — full opacity, behind photo
  z[2]  Photo cutout
  z[3]  "AUTOMATION SPECIALIST" — ~50% opacity, mix-blend-mode: screen, in front of photo
```

This creates the illusion that certain parts of the text sit in front of and behind the subject simultaneously, matching the reference aesthetic.

