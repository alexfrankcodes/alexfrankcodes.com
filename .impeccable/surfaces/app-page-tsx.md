---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/layout.tsx","app/devlog/layout.tsx"]
---

# Homepage

## Scope

The homepage at `/` (`app/page.tsx`) and the shared chrome the devlog routes inherit.
Visitor mode: Persuade.

## Audience and job

A recruiter or hiring manager arriving from a resume, LinkedIn, or GitHub.
They need to learn who Alex is and where he works, then download the resume or email him.
Proof on hand: the Southwest role and its facts from the resume, and the two side projects with source links.
Nothing is invented: no testimonials, logos, metrics, or screenshots that do not exist.

## Direction contract

THESIS: The category standard for a developer's personal site, played straight and built to the craft level of brittanychiang.com and leerob.com.
It refuses a themed concept and per-section entrance animation.
Effects from the previous site are kept at Alex's request (2026-12-06): the contour-line field behind the identity column, the confetti on "100% free", and the contour glow on the mentorship button and on a hovered project.
Alex then left the rest to judgment ("feel free"), so the drawn underline on the contact email came back too (a dashed orbit around the portrait came back as well, then left with the portrait on 2026-12-07); the project card scale-up and the scroll-in reveals stayed out.

OWN-WORLD: A neutral ground in light and dark, opening in dark by default, with one cobalt blue accent used only for links, the primary action, and focus.
One sans family (Geist) carries everything; Geist Mono appears only in code.
Hairline borders, small radii, no shadows, no gradients, no cards as page structure.

STORY: The visitor reads the name, role, and one line about the crew scheduling work, sees the resume and email actions next to them, and scans experience and projects on the right without losing those actions.

FIRST VIEWPORT: On desktop, two columns inside a 72rem container.
The left column is sticky and full height whenever the window is at least 1024px wide and 600px tall: the name as the h1, role and one-line summary, the "Download resume" primary button and "Email me" outlined button, the section nav, and GitHub, LinkedIn, and the theme toggle at the foot.
Below 600px tall it scrolls with the page.
The portrait was removed from the column at Alex's request on 2026-12-07.
The right column starts with About and continues into Experience.
On mobile the left column becomes the page top and the sections follow in one column with sticky section headings.

SIGNATURE INTERACTION: The section nav tracks the section in view and marks it.
Behind the identity column the contour field drifts slowly, treats the name as a summit, and raises a hill under the pointer.

FORM: The category standard, taken by Alex through the standing exit after two dealt hands; seed:7f4d4ac8f356f28b.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

Start dates for Sunrise and Reflect are unknown and are not shown.
