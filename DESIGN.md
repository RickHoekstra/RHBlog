---
name: Rick Hoekstra
description: Notes from the field on Microsoft 365, UniFi and 3CX.
colors:
  patch-cable-blue: "#2563eb"
  patch-cable-blue-deep: "#1d4ed8"
  patch-cable-blue-wash: "#e8effd"
  paper-grey: "#f6f8fb"
  sheet-white: "#ffffff"
  margin-grey: "#eef2f7"
  rule-line: "#dde3ec"
  ink: "#131a26"
  pencil: "#5a6577"
  code-paper: "#f1f4f9"
  tip-green: "#15803d"
  important-violet: "#9333ea"
  warning-amber: "#b45309"
  caution-red: "#dc2626"
typography:
  display:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2rem, 5vw, 3.1rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2rem, 5vw, 2.8rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title-small:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 700
    letterSpacing: "0.14em"
  mono:
    fontFamily: "ui-monospace, Cascadia Code, SF Mono, Consolas, Liberation Mono, monospace"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  xs: "6px"
  sm: "8px"
  md: "10px"
  lg: "14px"
  pill: "999px"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "1.25rem"
  lg: "1.5rem"
  xl: "2rem"
  2xl: "2.5rem"
components:
  button:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0.55rem 1.1rem"
  button-hover:
    textColor: "{colors.patch-cable-blue}"
  chip:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.4rem 0.9rem"
  chip-active:
    backgroundColor: "{colors.patch-cable-blue}"
    textColor: "{colors.sheet-white}"
  category-tag:
    backgroundColor: "{colors.patch-cable-blue-wash}"
    textColor: "{colors.patch-cable-blue-deep}"
    rounded: "{rounded.xs}"
    padding: "0.15rem 0.6rem"
  card:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "1.25rem"
  nav-link:
    textColor: "{colors.pencil}"
    rounded: "{rounded.sm}"
    padding: "0.4rem 0.75rem"
  nav-link-active:
    backgroundColor: "{colors.margin-grey}"
    textColor: "{colors.ink}"
  code-block:
    backgroundColor: "{colors.code-paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.md}"
    padding: "1rem 1.25rem"
  search-input:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    rounded: "12px"
    padding: "0.9rem 1.1rem"
  post-row:
    textColor: "{colors.ink}"
    padding: "1.1rem 0"
---

# Design System: Rick Hoekstra

## Overview

**Creative North Star: "The Field Notebook"**

The site is a tidy engineer's notebook carried from job to job. Its pages are calm, light sheets on a cool grey desk, written in the reader's own system font, with one blue pen used for everything that matters: links, active states, the category you're in. Nothing is decorative for its own sake. The look exists so a reader who arrives mid-problem can find the command, the table or the checklist step, copy it and leave.

The notebook is practical before it is pretty. Ruled lines (1px borders) separate things; tonal sheets (white on grey, or slate on near-black in dark mode) give structure; shadows are rare and earned. Code blocks, tables and callouts are first-class content, not afterthoughts. Every piece is self-hosted: no web fonts, no icon packages, no third-party scripts, so the page loads like a local file.

The same notebook works at night. Dark mode is a full counterpart with its own tuned values, not an inverted filter, and the reader can pick light, dark or auto.

**Key Characteristics:**
- One accent (Patch Cable Blue) carrying all emphasis; neutrals do the rest.
- System font stack for text, system mono for code: native, fast, nothing to download.
- Bordered sheets with gentle radii; depth by tone first, shadow second.
- Content-first reading column (46rem) inside a 1120px frame.
- Light and dark themes with equal care.

## Colors

A cool, quiet palette of paper greys and ink, with a single confident blue.

