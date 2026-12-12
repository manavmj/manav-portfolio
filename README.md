# Manav Jain • portfolio

Use Node 22.12+ or Node 24. In this directory run:

    npm ci
    npm run dev

Open the local URL printed by Vite. For production run npm run build, then npm run preview for a local check. Serve dist/ at the domain root over HTTPS for clipboard access. Review the PDF and contact details before making the site public.

## Media
The supplied black polo photograph is public/portrait.webp (1600 × 900). The SVG silhouette in Portrait follows this exact subject. For another portrait, supply a transparent 650 × 815 WebP with the torso reaching the bottom, set the SVG viewBox to 0 0 650 815, change image dimensions accordingly and remove the image clipPath attribute. The circular CSS crop remains. public/rooftop.webp uses a bottom-aligned square crop from a 3:4 photo.

Drop optional 1920 × 1080 WebP screenshots in media/ and rebuild. The filenames are fusion.webp (paired sensors and fused result), vayu.webp (air quality analysis), bankease.webp (service tracking), doctore.webp (specialist booking). Each replaces one procedural illustration. Redact personal information.

## Editing
data.js contains project notes and skills. Journey.jsx contains the background and certificate gallery. Originals are in public/certificates. main.jsx contains the skill associations, links, modal and scroll logic. Stage.jsx loads separately on WebGL2 desktops. Narrow screens and reduced motion use stacked projects and static rings. The motion switch also toggles this mode. The original CV is public/ManavJain.pdf.
