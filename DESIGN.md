---
name: alexfrankcodes.com
description: Alex Frank's personal site, a quiet two-column developer page in light and dark with one blue accent.
colors:
  accent: "#1f4fd1"
  accent-foreground: "#ffffff"
  accent-dark: "#93b2ff"
  accent-foreground-dark: "#0d1630"
  background: "#ffffff"
  surface: "#f5f6f8"
  border: "#e2e5ea"
  border-strong: "#c4c9d1"
  control-border: "#8a919e"
  foreground: "#11141a"
  body: "#333943"
  muted-foreground: "#5e6673"
  danger: "#b42318"
  background-dark: "#111215"
  surface-dark: "#191b1f"
  border-dark: "#2a2d34"
  border-strong-dark: "#464b55"
  control-border-dark: "#6b7280"
  foreground-dark: "#f0f2f5"
  body-dark: "#c8cdd5"
  muted-foreground-dark: "#969da8"
  danger-dark: "#ff8a80"
typography:
  display:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.111
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.025em"
  subtitle:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.556
  item:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.429
  meta:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.429
  code:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
rounded:
  default: "4px"
  md: "6px"
  full: "9999px"
spacing:
  control-gap: "12px"
  paragraph: "16px"
  row: "20px"
  gutter: "24px"
  entry: "40px"
  section: "48px"
  gutter-wide: "64px"
  column-gap: "64px"
  section-wide: "96px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "40px"
  button-secondary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "40px"
  button-secondary-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
  icon-button:
    textColor: "{colors.muted-foreground}"
    rounded: "{rounded.md}"
    size: "36px"
  icon-button-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
  text-link:
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
  text-link-hover:
    textColor: "{colors.accent}"
  nav-link:
    textColor: "{colors.muted-foreground}"
    typography: "{typography.meta}"
    padding: "4px 0 4px 16px"
  nav-link-active:
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
  field:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    typography: "{typography.meta}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
  code-block:
    backgroundColor: "{colors.surface}"
    typography: "{typography.code}"
    rounded: "{rounded.md}"
    padding: "16px"
  inline-code:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.default}"
    padding: "2px 6px"
---

# Design System: alexfrankcodes.com

## Overview

**Creative North Star: "The Category Standard, Played Straight"**

This is the conventional developer's personal site, built carefully and without a concept laid on top of it.
A neutral ground in light and dark, one sans family, one blue accent, and hairline rules carry the whole page.
A handful of touches carried over from the previous site give it its character: a slow field of contour lines behind the identity column, a confetti burst on "100% free", a contour glow on the mentorship button and on a project under the pointer, and an underline that draws itself under the contact email.
Alex asked for these back on 2026-12-06 after seeing the page without them.
Beyond those there is no illustration, no gradient, and no shadow.

The page is dense with text and calm in tone.
Hierarchy comes from size, weight, and three steps of neutral text color, and structure comes from whitespace and 1px lines.
The visitor is usually a recruiter deciding quickly, so the name, the role, and the resume and email actions sit together and stay in view on a wide screen.

The site opens in dark whatever the visitor's system setting, and the theme toggle switches to light. (Dark by default at Alex's request, 2026-12-07.)
Every color is a CSS custom property stored as a space-separated RGB triplet in `app/globals.css`, with a `.dark` override, so the light and dark values in the frontmatter above are two states of one token and components never hard-code either.

**Key Characteristics:**

- Neutral ground in light and dark, with a slight cool tint toward the accent hue.
- One accent, cobalt in light and periwinkle in dark, spent on the primary action, the nav marker, links, and focus.
- One sans family (Geist) at three weights, with Geist Mono only for code.
- Hairline borders, 6px control corners, no drop shadows, no gradients.
- Two columns on wide screens with a pinned identity column, and one 36rem column below that.
- Signature effects kept from the previous site: the contour field, the confetti, the contour glow, and the drawn email underline.
- One piece of authored interface motion: the section nav marker.

## Colors

The palette is a cool-tinted neutral ramp and a single blue, with a red reserved for form errors.

### Primary