### Primary
- **Patch Cable Blue** (#2563eb; dark mode #5b9bff): links, focus rings, active chips, the eyebrow label, hover borders and hover text. The one color that means "this is interactive or current."
- **Patch Cable Blue Deep** (#1d4ed8; dark mode #84b4ff): text on the blue wash, such as category tags.
- **Patch Cable Blue Wash** (#e8effd; dark mode #14264a): category tag backgrounds and search-match highlights.

### Neutral
- **Paper Grey** (#f6f8fb; dark #0a0f1a): the page background, the desk the sheets lie on.
- **Sheet White** (#ffffff; dark #111827): cards, author block, TOC, callouts, inputs, buttons.
- **Margin Grey** (#eef2f7; dark #182236): hover and active fill for nav links and icon buttons, table header cells.
- **Rule Line** (#dde3ec; dark #243047): every border and divider.
- **Ink** (#131a26; dark #e6ebf4): body text and headings.
- **Pencil** (#5a6577; dark #94a1b8): metadata, summaries, footer, inactive nav, captions, blockquotes.
- **Code Paper** (#f1f4f9; dark #0d1424): inline code and code block backgrounds.

### Callout colors
Used only as the left bar and title of GitHub-style alerts, each with a dark counterpart so the title stays at 4.5:1 or better on Sheet White: **Tip Green** (#15803d; dark #16a34a), **Important Violet** (#9333ea; dark #c084fc), **Warning Amber** (#b45309; dark #d97706), **Caution Red** (#dc2626; dark #f87171). NOTE uses Patch Cable Blue.

### Named Rules
**The One Pen Rule.** Patch Cable Blue is the only accent. Callout colors live inside callouts and nowhere else; no second brand color.

**The Twin Theme Rule.** Every color has a hand-tuned dark counterpart defined under `[data-theme="dark"]`. Never add a color to `:root` without its dark value. Text on solid blue is white in light mode and near-black navy (#06122b) in dark mode.

## Typography

**Body and Display Font:** the system UI stack (`system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`). It feels like the reader's own OS, matching the admin tools they have open next to the page.
**Mono Font:** the system mono stack (`ui-monospace, "Cascadia Code", "SF Mono", Consolas, "Liberation Mono", monospace`), for inline code and code blocks.

Headings share one treatment: bold, line-height 1.2, tightened tracking (-0.02em) and balanced wrapping. Hierarchy comes from size alone.

### Hierarchy
- **Display** (700, clamp(2rem, 5vw, 3.1rem)): the home hero heading only.
- **Headline** (700, clamp(2rem, 5vw, 2.8rem)): article titles. Page titles use a close sibling (clamp(1.9rem, 4vw, 2.6rem)).
- **Title** (700, 1.6rem): article H2. Article H3 is 1.25rem; section titles 1.35rem.
- **Title Small** (700, 1.15rem): card titles. Titles in the home post list run a step smaller (1.1rem, line-height 1.35, -0.01em).
- **Body** (400, 1.0625rem, line-height 1.65): all running text, in a column of at most 46rem. Summaries and card text step down to 0.95rem in Pencil.
- **Label** (700, 0.78rem, 0.14em tracking, uppercase, Patch Cable Blue): the eyebrow above page titles ("The blog", "About the author", "Browse"). Category tags use a smaller cousin (0.75rem, 0.04em, uppercase).
- **Mono** (0.9rem in blocks, line-height 1.55; 0.88em inline).

**The Native Voice Rule.** No web fonts. Any typeface change must be self-hosted and justified, because the strict Content-Security-Policy and the no-third-party commitment forbid font CDNs.

## Layout

- **Frame:** `.wrap` is `min(1120px, 100% - 2.5rem)`, centered.
- **Reading column:** articles and the hero cap at 46rem; the author bio paragraph at 44rem.
- **Home:** hero (eyebrow, tagline, search field capped at 36rem), topic chip row, the "Latest posts" list, a "Browse all posts →" link, pagination, then the author block. No covers or tiles on the homepage.
- **Topics:** grid of `minmax(200px, 1fr)` tiles, 1rem gap.
- **Header:** sticky, 64px tall, translucent Paper Grey with 12px backdrop blur and a bottom rule.
- **Vertical rhythm:** main padding 2.5rem top, 4rem bottom; sections separate by 2 to 3rem; prose blocks by 1.25em, with H2 at 2.2em above.
- **One breakpoint:** at 820px the nav collapses behind a toggle, the post list stacks the date above the title, the author block stacks, post navigation becomes one column and touch targets grow to 44px.
- `scrollbar-gutter: stable` prevents layout shift between pages.

## Elevation & Depth

Mostly flat. Sheets are defined by a 1px Rule Line border and a tonal step from Paper Grey to Sheet White. Shadow appears in exactly one place: cards on hover (with a 3px lift), on the topic, tag and tools pages. The homepage has no shadows.

**Shadow Vocabulary**
- **Notebook Lift** (`0 1px 2px rgba(16, 24, 40, .05), 0 8px 24px rgba(16, 24, 40, .06)`; dark mode `0 1px 2px rgba(0, 0, 0, .4), 0 8px 24px rgba(0, 0, 0, .3)`): cards on hover.

**The Earned Shadow Rule.** Borders and tone do the structural work. A shadow means "you're pointing at this", never plain decoration. Don't add shadows to static surfaces.

## Shapes

Gentle, consistent rounding that scales with the size of the element: 6px for small inline pieces (inline code, category tags, copy button), 8px for nav links, 10px for buttons, icon buttons, code blocks, images and callouts, 12px for the search input, and 14px (`--radius`) for cards, TOC, author block, post navigation and covers. Chips are full pills. The avatar is a circle with a 2px Rule Line ring.

Borders are always 1px Rule Line. The two exceptions are thicker left bars: 3px on blockquotes, 4px in the callout color on alerts.

## Components

**Buttons.** Quiet outlined actions. Sheet White fill, 1px Rule Line border, 10px radius, 600 weight at 0.95rem, padding 0.55rem 1.1rem. On hover the border and text turn Patch Cable Blue. Used for pagination ("← Newer", "Older →"), the home "Search" button, "More about me" and the 404 return link. There is no filled primary button; the site has no calls to action that need one.

**Icon buttons.** 40px square, 10px radius, transparent, Pencil icon; on hover they get Ink and a Margin Grey fill. Used for the theme toggle (light, dark and auto icons) and the mobile nav toggle.

**Chips.** Pill-shaped topic filters with a count. Sheet White, Rule Line border, 0.9rem/500. On hover the border and text go blue; the active chip is solid Patch Cable Blue. Under 820px topic chips are at least 44px tall. A small variant (0.82rem) is used for `#tag` links under articles.

**Category tags.** Small uppercase labels (0.75rem/700) in Patch Cable Blue Deep on the blue wash, 6px radius, shown above card and post titles and beside titles in the home post list. As links, they turn solid blue with white text on hover (navy text in dark mode). In the post list under 820px they get an invisible hit area of about 44px tall.

**Cards.** Post and tool cards: Sheet White, 1px border, 14px radius, overflow clipped. A 16:9 cover on top, a 1.25rem body, the Title Small heading in Ink (blue on hover), a Pencil summary, and meta pinned to the bottom. On hover the card lifts 3px with Notebook Lift and a border tinted 45% toward blue (motion disabled under reduced motion).

**Cover placeholder (signature).** When a post has no cover, a generated tile shows the category name in 800-weight white on a blue gradient (`#1e3a8a → #2563eb → #0ea5e9`, with a sky-blue radial glow top left). It keeps cover-less posts on brand without extra work.

**Navigation.** The brand (avatar plus bold name) on the left, nav links on the right: Pencil text, 8px radius, Margin Grey fill on hover and for the active link. Under 820px the links drop into a full-width panel below the header.

**Code blocks.** Code Paper background, 1px border, 10px radius, mono at 0.9rem, horizontal scroll. Syntax colors come from Hugo's Chroma (`assets/css/syntax.css`). A "Copy" button appears top right on hover or focus.

**Callouts.** GitHub-style alerts (NOTE, TIP, IMPORTANT, WARNING, CAUTION): Sheet White, 1px border, 10px radius, a 4px left bar and bold title in the alert's color.

**Tables.** Full Rule Line grid, cells padded 0.55rem 0.9rem, header row in Margin Grey, horizontal scroll on small screens.

**Search input.** Full width, 12px radius, Sheet White, 1px border; on focus a 2px Patch Cable Blue outline and border. Match highlights use the blue wash.

**Home search (signature).** The search input under the tagline, max 36rem wide, with a Pencil magnifier inside on the left and a `/` key hint on the right (mono 0.8rem, Rule Line border with a 2px bottom edge, 6px radius). The hint fades out on focus or once text is typed and is hidden on touch screens. Next to it sits a quiet "Search" button. It is a plain GET form to `/search/?q=`, so it works without JavaScript, and the `/` shortcut focuses it.

**Post list (signature).** The homepage's way of showing posts: a ruled list, like the index page of a notebook. Each row has the date in a 7rem column (Pencil, 0.875rem, tabular numerals), then the title (Ink, 700, 1.1rem; blue on hover) with its category tag beside it, and one line of Pencil summary (0.95rem) cut off with an ellipsis. Rows are 1.1rem top and bottom, separated by 1px Rule Line, with a rule above the first row. No covers, no hover lift: only the title link reacts. Under 820px the date moves above the title. A "Browse all posts →" link (600, 0.95rem) follows the list.

## Do's and Don'ts

### Do:
- **Do** use Patch Cable Blue (#2563eb light, #5b9bff dark) for every interactive and current state, and nothing else.
- **Do** define a dark value for every new color under `[data-theme="dark"]`.
- **Do** separate surfaces with a 1px Rule Line border and the Paper Grey to Sheet White tonal step.
- **Do** keep reading content within the 46rem column and code and tables horizontally scrollable.
- **Do** reuse the radius ladder (6, 8, 10, 12, 14px, pill) by element size.
- **Do** give every tap target at least 44px under 820px, with min-height or an invisible hit area when the visible mark stays small.
- **Do** keep the `:focus-visible` ring (2px Patch Cable Blue, 2px offset) on everything interactive.
- **Do** honor `prefers-reduced-motion`: no lift, no smooth scroll.

### Don't:
- **Don't** load web fonts, icon packages or any third-party asset; the CSP blocks them and the product forbids them.
- **Don't** introduce a second accent or use callout colors outside callouts.
- **Don't** add shadows to static surfaces; Notebook Lift is reserved for card hover.
- **Don't** bring covers or generated tiles back to the homepage; it is a list to scan, not a showcase.
- **Don't** add filled, attention-grabbing CTA buttons; actions stay quiet and outlined.
- **Don't** replace the avatar/logo mark in the header.
