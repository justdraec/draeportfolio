

## Make "SPECIALIST" White in Hero Section

Currently the entire hero title ("AUTOMATION SPECIALIST") uses `text-primary`. The fix is to wrap "SPECIALIST" in a `<span>` with white color.

### Change in `src/components/HeroSection.tsx`
In the `<h1>` element (around line 91-96), change from:
```tsx
<h1 className="... text-primary">
  AUTOMATION<br />SPECIALIST
</h1>
```
To:
```tsx
<h1 className="... text-primary">
  AUTOMATION<br />
  <span className="text-white">SPECIALIST</span>
</h1>
```

Single file change, no other modifications needed.

