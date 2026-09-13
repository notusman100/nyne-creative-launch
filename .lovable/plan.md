# About, Contact, Cursor, Testimonials, and Portfolio Update

## Goal
Add a dedicated About page, refocus Contact on enquiries and FAQs, strengthen the cursor, restore three portrait testimonial videos, and present Portfolio as one unified agency body of work.

## Implementation

### 1. Shared content and navigation
- Add About between Portfolio and Contact so the shared header and footer order is: Home, Services, Portfolio, About, Contact.
- Update Abdul Hadi’s shared role to **Chief Operating Officer (COO) & Co-Founder** and replace his bio with the supplied version, ensuring every rendered reference stays consistent.
- Update the six team-lead display records to the supplied titles and specialties, including the requested **Anus** display name while retaining the existing matching image file.
- Keep stats and FAQs in shared data so repeated content stays consistent.

### 2. New About page
- Create `/about` with unique title, description, Open Graph metadata, and canonical URL.
- Build the page in this order: Mission & Story, six-stat proof section, prominent leadership cards, then a larger six-person team grid.
- Reuse the supplied portraits with the existing purple duotone treatment and smooth full-color hover reveal.
- Use larger, stable photo areas for both leadership and team cards, with the existing glass, glow, reveal, tilt, and floating 3D visual language.

### 3. Contact page restructure
- Remove all leadership and team content from Contact.
- Make the contact form the primary top section, accompanied by clear Calendly and WhatsApp actions.
- Move the existing eight-item FAQ accordion from Home to the bottom of Contact, removing it from Home to avoid duplication and keep each page focused.
- Update Contact metadata to describe enquiries and custom quotes rather than team profiles.

### 4. Cursor redesign
- Replace the outlined ring appearance with a solid indigo-to-violet gradient orb and stronger outer glow.
- Preserve direct `translate3d` pointer tracking and GPU acceleration with no trailing animation.
- Increase orb size and glow immediately over links, buttons, cards, navigation items, and other interactive controls.
- Continue hiding the native cursor only for fine pointers and disable the custom cursor on touch/mobile devices.

### 5. Testimonial video layout
- Replace the single featured testimonial with three equal portrait video placeholders.
- Use exact labels `Video Testimonial 1`, `Video Testimonial 2`, and `Video Testimonial 3` so the displayed placeholders read with the existing bracketed placeholder treatment.
- Show all three side by side on larger screens and stack them on mobile, retaining glass/glow framing and the existing screenshot testimonial grid.

### 6. Portfolio messaging
- Change the page headline to **Work That Speaks for Itself**.
- Rewrite the intro copy and route metadata to remove specialist-team and team-count framing.
- Keep all six existing category labels and four slots per category unchanged.

## Technical details
- Create the new route file before adding `/about` links; the generated route tree remains untouched.
- Reuse existing public image paths and shared components; no backend or storage changes are needed.
- Keep a single H1 per page and route-specific metadata.

## Verification
- Check Home, Services, Portfolio, About, Contact, Privacy, and Terms on desktop and mobile.
- Verify all five navigation links, active states, mobile menu behavior, portrait image loading, duotone hover reveal, FAQ interactions, three portrait testimonial slots, cursor hover growth, and absence of broken links or console errors.
