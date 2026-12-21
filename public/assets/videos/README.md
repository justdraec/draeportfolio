# Promotional Video Assets

Drop compressed H.264 `.mp4` (and optional `.webm`) video files plus poster `.jpg`/`.webp` thumbnails here, then wire `posterUrl` and `videoSources` in `src/data/videoAssets.ts`:

1. `laundrae-fb-hook-ad.mp4` (`9:16`)
2. `laundrae-counter-demo.mp4` (`9:16`)
3. `laundrae-owner-monitoring.mp4` (`9:16`)
4. `laundrae-taglish-onboarding.mp4` (`16:9`)
5. `laundrae-website-launch.mp4` (`16:9`)

Videos are only loaded inside the `<dialog>` lightbox when clicked (zero initial page-load bandwidth).
