

## Apply Uploaded HeroSection with Cactus-Style Blend Effect

The user uploaded a revised `HeroSection_1.tsx` that already implements the requested changes:

1. **"SPECIALIST" in white** — both text layers use `<span className="text-white">SPECIALIST</span>`
2. **Text adjusts to image** — `clipPath` removed from the photo so the PNG's natural transparency creates the depth effect; all three layers share one relative container anchored to the photo
3. **Blend mode inline** — Layer 3 uses `mixBlendMode: "screen"` as an inline style (works with existing `.hero-blend-text` CSS for light theme)
4. **z-index bumped** on sparkle star and content below to `z-[4]`/`z-[5]`

### Changes

| File | Change |
|------|--------|
| `src/components/HeroSection.tsx` | Replace with the uploaded file's content — key diffs: split AUTOMATION/SPECIALIST into colored spans, remove `clipPath` and `rounded` from photo, inline `mixBlendMode: "screen"` on layer 3, bump z-indexes on elements below the hero layers |

