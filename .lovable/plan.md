

## Plan: Add Image Upload to CMS

### What's Needed
The landing page has 6 static images that should be uploadable via the CMS:
- **Hero**: Profile photo (`drae-about.png`)
- **About**: About photo (`drae-about-3.png`)
- **Projects**: 4 workflow screenshots (one per project)

### Implementation

**1. Create Storage Bucket (migration)**
- Create a public `site-media` bucket
- RLS: anyone can read (public site), authenticated users can upload/update/delete

**2. Build `ImageUpload` component** (`src/components/admin/ImageUpload.tsx`)
- Reusable component: shows current image preview, click-to-upload or drag-and-drop
- On upload: pushes file to `site-media` bucket with a deterministic path (e.g. `hero/photo.png`, `projects/opportunity-surfacer.png`)
- Returns the public URL, which gets saved to `site_content` via the existing upsert flow
- Shows upload progress indicator and replace/remove actions

**3. Update CMS Editor sections**
- **HeroEditor**: Add `ImageUpload` for hero photo, saves URL to `site_content` as `hero/photo_url`
- **AboutEditor**: Add `ImageUpload` for about photo, saves as `about/photo_url`
- **ProjectsEditor**: Add `ImageUpload` per project for workflow screenshot, saves URL in the project object's `workflowImage` field

**4. Update landing page components to use CMS image URLs**
- **HeroSection**: Read `getContent("hero", "photo_url", "")` — if truthy use it, else fall back to static import
- **AboutSection**: Same pattern with `about/photo_url`
- **ProjectsSection**: If project has a `workflowImage` URL starting with `http`, use it directly; otherwise fall back to the static import map

### Files
| Action | File |
|--------|------|
| Migration | `site-media` bucket + RLS policies |
| New | `src/components/admin/ImageUpload.tsx` |
| Edit | `src/components/admin/CMSEditor.tsx` — add ImageUpload to Hero, About, Projects editors |
| Edit | `src/components/HeroSection.tsx` — read photo_url from CMS |
| Edit | `src/components/AboutSection.tsx` — read photo_url from CMS |
| Edit | `src/components/ProjectsSection.tsx` — use CMS workflowImage URLs when available |