- **Cobalt** (`accent`, #1f4fd1): the light theme's accent.
  It fills the primary button, draws the section nav marker, underlines the contact email, colors links inside devlog prose, and is the hover color of every text link.
  It is also the focus ring, the text caret, the native checkbox fill, and the text selection at 20% opacity.
  It measures 6.78:1 against the white ground.
- **Periwinkle** (`accent-dark`, #93b2ff): the same role in the dark theme.
  Cobalt measures 2.76:1 against the dark ground and fails WCAG AA, so the dark theme uses this lighter blue, which measures 8.97:1.
- **On-accent** (`accent-foreground` #ffffff, `accent-foreground-dark` #0d1630): text and icons on an accent fill.
  The dark theme inverts it to a deep navy because its accent is light.

### Tertiary

- **Error red** (`danger` #b42318, dark #ff8a80): form error text and the border of an invalid field.
  It appears nowhere else.

### Neutral

- **Ground** (`background` #ffffff, dark #111215): the page, and the fill of inputs and outlined buttons.
- **Surface** (`surface` #f5f6f8, dark #191b1f): the hover fill of outlined and icon buttons, and the fill of code blocks and inline code.
  It is never a page section background.
- **Hairline** (`border` #e2e5ea, dark #2a2d34): dividers, the nav rail, image edges, the footer rule.
- **Strong hairline** (`border-strong` #c4c9d1, dark #464b55): resting link underlines, list bullets, the scrollbar thumb, and quote and table-head rules in prose.
- **Control edge** (`control-border` #8a919e, dark #6b7280): the border of inputs, outlined buttons, and the file-picker button.
- **Ink** (`foreground` #11141a, dark #f0f2f5): headings, labels, link text, and emphasized words.
- **Body** (`body` #333943, dark #c8cdd5): running text.
- **Muted** (`muted-foreground` #5e6673, dark #969da8): dates, technology lists, hints, inactive nav items, the footer, and placeholders.
  It measures 5.79:1 on the light ground and 6.85:1 on the dark one.

### Named Rules

**The One Accent Rule.** There is one accent hue, and it marks things the visitor can act on or the place they are: the primary button, the nav marker, links, focus, and form selection.
It is never a background for a section, a heading color, or decoration.
The site's own mark is one exception: the icon tile is cobalt, and the social image sets the domain in cobalt.
The signature effects are the other: "100% free" is set in accent, and one contour level in the field and the glow is drawn in accent.
The same action never appears as a primary button twice in one view, which is why the resume button in Contact steps down to the outlined style while the pinned column is showing its own.

**The Tinted Neutral Rule.** Every neutral leans slightly toward the accent hue (OKLCH hue 258 to 271, chroma 0.003 to 0.023) and none is a pure grey except the white ground.
This tint is deliberate and is fixed at the values in the frontmatter.
A new neutral takes one of these values and does not add chroma.

**The Theme Accent Rule.** The accent is chosen per theme for contrast and is never shared across themes.
Always reference the `accent` token, and never paste cobalt into a dark surface.

**The Control Edge Rule.** Anything the visitor types into or presses that is defined by its outline uses `control-border`, which reaches 3:1 against the ground (3.17:1 in light, 3.87:1 in dark).
`border` and `border-strong` are below 3:1 (`border-strong` is 1.66:1 in light) and are for dividers and decoration only.

## Typography

**Display Font:** Geist (with system-ui, sans-serif)
**Body Font:** Geist (with system-ui, sans-serif)
**Label/Mono Font:** Geist Mono (with ui-monospace, monospace), for code only

**Character:** One plain, slightly technical sans does every job, from the name to the footer.
The fonts are self-hosted variable files in `app/fonts/`, exposed as `--font-sans` and `--font-mono`.

### Hierarchy

- **Display** (600, 2.25rem rising to 3rem at 640px, line-height 1, -0.025em): the name, the homepage's only h1.
- **Headline** (600, 1.875rem rising to 2.25rem at 640px, -0.025em): the h1 of a devlog page.
- **Title** (600, 1.25rem, line-height 1.4, -0.025em): section headings and devlog entry titles.
  The contact email uses the same style and rises to 1.5rem at 640px.
- **Subtitle** (500, 1.125rem, ink color): the role line under the name.
- **Item** (600, 1rem): the h3 of an experience entry or a project.
- **Body** (400, 1rem, line-height 1.625, body color): all running text.
  The measure is capped by the column: about 36rem on the homepage and 42rem on reading pages, with short intros held to 24rem or 32rem.
- **Label** (500, 0.875rem, ink color): buttons, form labels, text links in link rows, the active nav item, and definition terms (which stay at 1rem).
- **Meta** (400, 0.875rem, muted color): dates, technology lists, hints, the footer, breadcrumbs, and inactive nav items.
  Dates use tabular figures.
- **Code** (Geist Mono 400, 0.875rem, line-height 1.625): code blocks, and inline code at 0.875em of its surrounding text.

Headings balance their line breaks and paragraphs, list items, and definitions use pretty wrapping.
Long-form devlog content uses the Tailwind typography plugin's default scale, recolored through the same tokens so it follows the theme without a separate inverted style.

### Named Rules

**The One Family Rule.** Geist carries every piece of interface and reading text.
Geist Mono appears only where the content is code.

**The Weight and Size Rule.** Hierarchy is made from three weights (400, 500, 600), size, and the three text colors.
The built system has no uppercase text, no letter-spaced labels, and no small label sitting above a heading.

## Layout

The homepage is one centered container.
Below 1024px it is a single column, 39rem wide including 24px gutters, which leaves a 36rem measure.
From 1024px it widens to 72rem with 64px gutters and becomes a two-column grid in a 5 to 7 ratio with a 64px gap: the identity column on the left and the sections on the right.

The identity column holds the name, role, one-line summary, the two actions, the section nav, and a foot row with the profile links and the theme toggle.
It pins to the viewport only on the custom `pinned` screen, which requires a viewport at least 1024px wide and at least 600px tall.
Below 600px tall the two columns remain but the identity column scrolls with the page.
When pinned it is exactly one viewport high, with its content at the top and the foot row at the bottom.
On a wide but short window the two columns remain and the identity column scrolls away with the page.

The top and bottom padding of both columns is one variable, `--column-pad`, set to `clamp(2rem, calc(20svh - 6rem), 6rem)`.
It shrinks as the window gets shorter so the pinned column always fits, and sections use the same value as their scroll offset so an anchor lands level with the top of the column.

Sections are separated by space alone: 48px above each section below 1024px and 96px from 1024px.
Below 1024px the section nav is hidden and each section heading pins to the top of the viewport on the ground color with a hairline beneath it, standing in for the nav.
From 1024px headings are static and sit 32px above their content.

Inside a section the rhythm is 16px between paragraphs, 20px between definition rows and form fields, and 40px between entries.
Term and description pairs (skills, mentorship areas) stack on small screens and become an 11rem label column beside the description from 640px.
Reading pages use a single 42rem column with 24px gutters, a top bar with the name and the theme toggle over a hairline, and entry lists separated by hairlines with 32px above and below each entry.

**The Pinned Column Rule.** The identity column pins only when the whole column fits on screen.
Do not pin it on width alone, and do not add content to it without checking a 1024 by 600 window, the shortest in which it pins.

## Signature Effects

These effects are the site's character and are kept on purpose.
They are the only decoration in the system, and nothing else should be added beside them.

- **Contour field** (`components/ContourField.tsx`): a canvas of slowly drifting iso-lines behind the identity column, drawn in ink at 11% and 20% opacity with one accent level.
  The name is rasterized into the field as a summit, so the lines bunch around it, and the pointer raises a second hill that follows it.
  On the `pinned` screen the field is fixed to the left half of the viewport and fades out toward the reading column.
  Below that it is a 30rem band across the top of the page that fades out before the first section heading.
- **Confetti** (`components/ConfettiText.tsx`): "100% free" in the mentorship intro is set in accent at weight 600, and throws eighteen small rainbow particles on hover or tap.
- **Contour glow** (`components/CardContourGlow.tsx`): the same iso-lines at a smaller scale.
  It shows through the "Request mentorship" button, which has no fill while the glow is up, and fades out just past the button's edge.
  A project entry gains a surface plate on hover or focus, and the glow bleeds out around the plate's edges.
  The glow's side bleed never exceeds the page padding, so it cannot widen the page.
- **Drawn underline** (`.link-draw` in `app/globals.css`): the contact email rests on a 2px rule in accent at 35%.
  On hover or keyboard focus a solid accent rule draws across it from the left over 400ms with `cubic-bezier(0.22, 1, 0.36, 1)`, and the text turns accent.

All of them stop under reduced motion: the canvases draw one still frame, the confetti does not fire, and the underline appears at once.
The canvases pause when off screen or when the tab is hidden, and redraw in the new colors when the theme changes.

## Elevation & Depth

The interface is flat.
There are no drop shadows and no gradient fills anywhere in the build, and no layer floats above another.
The contour field sits behind the identity column as a background, not as a layer, and the only gradients are the masks that fade it and the glows out.
Separation comes from whitespace first, then a 1px hairline, then the surface tone for code and for hover.
The only stacking is the sticky section heading on small screens, which covers scrolling content with the opaque ground color and a hairline, not with a shadow or a blur.
Project icons carry a 1px hairline ring so a pale icon keeps its outline on the light ground.

### Named Rules

**The Flat Rule.** Nothing is lifted.
Hover and focus change color, border, or fill, and never add a shadow or move the element.
A project entry's hover plate is a fill and a hairline, in keeping with this rule.

## Shapes

Corners are small and consistent.
Buttons, inputs, the theme toggle, code blocks, and devlog images and embeds use a 6px radius.
Inline code uses 4px.
The nav marker is a 2px bar with fully rounded ends.
Project icons are 44px and clipped to their artwork's own radius (22.656% of the width), not to a system radius.

Borders are always 1px and solid.
Sections and list entries are not boxed at rest: there are no cards, and a bordered container appears only around a control, a code block, or media.
The one exception is a project entry under the pointer or holding focus, which gains a surface plate with a hairline edge so the contour glow has something to bleed out from.
Icons are Lucide outline icons at 16px inside buttons, 14px beside external links, and 18px in the theme toggle.

## Components

### Buttons

Plain and compact, sized by text.

- **Shape:** 40px tall, 16px horizontal padding, gently rounded corners (6px), a 1px border, 0.875rem medium text, and an optional 16px icon 8px before the label.
- **Primary:** accent fill with on-accent text and a transparent border.
  It is used for the resume download and for submitting the form.
- **Secondary:** ground fill, ink text, and a control-edge border.
  It is used for "Email me", for opening the mentorship form, and for the resume download in Contact while the pinned column is showing the primary one.
- **Hover / Focus:** primary drops to 90% accent opacity and secondary fills with the surface tone, both over 150ms.
  The "Request mentorship" button is the exception: while its contour glow is up it has no fill, and on hover its border turns ink instead.
  Focus is the shared ring.
- **Disabled:** 60% opacity with a not-allowed cursor.
- **Icon button:** the theme toggle is a 36px square with a 6px radius, a muted 18px icon, and no border.
  On hover it gains the surface fill and ink color.

### Links

- **Text link:** ink-colored medium text with a 1px strong-hairline underline offset 4px.
  On hover the text and the underline both turn accent over 150ms.
- **External link:** a text link followed by a 14px up-right arrow and a screen-reader note that it opens in a new tab.
- **Contact email:** title-sized ink text on a 2px rule in accent at 35%; on hover or focus a solid accent rule draws across it and the text turns accent (see Signature Effects).
  It is the one link that shows the accent at rest outside prose.
- **Prose link:** inside devlog content, accent text at weight 500 with a 1px underline at 40% accent that becomes solid on hover.
- **Title link:** a devlog entry title is a link with no underline that turns accent on hover.

### Inputs / Fields

- **Style:** full width, ground fill, 1px control-edge border, 6px radius, 8px by 12px padding, ink text, muted placeholder.
  Text is 1rem below 640px and 0.875rem from 640px.
- **Label:** 0.875rem medium ink text 6px above the field, with "(optional)" in regular muted text.
- **Hover / Focus:** the border turns muted on hover and accent on focus, where the shared ring sits flush against the border.
- **Error:** the border turns error red and a 0.875rem error-red message sits 6px below.
- **Checkbox:** the native 16px control with the accent as its fill, with its label 10px to the right.
- **File picker:** the native control with its button restyled as a 36px secondary button.

### Navigation

- **Section nav:** a vertical list on a 1px hairline rail, shown only from 1024px.
  Items are 1rem with 16px left padding and 4px vertical padding, muted at rest, ink on hover, and medium-weight ink when current.
  A 2px accent bar sits over the rail beside the current item.
- **Tracking:** a section becomes current when its top passes 35% of the viewport height or 280px, whichever is less, and the last section becomes current at the bottom of the page.
- **Motion:** the marker slides and resizes over 300ms with `cubic-bezier(0.16, 1, 0.3, 1)`.
  This is the only authored motion in the interface itself.
  Everything else is a 150ms color change in response to hover, the signature effects described below, and smooth scrolling for in-page anchors.
  With reduced motion requested, transitions are effectively removed and scrolling is instant.
- **Top bar:** reading pages have a bar with the name at weight 600 linking home, the theme toggle, and a hairline below.
- **Breadcrumb:** muted 0.875rem links separated by a slash, with the current page in ink.

### Lists and Entries

- **Experience entry:** an item heading with its period right-aligned in muted tabular figures from 640px, the organization below, then a bulleted list whose markers use the strong hairline color.
- **Project entry:** a 44px icon beside an item heading, a description, a muted technology line, and a row of external links with a 20px gap.
- **Definition row:** an ink medium term and a body description.

### Code and Media

- **Code block:** surface fill, hairline border, 6px radius, 16px padding, 0.875rem Geist Mono, horizontal scroll, and syntax colors from the GitHub light and dark themes.
- **Inline code:** surface fill, 4px radius, 2px by 6px padding.
- **Image and video:** full column width with a hairline border and a 6px radius, and an optional centered muted caption.

### Site Icon and Social Image

- **Icon:** `app/icon.svg` is a cobalt (#1F4FD1) tile with rounded corners (14 of 64 units) carrying the lowercase letters "af" in white.
  The letters are outlined paths taken from Geist Bold, cut from `app/fonts/GeistVF.woff`.
- **Raster icons:** `app/favicon.ico` (16, 32, and 48px), `public/icon-192.png`, `public/icon-512.png`, and `app/apple-icon.png` (a full-bleed 180px square) were all rendered from that SVG with sharp.
  None of the icon files came from an image model.
  To change the icon, edit the SVG and render the raster files from it again.
- **Social image:** `app/opengraph-image.tsx` draws a 1200 by 630 image from the light theme tokens: the name at weight 600 in ink, the role line in body color, and the domain in cobalt above a 2px hairline, with 80px padding on the white ground.
- **Social image fonts:** `app/fonts/Geist-Regular.ttf` and `app/fonts/Geist-SemiBold.ttf` are static instances cut from the same variable font.
  They are used only by the social image, because its renderer cannot read variable fonts.

### Focus

**The One Focus Rule.** Every interactive element shows the same focus treatment: a 2px solid accent outline offset by 2px, on keyboard focus only.
No component removes or restyles it, apart from fields, which pull it flush to the border.

## Do's and Don'ts

### Do:

- **Do** take every color from the tokens, so a surface works in both themes without extra work.
- **Do** use `control-border` for the edge of anything typed into or pressed, and keep `border` and `border-strong` for hairlines.
- **Do** show an action as a primary button only once in a view, and step a repeat of it down to the secondary style.
- **Do** separate sections with space (48px, or 96px from 1024px) and entries with 40px, and use a hairline only where a boundary needs to be seen.
- **Do** build hierarchy from Geist at 400, 500, and 600, with ink, body, and muted text colors.
- **Do** underline text links in copy and in link rows at rest, and mark links that leave the site with the up-right arrow.
- **Do** check any change to the identity column at 1024 by 600, the shortest window in which it pins.
- **Do** keep interface transitions to 150ms color changes that answer the visitor's own action, and honor reduced motion.
- **Do** keep the signature effects, and check the contour field in both themes whenever the ground or ink color changes.

### Don't:

- **Don't** add a themed concept, decorative effects beyond the ones under Signature Effects, entrance animation on sections, or scale and lift on hover.
- **Don't** add drop shadows, gradients, or blurred overlays.
- **Don't** wrap sections, experience entries, or projects in cards at rest; the project hover plate is the only boxed state.
- **Don't** use the accent as a section background, a heading color, or decoration, and don't introduce a second accent hue.
- **Don't** use cobalt on the dark ground, where it measures 2.76:1.
- **Don't** set interface or reading text in Geist Mono, and don't add another typeface.
- **Don't** add uppercase or letter-spaced labels above headings.
- **Don't** push the neutrals further toward blue or back to pure grey.
- **Don't** pin the identity column on width alone.
