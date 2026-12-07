# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary visitor is a recruiter or hiring manager evaluating Alex Frank for a software engineering role.
They usually arrive from a resume, a LinkedIn profile, or a GitHub profile, and they are deciding quickly whether to take the next step.
Success for this visitor is downloading the resume or emailing Alex.
(Confirmed by Alex on 2026-12-06.)

Secondary visitors are fellow engineers who want to see the side projects, and junior developers or students who want free mentorship.
These audiences are served by their own sections but do not lead the page.

## Product Purpose

alexfrankcodes.com is Alex Frank's personal website.
It says who Alex is, what he works on professionally, what he builds on his own time, and how to reach him.
It also hosts the current resume as a downloadable PDF and takes mentorship requests through a form.

## Positioning

Alex is a full-stack software engineer at Southwest Airlines, on the Crew Scheduling & Recovery team, working remotely from San Jose, CA since June 2021.
The scheduling applications his team builds and maintains are used daily by more than 25,000 crew members (pilots and flight attendants) and hundreds of operational schedulers.
Outside of work he ships his own tools: Sunrise, an agent harness, and Reflect, a desktop journaling app.
He mentors associate engineers at work and offers free mentorship to junior engineers and students through this site.

## Operating Context

The site is a Next.js 15 App Router project with TypeScript and Tailwind CSS, deployed on Vercel.
The homepage is a single page: an identity column (name, role, resume and email actions) beside the sections about, experience, working with (skills), building (projects), mentorship, and contact.
A devlog lives at `/devlog` with per-project and per-post routes rendered from MDX in `content/devlog/`.
No devlog posts are published yet, and the devlog link is hidden from the navigation.
The mentorship form posts to `/api/mentorship-request`, which validates the request and sends email through Resend.

## Capabilities and Constraints

- Section ids (`about`, `experience`, `working-with`, `building`, `mentorship`, `contact`) are public anchors and must keep working.
- The mentorship form's field names, validation rules, and API contract are covered by tests in `tests/` and must not change.
- The Person JSON-LD, sitemap, robots, RSS feed, and Open Graph image routes must keep working.
- The resume is served from `public/AlexanderFrank_Resume.pdf`.
- A project link that is absent in `data/building.ts` is not rendered, so the page never shows a dead link.
- Three effects from the previous design must survive: the contour-line field, the confetti on "100% free", and the button effects.
  Alex's words on 2026-12-06, after seeing the redesign without them: "I am missing some of the character of the original though, like the curves effect and the confetti over 100% free", then "and the button effects".
  Reading "the button effects" as the contour glow on the "Request mentorship" button and on a hovered project entry is an interpretation, not something Alex spelled out.
- Alex then left the remaining old effects to judgment: "If you think any of the stuff you haven't brought back yet would still look good, feel free to do so!"
  The self-drawing underline on the contact email was restored on that basis; the project card scale-up and the scroll-in section reveals were not.
- On 2026-12-07 Alex asked for the site to open in dark mode by default, for larger section nav text (the contour field made the small size hard to read), and for the portrait above the name to be removed "for now".
- The rest of the previous look (dark-only default, green accent, narrow single column, scroll-in reveals) was open to change.
- Copy may be tightened or rewritten, but only from facts that are in the repository or the resume.
  This permission is inferred, not confirmed: Alex left the "what must survive" question unanswered.

## Brand Commitments

- The name is "Alex Frank" in the interface and "Alexander Frank" in the copyright line and resume.
- The domain is alexfrankcodes.com and the handle is `alexfrankcodes`.
- The voice is first person, friendly, and plain.
- The visual direction is the category standard for a developer's personal site, played straight: quiet, conventional, and carefully made, with no themed concept. (Chosen by Alex on 2026-12-06 over two themed directions.)
- The site's character comes from the contour field, the confetti, and the contour glow carried over from the previous design; Alex likes the new layout but missed these when they were removed.
- The craft bar is brittanychiang.com and leerob.com: the site should sit comfortably alongside them. (Named by Alex on 2026-12-06.)

## Evidence on Hand

- Resume: `public/AlexanderFrank_Resume.pdf` (updated 2026-12-07), which carries the role, team, dates, the 25,000+ crew member figure, the log-retrieval automation (five minutes to under five seconds, 98% faster), the AI coding tool adoption, the secondary pairing API, production work across six crew systems, skills, and education (BS Software Engineering, San Jose State University; Best of Show, SJSU Technology Showcase).
  The site's Experience section shows a selection of its bullets, not all of them.
- Portrait: `public/img/pro.png`, no longer shown on the page but still used as the image in the Person JSON-LD.
- Project icons: `public/img/reflect.svg` and `public/img/sunrise.svg`.
- Project descriptions and GitHub links: `data/building.ts`.
- Skills list: `data/skills.ts`.
- Mentorship offerings: `data/mentorship.ts`.
- There are no testimonials, client logos, case studies, project screenshots, or published devlog posts, and future work must not fabricate them.

## Product Principles

- A recruiter should learn who Alex is, where he works, and how to get the resume within the first screen.
- Every claim on the page is traceable to the resume or the repository.
- The side projects are shown as real, working software with links to their source.
- Mentorship is free and stated plainly.
- The site itself is evidence of the craft Alex says he cares about: fast, reliable, accessible, and pleasant to use.

## Accessibility & Inclusion

Alex states that he cares about accessible software, so the site should meet WCAG 2.2 AA: sufficient contrast, full keyboard operation with visible focus, and reduced-motion support.
