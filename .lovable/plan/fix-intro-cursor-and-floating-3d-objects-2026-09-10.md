# Fix intro, cursor, and floating 3D objects

## Scope
- Center the supplied transparent Nyne logo in the intro screen at desktop and mobile sizes, preserving its aspect ratio and keeping all animation transforms local to the logo.
- Rebuild the site-wide custom cursor as a bright violet ring with smooth trailing motion, a stronger interactive state, full default-cursor replacement, and no rendering on touch/coarse-pointer devices.
- Replace the flat hero, stats, and leadership/team floating accents with lightweight WebGL-rendered glass geometry using the existing brand palette.

## Implementation
- Add a reusable client-only 3D accent scene with lit procedural glass forms, local environment lighting, capped pixel density, reduced geometry on mobile, ambient rotation, pointer response, and scroll-driven parallax.
- Mount the 3D scene only in the requested Home hero, Home stats, and Contact leadership/team sections; preserve all page content and layout.
- Keep the intro above both cursor and 3D layers while loading, then allow the cursor and scenes to operate normally after it clears.
- Respect reduced-motion preferences and gracefully hide WebGL accents if WebGL initialization fails.

## Verification
- Capture desktop and mobile screenshots of the intro, Home hero/stats, and Contact leadership/team sections.
- Exercise cursor movement and interactive hover states on all four main pages and both legal pages.
- Confirm visible 3D depth, animation changes across frames, pointer/scroll response, clean console output, and no layout overlap.
